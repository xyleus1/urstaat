import { select } from 'd3-selection';
import { sankey, sankeyLinkHorizontal } from 'd3-sankey';
import './supply-sankey.css';

// Geometry comes from d3-sankey. Every edge has the same relationship weight;
// production values belong to the existing company record, never to these ribbons.
const COLORS = {
  'motor-drive': '#4cc9f0',
  'energy-storage': '#ff6b6b',
  electronics: '#e9c46a',
  'body-frame': '#b5838d',
};
const COLUMN = 336;
const INSET = 24;
const NODE_WIDTH = 7;
const LABEL_WIDTH = 296;
const FONT_SIZE = 13;
const LINE_HEIGHT = 16;
const HEADER_HEIGHT = 44;
let instanceId = 0;

const endpoint = value => typeof value === 'object' ? value.id : value;
const normalized = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
const familyIds = record => record.familyIds || (record.group ? [record.group] : []);
const label = node => node.label || node.name || node.id;
const familyColor = record => COLORS[familyIds(record)[0]] || '#b8c4c9';
const isCandidate = record => record.candidate || record.type === 'candidate';
const isSoftware = record => record.software || record.type === 'software';

/**
 * An independently scrollable, lazy-loaded D3 Sankey surface.
 * All coordinates returned by getNodePoint are relative to `container`.
 */
