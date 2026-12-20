import { parts, nodes, edges } from './supply-data.js?v=gripper-1';
import { companyIdentity } from './supply-identity.js?v=gripper-1';

const stages = {
  raw: 'Raw inputs',
  refining: 'Refining',
  material: 'Materials',
  component: 'Components',
  assembly: 'Assembly',
};
const scopeNames = {
  representative: 'Representative process',
  producer: 'Industry example',
  'documented-process': 'Documented process',
  'verified-relationship': 'Documented relationship',
};
const reading = [
  {
    title: 'Dyna Taku model',
    url: 'https://github.com/dyna-robotics/dyna_robot_description/tree/afa61685f434a9a2a61e255711788bcfe2f42f92/dyna_taku',
  },
  { title: 'Humanity’s Last Machine', url: 'https://www.humanityslastmachine.com/' },
  {
    title: 'Natural Earth land data',
    url: 'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/',
  },
];

function element(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
}
function button(label, click, cls) {
  const el = element('button', cls, label);
  el.type = 'button';
  el.addEventListener('click', click);
  return el;
}
function sourceLinks(sources) {
  const links = element('span', 'supply-sources');
  for (const { title, url } of new Map(sources.map((s) => [s.url, s])).values()) {
    const a = element('a', null, title);
    a.href = url;
    links.append(a);
  }
  return links;
}

