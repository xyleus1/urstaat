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

export function createAtlas(root, plate) {
  const canvas = plate.querySelector('#supply-globe'),
    detail = root.querySelector('#step-detail');
  const index = root.querySelector('#stage-index'),
    mapButtons = plate.querySelector('.globe-controls');
  const sequence = index.parentElement;
  const mapHint = plate.querySelector('#map-use'),
    flatButtons = [...plate.querySelectorAll('[data-projection]')];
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
      plate.querySelector('.map-toolbar').hidden = true;
      plate.querySelector('.atlas-legend').hidden = true;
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
  function linksGroup(parent, label, paths, direction) {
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
    parent.append(wrap);
  }
  function renderDetail() {
    detail.replaceChildren();
    if (!selected) return;
    const record = element('div', 'step-record');
    const links = element('div', 'step-links');
    detail.append(record, links);
    if (selected.kind === 'node') {
      const node = nodes[selected.id];
      record.append(
        roleLabel(stages[node.stage], node.stage),
        element('h3', null, node.label),
        companyIdentity(node, { showSite: true }),
        element('p', 'step-location', node.place),
        element('p', 'step-prose', node.detail),
      );
      record.append(
        element('p', 'scope-type', scopeNames[node.scope] || node.scope),
        sourceLinks(node.sources),
      );
      linksGroup(
        links,
        'Inputs',
        network.filter((e) => e.to === node.id),
        'input',
      );
      linksGroup(
        links,
        'Feeds into',
        network.filter((e) => e.from === node.id),
        'output',
      );
    } else {
      const edge = edges[selected.id];
      record.append(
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
      links.append(ends);
      record.append(sourceLinks(edge.sources));
    }
    plate.querySelector('.map-step').textContent = record.querySelector('h3').textContent;
  }
  function pick(item, focus, moveFocus = false) {
    selected = item;
    selectionFocus = focus;
    renderDetail();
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
    for (const { edge, path } of routes) {
      path.classList.toggle(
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
  sequence.addEventListener('scroll', updatePaging, { passive: true });
  for (const control of [back, next]) {
    control.onclick = () => {
      const column = index.querySelector('.stage-column');
      if (!column) return;
      const stride = column.getBoundingClientRect().width + parseFloat(getComputedStyle(index).columnGap);
      // Keep one common column in view when paging through a long process.
      const page = Math.max(1, Math.round(sequence.clientWidth / stride) - 1);
      sequence.scrollBy({
        left: Number(control.dataset.sequenceScroll) * page * stride,
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
      });
    };
  }

  function makeStep(n) {
    const b = button('', () => pick({ kind: 'node', id: n.id }, true, true), 'index-step');
    b.dataset.site = n.id;
    b.dataset.stage = n.stage;
    b.append(
      element('small', 'sequence-stage', stages[n.stage]),
      element('span', 'step-name', n.label),
      companyIdentity(n),
      element('small', 'sequence-location', n.place),
    );
    // Trace both ends of this operation without changing the open record.
    function trace(active) {
      for (const { edge, path } of routes) {
        if (edge.from === n.id || edge.to === n.id) path.classList.toggle('is-traced', active);
      }
    }
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') trace(true); });
    b.addEventListener('pointerleave', () => trace(false));
    b.addEventListener('focus', () => trace(b.matches(':focus-visible')));
    b.addEventListener('blur', () => trace(false));
    return b;
  }

  const diagram = index.querySelector('svg');
  const wires = diagram.querySelector('g');
  let routes = [];
  function makeWire(edge, stops) {
    const ns = diagram.namespaceURI;
    const path = document.createElementNS(ns, 'path');
    path.dataset.wire = edge.id;
    path.classList.toggle('is-recorded', edge.scope === 'verified-relationship');
    const hit = document.createElementNS(ns, 'path');
    hit.setAttribute('class', 'wire-hit');
    hit.setAttribute('role', 'button');
    hit.setAttribute('tabindex', '0');
    hit.dataset.edge = edge.id;
    const label = nodes[edge.from].label + ' to ' + nodes[edge.to].label + ' · ' + edge.label;
    hit.setAttribute('aria-label', label);
    const title = document.createElementNS(ns, 'title');
    title.textContent = label;
    hit.append(title);
    const activate = () => pick({ kind: 'edge', id: edge.id }, true, true);
    hit.addEventListener('click', activate);
    hit.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate();
    });
    wires.append(path, hit);
    return { edge, path, hit, stops };
  }

  // Fan connections out in the same vertical order as the adjacent column.
  function port(box, neighbors, other) {
    if (neighbors.length === 1) return box.y;
    const i = neighbors.filter(n => n.order < other.order).length;
    const gap = Math.min(26, (box.height - 22) / (neighbors.length - 1));
    return box.y + (i - (neighbors.length - 1) / 2) * gap;
  }

  // Measure the rendered blocks so wrapped company names, late font loads
  // and changes in screen width keep arrows attached to the same steps.
  function drawWires() {
    updatePaging();
    const ref = index.getBoundingClientRect();
    if (!ref.width) return;
    const boxes = new Map();
    for (const el of index.querySelectorAll('.index-step, .wire-space')) {
      const b = el.getBoundingClientRect();
      boxes.set(el, {
        left: b.left - ref.left, right: b.right - ref.left,
        y: b.top - ref.top + b.height / 2, height: b.height,
      });
    }
    for (const { path, hit, stops } of routes) {
      let d = '';
      for (let i = 1; i < stops.length; i++) {
        const from = stops[i - 1], to = stops[i];
        const a = boxes.get(from.el), b = boxes.get(to.el);
        const y1 = port(a, from.outputs, to), y2 = port(b, to.inputs, from);
        const mid = (a.right + b.left) / 2;
        d += i === 1 ? `M${a.right},${y1}` : ` H${a.right}`;
        d += ` C${mid},${y1} ${mid},${y2} ${b.left},${y2}`;
      }
      path.setAttribute('d', d);
      hit.setAttribute('d', d);
    }
  }
  const observer = new ResizeObserver(drawWires);

  // A step and a clear passage for a long wire both occupy one row.
  function row(el) {
    return { el, inputs: [], outputs: [] };
  }

  // Work back from the finished parts so short branches can join the
  // sequence near their consumers. Spread crowded columns into available
  // space on the left, always keeping a step after its prerequisites.
  function placeSteps(steps) {
    const distance = new Map();
    function remaining(id) {
      if (!distance.has(id)) {
        const outputs = network.filter(e => e.from === id);
        distance.set(id, Math.max(0, ...outputs.map(e => 1 + remaining(e.to))));
      }
      return distance.get(id);
    }
    const last = Math.max(...sites.map(n => remaining(n.id)));
    const sizes = Array(last + 1).fill(0);
    for (const [id, step] of steps) {
      step.column = last - distance.get(id);
      step.order = step.column;
      sizes[step.column]++;
    }
    for (const [id, step] of steps) {
      const inputs = network.filter(e => e.to === id);
      const first = Math.max(0, ...inputs.map(e => 1 + steps.get(e.from).column));
      if (first === step.column) continue;
      const smallest = Math.min(...sizes.slice(first, step.column));
      if (sizes[step.column] > smallest + 1) {
        sizes[step.column]--;
        step.column = sizes.indexOf(smallest, first);
        sizes[step.column]++;
      }
    }
    const columns = sizes.map(() => []);
    for (const step of steps.values()) columns[step.column].push(step);
    return columns;
  }

  function renderIndex() {
    observer.disconnect();
    index.replaceChildren(diagram);
    wires.replaceChildren();
    const steps = new Map(sites.map(n => [n.id, row(makeStep(n))]));
    const columns = placeSteps(steps);
    routes = network.map((edge) => {
      const from = steps.get(edge.from), to = steps.get(edge.to);
      const stops = [from];
      for (let i = from.column + 1; i < to.column; i++) {
        const space = row(element('span', 'wire-space'));
        columns[i].push(space);
        stops.push(space);
      }
      stops.push(to);
      for (let i = 1; i < stops.length; i++) {
        stops[i - 1].outputs.push(stops[i]);
        stops[i].inputs.push(stops[i - 1]);
      }
      return makeWire(edge, stops);
    });

    // Group branches by the average row of their destinations. Break ties
    // by origin so that paths from the same source stay together.
    const average = neighbors => neighbors.reduce((sum, n) => sum + n.order, 0) / neighbors.length;
    for (const column of columns) {
      for (const step of column) {
        if (step.inputs.length) step.order = average(step.inputs);
      }
    }
    const destination = step => step.outputs.length ? average(step.outputs) : 0;
    for (const column of columns.reverse()) {
      column.sort((a, b) => destination(a) - destination(b) || a.order - b.order);
      const section = element('div', 'stage-column');
      column.forEach((step, i) => {
        step.order = i;
        section.append(step.el);
      });
      index.prepend(section);
    }
    sequence.scrollLeft = 0;
    observer.observe(index);
    for (const step of steps.values()) observer.observe(step.el);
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
    resize: drawWires,
    destroy() {
      disposed = true;
      visibility.disconnect();
      globe?.destroy();
      observer.disconnect();
      sequence.removeEventListener('scroll', updatePaging);
    },
  };
}