export function createSupplySankey(container, data, options = {}) {
  if (!container || !Array.isArray(data?.nodes) || !Array.isArray(data?.links)) {
    throw new TypeError('A container and a supply-chain graph are required.');
  }

  const uid = `supply-sankey-${++instanceId}`;
  const reduceMotion = options.reducedMotion ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stages = (data.stages || [...new Set(data.nodes.map(node => node.stage))].sort((a, b) => a - b).map(id => ({ id, label: String(id) })))
    .map((stage, index) => ({ ...stage, column: index }));
  const stageIndex = new Map(stages.map(stage => [stage.id, stage.column]));
  const aliases = data.aliases || {};
  const colorOrder = Object.keys(COLORS);
  const state = {
    selectedId: null, selectedLinkId: null, hoveredId: null, familyId: null,
    query: '', includeSoftware: false, includeCandidates: false,
    zoom: 1, width: stages.length * COLUMN + INSET * 2,
    height: 760, ready: false, dragging: false,
  };
  let graph = { nodes: [], links: [] };
  let nodesById = new Map();
  let incoming = new Map();
  let outgoing = new Map();
  let focusId = null;
  let searchMatches = new Set();
  let highlightNodes = new Set();
  let highlightLinks = new Set();
  let raf = 0;
  let announceTimer = 0;
  let drag = null;
  let destroyed = false;

  const root = select(container).classed('supply-sankey', true);
  root.attr('data-sankey-ready', 'false');
  const instructions = root.append('p').attr('id', `${uid}-help`).attr('class', 'sankey-sr-only')
    .text('Explore the production chain. Scroll horizontally and vertically, or drag the diagram. Use arrow keys between nodes, Enter to inspect, L for a connecting relationship, and Escape to clear. Ribbon widths count relationships, not production or spending.');
  const scroll = root.append('div').attr('class', 'sankey-scroll').attr('tabindex', '0')
    .attr('role', 'region').attr('aria-label', 'Production supply chain diagram')
    .attr('aria-describedby', `${uid}-help`);
  const scroller = scroll.node();
  const board = scroll.append('div').attr('class', 'sankey-board');
  const heading = board.append('div').attr('class', 'sankey-stages').attr('aria-hidden', 'true');
  const headers = heading.selectAll('span').data(stages).join('span').attr('class', 'sankey-stage').text(stage => stage.label);
  const svg = board.append('svg').attr('class', 'sankey-svg').attr('role', 'group')
    .attr('aria-label', 'Material producers and industrial dependencies');
  svg.append('desc').text('Company records lead through materials, processing, intermediate products, components and assemblies. Each ribbon represents one recorded relationship.');
  const linksGroup = svg.append('g').attr('class', 'sankey-links');
  const nodesGroup = svg.append('g').attr('class', 'sankey-nodes');
  const empty = board.append('p').attr('class', 'sankey-empty').attr('hidden', true)
    .text('No production relationships match this view.');
  const caption = root.append('p').attr('class', 'sankey-caption')
    .text('Each ribbon represents a relationship, not a production quantity.');
  const live = root.append('p').attr('class', 'sankey-sr-only').attr('role', 'status').attr('aria-live', 'polite');

  const measureCanvas = document.createElement('canvas');
  const measure = measureCanvas.getContext('2d');
  if (measure) measure.font = `${FONT_SIZE}px ${getComputedStyle(container).fontFamily || 'sans-serif'}`;

  function wrapLabel(text) {
    const lines = [];
    let line = '';
    const width = value => measure ? measure.measureText(value).width : value.length * 7;
    for (const word of String(text).split(/\s+/)) {
      if (line && width(`${line} ${word}`) > LABEL_WIDTH) {
        lines.push(line);
        line = word;
      } else line = line ? `${line} ${word}` : word;
    }
    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  function announce(text) {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => { if (!destroyed) live.text(text); }, 120);
  }

  function clearHover() {
    if (!state.hoveredId) return;
    state.hoveredId = null;
    options.onHover?.(null);
  }

  function notifyCamera() {
    clearHover();
    if (raf || destroyed) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (!destroyed) options.onCamera?.();
    });
  }

  function resolveId(id) {
    if (!id) return null;
    if (nodesById.has(id)) return id;
    const canonical = typeof aliases[id] === 'string' ? aliases[id] : id;
    return graph.nodes.find(node => node.entityId === canonical || node.entityId === id || node.id === canonical)?.id || null;
  }

  function trace(id) {
    const result = { nodes: new Set([id]), links: new Set() };
    for (const [adjacency, next] of [[incoming, edge => edge.source.id], [outgoing, edge => edge.target.id]]) {
      const todo = [id];
      const seen = new Set(todo);
      while (todo.length) {
        const current = todo.pop();
        for (const edge of adjacency.get(current) || []) {
          result.links.add(edge.id);
          const destination = next(edge);
          result.nodes.add(destination);
          if (!seen.has(destination)) { seen.add(destination); todo.push(destination); }
        }
      }
    }
    return result;
  }

  function textForSearch(node) {
    const aliasNames = Object.entries(aliases).filter(([, canonical]) => canonical === node.entityId || canonical === node.id).map(([alias]) => alias);
    return normalized([label(node), node.description, node.searchText, ...(node.aliases || []), ...(node.examples || []), ...aliasNames].filter(Boolean).join(' '));
  }

  function updateHighlights() {
    const query = normalized(state.query.trim());
    searchMatches = new Set(graph.nodes.filter(node => !query || node._search.includes(query)).map(node => node.id));
    const activeId = state.selectedId;
    const selectedEdge = state.selectedLinkId && graph.links.find(edge => edge.id === state.selectedLinkId);
    if (selectedEdge) {
      const before = trace(selectedEdge.source.id);
      const after = trace(selectedEdge.target.id);
      highlightNodes = new Set([...before.nodes, ...after.nodes]);
      highlightLinks = new Set([...before.links, ...after.links, selectedEdge.id]);
    } else if (activeId) {
      const ancestry = trace(activeId);
      highlightNodes = ancestry.nodes;
      highlightLinks = ancestry.links;
    } else {
      highlightNodes = new Set();
      highlightLinks = new Set();
    }
    const tracing = Boolean(activeId || selectedEdge);
    root.classed('has-sankey-selection', tracing).classed('has-sankey-search', Boolean(query));
    nodesGroup.selectAll('.sankey-node')
      .classed('is-muted', node => (tracing && !highlightNodes.has(node.id)) || (Boolean(query) && !searchMatches.has(node.id)))
      .classed('is-related', node => tracing && highlightNodes.has(node.id))
      .classed('is-selected', node => node.id === state.selectedId)
      .classed('is-search-match', node => Boolean(query) && searchMatches.has(node.id))
      .attr('aria-pressed', node => node.id === state.selectedId ? 'true' : 'false');
    linksGroup.selectAll('.sankey-link')
      .classed('is-muted', edge => (tracing && !highlightLinks.has(edge.id)) || (Boolean(query) && !searchMatches.has(edge.source.id) && !searchMatches.has(edge.target.id)))
      .classed('is-related', edge => tracing && highlightLinks.has(edge.id))
      .classed('is-selected', edge => edge.id === state.selectedLinkId)
      .attr('aria-pressed', edge => edge.id === state.selectedLinkId ? 'true' : 'false');
  }

  function updateDimensions() {
    const width = state.width * state.zoom;
    const height = state.height * state.zoom;
    board.style('width', `${width}px`);
    heading.style('width', `${width}px`);
    headers.style('left', stage => `${(INSET + stage.column * COLUMN) * state.zoom}px`)
      .style('width', `${(COLUMN - 26) * state.zoom}px`);
    svg.attr('width', width).attr('height', height).attr('viewBox', `0 0 ${state.width} ${state.height}`);
  }

  function focusNode(id) {
    const node = nodesById.get(id);
    if (!node) return;
    focusId = id;
    nodesGroup.selectAll('.sankey-node').attr('tabindex', item => item.id === id ? '0' : '-1');
    const element = nodesGroup.selectAll('.sankey-node').filter(item => item.id === id).node();
    element?.focus({ preventScroll: true });
    revealNode(node);
  }

  function revealNode(node, centered = false) {
    const x = node.x0 * state.zoom;
    const y = (node.y0 + node.y1) / 2 * state.zoom + HEADER_HEIGHT;
    const xEnd = x + (NODE_WIDTH + 12 + LABEL_WIDTH) * state.zoom;
    const top = scroller.scrollTop + HEADER_HEIGHT + 20;
    const bottom = scroller.scrollTop + scroller.clientHeight - 64;
    let left = scroller.scrollLeft;
    let scrollTop = scroller.scrollTop;
    if (centered) {
      left = x - scroller.clientWidth * .32;
      scrollTop = y - scroller.clientHeight * .45;
    } else {
      if (x < left + 16) left = x - 24;
      else if (xEnd > left + scroller.clientWidth - 16) left = xEnd - scroller.clientWidth + 24;
      if (y < top || y > bottom) scrollTop = y - scroller.clientHeight * .45;
    }
    scroller.scrollTo({ left: Math.max(0, left), top: Math.max(0, scrollTop), behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  function activateNode(event, node) {
    if (state.dragging) return;
    event?.stopPropagation();
    state.selectedId = node.id;
    state.selectedLinkId = null;
    updateHighlights();
    options.onSelect?.(node.id);
    announce(`${label(node)}. ${incoming.get(node.id)?.length || 0} incoming and ${outgoing.get(node.id)?.length || 0} outgoing relationships.`);
  }

  function activateLink(event, edge) {
    if (state.dragging) return;
    event?.stopPropagation();
    state.selectedId = null;
    state.selectedLinkId = edge.id;
    updateHighlights();
    options.onLinkSelect?.(edge.id);
    announce(`${label(edge.source)} to ${label(edge.target)}. ${edge.type || 'Production dependency'}.`);
  }

  function clearSelection(notify = false) {
    state.selectedId = null;
    state.selectedLinkId = null;
    state.hoveredId = null;
    updateHighlights();
    if (notify) options.onReset?.();
  }

  function nodeKey(event, node) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); activateNode(event, node); return;
    }
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); clearSelection(true); return; }
    if (event.key.toLowerCase() === 'l') {
      const edge = outgoing.get(node.id)?.[0] || incoming.get(node.id)?.[0];
      if (edge) {
        event.preventDefault();
        linksGroup.selectAll('.sankey-link').filter(item => item.id === edge.id).node()?.focus({ preventScroll: true });
      }
      return;
    }
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault(); event.stopPropagation();
    const center = item => (item.y0 + item.y1) / 2;
    const columnNodes = graph.nodes.filter(item => item.stage === node.stage).sort((a, b) => center(a) - center(b));
    const index = columnNodes.findIndex(item => item.id === node.id);
    let next;
    if (event.key === 'ArrowUp') next = columnNodes[Math.max(0, index - 1)];
    if (event.key === 'ArrowDown') next = columnNodes[Math.min(columnNodes.length - 1, index + 1)];
    if (event.key === 'Home') next = columnNodes[0];
    if (event.key === 'End') next = columnNodes.at(-1);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const related = event.key === 'ArrowLeft' ? (incoming.get(node.id) || []).map(edge => edge.source) : (outgoing.get(node.id) || []).map(edge => edge.target);
      next = related.sort((a, b) => Math.abs(center(a) - center(node)) - Math.abs(center(b) - center(node)))[0];
    }
    if (next) focusNode(next.id);
  }

  function render() {
    const eligible = new Map(data.nodes.filter(node =>
      (state.includeSoftware || !isSoftware(node)) && (state.includeCandidates || !isCandidate(node))
    ).map(node => [node.id, node]));
    const links = data.links.filter(edge =>
      eligible.has(endpoint(edge.source)) && eligible.has(endpoint(edge.target)) &&
      (state.includeSoftware || !isSoftware(edge)) && (state.includeCandidates || !isCandidate(edge)) &&
      (!state.familyId || familyIds(edge).includes(state.familyId))
    ).map(edge => ({ ...edge, source: endpoint(edge.source), target: endpoint(edge.target), value: 1 }));
    const connected = new Set(links.flatMap(edge => [edge.source, edge.target]));
    const nodes = [...eligible.values()].filter(node => connected.has(node.id)).map(node => ({
      ...node, _lines: wrapLabel(label(node)), _search: textForSearch(node),
    }));
    empty.attr('hidden', nodes.length ? true : null);
    graph = { nodes, links };
    nodesById = new Map(nodes.map(node => [node.id, node]));
    incoming = new Map(nodes.map(node => [node.id, []]));
    outgoing = new Map(nodes.map(node => [node.id, []]));
    if (state.selectedId && !nodesById.has(state.selectedId)) state.selectedId = null;
    if (state.selectedLinkId && !links.some(edge => edge.id === state.selectedLinkId)) state.selectedLinkId = null;
    state.hoveredId = null;
    if (nodes.length) {
      const counts = new Map(nodes.map(node => [node.id, { in: 0, out: 0 }]));
      links.forEach(edge => { counts.get(edge.source).out++; counts.get(edge.target).in++; });
      const padding = Math.max(26, ...nodes.map(node => node._lines.length * LINE_HEIGHT - 2));
      // Leave label room while keeping each equal-weight ribbon approximately 3px.
      state.height = Math.ceil(Math.max(760, ...stages.map(stage => {
        const column = nodes.filter(node => node.stage === stage.id);
        const weight = column.reduce((sum, node) => sum + Math.max(counts.get(node.id).in, counts.get(node.id).out), 0);
        return weight * 3.2 + Math.max(0, column.length - 1) * padding + 64;
      })));
      const layout = sankey().nodeId(node => node.id).nodeWidth(NODE_WIDTH).nodePadding(padding)
        .nodeAlign(node => stageIndex.get(node.stage) || 0)
        .nodeSort((a, b) => colorOrder.indexOf(familyIds(a)[0]) - colorOrder.indexOf(familyIds(b)[0]) || label(a).localeCompare(label(b)))
        .extent([[INSET, 32], [state.width - COLUMN + INSET + NODE_WIDTH, state.height - 32]])
        .iterations(48);
      graph = layout(graph);
      // A filtered chain can skip stages. Preserve the published column coordinates
      // while retaining D3's vertical layout, link ordering and link geometry.
      graph.nodes.forEach(node => {
        node.x0 = INSET + (stageIndex.get(node.stage) || 0) * COLUMN;
        node.x1 = node.x0 + NODE_WIDTH;
      });
      layout.update(graph);
      graph.links.forEach(edge => { incoming.get(edge.target.id).push(edge); outgoing.get(edge.source.id).push(edge); });
    }
    if (!nodesById.has(focusId)) focusId = graph.nodes[0]?.id || null;
    const linkPath = sankeyLinkHorizontal();
    linksGroup.selectAll('.sankey-link').data(graph.links, edge => edge.id).join(
      enter => {
        const path = enter.append('path').attr('class', 'sankey-link').attr('role', 'button').attr('tabindex', '-1');
        return path;
      },
      update => update,
      exit => exit.remove(),
    ).attr('d', linkPath).attr('stroke', familyColor).attr('stroke-width', edge => Math.max(2, Math.min(3.2, edge.width)))
      .attr('data-link-id', edge => edge.id).attr('data-sankey-link', edge => edge.id).attr('data-relationship-type', edge => edge.type)
      .attr('aria-label', edge => `${label(edge.source)} to ${label(edge.target)}. ${edge.type || 'Production dependency'}. Inspect relationship.`)
      .on('click', activateLink)
      .on('keydown', (event, edge) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activateLink(event, edge); }
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); clearSelection(true); focusNode(edge.source.id); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); focusNode(edge.source.id); }
        if (event.key === 'ArrowRight') { event.preventDefault(); focusNode(edge.target.id); }
      });

    const nodeElements = nodesGroup.selectAll('.sankey-node').data(graph.nodes, node => node.id).join(
      enter => {
        const node = enter.append('g').attr('class', 'sankey-node').attr('role', 'button');
        node.append('rect').attr('class', 'sankey-node-hit');
        node.append('rect').attr('class', 'sankey-node-mark');
        node.append('text').attr('class', 'sankey-node-label');
        return node;
      },
      update => update,
      exit => exit.remove(),
    ).attr('data-node-id', node => node.id).attr('data-sankey-node', node => node.id).attr('data-stage', node => node.stage)
      .attr('data-entity-id', node => node.entityId || null)
      .attr('tabindex', node => node.id === focusId ? '0' : '-1')
      .attr('aria-label', node => `${label(node)}. ${stages.find(stage => stage.id === node.stage)?.label || ''}. ${isCandidate(node) ? 'Candidate capability. ' : ''}Inspect dependencies.`)
      .on('click', activateNode).on('keydown', nodeKey)
      .on('focus', (_event, node) => { focusId = node.id; })
      .on('pointerenter', (event, node) => {
        if (state.dragging || event.pointerType === 'touch') return;
        state.hoveredId = node.id;
        options.onHover?.({ id: node.id, anchor: event.currentTarget });
      })
      .on('pointerleave', clearHover);
    nodeElements.select('.sankey-node-hit')
      .attr('x', node => node.x0 - 5).attr('y', node => (node.y0 + node.y1) / 2 - (node._lines.length * LINE_HEIGHT + 8) / 2)
      .attr('width', LABEL_WIDTH + NODE_WIDTH + 20).attr('height', node => node._lines.length * LINE_HEIGHT + 8);
    nodeElements.select('.sankey-node-mark')
      .attr('x', node => node.x0).attr('y', node => (node.y0 + node.y1) / 2 - Math.max(12, node.y1 - node.y0) / 2)
      .attr('width', NODE_WIDTH).attr('height', node => Math.max(12, node.y1 - node.y0)).attr('fill', familyColor);
    nodeElements.select('.sankey-node-label').each(function(node) {
      select(this).selectAll('tspan').data(node._lines).join('tspan')
        .attr('x', node.x1 + 10)
        .attr('y', (_line, index) => (node.y0 + node.y1) / 2 + (index - (node._lines.length - 1) / 2) * LINE_HEIGHT + 4)
        .text(line => line);
    });
    updateDimensions();
    updateHighlights();
    state.ready = true;
    root.attr('data-sankey-ready', 'true');
    announce(`${graph.nodes.length} production nodes and ${graph.links.length} relationships.`);
    notifyCamera();
    options.onChange?.(getState());
  }

  function zoomTo(nextZoom, x = scroller.clientWidth / 2, y = scroller.clientHeight / 2) {
    const previous = state.zoom;
    const next = Math.max(.5, Math.min(1.75, nextZoom));
    if (next === previous) return;
    const centerX = (scroller.scrollLeft + x) / previous;
    const centerY = (scroller.scrollTop + y - HEADER_HEIGHT) / previous;
    state.zoom = next;
    updateDimensions();
    scroller.scrollLeft = centerX * next - x;
    scroller.scrollTop = centerY * next - y + HEADER_HEIGHT;
    notifyCamera();
  }

  function pointerDown(event) {
    if (event.button !== 0 || event.pointerType === 'touch' || event.target === scroller) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: scroller.scrollLeft, top: scroller.scrollTop };
  }
  function pointerMove(event) {
    if (!drag || drag.id !== event.pointerId) return;
    if (!event.buttons) return pointerUp(event);
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!state.dragging && Math.hypot(dx, dy) < 5) return;
    clearHover();
    state.dragging = true;
    scroller.setPointerCapture(event.pointerId);
    root.classed('is-sankey-dragging', true);
    scroller.scrollLeft = drag.left - dx;
    scroller.scrollTop = drag.top - dy;
    event.preventDefault();
  }
  function pointerUp(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const moved = state.dragging;
    drag = null;
    if (scroller.hasPointerCapture(event.pointerId)) scroller.releasePointerCapture(event.pointerId);
    root.classed('is-sankey-dragging', false);
    // A click follows pointerup; suppress it before allowing another selection.
    if (moved) setTimeout(() => { state.dragging = false; }, 0);
    else state.dragging = false;
  }
  scroll.on('scroll.sankey', notifyCamera, { passive: true })
    .on('wheel.sankey', event => {
      // Leave ordinary scrolling and trackpad inertia to the browser.
      if (!event.ctrlKey) return;
      event.preventDefault();
      const rect = scroller.getBoundingClientRect();
      const step = Math.max(-.24, Math.min(.24, -event.deltaY * .009));
      zoomTo(state.zoom * Math.exp(step), event.clientX - rect.left, event.clientY - rect.top);
    }, { passive: false })
    .on('pointerdown.sankey', pointerDown).on('pointermove.sankey', pointerMove)
    .on('pointerup.sankey pointercancel.sankey lostpointercapture.sankey', pointerUp)
    .on('keydown.sankey', event => {
      if (event.key === 'Escape') { event.preventDefault(); clearSelection(true); }
    });
  const observer = new ResizeObserver(notifyCamera);
  observer.observe(container);

  function getNodePoint(id) {
    const resolved = resolveId(id);
    const node = nodesById.get(resolved);
    if (!node) return null;
    const box = svg.node().getBoundingClientRect();
    const parent = container.getBoundingClientRect();
    const x = box.left - parent.left + (node.x0 + NODE_WIDTH / 2) * state.zoom;
    const y = box.top - parent.top + (node.y0 + node.y1) / 2 * state.zoom;
    return { x, y, visible: x >= 0 && x <= parent.width && y >= HEADER_HEIGHT && y <= parent.height, id: resolved };
  }

  function getState() {
    return {
      ...state, nodeCount: graph.nodes.length, linkCount: graph.links.length,
      visibleNodeIds: graph.nodes.map(node => node.id), visibleLinkIds: graph.links.map(edge => edge.id),
      highlightedNodeIds: [...highlightNodes], highlightedLinkIds: [...highlightLinks],
      searchMatchIds: state.query ? [...searchMatches] : [],
      scrollLeft: scroller.scrollLeft, scrollTop: scroller.scrollTop,
      viewportWidth: scroller.clientWidth, viewportHeight: scroller.clientHeight,
      stages: stages.map(stage => stage.label),
    };
  }

  render();
  return {
    setSelection(id, { reveal = false } = {}) {
      if (!id) { clearSelection(); return true; }
      const resolved = resolveId(id);
      if (!resolved) return false;
      state.selectedId = resolved; state.selectedLinkId = null; state.hoveredId = null;
      updateHighlights();
      if (reveal) revealNode(nodesById.get(resolved), true);
      return true;
    },
    setLinkSelection(id) {
      if (!id) { clearSelection(); return true; }
      if (!graph.links.some(edge => edge.id === id)) return false;
      state.selectedLinkId = id; state.selectedId = null; state.hoveredId = null;
      updateHighlights(); return true;
    },
    setFamily(id) {
      const family = !id || id === 'all' ? null : id;
      if (family === state.familyId) return;
      state.familyId = family; render(); scroller.scrollTop = 0;
    },
    setSearch(query) {
      state.query = String(query || ''); updateHighlights();
      if (state.query.trim()) announce(`${searchMatches.size} matching nodes in this view.`);
      return [...searchMatches];
    },
    setIntelligence(enabled) {
      if (state.includeSoftware === Boolean(enabled)) return;
      state.includeSoftware = Boolean(enabled); render();
    },
    setCandidates(enabled) {
      if (state.includeCandidates === Boolean(enabled)) return;
      state.includeCandidates = Boolean(enabled); render();
    },
    zoomIn() { zoomTo(state.zoom * 1.2); },
    zoomOut() { zoomTo(state.zoom / 1.2); },
    reset() {
      state.selectedId = null; state.selectedLinkId = null; state.hoveredId = null;
      state.familyId = null; state.query = ''; state.zoom = 1;
      render(); scroller.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    },
    resize() { updateDimensions(); notifyCamera(); },
    getNodePoint,
    getState,
    revealNode(id) { const node = nodesById.get(resolveId(id)); if (node) revealNode(node, true); },
    destroy() {
      destroyed = true; observer.disconnect(); clearTimeout(announceTimer); cancelAnimationFrame(raf);
      scroll.on('.sankey', null);
      instructions.remove(); scroll.remove(); caption.remove(); live.remove();
      root.classed('supply-sankey has-sankey-selection has-sankey-search is-sankey-dragging', false).attr('data-sankey-ready', null);
    },
  };
}
