import { robotParts, studyCatalog } from './robot-parts.js?v=gripper-1';

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}
function button(className, label) {
  const control = element('button', className, label);
  control.type = 'button';
  return control;
}

// The evidence controls remain available while geometry loads or when only the poster is supported.
export function mountInlineStudy(host, id, side, { onTrace, allow3D = true } = {}) {
  const part = robotParts[id];
  const study = studyCatalog[part.study];
  const trace = button('cutaway-trace', 'Trace →');
  const footer = element('div', 'study-foot');
  const info = element('p', 'study-detail');
  info.setAttribute('aria-live', 'polite');
  const children = [];
  const pieceButtons = [];
  let selected = -1,
    renderer,
    dead = false,
    viewport,
    poster;
  function choose(index) {
    selected = study?.parts[index] ? index : -1;
    const piece = study?.parts[selected];
    pieceButtons.forEach((control, index) =>
      control.setAttribute('aria-pressed', String(index === selected)),
    );
    host.dataset.selected = String(selected);
    info.textContent = piece?.detail || (study ? '' : part.info);
    info.hidden = !info.textContent;
    const target = piece?.trace || 'Trace ' + part.label.toLowerCase();
    trace.title = target;
    trace.setAttribute('aria-label', target);
    renderer?.selectPiece(selected);
  }
  trace.addEventListener('click', () => onTrace?.(study?.parts[selected]?.node || part.node));
  footer.append(trace);
  if (study) {
    viewport = element('div', 'study-viewport');
    poster = element('img', 'study-poster');
    poster.src = new URL('cutaways/' + part.study + '.webp', import.meta.url);
    poster.alt = study.title + ', with its parts separated along the assembly axis.';
    viewport.append(poster);
    const pieces = element('div', 'study-pieces');
    pieces.setAttribute('role', 'group');
    pieces.setAttribute('aria-label', 'Pieces of the ' + study.title.toLowerCase());
    study.parts.forEach(({ name }, index) => {
      const control = button('study-piece', name);
      control.dataset.piece = String(index);
      control.addEventListener('click', () => choose(selected === index ? -1 : index));
      pieceButtons.push(control);
      pieces.append(control);
    });
    const stopPreview = () => renderer?.previewPiece(-1);
    pieces.addEventListener('pointerover', (event) => {
      const target = event.target.closest('[data-piece]');
      if (event.pointerType === 'mouse' && target) renderer?.previewPiece(Number(target.dataset.piece));
    });
    pieces.addEventListener('pointerleave', stopPreview);
    pieces.addEventListener('focusin', (event) => renderer?.previewPiece(Number(event.target.dataset.piece)));
    pieces.addEventListener('focusout', stopPreview);
    const sources = element('details', 'study-sources');
    sources.append(
      element('summary', null, 'About this study'),
      element('p', null, study.summary),
      element('p', null, study.caption),
    );
    for (const [label, url] of study.links) {
      const a = element('a', '', label);
      a.href = url;
      sources.append(a);
    }
    children.push(viewport, pieces, info, footer, sources);
  } else {
    // Use the existing close-up for parts without an exploded model.
    const still = element('img', 'study-poster');
    still.src = new URL('stills/' + (side === 'right' ? 'right-' : '') + id + '.webp?v=drift-1', import.meta.url);
    still.alt = part.label;
    children.push(still, info, footer);
  }
  host.replaceChildren(...children);
  host.dataset.part = id;
  host.dataset.side = side;
  choose(-1);
  const ready = (async () => {
    if (!study) return false;
    try {
      const [{ mountTakuCutaway }, useWebGL] = await Promise.all([
        import('../../hero/taku-cutaways.js?v=gripper-1'), allow3D,
      ]);
      if (dead) return false;
      renderer = mountTakuCutaway(viewport, {
        part: part.study,
        allow3D: useWebGL,
        preferenceHost: host,
        onSelect: choose,
      });
      renderer.selectPiece(selected);
      return await renderer.ready;
    } catch {
      if (!dead) viewport.replaceChildren(poster);
      return false;
    }
  })();
  return {
    ready,
    destroy() {
      dead = true;
      renderer?.destroy();
      host.replaceChildren();
      delete host.dataset.selected;
      delete host.dataset.side;
      delete host.dataset.part;
    },
  };
}

export function createInspector(allow3D) {
  const host = document.querySelector('#part-study-host');
  const plate = document.querySelector('.atlas-plate');
  const map = document.querySelector('#supply-map');
  const status = map.querySelector('#atlas-load');
  let assembly, atlas, loadingAtlas, version = 0;

  async function selectAtlas(id, node) {
    const ticket = ++version;
    if (!atlas) {
      status.hidden = false;
      status.textContent = 'Loading manufacturing sequence…';
    }
    try {
      loadingAtlas ||= import('./supply-map.js?v=single-1')
        .then(({ createAtlas }) => createAtlas(map, plate))
        .catch((error) => {
          loadingAtlas = undefined;
          throw error;
        });
      const loaded = await loadingAtlas;
      if (ticket !== version) return;
      atlas = loaded;
      status.hidden = true;
      plate.hidden = false;
      map.querySelector('.atlas-body').hidden = false;
      atlas.setPart(id, node);
      atlas.resize();
      if (node) {
        const step = map.querySelector('[data-site][aria-current="true"]');
        step.focus({ preventScroll: true });
        step.scrollIntoView({ block: 'center', inline: 'nearest' });
      }
    } catch {
      if (ticket !== version) return;
      status.hidden = false;
      status.textContent = 'Manufacturing sequence could not load. ';
      const retry = button('text-control', 'Try again');
      retry.addEventListener('click', () => selectAtlas(id, node));
      status.append(retry);
    }
  }
  return {
    open(id, side) {
      if (host.dataset.part === id && host.dataset.side === side) return;
      assembly?.destroy();
      assembly = mountInlineStudy(host, id, side, {
        allow3D,
        onTrace: node => selectAtlas(id, node),
      });
      map.dataset.side = side;
      selectAtlas(id);
    },
    dispose() {
      ++version;
      assembly?.destroy();
      loadingAtlas?.then(loaded => loaded.destroy(), () => {});
    },
  };
}