export function createAtlas(root) {
  const canvas = root.querySelector('#supply-globe'),
    detail = root.querySelector('#step-detail');
  const index = root.querySelector('#stage-index'),
    mapButtons = root.querySelector('.globe-controls');
  const sequence = index.parentElement;
  const mapHint = root.querySelector('#map-use'),
    flatButtons = [...root.querySelectorAll('[data-projection]')];
  let globe,
    flat = false,
    part,
    network = [],
    sites = [],
    selected;
  let disposed = false;
  let selectionFocus = 'opening';
  async function mountGlobe() {
    try {
      const { createGlobe } = await import('./supply-globe.min.js?v=gripper-1');
      if (disposed) return;
      globe = createGlobe(canvas, (item) => pick(item, false));
      if (sites.length) globe.setData(sites, network);
      globe.setFlat(flat);
      if (selected) globe.select(selected, selectionFocus);
    } catch {
      if (disposed) return;
      canvas.hidden = true;
      root.querySelector('.map-toolbar').hidden = true;
      root.querySelector('.atlas-legend').hidden = true;
      mapHint.textContent = 'Map unavailable. Each site and route is listed below.';
    }
  }
  const visibility = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    visibility.disconnect();
    mountGlobe();
  }, { rootMargin: '160px' });
  visibility.observe(canvas);
  function projection(value) {
    flat = value;
    globe?.setFlat(value);
    mapButtons.hidden = value;
    canvas.dataset.flat = String(value);
    flatButtons.forEach((b) =>
      b.setAttribute('aria-pressed', String((b.dataset.projection === 'flat') === value)),
    );
    mapHint.querySelector('.globe-hint').hidden = value;
  }
  for (const b of flatButtons) b.onclick = () => projection(b.dataset.projection === 'flat');
  for (const b of mapButtons.querySelectorAll('button'))
    b.onclick = () => {
      if (b.dataset.mapCommand === 'reset') globe?.reset();
      else globe?.zoom(b.dataset.mapCommand === 'in' ? 1.23 : 1 / 1.23);
    };
  function roleLabel(text, stage) {
    const el = element('p', 'step-kicker', text);
    if (stage) el.dataset.stage = stage;
    return el;
  }
  function linksGroup(label, paths, direction) {
    if (!paths.length) return;
    const wrap = element('div', 'connection-list');
    wrap.append(element('h5', null, label));
    for (const e of paths) {
      const other = nodes[direction === 'input' ? e.from : e.to];
      const b = button('', () => pick({ kind: 'edge', id: e.id }, true, true), 'connection-link');
      b.append(
        element('span', 'step-name', other.label),
        companyIdentity(other),
        element('small', null, e.label),
      );
      wrap.append(b);
    }
    detail.append(wrap);
  }
  function renderDetail() {
    detail.replaceChildren();
    if (!selected) return;
    if (selected.kind === 'node') {
      const node = nodes[selected.id];
      detail.append(
        roleLabel(stages[node.stage], node.stage),
        element('h3', null, node.label),
        companyIdentity(node, { showSite: true }),
        element('p', 'step-location', node.place),
        element('p', 'step-prose', node.detail),
      );
      detail.append(
        element('p', 'scope-type', scopeNames[node.scope] || node.scope),
        sourceLinks(node.sources),
      );
      linksGroup(
        'Inputs',
        network.filter((e) => e.to === node.id),
        'input',
      );
      linksGroup(
        'Feeds into',
        network.filter((e) => e.from === node.id),
        'output',
      );
    } else {
      const edge = edges[selected.id];
      detail.append(
        roleLabel(scopeNames[edge.scope] || edge.scope),
        element('h3', null, edge.label),
        element('p', 'step-prose', edge.detail),
      );
      const ends = element('div', 'edge-ends');
      for (const [word, id] of [
        ['From', edge.from],
        ['To', edge.to],
      ]) {
        const n = nodes[id];
        const b = button('', () => pick({ kind: 'node', id }, true, true), 'connection-link');
        b.append(element('small', null, word + ' · ' + n.place), element('span', 'step-name', n.label), companyIdentity(n));
        ends.append(b);
      }
      detail.append(ends, sourceLinks(edge.sources));
    }
  }
  function pick(item, focus, moveFocus = false) {
    selected = item;
    selectionFocus = focus;
    renderDetail();
    root.querySelector('#site-file').scrollTop = 0;
    globe?.select(item, focus);
    const e = item.kind === 'edge' ? edges[item.id] : null;
    for (const b of index.querySelectorAll('[data-site]')) {
      if (item.kind === 'node' && b.dataset.site === item.id) {
        b.setAttribute('aria-current', 'true');
        if (focus === true && sequence.scrollWidth > sequence.clientWidth) {
          const card = b.getBoundingClientRect();
          const viewport = sequence.getBoundingClientRect();
          if (card.left < viewport.left) sequence.scrollLeft += card.left - viewport.left;
          else if (card.right > viewport.right) sequence.scrollLeft += card.right - viewport.right;
        }
      } else b.removeAttribute('aria-current');
      b.classList.toggle('is-endpoint', !!e && (b.dataset.site === e.from || b.dataset.site === e.to));
    }
    for (const route of index.querySelectorAll('[data-wire]')) {
      const edge = edges[route.dataset.wire];
      route.classList.toggle(
        'is-selected',
        item.kind === 'edge' ? edge.id === item.id : edge.from === item.id || edge.to === item.id,
      );
    }
    if (moveFocus) {
      const title = detail.querySelector('h3');
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      root.querySelector('#site-file').scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }
  const chain = root.querySelector('.chain-index');
  const back = chain.querySelector('[data-sequence-scroll="-1"]');
  const next = chain.querySelector('[data-sequence-scroll="1"]');
  function updatePaging() {
    const end = sequence.scrollWidth - sequence.clientWidth;
    chain.dataset.scrolls = String(end > 2);
    back.disabled = sequence.scrollLeft < 1;
    next.disabled = sequence.scrollLeft >= end - 1;
  }
  const observer = new ResizeObserver(updatePaging);
  observer.observe(sequence);
  sequence.addEventListener('scroll', updatePaging, { passive: true });
  for (const control of [back, next]) {
    control.onclick = () => {
      const first = index.firstElementChild;
      if (!first) return;
      const stride = first.getBoundingClientRect().width + parseFloat(getComputedStyle(index).columnGap);
      const page = Number(getComputedStyle(index).getPropertyValue('--page-size'));
      sequence.scrollBy({
        left: Number(control.dataset.sequenceScroll) * page * stride,
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
      });
    };
  }
  function renderIndex() {
    index.replaceChildren();
    // List each input before its outputs. Branches stay legible on small screens
    // because every link names its destination, even when it's offscreen.
    const seen = new Set();
    function addStep(n) {
      if (seen.has(n.id)) return;
      seen.add(n.id);
      for (const e of network) if (e.to === n.id) addStep(nodes[e.from]);
      const step = element('li');
      const b = button('', () => pick({ kind: 'node', id: n.id }, true, true), 'index-step');
      b.dataset.site = n.id;
      b.dataset.stage = n.stage;
      b.append(
        element('small', 'sequence-stage', stages[n.stage]),
        element('span', 'step-name', n.label),
        companyIdentity(n),
        element('small', 'sequence-location', n.place),
      );
      step.append(b);
      for (const e of network) {
        if (e.from !== n.id) continue;
        const target = nodes[e.to].label;
        const route = button(target, () => pick({ kind: 'edge', id: e.id }, true, true), 'step-route');
        route.dataset.wire = e.id;
        route.classList.toggle('is-recorded', e.scope === 'verified-relationship');
        route.title = e.label;
        route.setAttribute('aria-label', n.label + ' to ' + target + ' · ' + e.label);
        step.append(route);
      }
      index.append(step);
    }
    sites.forEach(addStep);
    sequence.scrollLeft = 0;
    updatePaging();
  }
  return {
    setPart(id, focusNode) {
      if (part === parts[id]) {
        if (focusNode && sites.some((node) => node.id === focusNode)) pick({ kind: 'node', id: focusNode }, true);
        return;
      }
      part = parts[id];
      network = part.edgeIds.map((key) => edges[key]);
      sites = [...new Set(network.flatMap((e) => [e.from, e.to]))].map((key) => nodes[key]);
      root.querySelector('#supply-title').textContent = part.label;
      root.querySelector('#supply-summary').textContent = part.summary;
      root.querySelector('#geometry-note').textContent = part.geometry;
      root.querySelector('#atlas-references').replaceChildren(sourceLinks([...part.sources, ...reading]));
      root.querySelector('#step-count').textContent =
        sites.length + ' steps · ' + network.length + ' connections';
      renderIndex();
      globe?.setData(sites, network);
      const fromStudy = focusNode && sites.some((node) => node.id === focusNode);
      pick({ kind: 'node', id: fromStudy ? focusNode : part.focusNode }, fromStudy ? true : 'opening');
      root.dataset.part = id;
    },
    resize: updatePaging,
    destroy() {
      disposed = true;
      visibility.disconnect();
      globe?.destroy();
      observer.disconnect();
      sequence.removeEventListener('scroll', updatePaging);
    },
  };
}
