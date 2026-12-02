import * as THREE from 'three';
import CameraControls from 'camera-controls';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { buildMaterialWorldLayout, hash } from './supply-world-layout.mjs';

// Three.js, its stock addons and camera-controls are MIT licensed. The scene
// contains no custom shaders. All photographic content comes from the supplied
// licensed specimen manifest; those attribution records remain with the assets.
CameraControls.install({ THREE: {
  Box3: THREE.Box3, MathUtils: THREE.MathUtils, Matrix4: THREE.Matrix4,
  OrthographicCamera: THREE.OrthographicCamera, PerspectiveCamera: THREE.PerspectiveCamera,
  Quaternion: THREE.Quaternion, Raycaster: THREE.Raycaster, Sphere: THREE.Sphere,
  Spherical: THREE.Spherical, Vector2: THREE.Vector2, Vector3: THREE.Vector3, Vector4: THREE.Vector4,
} });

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
  onHover = () => {}, onSelect = () => {}, onCamera = () => {},
  reducedMotion = false, materials = { materials: [] }, atlas = null,
} = {}) {
  if (!container || !network?.nodes?.length) throw new Error('Material world requires a container and a network.');
  const records = new Map(network.nodes.map(node => [node.id, node]));
  const families = new Map(network.groups.map(group => [group.id, group]));
  const assetRecords = new Map((Array.isArray(materials) ? materials : materials?.materials || []).map(material => [material.id, material]));
  const layout = network.worldLayout?.positions ? network.worldLayout : buildMaterialWorldLayout(network);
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
  let familyId = null;
  let hoverId = null;
  let activeIds = new Set();
  let layerSeparation = 0;
  let targetSeparation = 0;
  let layerAnimation = null;
  let frameId = 0;
  let lastFrame = 0;
  let needsRender = true;
  let dragging = false;
  let pointerDown = null;
  let lastPointer = null;
  let hoverTimer = 0;
  let pointerFrame = 0;
  let userNavigated = false;
  let width = Math.max(1, container.clientWidth);
  let height = Math.max(1, container.clientHeight);
  let overviewDistance = 1800;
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
  canvas.setAttribute('aria-label', 'Robotics material world. Drag to move, scroll or pinch to zoom.');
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
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 14000);
  const controls = new CameraControls(camera, canvas);
  controls.smoothTime = reducedMotion ? 0 : 0.25;
  controls.draggingSmoothTime = reducedMotion ? 0 : 0.085;
  controls.restThreshold = 0.015;
  controls.minDistance = 230;
  controls.maxDistance = 5600;
  controls.dollyToCursor = true;
  controls.dollySpeed = 0.8;
  controls.truckSpeed = 1.1;
  controls.minPolarAngle = Math.PI / 2 - 0.2;
  controls.maxPolarAngle = Math.PI / 2 + 0.38;
  controls.minAzimuthAngle = -0.22;
  controls.maxAzimuthAngle = 0.22;
  controls.mouseButtons.left = CameraControls.ACTION.TRUCK;
  controls.mouseButtons.middle = CameraControls.ACTION.DOLLY;
  controls.mouseButtons.right = CameraControls.ACTION.ROTATE;
  controls.touches.one = CameraControls.ACTION.TOUCH_TRUCK;
  controls.touches.two = CameraControls.ACTION.TOUCH_DOLLY_TRUCK;
  controls.touches.three = CameraControls.ACTION.TOUCH_ROTATE;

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

  const edgePoints = new Map();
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
    return { geometry, material, mesh };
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
  function zFor(node) {
    if (node.type === 'material') return 80 + layerSeparation * 230;
    if (node.type === 'family') return 80 + layerSeparation * 230;
    if (node.type === 'location') return -98 - layerSeparation * 180;
    return -12;
  }
  function updatePositions() {
    for (const node of network.nodes) {
      const p = layout.positions[node.id];
      const v = currentPositions.get(node.id) || new THREE.Vector3();
      v.set(p.x, p.y, zFor(node));
      currentPositions.set(node.id, v);
      const specimen = specimens.get(node.id);
      if (specimen) specimen.group.position.copy(v);
    }
    markerNodes.forEach((node, index) => {
      const pos = currentPositions.get(node.id);
      quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), node.type === 'location' ? Math.PI / 4 : 0);
      const size = node.id === focusId || node.id === hoverId ? 8 : node.type === 'location' ? 4.4 : 5.8;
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
    listen(el, 'pointerenter', () => { if (!focusId && !dragging) emitHover(node.id); });
    listen(el, 'pointerleave', () => { if (!focusId && !dragging) queueHover(null); });
    listen(el, 'focus', () => { if (!focusId) emitHover(node.id); });
    listen(el, 'blur', () => { if (!focusId) queueHover(null); });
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

  function curveFor(edge) {
    const from = currentPositions.get(edge.source).clone();
    const to = currentPositions.get(edge.target).clone();
    const fromNode = records.get(edge.source);
    const toNode = records.get(edge.target);
    const direction = to.clone().sub(from);
    const flatDistance = Math.hypot(direction.x, direction.y) || 1;
    const ux = direction.x / flatDistance;
    const uy = direction.y / flatDistance;
    // Connections reach the real image's shoulder, without crossing its face.
    if (fromNode.type === 'material') { from.x += ux * 52; from.y += uy * 52; }
    if (toNode.type === 'material') { to.x -= ux * 54; to.y -= uy * 54; }
    const bend = ((hash(edge.id || `${edge.source}:${edge.target}`) % 9) - 4) * 4.2;
    const d = to.clone().sub(from);
    const c1 = from.clone().addScaledVector(d, 0.34);
    const c2 = from.clone().addScaledVector(d, 0.7);
    c1.x -= uy * bend; c1.y += ux * bend;
    c2.x += uy * bend; c2.y -= ux * bend;
    if (edge.type === 'company-location') { c1.z = from.z; c2.z = to.z; }
    return new THREE.CubicBezierCurve3(from, c1, c2, to).getPoints(PLANE_SEGMENTS);
  }
  function fillLines(batch, edges, trace = null) {
    const positions = [], colors = [];
    for (const edge of edges) {
      const points = edgePoints.get(edge.id);
      if (!points) continue;
      const color = new THREE.Color(edge.familyIds?.length === 1 ? families.get(edge.familyIds[0])?.color || NEUTRAL : NEUTRAL);
      if (trace !== null) color.lerp(new THREE.Color(WHITE), 0.68);
      for (let i = 0; i < points.length - 1; i++) {
        if (trace !== null && Math.abs(i / (points.length - 1) - trace) > 0.07) continue;
        const a = points[i], b = points[i + 1];
        positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
      }
    }
    batch.mesh.visible = positions.length > 0;
    if (positions.length) { batch.geometry.setPositions(positions); batch.geometry.setColors(colors); }
  }
  function rebuildPaths() {
    network.edges.forEach(edge => edgePoints.set(edge.id, curveFor(edge)));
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
    activeIds = focusId ? neighborhood(focusId, true) : hoverId ? neighborhood(hoverId) : familyId ?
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
    const ratio = controls.distance / overviewDistance;
    screenPoints.clear();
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
      const focused = id === focusId || id === hoverId;
      const active = activeIds.has(id);
      const hiddenByFilter = activeIds.size && !active && node.type !== 'family';
      let visible = point.visible && !hiddenByFilter;
      if (node.type === 'material') visible &&= focused || ratio < 0.8 || Boolean(familyId && active) || Boolean(focusId && active);
      if (node.type === 'company' || node.type === 'location') visible &&= focused || Boolean(focusId && active) || ratio < 0.43;
      if (node.type === 'family' && activeIds.size) visible &&= node.id === familyId || [...activeIds].some(key => records.get(key)?.familyIds?.includes(node.id));
      if (!visible || point.x < -90 || point.x > width + 90 || point.y < -30 || point.y > height + 30) { el.style.display = 'none'; continue; }
      let x = point.x, y = point.y;
      if (node.type === 'material') {
        const offset = currentPositions.get(id).clone().add(new THREE.Vector3(0, -(layout.positions[id].height || 176) / 2 - 7, 0));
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

  function frameNodes(ids, animate = true, isOverview = false) {
    const box = new THREE.Box3();
    for (const id of ids) {
      if (!records.has(id)) continue;
      const p = currentPositions.get(id);
      const source = layout.positions[id];
      const radius = records.get(id).type === 'material' ? (source.width || 176) / 2 : 18;
      box.expandByPoint(new THREE.Vector3(p.x - radius, p.y - radius, p.z));
      box.expandByPoint(new THREE.Vector3(p.x + radius, p.y + radius, p.z));
    }
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const padding = isOverview ? 115 : 115;
    const distance = clamp(controls.getDistanceToFitBox(Math.max(size.x, 340) + padding,
      Math.max(size.y, 260) + padding, size.z + 45), 420, 5400);
    const tilt = 0.17 + layerSeparation * 0.17;
    controls.setLookAt(center.x, center.y - distance * tilt, center.z + distance * Math.sqrt(1 - tilt * tilt),
      center.x, center.y, center.z, Boolean(animate && !reducedMotion));
    if (isOverview) overviewDistance = distance;
    invalidate();
  }
  function overviewIds() {
    if (width < 680) {
      // A useful first touch target, not a miniature of the complete continent.
      return ['copper'];
    }
    return network.nodes.map(node => node.id);
  }
  function focusCameraIds(id) {
    const node = records.get(id);
    if (!node) return overviewIds();
    if (node.type === 'family') return network.nodes.filter(n => n.type === 'material' && n.familyIds?.includes(id)).map(n => n.id);
    if (node.type === 'material') return [id, ...adjacency.get(id)].filter(key => records.get(key)?.type !== 'family');
    return [...neighborhood(id, true)].filter(key => records.get(key)?.type !== 'family');
  }
  function layerCameraIds() {
    if (focusId) return [...neighborhood(focusId, true)].filter(id => records.get(id)?.type !== 'family');
    return familyId ? focusCameraIds(familyId) : overviewIds();
  }

  function setHover(id) {
    if (destroyed || focusId) return;
    const next = records.has(id) ? id : null;
    if (hoverId === next) return;
    hoverId = next;
    applyEmphasis();
  }
  function emitHover(id) {
    clearTimeout(hoverTimer); hoverTimer = 0;
    if (destroyed || dragging || focusId || geography) return;
    const next = records.has(id) ? id : null;
    const changed = hoverId !== next;
    setHover(next);
    if (!changed && next) return;
    const point = next && getNodePoint(next);
    onHover(point ? { id: next, ...point } : null);
    canvas.style.cursor = next ? 'pointer' : dragging ? 'grabbing' : 'grab';
  }
  function queueHover(id) {
    clearTimeout(hoverTimer);
    if (id === hoverId) return;
    hoverTimer = setTimeout(() => emitHover(id), id ? 95 : 165);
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
    let best = photo ? { id: photo.object.userData.nodeId, score: 0.9 } : null;
    for (const node of network.nodes) {
      if (node.type === 'family' || node.type === 'material') continue;
      const point = screenPoints.get(node.id);
      if (!point?.visible) continue;
      if (photo && photo.distance < camera.position.distanceTo(currentPositions.get(node.id)) - 2) continue;
      const distance = Math.hypot(point.x - x, point.y - y);
      const radius = touch ? 20 : node.id === focusId ? 13 : 10;
      if (distance < radius && (!best || distance / radius < best.score)) best = { id: node.id, score: distance / radius };
    }
    return best?.id || null;
  }

  listen(canvas, 'pointerdown', event => {
    clearTimeout(hoverTimer);
    pointerDown = { x: event.clientX, y: event.clientY, time: performance.now(), pointerId: event.pointerId };
    dragging = false;
  });
  listen(canvas, 'pointermove', event => {
    lastPointer = { x: event.clientX, y: event.clientY };
    if (pointerDown && Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 5) {
      if (!dragging) { dragging = true; userNavigated = true; clearTimeout(hoverTimer); setHover(null); onHover(null); }
      canvas.style.cursor = 'grabbing';
      return;
    }
    if (event.pointerType === 'touch' || focusId || pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => { pointerFrame = 0; if (lastPointer && !dragging) queueHover(pickAt(lastPointer.x, lastPointer.y)); });
  });
  listen(window, 'pointerup', event => {
    if (!pointerDown || event.pointerId !== pointerDown.pointerId) return;
    const click = !dragging && Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) <= 7;
    pointerDown = null; dragging = false; canvas.style.cursor = 'grab';
    if (click && !geography) {
      const id = pickAt(event.clientX, event.clientY, event.pointerType === 'touch');
      if (id) onSelect(id);
    }
  });
  listen(canvas, 'pointerleave', () => { if (!pointerDown && !focusId) queueHover(null); lastPointer = null; });
  listen(canvas, 'pointercancel', () => { pointerDown = null; dragging = false; });
  listen(canvas, 'wheel', () => { userNavigated = true; clearTimeout(hoverTimer); if (!focusId) { setHover(null); onHover(null); } }, { passive: true });
  listen(canvas, 'keydown', event => {
    const step = controls.distance * 0.08;
    if (event.key === '+' || event.key === '=') controls.dolly(controls.distance * 0.25, !reducedMotion);
    else if (event.key === '-') controls.dolly(-controls.distance * 0.3, !reducedMotion);
    else if (event.key === 'ArrowLeft') controls.truck(-step, 0, !reducedMotion);
    else if (event.key === 'ArrowRight') controls.truck(step, 0, !reducedMotion);
    else if (event.key === 'ArrowUp') controls.truck(0, step, !reducedMotion);
    else if (event.key === 'ArrowDown') controls.truck(0, -step, !reducedMotion);
    else return;
    event.preventDefault(); userNavigated = true; invalidate();
  });
  const wake = () => invalidate();
  controls.addEventListener('wake', wake);
  controls.addEventListener('control', wake);
  controls.addEventListener('transitionstart', wake);

  function beginTrace(id) {
    if (reducedMotion) return;
    tracedEdges = network.edges.filter(edge => edge.source === id || edge.target === id).slice(0, 12);
    traceStart = performance.now();
    invalidate();
  }
  function tick(now) {
    // Keep this frame's handle occupied while updating. Controls can emit wake
    // and layer framing can invalidate synchronously; neither may queue a second
    // render loop while this callback is already responsible for the next frame.
    if (destroyed || document.hidden || geography) { frameId = 0; lastFrame = 0; return; }
    const delta = lastFrame ? Math.min(0.06, (now - lastFrame) / 1000) : 1 / 60;
    lastFrame = now;
    const moved = controls.update(delta);
    let layersMoving = false;
    if (layerAnimation) {
      const t = clamp((now - layerAnimation.start) / 680, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      layerSeparation = layerAnimation.from + (layerAnimation.to - layerAnimation.from) * eased;
      updatePositions();
      frameNodes(layerCameraIds(), false);
      layersMoving = t < 1;
      if (!layersMoving) layerAnimation = null;
    }
    let tracing = false;
    if (traceStart) {
      const progress = (now - traceStart) / 1150;
      if (progress < 1) {
        tracing = true;
        traceLines.material.opacity = Math.sin(progress * Math.PI) * 0.9;
        fillLines(traceLines, tracedEdges, progress);
      } else { traceStart = 0; traceLines.mesh.visible = false; needsRender = true; }
    }
    if (needsRender || moved || layersMoving || tracing) {
      needsRender = false;
      camera.updateMatrixWorld(); scene.updateMatrixWorld();
      renderer.render(scene, camera);
      updateLabels();
      frameCount++;
      onCamera();
    }
    frameId = 0;
    // update() reports actual camera work. controls.active is a rest-event latch:
    // an immediate camera restore can wake and sleep without emitting rest.
    if (needsRender || moved || layersMoving || tracing) scheduleFrame();
    else lastFrame = 0;
  }

  function resize() {
    if (destroyed) return;
    const newWidth = Math.max(1, container.clientWidth), newHeight = Math.max(1, container.clientHeight);
    if (newWidth === width && newHeight === height) return;
    width = newWidth; height = newHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    [baseLines, activeLines, traceLines].forEach(batch => batch.material.resolution.set(width, height));
    if (!userNavigated && !focusId && !familyId) frameNodes(overviewIds(), false, true);
    invalidate();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  listen(document, 'visibilitychange', () => {
    if (document.hidden) { if (frameId) cancelAnimationFrame(frameId); frameId = 0; lastFrame = 0; }
    else invalidate();
  });

  updatePositions();
  controls.setLookAt(0, -300, 1800, 0, 0, 0, false);
  frameNodes(overviewIds(), false, true);
  controls.update(1);
  camera.updateMatrixWorld();
  applyEmphasis();
  canvas.style.cursor = 'grab';

  const loading = [];
  for (const [id, specimen] of specimens) specimen.images.forEach(image => loading.push(loadImage(id, image)));
  await Promise.allSettled(loading);
  if (destroyed) throw new Error('Material world initialization was cancelled.');
  controls.update(1);
  camera.updateMatrixWorld(); scene.updateMatrixWorld();
  renderer.render(scene, camera);
  updateLabels();
  frameCount++;
  ready = true;
  invalidate();

  function cameraState() {
    const target = controls.getTarget(new THREE.Vector3());
    const position = controls.getPosition(new THREE.Vector3());
    return { type: 'material-world', x: target.x, y: target.y, ratio: controls.distance / overviewDistance,
      position: position.toArray(), target: target.toArray(), layerSeparation, serialized: controls.toJSON() };
  }
  return {
    setHover,
    setFocus(id, { animate = true } = {}) {
      if (destroyed) return;
      clearTimeout(hoverTimer);
      focusId = records.has(id) ? id : null;
      hoverId = null;
      if (focusId) {
        frameNodes(focusCameraIds(focusId), animate);
        for (const key of neighborhood(focusId)) if (records.get(key)?.type === 'material') requestFullResolution(key);
        if (records.get(focusId)?.type === 'material') requestFullResolution(focusId);
        beginTrace(focusId);
      }
      applyEmphasis();
    },
    setFamily(id, { animate = true } = {}) {
      if (destroyed) return;
      familyId = families.has(id) ? id : null;
      focusId = hoverId = null;
      frameNodes(familyId ? focusCameraIds(familyId) : overviewIds(), animate, !familyId);
      applyEmphasis();
    },
    reset({ animate = true } = {}) {
      if (destroyed) return;
      focusId = familyId = hoverId = null;
      userNavigated = false;
      traceStart = 0; traceLines.mesh.visible = false;
      applyEmphasis();
      frameNodes(overviewIds(), animate, true);
    },
    setLayerSeparation(value, { animate = false } = {}) {
      if (destroyed || !Number.isFinite(Number(value))) return;
      targetSeparation = clamp(Number(value), 0, 1);
      if (animate && !reducedMotion) layerAnimation = { start: performance.now(), from: layerSeparation, to: targetSeparation };
      else {
        layerAnimation = null; layerSeparation = targetSeparation; updatePositions();
        frameNodes(layerCameraIds(), false);
      }
      invalidate();
    },
    setGeography(enabled) {
      geography = Boolean(enabled);
      controls.enabled = !geography;
      canvas.style.visibility = geography ? 'hidden' : '';
      labelLayer.style.visibility = geography ? 'hidden' : '';
      if (geography) { if (frameId) cancelAnimationFrame(frameId); frameId = 0; lastFrame = 0; clearTimeout(hoverTimer); }
      else invalidate();
    },
    zoomIn() { if (!destroyed) { controls.dolly(controls.distance * 0.27, !reducedMotion); userNavigated = true; invalidate(); } },
    zoomOut() { if (!destroyed) { controls.dolly(-controls.distance * 0.36, !reducedMotion); userNavigated = true; invalidate(); } },
    getNodePoint,
    getCameraState: cameraState,
    restoreCamera(state) {
      if (destroyed || state?.type !== 'material-world' || typeof state.serialized !== 'string') return;
      try {
        const parsed = JSON.parse(state.serialized);
        if (!parsed || !Array.isArray(parsed.position) || !parsed.position.every(Number.isFinite)) return;
        controls.fromJSON(state.serialized, false);
        layerAnimation = null;
        traceStart = 0; tracedEdges = []; traceLines.mesh.visible = false;
        if (Number.isFinite(state.layerSeparation)) { layerSeparation = targetSeparation = clamp(state.layerSeparation, 0, 1); updatePositions(); }
        invalidate();
      } catch { /* Ignore incompatible states saved by an older renderer. */ }
    },
    getState() {
      return { ready, destroyed, mode: geography ? 'geography' : 'material-world', nodeCount: records.size, edgeCount: network.edges.length,
        focusId, familyId, hoverId, activeIds: [...activeIds], layerSeparation, targetSeparation,
        loadedMaterials: loadedMaterials.size, totalMaterials: materialIds.length,
        camera: cameraState(), positions: layout.positions, rendering: Boolean(frameId), frameCount,
        assetErrors: [...assetErrors], drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
        detailedLabels: controls.distance / overviewDistance < 0.43, atlasAvailable: Boolean(atlas) };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (frameId) cancelAnimationFrame(frameId);
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      clearTimeout(hoverTimer);
      frameId = pointerFrame = 0;
      listeners.forEach(remove => remove());
      resizeObserver.disconnect();
      controls.removeEventListener('wake', wake);
      controls.removeEventListener('control', wake);
      controls.removeEventListener('transitionstart', wake);
      controls.stop(); controls.dispose();
      for (const disposable of disposables) disposable.dispose();
      textureCache.clear();
      renderer.dispose();
      canvas.remove(); labelLayer.remove();
      container.style.position = previousPosition;
    },
  };
}
