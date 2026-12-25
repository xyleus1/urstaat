import * as THREE from 'three';
import { createAtlasCamera, projectedY } from './supply-camera.js';
import { buildSeparatedLayout, fitSeparatedLayout } from './supply-separated-layout.mjs';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { buildMaterialWorldLayout, hash } from './supply-world-layout.mjs';

const PAPER = '#080A0B';
const STEEL = '#C7CDD0';
const WHITE = '#F4F6F7';
const NEUTRAL = '#8B969D';
const PLANE_SEGMENTS = 24;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * One persistent specimen / producer / location scene. Positions are visual
 * composition, never geographic coordinates or cross-material quantities.
 * Company identity is canonical: a producer shared by materials is drawn once.
 * Stock line batches, image planes, instancing and library camera controls keep
 * the drawing inexpensive without reducing the quality of source photographs.
 */
export async function createMaterialWorld(container, network, {
  onHover = () => {}, onSelect = () => {}, onBlank = () => {}, onCamera = () => {},
  reducedMotion = false, materials = { materials: [] }, atlas = null,
} = {}) {
  if (!container || !network?.nodes?.length) throw new Error('Material world requires a container and a network.');
  const records = new Map(network.nodes.map(node => [node.id, node]));
  const families = new Map(network.groups.map(group => [group.id, group]));
  const assetRecords = new Map((Array.isArray(materials) ? materials : materials?.materials || []).map(material => [material.id, material]));
  const layout = network.worldLayout?.positions ? network.worldLayout : buildMaterialWorldLayout(network);
  const separated = buildSeparatedLayout(network, layout);
  const adjacency = new Map(network.nodes.map(node => [node.id, new Set()]));
  for (const edge of network.edges) {
    if (!records.has(edge.source) || !records.has(edge.target)) throw new Error(`Unknown material-world edge endpoint: ${edge.id}`);
    adjacency.get(edge.source).add(edge.target);
    adjacency.get(edge.target).add(edge.source);
  }

  let destroyed = false;
  let ready = false;
  let geography = false;
  let focusId = null;
  let frameSelection = false;
  let familyId = null;
  let hoverId = null;
  let activeIds = new Set();
  let layerSeparation = 0;
  let splitLayout = null;
  let frameId = 0;
  let needsRender = true;
  let dragging = false;
  let hoverPausedUntil = 0;
  let lastPointer = null;
  let pointerFrame = 0;
  let userNavigated = false;
  let width = Math.max(1, container.clientWidth);
  let height = Math.max(1, container.clientHeight);
  let overviewZoom = 1;
  let frameCount = 0;
  let traceStart = 0;
  let tracedEdges = [];
  const loadedMaterials = new Set();
  const assetErrors = [];
  const disposables = new Set();
  const listeners = [];
  const labels = new Map();
  const specimens = new Map();
  const currentPositions = new Map();
  const screenPoints = new Map();
  const textureCache = new Map();
  const textureLoader = new THREE.TextureLoader();
  const clockVector = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const markerScale = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const pickableImages = [];
  const backgroundColor = new THREE.Color(PAPER);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setClearColor(PAPER, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
  } catch (error) {
    renderer?.dispose();
    throw error;
  }
  const canvas = renderer.domElement;
  canvas.className = 'material-world-canvas';
  const navigationLabel = 'Robotics material world. Drag to move, scroll or pinch to zoom.';
  canvas.setAttribute('aria-label', navigationLabel);
  canvas.setAttribute('role', 'img');
  canvas.tabIndex = 0;
  Object.assign(canvas.style, { display: 'block', width: '100%', height: '100%', touchAction: 'none', outlineOffset: '-3px' });
  const labelLayer = document.createElement('div');
  labelLayer.className = 'material-world-labels';
  Object.assign(labelLayer.style, { position: 'absolute', inset: '0', overflow: 'hidden', pointerEvents: 'none' });
  container.append(canvas, labelLayer);
  const previousPosition = container.style.position;
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .5, 7000);
  const navigation = createAtlasCamera(container, camera, {
    invalidate, reducedMotion, bounds: {
      ...layout.bounds,
      minX: Math.min(...Object.values(separated).map(p => p.x)) - 75,
      maxX: Math.max(...Object.values(separated).map(p => p.x)) + 75,
    },
    onNavigate() {
      userNavigated = true;
      pauseHover();
    },
  });
  const tiers = ['Materials', 'Producers', 'Sites'].map(name => {
    const el = document.createElement('span');
    el.className = 'world-tier';
    el.textContent = name;
    el.hidden = true;
    labelLayer.append(el);
    return el;
  });

  const colorFor = node => node.familyIds?.length === 1 ? (families.get(node.familyIds[0])?.color || NEUTRAL) : NEUTRAL;
  const materialIds = network.nodes.filter(node => node.type === 'material').map(node => node.id);
  const markerNodes = network.nodes.filter(node => node.type === 'company' || node.type === 'location');
  const markerGeometry = new THREE.BoxGeometry(1, 1, 1);
  const markerMaterial = new THREE.MeshBasicMaterial({ color: WHITE, depthTest: true });
  const markers = new THREE.InstancedMesh(markerGeometry, markerMaterial, markerNodes.length);
  markers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  markers.frustumCulled = false;
  scene.add(markers);
  disposables.add(markerGeometry); disposables.add(markerMaterial);
  const selectedBox = new THREE.BoxGeometry(12, 12, 3);
  const selectedGeometry = new THREE.EdgesGeometry(selectedBox);
  selectedBox.dispose();
  const selectedMaterial = new THREE.LineBasicMaterial({ color: WHITE, transparent: true, opacity: 0.9, depthTest: false });
  const selectedOutline = new THREE.LineSegments(selectedGeometry, selectedMaterial);
  selectedOutline.visible = false;
  selectedOutline.renderOrder = 5;
  scene.add(selectedOutline);
  disposables.add(selectedGeometry); disposables.add(selectedMaterial);

  const edgePoints = new Map(network.edges.map(edge => [edge.id, {
    folded: curveFor(edge, layout.positions, 1),
    color: new THREE.Color(colorFor(edge)),
  }]));
  function lineBatch(opacity, lineWidth) {
    const geometry = new LineSegmentsGeometry();
    // Stock line material provides screen-space width and antialiasing.
    const material = new LineMaterial({ color: WHITE, linewidth: lineWidth, vertexColors: true,
      transparent: true, opacity, depthWrite: false, depthTest: true, worldUnits: false });
    material.resolution.set(width, height);
    const mesh = new LineSegments2(geometry, material);
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    disposables.add(geometry); disposables.add(material);
    const positions = new Float32Array(network.edges.length * PLANE_SEGMENTS * 6);
    const colors = new Float32Array(positions.length);
    geometry.setPositions(positions);
    geometry.setColors(colors);
    return { geometry, material, mesh, positions, colors };
  }
  const baseLines = lineBatch(0.45, 0.85);
  const activeLines = lineBatch(0.95, 1.45);
  const traceLines = lineBatch(0, 2.1);
  traceLines.mesh.renderOrder = 4;

  function listen(target, type, callback, options) {
    target.addEventListener(type, callback, options);
    listeners.push(() => target.removeEventListener(type, callback, options));
  }
  function scheduleFrame() {
    if (destroyed) return;
    if (!frameId && !document.hidden && !geography) frameId = requestAnimationFrame(tick);
  }
  function invalidate() {
    if (destroyed) return;
    needsRender = true;
    scheduleFrame();
  }
  function updatePositions() {
    const points = splitLayout?.positions || layout.positions;
    const scale = splitLayout?.scale ?? 1;
    if (splitLayout) {
      for (const edge of network.edges) edgePoints.get(edge.id).split = curveFor(edge, points, scale);
    }
    for (const node of network.nodes) {
      const v = currentPositions.get(node.id) || new THREE.Vector3();
      v.copy(points[node.id]);
      currentPositions.set(node.id, v);
      const specimen = specimens.get(node.id);
      if (specimen) {
        specimen.group.position.copy(v);
        specimen.group.scale.setScalar(scale);
      }
    }
    markerNodes.forEach((node, index) => {
      const pos = currentPositions.get(node.id);
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), node.type === 'location' ? Math.PI / 4 : 0);
      const nominal = node.type === 'location' ? 4.4 : 5.8;
      const size = splitLayout ? splitLayout.markerSize * (node.type === 'location' ? .87 : 1) : nominal;
      markerScale.set(size, size, node.type === 'location' ? 1.4 : 3);
      matrix.compose(pos, quaternion, markerScale);
      markers.setMatrixAt(index, matrix);
    });
    markers.instanceMatrix.needsUpdate = true;
    rebuildPaths();
    updateMarkerColors();
  }

  function makeLabel(node) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = node.label;
    el.className = `material-world-label material-world-label--${node.type}`;
    el.dataset.nodeId = node.id;
    el.setAttribute('aria-label', `${node.type === 'family' ? 'Explore' : 'Inspect'} ${node.label}`);
    Object.assign(el.style, {
      position: 'absolute', left: '0', top: '0', display: 'none', pointerEvents: 'auto',
      border: '0', borderRadius: '0', background: 'transparent', padding: '5px 7px', margin: '0',
      color: node.type === 'family' ? colorFor(node) : STEEL,
      fontFamily: '"General Sans", sans-serif', fontSize: node.type === 'company' || node.type === 'location' ? '13px' : '16px',
      fontWeight: node.type === 'family' ? '500' : '400', lineHeight: '1.25', whiteSpace: 'nowrap',
      textShadow: '0 1px 6px #080a0b, 0 0 4px #080a0b', cursor: 'pointer',
      maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', outlineOffset: '1px',
    });
    listen(el, 'click', event => { event.stopPropagation(); onSelect(node.id); });
    listen(el, 'pointerenter', event => { if (event.pointerType !== 'touch' && !event.buttons) emitHover(node.id); });
    listen(el, 'pointerleave', () => { if (!focusId && !dragging) emitHover(null); });
    listen(el, 'focus', () => { if (el.matches(':focus-visible')) emitHover(node.id); });
    listen(el, 'blur', () => { if (!focusId) emitHover(null); });
    labelLayer.append(el);
    labels.set(node.id, { el, node, width: Math.min(240, Math.max(45, node.label.length * (node.type === 'material' ? 8 : 6.7) + 14)), height: 26 });
  }
  network.nodes.forEach(makeLabel);

  const imageGeometry = new THREE.PlaneGeometry(1, 1);
  disposables.add(imageGeometry);
  for (const id of materialIds) {
    const asset = assetRecords.get(id);
    const group = new THREE.Group();
    group.name = `specimen:${id}`;
    scene.add(group);
    const sourceImages = asset?.images || [];
    const images = [];
    sourceImages.forEach((source, index) => {
      const material = new THREE.MeshBasicMaterial({ color: WHITE, transparent: true, alphaTest: 0.015,
        side: THREE.DoubleSide, depthWrite: true, toneMapped: false });
      // A flat cutout has no back surface needing a second transparency pass.
      material.forceSinglePass = true;
      const mesh = new THREE.Mesh(imageGeometry, material);
      const p = layout.positions[id];
      const aspect = (source.width || 1) / (source.height || 1);
      const imageScale = sourceImages.length > 1 ? 0.76 : 1;
      const w = p.width * imageScale * Math.min(aspect, 1.38);
      const h = p.height * imageScale / Math.max(aspect, 0.72);
      mesh.scale.set(w, h, 1);
      mesh.position.x = sourceImages.length > 1 ? (index === 0 ? -39 : 40) : 0;
      mesh.position.y = sourceImages.length > 1 ? (index === 0 ? 15 : -14) : 0;
      mesh.position.z = index * 0.4;
      mesh.visible = false;
      mesh.userData = { nodeId: id, source, baseWidth: w, baseHeight: h };
      group.add(mesh);
      pickableImages.push(mesh);
      disposables.add(material);
      images.push({ source, mesh, fullLoaded: false });
    });
    specimens.set(id, { group, images, asset });
  }

  function getTexture(url) {
    if (!url) return Promise.reject(new Error('Missing specimen image URL'));
    if (!textureCache.has(url)) {
      const request = textureLoader.loadAsync(url).then(texture => {
        if (destroyed) { texture.dispose(); throw new Error('Material world disposed'); }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        texture.generateMipmaps = true;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        disposables.add(texture);
        return texture;
      });
      textureCache.set(url, request);
    }
    return textureCache.get(url);
  }
  function imageUrl(source, full = false) {
    // Adobe-prepared cutouts are real image edits, not generated substitutes.
    return full ? (source.cutoutUrl || source.url) : (source.cutoutThumbnailUrl || source.cutoutUrl || source.thumbnailUrl || source.url);
  }
  async function loadImage(id, image, full = false) {
    try {
      const texture = await getTexture(imageUrl(image.source, full));
      if (destroyed) return;
      image.mesh.material.map = texture;
      image.mesh.material.needsUpdate = true;
      image.mesh.visible = true;
      // Three's native raycaster intersects the whole plane. A small read-only
      // alpha mask rejects empty cutout corners without changing the artwork.
      if (!image.mesh.userData.alphaMask) {
        try {
          const sample = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(64, 64) : document.createElement('canvas');
          sample.width = sample.height = 64;
          const context = sample.getContext('2d', { willReadFrequently: true });
          context.drawImage(texture.image, 0, 0, 64, 64);
          const rgba = context.getImageData(0, 0, 64, 64).data;
          const alpha = new Uint8Array(4096);
          let minX = 63, minY = 63, maxX = 0, maxY = 0;
          for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
            const a = rgba[(y * 64 + x) * 4 + 3];
            alpha[y * 64 + x] = a;
            if (a > 32) { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); }
          }
          image.mesh.userData.alphaMask = alpha;
          image.mesh.userData.alphaBounds = { minX: minX / 64, minY: minY / 64, maxX: (maxX + 1) / 64, maxY: (maxY + 1) / 64 };
        } catch { /* A cross-origin source can still use native plane picking. */ }
      }
      image.fullLoaded ||= full || imageUrl(image.source) === imageUrl(image.source, true);
      loadedMaterials.add(id);
      invalidate();
    } catch (error) {
      if (!destroyed) assetErrors.push({ id, url: imageUrl(image.source, full), message: String(error.message || error) });
    }
  }
  function requestFullResolution(id) {
    const specimen = specimens.get(id);
    if (!specimen) return;
    specimen.images.forEach(image => {
      if (!image.fullLoaded && !image.fullRequested) { image.fullRequested = true; void loadImage(id, image, true); }
    });
  }

  function curveFor(edge, points, scale) {
    const from = new THREE.Vector3().copy(points[edge.source]);
    const to = new THREE.Vector3().copy(points[edge.target]);
    const fromNode = records.get(edge.source);
    const toNode = records.get(edge.target);
    const direction = to.clone().sub(from);
    const flatDistance = Math.hypot(direction.x, direction.y) || 1;
    const ux = direction.x / flatDistance;
    const uy = direction.y / flatDistance;
    // Connections reach the real image's shoulder, without crossing its face.
    if (fromNode.type === 'material') { from.x += ux * 52 * scale; from.y += uy * 52 * scale; }
    if (toNode.type === 'material') { to.x -= ux * 54 * scale; to.y -= uy * 54 * scale; }
    const bend = ((hash(edge.id || `${edge.source}:${edge.target}`) % 9) - 4) * 4.2 * scale;
    const d = to.clone().sub(from);
    const c1 = from.clone().addScaledVector(d, 0.34);
    const c2 = from.clone().addScaledVector(d, 0.7);
    c1.x -= uy * bend; c1.y += ux * bend;
    c2.x += uy * bend; c2.y -= ux * bend;
    if (edge.type === 'company-location') { c1.z = from.z; c2.z = to.z; }
    return new THREE.CubicBezierCurve3(from, c1, c2, to).getPoints(PLANE_SEGMENTS);
  }
  function fillLines(batch, edges, trace = null) {
    const { positions, colors, geometry } = batch;
    let offset = 0;
    for (const edge of edges) {
      const { folded, split, color } = edgePoints.get(edge.id);
      const points = splitLayout ? split : folded;
      const tint = trace === null ? color : color.clone().lerp(new THREE.Color(WHITE), .68);
      for (let i = 0; i < PLANE_SEGMENTS; i++) {
        if (trace !== null && Math.abs(i / PLANE_SEGMENTS - trace) > .07) continue;
        points[i].toArray(positions, offset);
        points[i + 1].toArray(positions, offset + 3);
        tint.toArray(colors, offset);
        tint.toArray(colors, offset + 3);
        offset += 6;
      }
    }
    batch.mesh.visible = offset > 0;
    geometry.instanceCount = offset / 6;
    if (offset) {
      geometry.attributes.instanceStart.needsUpdate = true;
      geometry.attributes.instanceColorStart.needsUpdate = true;
    }
  }
  function rebuildPaths() {
    fillLines(baseLines, network.edges);
    fillLines(activeLines, activeEdges());
  }
  function activeEdges() {
    if (!activeIds.size) return [];
    return network.edges.filter(edge => activeIds.has(edge.source) && activeIds.has(edge.target));
  }
  function neighborhood(id, extended = false) {
    if (!records.has(id)) return new Set();
    const set = new Set([id, ...adjacency.get(id)]);
    if (extended && records.get(id).type === 'material') {
      for (const company of adjacency.get(id)) {
        if (records.get(company)?.type !== 'company') continue;
        for (const location of adjacency.get(company)) if (records.get(location)?.type === 'location') set.add(location);
      }
    }
    if (extended && records.get(id).type === 'location') {
      for (const company of adjacency.get(id)) for (const material of adjacency.get(company)) if (records.get(material)?.type === 'material') set.add(material);
    }
    return set;
  }
  function updateMarkerColors() {
    markerNodes.forEach((node, index) => {
      const selected = node.id === focusId || node.id === hoverId;
      const color = new THREE.Color(selected ? WHITE : colorFor(node));
      const dim = activeIds.size && !activeIds.has(node.id);
      color.lerp(backgroundColor, dim ? 0.84 : node.type === 'location' ? 0.3 : 0.08);
      markers.setColorAt(index, color);
    });
    if (markers.instanceColor) markers.instanceColor.needsUpdate = true;
    const anchorId = focusId || hoverId;
    const anchor = records.get(anchorId);
    selectedOutline.visible = Boolean(anchor && ['company', 'location'].includes(anchor.type));
    if (selectedOutline.visible) selectedOutline.position.copy(currentPositions.get(anchorId));
  }
  function applyEmphasis() {
    if (destroyed) return;
    activeIds = focusId ? neighborhood(focusId, true) : familyId ?
      new Set(network.nodes.filter(node => node.familyIds?.includes(familyId)).map(node => node.id)) : new Set();
    for (const [id, specimen] of specimens) {
      const opacity = activeIds.size && !activeIds.has(id) ? 0.3 : 1;
      specimen.images.forEach(image => { image.mesh.material.opacity = opacity; });
    }
    baseLines.material.opacity = activeIds.size ? 0.13 : 0.45;
    fillLines(activeLines, activeEdges());
    updateMarkerColors();
    invalidate();
  }

  function project(position, target = new THREE.Vector3()) {
    target.copy(position).project(camera);
    return { x: (target.x + 1) * width / 2, y: (1 - target.y) * height / 2, visible: target.z > -1 && target.z < 1 };
  }
  function getNodePoint(id) {
    if (destroyed || !currentPositions.has(id)) return null;
    const p = project(currentPositions.get(id), clockVector);
    return { x: p.x, y: p.y };
  }
  function updateLabels() {
    const ratio = overviewZoom / camera.zoom;
    screenPoints.clear();
    if (splitLayout) {
      // Only color and emphasis change on selection. No additional labels
      // appear over neighboring targets or push a family name out of place.
      for (const [id, label] of labels) {
        const point = project(currentPositions.get(id), clockVector);
        screenPoints.set(id, point);
        if (label.node.type !== 'family') continue;
        label.el.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;
      }
      return;
    }
    const candidates = [];
    const photoBounds = [];
    for (const mesh of pickableImages) {
      if (!mesh.visible) continue;
      const b = mesh.userData.alphaBounds || { minX: 0, minY: 0, maxX: 1, maxY: 1 };
      const corners = [[b.minX, b.minY], [b.maxX, b.minY], [b.minX, b.maxY], [b.maxX, b.maxY]]
        .map(([x, y]) => project(new THREE.Vector3(x - 0.5, 0.5 - y, 0).applyMatrix4(mesh.matrixWorld)));
      if (!corners.some(p => p.visible)) continue;
      const x = Math.min(...corners.map(p => p.x)), y = Math.min(...corners.map(p => p.y));
      photoBounds.push({ x, y, width: Math.max(...corners.map(p => p.x)) - x, height: Math.max(...corners.map(p => p.y)) - y });
    }
    for (const [id, label] of labels) {
      const { node, el } = label;
      const point = project(currentPositions.get(id), clockVector);
      screenPoints.set(id, point);
      const focused = id === focusId;
      const active = activeIds.has(id);
      const hiddenByFilter = activeIds.size && !active && node.type !== 'family';
      let visible = point.visible && !hiddenByFilter;
      if (node.type === 'material') visible &&= focused || ratio < 0.8 || Boolean(familyId && active) || Boolean(focusId && active);
      if (node.type === 'company' || node.type === 'location') visible &&= focused || ratio < 0.43;
      if (node.type === 'family' && activeIds.size) visible &&= node.id === familyId || [...activeIds].some(key => records.get(key)?.familyIds?.includes(node.id));
      if (!visible || point.x < -90 || point.x > width + 90 || point.y < -30 || point.y > height + 30) { el.style.display = 'none'; continue; }
      let x = point.x, y = point.y;
      if (node.type === 'material') {
        const offset = currentPositions.get(id).clone().add(new THREE.Vector3(0, -(layout.positions[id].height || 176) * specimens.get(id).group.scale.y / 2 - 7, 0));
        y = project(offset).y;
      } else if (node.type !== 'family') { x += 10; y -= 11; }
      const centered = node.type === 'material' || node.type === 'family';
      let left = x - (centered ? label.width / 2 : 0);
      if (node.type === 'company' || node.type === 'location') {
        const photo = photoBounds.find(p => left < p.x + p.width + 5 && left + label.width + 5 > p.x && y < p.y + p.height + 3 && y + label.height + 3 > p.y);
        if (photo) {
          if (!focused) { el.style.display = 'none'; continue; }
          left = photo.x + photo.width + 9;
          if (left + label.width > width - 16) left = photo.x - label.width - 9;
        }
      }
      const priority = focused ? 100 : node.type === 'family' ? 70 : node.type === 'material' ? 60 : active ? 45 : 10;
      candidates.push({ ...label, id, x: left, y, priority, focused });
    }
    candidates.sort((a, b) => b.priority - a.priority || a.id.localeCompare(b.id));
    const placed = [];
    for (const label of candidates) {
      const { el, x, y } = label;
      const box = { x, y, width: label.width, height: label.height };
      const collides = placed.some(p => x < p.x + p.width + 9 && x + box.width + 9 > p.x && y < p.y + p.height + 4 && y + box.height + 4 > p.y);
      if (collides && !label.focused) { el.style.display = 'none'; continue; }
      placed.push(box);
      el.style.display = 'block';
      el.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
      el.style.color = label.focused ? WHITE : label.node.type === 'family' ? colorFor(label.node) : STEEL;
      el.style.fontSize = label.focused ? '18px' : label.node.type === 'company' || label.node.type === 'location' ? '13px' : '16px';
      el.style.zIndex = String(label.priority);
    }
  }

  function overview() {
    const mobile = width < 680;
    const gutter = width <= 900 ? 126 : 82;
    const available = Math.max(180, height - gutter - 58);
    const zoom = mobile ? Math.min(width / 430, available / 885) :
      Math.min((width - 120) / 2180, available / 1270);
    const x = mobile ? layout.positions.copper.x :
      (layout.bounds.minX + layout.bounds.maxX) / 2;
    const y = mobile ? projectedY(layout.positions.copper) : 0;
    return { x, y: y - (gutter - 58) / (2 * zoom), zoom };
  }
  function framedView(id) {
    const base = overview();
    if (!id) return base;
    const positions = layout.positions;
    if (families.has(id)) {
      const members = families.get(id).materialIds.map(key => positions[key]);
      const box = new THREE.Box2();
      for (const p of members) box.expandByPoint(new THREE.Vector2(p.x, projectedY(p)));
      const size = box.getSize(new THREE.Vector2());
      const center = box.getCenter(new THREE.Vector2());
      const zoom = Math.max(base.zoom, Math.min((width - 64) / (size.x + 285),
        (height - 155) / (size.y + 470)));
      return { x: center.x, y: center.y + 30, zoom };
    }
    // Leave room for the pinned record on desktop, without letting a remote
    // shared producer pull the clicked specimen away from the reader.
    const at = positions[id];
    const mobile = width <= 768;
    const zoom = Math.max(base.zoom, Math.min((mobile ? width : width - 475) / 360,
      (height - 152) / 440, 2.4));
    const x = at.x + (mobile ? 0 : 230) / zoom;
    const y = projectedY(at);
    return { x, y, zoom };
  }
  function frameCurrent(animate) {
    if (splitLayout) return;
    userNavigated = false;
    overviewZoom = overview().zoom;
    navigation.moveTo(framedView((frameSelection && focusId) || familyId), animate ? 340 : 0);
  }
  function fitLayers() {
    const origin = container.getBoundingClientRect().top;
    const top = container.parentElement.querySelector('.world-intro').getBoundingClientRect().bottom - origin + 14;
    const bottom = container.parentElement.querySelector('.network-dock').getBoundingClientRect().top - origin - 18;
    splitLayout = fitSeparatedLayout(network, separated, { width, height, top, bottom });
    tiers.forEach((el, i) => {
      el.hidden = false;
      el.style.transform = `translateY(${Math.round(splitLayout.tierY[i] - 12)}px)`;
    });
    const compact = splitLayout.compact || width < 960;
    const titles = { 'motor-drive': 'Motor', 'body-frame': 'Body', electronics: 'Electronics', 'energy-storage': 'Energy' };
    for (const [id, { node, el }] of labels) {
      const family = node.type === 'family';
      el.style.display = family ? 'block' : 'none';
      if (family) {
        el.textContent = compact ? titles[id] || node.label : node.label;
        el.style.color = colorFor(node);
        el.style.fontSize = compact ? '12px' : '16px';
      }
    }
    updatePositions();
  }

  function changeLayers(split) {
    if (Boolean(splitLayout) === split) return;
    pauseHover();
    traceStart = 0;
    traceLines.mesh.visible = false;
    layerSeparation = Number(split);
    navigation.setFixed(split);
    canvas.style.cursor = split ? 'default' : 'grab';
    canvas.setAttribute('aria-label', split ? 'Materials, producers and sites in fixed rows. Select a record to inspect it.' : navigationLabel);
    if (split) fitLayers();
    else {
      splitLayout = null;
      tiers.forEach(el => { el.hidden = true; });
      for (const [id] of families) labels.get(id).el.textContent = records.get(id).label;
      updatePositions();
      if (!userNavigated) frameCurrent(false);
    }
    invalidate();
  }

  function setHover(id) {
    if (destroyed || focusId) return;
    const next = records.has(id) && records.get(id).type !== 'family' ? id : null;
    if (hoverId === next) return;
    hoverId = next;
    // Hover is a preview only. Never reshuffle labels or dim the whole atlas.
    updateMarkerColors();
    invalidate();
  }
  function emitHover(id) {
    if (destroyed || dragging || focusId || geography || navigation.moving || performance.now() < hoverPausedUntil) return;
    const before = hoverId;
    setHover(id);
    const next = hoverId;
    if (before === next) return;
    const point = next && getNodePoint(next);
    onHover(point ? { id: next, ...point } : null);
    canvas.style.cursor = next ? 'pointer' : splitLayout ? 'default' : dragging ? 'grabbing' : 'grab';
  }
  function pauseHover() {
    hoverPausedUntil = performance.now() + 120;
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    if (hoverId) { setHover(null); onHover(null); }
    canvas.style.cursor = splitLayout ? 'default' : dragging ? 'grabbing' : 'grab';
  }
  function pickAt(clientX, clientY, touch = false) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    pointerNDC.set(x / width * 2 - 1, 1 - y / height * 2);
    raycaster.setFromCamera(pointerNDC, camera);
    const images = raycaster.intersectObjects(pickableImages.filter(mesh => mesh.visible), false);
    const photo = images.find(hit => {
      const alpha = hit.object.userData.alphaMask;
      if (!alpha || !hit.uv) return true;
      const x = clamp(Math.floor(hit.uv.x * 64), 0, 63);
      const y = clamp(Math.floor((1 - hit.uv.y) * 64), 0, 63);
      return alpha[y * 64 + x] > 32;
    });
    if (photo) return photo.object.userData.nodeId;
    let best = null;
    for (const node of network.nodes) {
      if (node.type === 'family' || (!splitLayout && node.type === 'material')) continue;
      const point = screenPoints.get(node.id);
      if (!point?.visible) continue;
      const distance = Math.hypot(point.x - x, point.y - y);
      const radius = node.type === 'material' ? Math.max(touch ? 18 : 10, splitLayout.scale * 75) : Math.max(touch ? 20 : 10, camera.zoom * 3);
      if (distance < radius && (!best || distance / radius < best.score)) best = { id: node.id, score: distance / radius };
    }
    return best?.id || null;
  }

  listen(container, 'pointerdown', event => {
    if (event.button !== 0) return;
    dragging = true;
    pauseHover();
  });
  function release() {
    dragging = false;
    canvas.style.cursor = splitLayout ? 'default' : 'grab';
  }
  listen(window, 'pointerup', release);
  listen(window, 'pointercancel', release);
  listen(window, 'blur', release);
  listen(canvas, 'click', event => {
    if (geography || event.defaultPrevented) return;
    const id = pickAt(event.clientX, event.clientY, event.pointerType === 'touch');
    if (id) onSelect(id);
    else onBlank();
  });
  listen(canvas, 'pointermove', event => {
    if (event.pointerType === 'touch' || dragging || focusId || event.buttons) return;
    lastPointer = { x: event.clientX, y: event.clientY };
    if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      if (lastPointer && !dragging) emitHover(pickAt(lastPointer.x, lastPointer.y));
    });
  });
  listen(canvas, 'pointerleave', () => { if (!dragging && !focusId) emitHover(null); lastPointer = null; });
  listen(container, 'keydown', event => {
    if (splitLayout || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === '+' || event.key === '=') navigation.zoomBy(1.25);
    else if (event.key === '-') navigation.zoomBy(.8);
    else if (event.key === 'ArrowLeft') navigation.panBy(-80, 0);
    else if (event.key === 'ArrowRight') navigation.panBy(80, 0);
    else if (event.key === 'ArrowUp') navigation.panBy(0, -80);
    else if (event.key === 'ArrowDown') navigation.panBy(0, 80);
    else return;
    event.preventDefault();
  });

  function beginTrace(id) {
    if (splitLayout || reducedMotion) return;
    tracedEdges = network.edges.filter(edge => edge.source === id || edge.target === id).slice(0, 12);
    traceStart = performance.now();
    invalidate();
  }
  function tick(now) {
    if (destroyed || document.hidden || geography) { frameId = 0; return; }
    const moved = navigation.moving;
    const moving = navigation.update(now);
    let tracing = false;
    if (traceStart) {
      const progress = (now - traceStart) / 1150;
      if (progress < 1) {
        tracing = true;
        traceLines.material.opacity = Math.sin(progress * Math.PI) * 0.9;
        fillLines(traceLines, tracedEdges, progress);
      } else { traceStart = 0; traceLines.mesh.visible = false; needsRender = true; }
    }
    if (needsRender || moved || tracing) {
      needsRender = false;
      camera.updateMatrixWorld(); scene.updateMatrixWorld();
      renderer.render(scene, camera);
      updateLabels();
      frameCount++;
      onCamera();
    }
    frameId = 0;
    if (needsRender || moving || tracing) scheduleFrame();
  }

  function resize() {
    if (destroyed) return;
    const newWidth = Math.max(1, container.clientWidth), newHeight = Math.max(1, container.clientHeight);
    if (newWidth === width && newHeight === height) return;
    width = newWidth; height = newHeight;
    renderer.setSize(width, height, false);
    navigation.resize(width, height);
    overviewZoom = overview().zoom;
    [baseLines, activeLines, traceLines].forEach(batch => batch.material.resolution.set(width, height));
    if (splitLayout && !geography) fitLayers();
    else if (!userNavigated) frameCurrent(false);
    invalidate();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  listen(document, 'visibilitychange', () => {
    if (document.hidden) { if (frameId) cancelAnimationFrame(frameId); frameId = 0; }
    else invalidate();
  });

  updatePositions();
  frameCurrent(false);
  navigation.update(performance.now());
  applyEmphasis();
  canvas.style.cursor = 'grab';

  const loading = [];
  for (const [id, specimen] of specimens) specimen.images.forEach(image => loading.push(loadImage(id, image)));
  await Promise.allSettled(loading);
  if (destroyed) throw new Error('Material world initialization was cancelled.');
  navigation.update(performance.now());
  camera.updateMatrixWorld(); scene.updateMatrixWorld();
  renderer.render(scene, camera);
  updateLabels();
  frameCount++;
  ready = true;
  invalidate();

  function cameraState() {
    return { type: 'material-world', ...navigation.visibleView,
      ratio: splitLayout ? 1 : overviewZoom / camera.zoom, layerSeparation, userNavigated: !splitLayout && userNavigated };
  }
  return {
    setHover,
    setFocus(id, { animate = true, reveal = true } = {}) {
      if (destroyed) return;
      focusId = records.has(id) ? id : null;
      frameSelection = Boolean(focusId && reveal && !splitLayout);
      hoverId = null;
      if (focusId && !splitLayout) {
        if (reveal) frameCurrent(animate);
        if (reveal || camera.zoom > 1) {
          for (const key of neighborhood(focusId)) {
            if (records.get(key)?.type === 'material') requestFullResolution(key);
          }
        }
        beginTrace(focusId);
      }
      applyEmphasis();
    },
    setFamily(id, { animate = true } = {}) {
      if (destroyed) return;
      familyId = families.has(id) ? id : null;
      focusId = hoverId = null;
      frameCurrent(animate);
      applyEmphasis();
    },
    reset({ animate = true } = {}) {
      if (destroyed) return;
      focusId = familyId = hoverId = null;
      userNavigated = false;
      traceStart = 0; traceLines.mesh.visible = false;
      applyEmphasis();
      frameCurrent(animate);
    },
    setLayerSeparation(value) {
      if (destroyed || !Number.isFinite(Number(value))) return;
      changeLayers(Number(value) > 0);
    },
    setGeography(enabled) {
      geography = Boolean(enabled);
      if (geography) pauseHover();
      canvas.style.visibility = geography ? 'hidden' : '';
      labelLayer.style.visibility = geography ? 'hidden' : '';
      if (geography) { if (frameId) cancelAnimationFrame(frameId); frameId = 0; }
      else {
        if (splitLayout) fitLayers();
        invalidate();
      }
    },
    zoomIn() { if (!destroyed) navigation.zoomBy(1.25); },
    zoomOut() { if (!destroyed) navigation.zoomBy(.8); },
    getNodePoint,
    getCameraState: cameraState,
    restoreCamera(state) {
      if (destroyed || state?.type !== 'material-world') return;
      traceStart = 0; tracedEdges = []; traceLines.mesh.visible = false;
      if (!state.layerSeparation) {
        userNavigated = state.userNavigated;
        navigation.moveTo(state);
      }
    },
    getState() {
      return { ready, destroyed, mode: geography ? 'geography' : 'material-world', nodeCount: records.size, edgeCount: network.edges.length,
        focusId, familyId, hoverId, activeIds: [...activeIds], layerSeparation, targetSeparation: layerSeparation,
        loadedMaterials: loadedMaterials.size, totalMaterials: materialIds.length,
        camera: cameraState(), positions: layout.positions, rendering: Boolean(frameId), frameCount,
        assetErrors: [...assetErrors], drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
        detailedLabels: !splitLayout && overviewZoom / camera.zoom < 0.43, atlasAvailable: Boolean(atlas) };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (frameId) cancelAnimationFrame(frameId);
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      frameId = pointerFrame = 0;
      listeners.forEach(remove => remove());
      resizeObserver.disconnect();
      navigation.destroy();
      for (const disposable of disposables) disposable.dispose();
      textureCache.clear();
      renderer.dispose();
      canvas.remove(); labelLayer.remove();
      container.style.position = previousPosition;
    },
  };
}
