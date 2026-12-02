import Graph from 'graphology';
import Sigma from 'sigma';
import { layerPlain, pathCurvedS, sdfCircle, sdfSquare } from 'sigma/rendering';
import { layerBorder } from '@sigma/node-border';
import { getCameraStateToFitViewportToNodes } from '@sigma/utils';
import { bindWebGLLayer, createContoursProgram } from '@sigma/layer-webgl';

const INK = '#C7CDD0';
const BRIGHT = '#F4F6F7';
const NEUTRAL = '#89969E';
const PAPER = '#080A0B';
const SIZE = { family: 6, material: 7, company: 4.5, location: 3.8 };
const FAMILY_LABEL_POSITION = { 'motor-drive': 'left', 'energy-storage': 'right', electronics: 'below', 'body-frame': 'above' };

/**
 * The scene uses only Sigma's supplied shapes, S curves and contour program.
 * Coordinates are built ahead of time; interaction never reruns the layout.
 */
export function createSupplyNetwork(container, manifest, {
  onHover = () => {},
  onSelect = () => {},
  onCamera = () => {},
  reducedMotion = false,
} = {}) {
  if (!container || !manifest?.nodes?.length) throw new Error('A network container and records are required.');

  const graph = new Graph({ type: 'directed', multi: true, allowSelfLoops: false });
  const records = new Map(manifest.nodes.map(node => [node.id, node]));
  const families = new Map(manifest.groups.map(group => [group.id, group]));
  const familyColor = ids => ids?.length === 1 ? (families.get(ids[0])?.color || NEUTRAL) : NEUTRAL;
  const pending = new Set();
  const layerCleanup = [];
  let destroyed = false;
  let focusId = null;
  let familyId = null;
  let hoverId = null;
  let activeIds = new Set();
  let detailedLabels = false;
  let materialLabels = false;
  let resizeFrame = 0;
  let renderer;

  manifest.nodes.forEach(node => {
    const categoryColor = familyColor(node.familyIds);
    graph.addNode(node.id, {
      ...node,
      // D3/ELK use screen-style y; Sigma's graph axes point upward.
      y: -node.y,
      size: SIZE[node.type] || SIZE.company,
      shape: node.type === 'location' || node.type === 'company' ? 'square' : 'circle',
      color: node.type === 'family' || node.type === 'material' ? categoryColor : NEUTRAL,
      focusColor: categoryColor,
      labelPosition: node.type === 'family' ? FAMILY_LABEL_POSITION[node.id] || 'above' : node.type === 'material' ? 'above' : 'right',
      labelPriority: node.type === 'family' ? 4 : node.type === 'material' ? 3 : 1,
    });
  });
  manifest.edges.forEach((edge, index) => {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target)) {
      throw new Error(`Network relationship has an unknown endpoint: ${edge.id || index}`);
    }
    graph.addDirectedEdgeWithKey(edge.id || `edge-${index}`, edge.source, edge.target, {
      ...edge,
      color: familyColor(edge.familyIds),
      size: edge.type === 'category-material' ? 1.3 : 1,
    });
  });

  try {
    renderer = new Sigma(graph, container, {
      customNodeState: { isDimmed: false, isActive: false, isFocused: false, showLabel: false, isEntering: false },
      customEdgeState: { isDimmed: false, isActive: false, isEntering: false },
      primitives: {
        depthLayers: ['regions', 'edges', 'nodes', 'topEdges', 'topNodes'],
        nodes: {
          shapes: [sdfCircle(), sdfSquare()],
          layers: [layerBorder({ borders: [
            { size: 0.75, color: PAPER, mode: 'pixels' },
            { fill: true, color: { attribute: 'color' } },
          ] })],
        },
        edges: {
          paths: [pathCurvedS({ orientation: 'horizontal' })],
          layers: [layerPlain()],
        },
      },
      styles: {
        nodes: [
          {
            size: { attribute: 'size' }, shape: { attribute: 'shape' },
            color: { attribute: 'color' }, opacity: 0.82,
            label: { attribute: 'label' }, labelSize: 16,
            labelFont: '"General Sans", sans-serif', labelColor: INK,
            labelPosition: { attribute: 'labelPosition' },
            labelVisibility: 'hidden', labelBackgroundColor: '#080A0BE6',
            labelBackgroundPadding: 3, cursor: 'pointer', labelCursor: 'pointer',
            zIndex: { attribute: 'labelPriority' },
          },
          { whenState: 'showLabel', then: { labelVisibility: 'auto' } },
          { whenData: { type: 'family' }, then: { labelVisibility: 'visible' } },
          { whenState: 'isEntering', then: { opacity: 0.42 } },
          { whenState: 'isDimmed', then: { opacity: 0.17, labelVisibility: 'hidden' } },
          { whenState: 'isActive', then: { color: { attribute: 'focusColor' }, opacity: 1, depth: 'topNodes' } },
          { whenState: 'isFocused', then: { color: BRIGHT, opacity: 1, size: 12, labelColor: BRIGHT, labelVisibility: 'visible', depth: 'topNodes', labelDepth: 'topNodes', zIndex: 20 } },
          { whenState: 'isHovered', then: { color: BRIGHT, opacity: 1, labelColor: BRIGHT, labelVisibility: 'visible', depth: 'topNodes', labelDepth: 'topNodes', zIndex: 30 } },
        ],
        edges: [
          { path: 'curvedS', color: { attribute: 'color' }, size: { attribute: 'size' }, opacity: 0.62, depth: 'edges' },
          { whenState: 'isEntering', then: { opacity: 0.22 } },
          { whenState: 'isDimmed', then: { opacity: 0.055 } },
          { whenState: 'isActive', then: { opacity: 0.92, size: 2.1, depth: 'topEdges' } },
        ],
      },
      settings: {
        renderLabels: true, renderEdgeLabels: false,
        hideEdgesOnMove: false, hideLabelsOnMove: false,
        nodeLabelEvents: 'extend', enableEdgeEvents: false,
        itemSizesReference: 'screen', zoomToSizeRatioFunction: () => 1,
        autoRescale: 'once', autoRescaleContent: 'positions',
        stagePadding: container.clientWidth < 680 ? 28 : 64,
        minCameraRatio: 0.075, maxCameraRatio: 2.2,
        enableCameraRotation: false, enableCameraMouseRotation: false,
        enableNodeDrag: false, nodePickingPadding: 6,
        labelDensity: container.clientWidth < 680 ? 0.025 : 0.3,
        labelGridCellSize: 150, labelRenderedSizeThreshold: 0,
        cameraPanBoundaries: { tolerance: 180 },
        gestureTarget: 'graph', zoomDuration: reducedMotion ? 0 : 220,
        doubleClickZoomingDuration: reducedMotion ? 0 : 250,
        inertiaDuration: reducedMotion ? 0 : 180,
      },
    });
  } catch (error) {
    renderer?.kill();
    container.replaceChildren();
    throw error;
  }

  const camera = renderer.getCamera();
  function overviewCamera() {
    const ids = container.clientWidth < 680
      ? manifest.nodes.filter(node => node.type === 'company').map(node => node.id)
      : graph.nodes();
    const target = getCameraStateToFitViewportToNodes(renderer, ids);
    target.ratio = container.clientWidth < 680 ? target.ratio * 1.24 : 1.12;
    return target;
  }
  let initialCamera = overviewCamera();
  camera.setState(initialCamera);
  detailedLabels = camera.ratio < 0.56;
  materialLabels = camera.ratio < 0.9;

  function later(callback, delay) {
    const timer = setTimeout(() => {
      pending.delete(timer);
      if (!destroyed) callback();
    }, delay);
    pending.add(timer);
    return timer;
  }

  function neighborhood(id, extended = false) {
    if (!id || !graph.hasNode(id)) return new Set();
    const result = new Set([id, ...graph.neighbors(id)]);
    if (extended && records.get(id).type === 'material') {
      graph.outNeighbors(id).forEach(company => {
        if (records.get(company)?.type === 'company') graph.outNeighbors(company).forEach(location => result.add(location));
      });
    } else if (extended && records.get(id).type === 'location') {
      graph.inNeighbors(id).forEach(company => graph.inNeighbors(company).forEach(material => result.add(material)));
    }
    return result;
  }

  function groupNodes(id) {
    return new Set(manifest.nodes.filter(node => node.familyIds?.includes(id)).map(node => node.id));
  }

  function applyEmphasis() {
    if (destroyed) return;
    activeIds = hoverId ? neighborhood(hoverId) : focusId ? neighborhood(focusId, true) : familyId ? groupNodes(familyId) : new Set();
    const hasActive = activeIds.size > 0;
    graph.forEachNode((id, node) => {
      renderer.setNodeState(id, {
        isDimmed: hasActive && !activeIds.has(id),
        isActive: activeIds.has(id),
        isFocused: id === focusId,
        showLabel: node.type === 'family' || (node.type === 'material' && materialLabels) || detailedLabels,
      });
    });
    graph.forEachEdge((id, edge, source, target) => {
      const active = hasActive && activeIds.has(source) && activeIds.has(target);
      renderer.setEdgeState(id, { isActive: active, isDimmed: hasActive && !active });
    });
    renderer.scheduleRefresh({ skipIndexation: true });
  }

  function getNodePoint(id) {
    if (destroyed || !graph.hasNode(id)) return null;
    const { x, y } = graph.getNodeAttributes(id);
    return renderer.graphToViewport({ x, y });
  }

  function moveTo(ids, animate = true) {
    if (destroyed || !ids.length) return;
    // State updates briefly leave raw coordinates in Sigma's display cache.
    // Finish that processing before its camera utility reads normalized points.
    renderer.refresh();
    const target = getCameraStateToFitViewportToNodes(renderer, ids);
    // Leave breathing room and avoid a huge zoom when a record has no neighbors.
    target.ratio = Math.min(1.12, Math.max(0.18, target.ratio * 1.28));
    if (animate && !reducedMotion) camera.animate(target, { duration: 500, easing: 'quadraticInOut' });
    else camera.setState(target);
  }

  function focusCameraNodes(id) {
    const node = records.get(id);
    const adjacent = graph.neighbors(id);
    if (node.type === 'material') return [id, ...adjacent.filter(key => records.get(key).type === 'company')];
    if (node.type === 'company') {
      const sites = adjacent.filter(key => records.get(key).type === 'location');
      return [id, ...(sites.length ? sites : adjacent.filter(key => records.get(key).type === 'material'))];
    }
    if (node.type === 'location') return [id, ...adjacent];
    return [...groupNodes(id)].filter(key => records.get(key).type !== 'location');
  }

  function setHover(id) {
    const next = id && graph.hasNode(id) ? id : null;
    if (hoverId === next || destroyed) return;
    hoverId = next;
    applyEmphasis();
  }

  function handleEnter({ node }) {
    if (focusId) return;
    setHover(node);
    const point = getNodePoint(node);
    if (point) onHover({ id: node, ...point });
  }

  function handleLeave() {
    if (focusId) return;
    setHover(null);
    onHover(null);
  }

  renderer.on('enterNode', handleEnter);
  renderer.on('leaveNode', handleLeave);
  renderer.on('clickNode', ({ node }) => onSelect(node));
  renderer.on('afterRender', () => { if (!destroyed) onCamera(); });
  renderer.on('resize', () => {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0;
      if (destroyed) return;
      const padding = container.clientWidth < 680 ? 28 : 64;
      if (renderer.getSetting('stagePadding') !== padding) renderer.setSetting('stagePadding', padding);
      renderer.setSetting('labelDensity', container.clientWidth < 680 ? 0.025 : 0.3);
      renderer.refresh();
      initialCamera = overviewCamera();
      if (!focusId && !familyId) camera.setState(initialCamera);
    });
  });
  camera.on('updated', () => {
    const shouldShow = camera.ratio < 0.56;
    const shouldShowMaterials = camera.ratio < 0.9;
    if (shouldShow !== detailedLabels || shouldShowMaterials !== materialLabels) {
      detailedLabels = shouldShow;
      materialLabels = shouldShowMaterials;
      applyEmphasis();
    }
  });

  // Sigma's provided group-contour layers share the renderer's WebGL context.
  // Membership regions never encode production quantities or missing records.
  for (const group of manifest.groups) {
    const members = manifest.nodes.filter(node => node.type !== 'family' && node.familyIds?.length === 1 && node.familyIds[0] === group.id).map(node => node.id);
    if (!members.length) continue;
    try {
      layerCleanup.push(bindWebGLLayer('regions', renderer, createContoursProgram(members, {
        radius: 23, feather: 1.2,
        zoomToRadiusRatioFunction: () => 1,
        levels: [{ color: `${group.color}0D`, threshold: 0.5 }],
        border: { color: `${group.color}20`, thickness: 0.65 },
      }), `family-${group.id}`));
    } catch {
      // A decorative membership layer must not prevent record inspection.
    }
  }

  applyEmphasis();
  renderer.refresh();
  if (!reducedMotion) {
    const stages = ['family', 'material', 'company', 'location'];
    graph.forEachNode(id => renderer.setNodeState(id, { isEntering: true }));
    graph.forEachEdge(id => renderer.setEdgeState(id, { isEntering: true }));
    stages.forEach((stage, index) => later(() => {
      graph.forEachNode((id, node) => { if (node.type === stage) renderer.setNodeState(id, { isEntering: false }); });
      graph.forEachEdge((id, _edge, _source, target) => { if (records.get(target)?.type === stage) renderer.setEdgeState(id, { isEntering: false }); });
      renderer.scheduleRefresh({ skipIndexation: true });
    }, 80 + index * 100));
  }

  return {
    setFocus(id, { animate = true } = {}) {
      if (destroyed) return;
      focusId = id && graph.hasNode(id) ? id : null;
      hoverId = null;
      if (focusId) moveTo(focusCameraNodes(focusId), animate);
      applyEmphasis();
    },
    setFamily(id, { animate = true } = {}) {
      if (destroyed) return;
      familyId = families.has(id) ? id : null;
      focusId = null;
      hoverId = null;
      if (familyId) moveTo([...groupNodes(familyId)].filter(key => records.get(key).type !== 'location'), animate);
      else if (animate && !reducedMotion) camera.animate(initialCamera, { duration: 500, easing: 'quadraticInOut' });
      else camera.setState(initialCamera);
      applyEmphasis();
    },
    setHover,
    reset({ animate = true } = {}) {
      if (destroyed) return;
      focusId = familyId = hoverId = null;
      applyEmphasis();
      if (animate && !reducedMotion) camera.animate(initialCamera, { duration: 500, easing: 'quadraticInOut' });
      else camera.setState(initialCamera);
    },
    zoomIn() { if (!destroyed) camera.zoomIn({ factor: 1.45, duration: reducedMotion ? 0 : 220 }); },
    zoomOut() { if (!destroyed) camera.zoomOut({ factor: 1.45, duration: reducedMotion ? 0 : 220 }); },
    getNodePoint,
    getCameraState() { return { ...camera.getState() }; },
    restoreCamera(state) {
      if (!destroyed && state && [state.x, state.y, state.ratio].every(Number.isFinite)) {
        camera.setState({ ...state, angle: 0 });
      }
    },
    getState() {
      return {
        nodeCount: graph.order, edgeCount: graph.size,
        focusId, familyId, hoverId, activeIds: [...activeIds],
        camera: { ...camera.getState() }, detailedLabels,
        positions: Object.fromEntries(manifest.nodes.map(node => [node.id, { x: node.x, y: node.y }])),
        destroyed,
      };
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      pending.forEach(clearTimeout);
      pending.clear();
      layerCleanup.forEach(cleanup => cleanup());
      camera.cancelAnimation();
      renderer.kill();
    },
  };
}
