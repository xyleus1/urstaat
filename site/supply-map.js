import { geoEqualEarth, geoPath } from 'd3-geo';
import { scaleSqrt } from 'd3-scale';
import { select } from 'd3-selection';
import { zoom, zoomIdentity } from 'd3-zoom';

const SVG_NS = 'http://www.w3.org/2000/svg';
const SPHERE = { type: 'Sphere' };
const EMPTY = () => {};
export const DESKTOP_SHARE_RADIUS = 28 / Math.sqrt(0.1);
export const MOBILE_SHARE_RADIUS = 18 / Math.sqrt(0.1);
const ratioScale = scaleSqrt().domain([0, 1]).range([0, DESKTOP_SHARE_RADIUS]);

export function escapeMarkup(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

// This is an area scale: a 4x share has a 2x radius. Its domain never changes
// when a user filters companies, switches material, or zooms the geography.
export function shareRadius(share, referenceRadius = DESKTOP_SHARE_RADIUS) {
  if (share === null || share === undefined || share === '' || typeof share === 'boolean' || !Number.isFinite(Number(share))) return null;
  if (Number(share) < 0 || Number(share) > 1) return null;
  return ratioScale(Number(share)) * referenceRadius / DESKTOP_SHARE_RADIUS;
}

export function normalizeMapSites(sites = []) {
  const ids = new Set();
  return sites.filter(site => {
    const valid = site.id != null && !ids.has(String(site.id))
      && site.latitude !== null && site.longitude !== null
      && site.latitude !== undefined && site.longitude !== undefined
      && site.latitude !== '' && site.longitude !== ''
      && Number.isFinite(Number(site.latitude)) && Number.isFinite(Number(site.longitude))
      && Math.abs(Number(site.latitude)) <= 90 && Math.abs(Number(site.longitude)) <= 180;
    if (valid) ids.add(String(site.id));
    return valid;
  }).map(site => ({
    ...site,
    id: String(site.id),
    companyId: String(site.companyId ?? site.id),
    name: String(site.name ?? site.label ?? ''),
    label: String(site.label ?? site.name ?? ''),
    latitude: Number(site.latitude), longitude: Number(site.longitude),
    share: shareRadius(site.share) === null ? null : Number(site.share),
  }));
}

export function createMapProjection(width = 1200, height = 620) {
  return geoEqualEarth().rotate([-20, 0]).precision(0.2)
    .fitExtent([[18, 20], [Math.max(80, width - 18), Math.max(80, height - 20)]], SPHERE);
}

export function baseMapMarkup(world, width = 1200, height = 620) {
  const path = geoPath(createMapProjection(width, height));
  return `<g class="atlas-land" aria-hidden="true">${(world?.features ?? []).map(feature =>
    `<path data-country="${escapeMarkup(feature.properties?.iso2 ?? feature.id)}" d="${path(feature) ?? ''}" fill="#14191a" stroke="#485052" stroke-opacity=".38" stroke-width=".65" vector-effect="non-scaling-stroke"/>`
  ).join('')}</g>`;
}

// Deterministic connected components make every overlapping hit target open
// the same disambiguation menu. Circle area is not aggregated into a new value.
export function overlapGroups(points, padding = 3) {
  const parent = points.map((_, index) => index);
  const find = index => parent[index] === index ? index : (parent[index] = find(parent[index]));
  const unite = (a, b) => { parent[find(b)] = find(a); };
  for (let a = 0; a < points.length; a += 1) {
    for (let b = a + 1; b < points.length; b += 1) {
      const radius = Math.max(22, points[a].radius) + Math.max(22, points[b].radius) + padding;
      if (Math.hypot(points[a].x - points[b].x, points[a].y - points[b].y) < radius) unite(a, b);
    }
  }
  const groups = new Map();
  points.forEach((point, index) => {
    const key = find(index);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(point);
  });
  return [...groups.values()];
}

function svgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return element;
}

/**
 * A small geographic renderer; evidence, controls and hovercard content remain
 * in the page controller. Callback anchors use viewport (client) coordinates.
 * Site fields: id, name, companyId, latitude, longitude, share (fraction|null), label.
 */
export function createSupplyMap({
  svg, world, onHover = EMPTY, onLeave = EMPTY, onSelect = EMPTY,
  onCluster = EMPTY, reducedMotion = false,
}) {
  if (!svg || !world?.features) throw new Error('Supply map requires an SVG and world GeoJSON.');
  let width = 1200;
  let height = 620;
  let projection;
  let transform = zoomIdentity;
  let sites = [];
  let selectedCompanyId = null;
  let pointEntries = [];
  let groupsById = new Map();
  let renderFrame = 0;
  let disposed = false;
  let focusedId = null;
  const compactViewport = matchMedia('(max-width: 600px)');
  const scene = svgElement('g', { class: 'atlas-scene' });
  const land = svgElement('g', { class: 'atlas-land', 'aria-hidden': 'true' });
  const marks = svgElement('g', { class: 'atlas-marks', 'aria-label': 'Production locations' });
  scene.append(land, marks);
  svg.replaceChildren(scene);
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'World map of researched production locations. Company details are also available in the producer list.');
  svg.style.touchAction = 'pan-y pinch-zoom';
  const countryEntries = world.features.map(feature => {
    const element = svgElement('path', {
      'data-country': feature.properties?.iso2 ?? feature.id,
      fill: '#14191a', stroke: '#485052', 'stroke-opacity': '.38',
      'stroke-width': '.65', 'vector-effect': 'non-scaling-stroke',
    });
    land.append(element);
    return { feature, element };
  });

  const gesture = zoom().scaleExtent([1, 8])
    .filter(event => {
      if (event.type === 'wheel') return event.ctrlKey || event.metaKey;
      if (event.type === 'touchstart') return event.touches.length > 1;
      if (event.type === 'dblclick') return false;
      return !event.button && !event.target.closest?.('[data-site]');
    })
    .on('start.atlas', event => {
      if (event.sourceEvent) select(svg).interrupt('atlas-camera');
      onLeave();
    })
    .on('zoom.atlas', event => {
      transform = event.transform;
      if (!renderFrame) renderFrame = requestAnimationFrame(() => { renderFrame = 0; render(); });
    });
  select(svg).call(gesture);

  function anchorFor(entry) {
    const rect = svg.getBoundingClientRect();
    const labelVisible = entry.text.getAttribute('visibility') !== 'hidden';
    if (labelVisible) {
      const bounds = entry.text.getBoundingClientRect();
      if (bounds.width) return { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height };
    }
    const sx = rect.width / width;
    const sy = rect.height / height;
    const radius = Math.max(entry.radius, 6);
    return { x: rect.left + (entry.x - radius) * sx, y: rect.top + (entry.y - radius) * sy,
      width: radius * 2 * sx, height: radius * 2 * sy };
  }

  function preview(entry, type = 'hover') {
    const group = groupsById.get(entry.site.id) ?? [entry];
    const payload = { anchor: anchorFor(entry), eventType: type };
    if (group.length > 1) {
      onCluster({ ...payload, sites: group.map(item => item.site) });
    } else if (type === 'select') {
      onSelect({ ...entry.site, anchor: payload.anchor });
    } else {
      onHover({ ...payload, site: entry.site });
    }
  }

  function createMarkers() {
    marks.replaceChildren();
    pointEntries = sites.map(site => {
      const group = svgElement('g', {
        'data-site': site.id, class: 'atlas-point', role: 'button', tabindex: '-1',
        'data-precision': site.precision ?? '',
        'aria-label': `${site.label || site.name}. ${site.share === null ? 'Production share not available.' : `${(site.share * 100).toLocaleString(undefined, { maximumFractionDigits: 1 })}% of world production.`}`,
      });
      const hit = svgElement('circle', { class: 'atlas-point-hit', r: 22, fill: 'transparent', 'pointer-events': 'all' });
      const bubble = svgElement('circle', { class: 'atlas-point-bubble', 'pointer-events': 'none' });
      const center = svgElement('circle', { class: 'atlas-point-center', r: 1.7, fill: '#d1dbd5', 'pointer-events': 'none' });
      const label = svgElement('text', {
        class: 'atlas-point-label', y: 4, fill: '#c7cfcc',
        'font-size': 11, 'font-family': 'inherit', 'paint-order': 'stroke',
        stroke: '#080a0b', 'stroke-width': 4, 'stroke-linejoin': 'round',
      });
      label.textContent = site.label || site.name;
      group.append(hit, bubble, center, label);
      marks.append(group);
      const entry = { site, group, hit, bubble, center, text: label, x: 0, y: 0, radius: 0 };
      group.addEventListener('pointerenter', () => preview(entry));
      group.addEventListener('pointerleave', onLeave);
      group.addEventListener('focus', () => { focusedId = site.id; preview(entry, 'focus'); });
      group.addEventListener('blur', onLeave);
      group.addEventListener('click', event => { event.stopPropagation(); preview(entry, 'select'); });
      group.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); preview(entry, 'select'); }
        if (event.key === 'Escape') { event.preventDefault(); onLeave(); }
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
          event.preventDefault();
          const visible = pointEntries.filter(item => item.group.getAttribute('visibility') !== 'hidden');
          const step = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1;
          const next = visible[(visible.indexOf(entry) + step + visible.length) % visible.length];
          if (next) { group.setAttribute('tabindex', '-1'); next.group.setAttribute('tabindex', '0'); next.group.focus(); }
        }
      });
      return entry;
    });
  }

  function renderLabels() {
    const boxes = [];
    const maxLabels = width < 600 ? 7 : transform.k > 2 ? 24 : 13;
    const sorted = [...pointEntries].sort((a, b) =>
      Number(b.site.companyId === selectedCompanyId) - Number(a.site.companyId === selectedCompanyId)
      || (b.site.share ?? -1) - (a.site.share ?? -1) || a.site.label.localeCompare(b.site.label));
    let shown = 0;
    sorted.forEach(entry => {
      const selected = entry.site.companyId === selectedCompanyId;
      const offset = Math.max(9, entry.radius + 6);
      const textWidth = Math.min(240, (entry.site.label || entry.site.name).length * 5.8);
      const right = entry.x + offset + textWidth < width - 14;
      const left = right ? entry.x + offset : entry.x - offset - textWidth;
      const box = { left, right: left + textWidth, top: entry.y - 8, bottom: entry.y + 9 };
      const outside = box.left < 4 || box.right > width - 4 || box.top < 4 || box.bottom > height - 4;
      const collides = boxes.some(other => box.left < other.right + 7 && box.right > other.left - 7 && box.top < other.bottom + 4 && box.bottom > other.top - 4);
      const show = !outside && (selected || (shown < maxLabels && !collides));
      entry.text.setAttribute('visibility', show ? 'visible' : 'hidden');
      entry.text.setAttribute('x', right ? offset : -offset);
      entry.text.setAttribute('text-anchor', right ? 'start' : 'end');
      if (show) { boxes.push(box); shown += 1; }
    });
  }

  function render() {
    if (disposed || !projection) return;
    land.setAttribute('transform', transform.toString());
    const visible = [];
    pointEntries.forEach(entry => {
      const base = projection([entry.site.longitude, entry.site.latitude]);
      const [x, y] = transform.apply(base);
      entry.x = x; entry.y = y;
      const quantitativeRadius = shareRadius(entry.site.share, compactViewport.matches ? MOBILE_SHARE_RADIUS : DESKTOP_SHARE_RADIUS);
      entry.radius = quantitativeRadius ?? 4.2;
      const selected = entry.site.companyId === selectedCompanyId;
      const outside = x < -90 || x > width + 90 || y < -90 || y > height + 90;
      entry.group.setAttribute('transform', `translate(${x},${y})`);
      entry.group.setAttribute('visibility', outside ? 'hidden' : 'visible');
      entry.group.classList.toggle('is-selected', selected);
      entry.group.setAttribute('aria-pressed', selected ? 'true' : 'false');
      entry.bubble.setAttribute('r', entry.radius);
      entry.bubble.setAttribute('fill', quantitativeRadius === null ? 'none' : '#f07855');
      entry.bubble.setAttribute('fill-opacity', selected ? '.2' : '.07');
      entry.bubble.setAttribute('stroke', selected ? '#f3b29c' : '#f07855');
      entry.bubble.setAttribute('stroke-opacity', selected ? '1' : '.7');
      entry.bubble.setAttribute('stroke-width', selected ? '1.3' : '.85');
      entry.hit.setAttribute('r', Math.max(22, entry.radius + 3));
      entry.center.setAttribute('fill', selected ? '#f6c7a8' : '#d1dbd5');
      entry.group.setAttribute('tabindex', '-1');
      if (!outside) visible.push(entry);
    });
    const tabEntry = visible.find(entry => entry.site.id === focusedId)
      ?? visible.find(entry => entry.site.companyId === selectedCompanyId) ?? visible[0];
    tabEntry?.group.setAttribute('tabindex', '0');
    groupsById = new Map();
    overlapGroups(visible).forEach(group => group.forEach(entry => groupsById.set(entry.site.id, group)));
    renderLabels();
  }

  function resize() {
    if (disposed) return;
    const bounds = svg.getBoundingClientRect();
    const nextWidth = Math.max(280, Math.round(bounds.width || 1200));
    const nextHeight = Math.max(260, Math.round(bounds.height || 620));
    if (projection && nextWidth === width && nextHeight === height) return;
    const previousCenter = projection?.invert(transform.invert([width / 2, height / 2]));
    const previousScale = transform.k;
    width = nextWidth; height = nextHeight;
    select(svg).interrupt('atlas-camera');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    projection = createMapProjection(width, height);
    const path = geoPath(projection);
    countryEntries.forEach(({ feature, element }) => element.setAttribute('d', path(feature) ?? ''));
    gesture.extent([[0, 0], [width, height]]).translateExtent([[0, 0], [width, height]]);
    // Preserve the geographic center, rather than obsolete pixel translations,
    // when the rail wraps or the map expands. Region controls remain truthful.
    if (previousCenter) {
      const [cx, cy] = projection(previousCenter);
      const resized = zoomIdentity.translate(width / 2 - cx * previousScale, height / 2 - cy * previousScale).scale(previousScale);
      transform = gesture.constrain()(resized, [[0, 0], [width, height]], [[0, 0], [width, height]]);
    } else transform = zoomIdentity;
    select(svg).call(gesture.transform, transform);
    render();
  }

  function moveTo(next, duration = 600) {
    select(svg).interrupt('atlas-camera');
    onLeave();
    const target = gesture.constrain()(next, [[0, 0], [width, height]], [[0, 0], [width, height]]);
    const reduce = typeof reducedMotion === 'function' ? reducedMotion() : reducedMotion;
    if (reduce || duration === 0) { select(svg).call(gesture.transform, target); return; }
    // D3 Zoom supplies the smooth geographic camera interpolation. Its
    // transition dependency extends selection, so no second animation engine
    // or custom per-frame camera loop is needed.
    select(svg).transition('atlas-camera').duration(duration).call(gesture.transform, target);
  }

  function focus(target) {
    if (target === 'world' || !target) { moveTo(zoomIdentity); return; }
    let coords;
    if (target === 'china') {
      coords = [[76, 18], [135, 18], [76, 54], [135, 54]].map(coordinate => projection(coordinate));
    } else {
      const wanted = new Set(Array.isArray(target) ? target.map(String) : [String(target)]);
      coords = sites.filter(site => wanted.has(site.id)).map(site => projection([site.longitude, site.latitude]));
    }
    if (!coords?.length) return;
    const xs = coords.map(point => point[0]);
    const ys = coords.map(point => point[1]);
    const minX = Math.min(...xs); const maxX = Math.max(...xs);
    const minY = Math.min(...ys); const maxY = Math.max(...ys);
    const k = Math.max(1, Math.min(8, (width - 110) / Math.max(40, maxX - minX), (height - 100) / Math.max(40, maxY - minY)));
    moveTo(zoomIdentity.translate(width / 2 - (minX + maxX) / 2 * k, height / 2 - (minY + maxY) / 2 * k).scale(k));
  }

  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
  observer?.observe(svg);
  compactViewport.addEventListener('change', render);
  resize();

  return {
    setData({ sites: nextSites = [], selectedCompanyId: selected = null } = {}) {
      onLeave();
      sites = normalizeMapSites(nextSites);
      selectedCompanyId = selected == null ? null : String(selected);
      focusedId = null;
      createMarkers(); render();
    },
    setSelected(companyId) { selectedCompanyId = companyId == null ? null : String(companyId); render(); },
    focus,
    zoomBy(factor) {
      const k = Math.max(1, Math.min(8, transform.k * Number(factor)));
      if (!Number.isFinite(k)) return;
      const [cx, cy] = transform.invert([width / 2, height / 2]);
      moveTo(zoomIdentity.translate(width / 2 - cx * k, height / 2 - cy * k).scale(k), 280);
    },
    reset() { focus('world'); },
    destroy() {
      disposed = true;
      cancelAnimationFrame(renderFrame); select(svg).interrupt('atlas-camera');
      compactViewport.removeEventListener('change', render);
      observer?.disconnect(); select(svg).on('.zoom', null); onLeave();
    },
  };
}
