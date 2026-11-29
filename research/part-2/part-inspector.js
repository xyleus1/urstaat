import { robotParts, studyCatalog } from './robot-parts.js?v=inline-1';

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
function sideOf(id, side) {
  return robotParts[id].bilateral && side === 'right' ? 'right' : 'left';
}

// The evidence controls remain available while geometry loads or when only the poster is supported.
export function mountInlineStudy(host, id, side, { onTrace, onClose, allow3D = true } = {}) {
  const part = robotParts[id];
  const study = studyCatalog[part.study];
  const heading = element('h3', 'study-title', part.label);
  heading.tabIndex = -1;
  const header = element('div', 'study-head');
  const close = button('study-close', '×');
  close.setAttribute('aria-label', 'Close part study');
  close.addEventListener('click', () => onClose?.());
  header.append(heading, close);
  const trace = element('a', 'cutaway-trace', 'Trace →');
  const footer = element('div', 'study-foot');
  const info = element('p', 'study-detail');
  info.setAttribute('aria-live', 'polite');
  const children = [header];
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
    const destination = new URL('../part-3/', import.meta.url);
    destination.searchParams.set('part', id);
    if (piece) destination.searchParams.set('node', piece.node);
    trace.href = destination.href;
    trace.title = target;
    trace.setAttribute('aria-label', target);
    renderer?.selectPiece(selected);
  }
  trace.addEventListener('click', (event) => {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
      onTrace?.(selected);
  });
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
    children.push(info, footer);
  }
  host.replaceChildren(...children);
  host.dataset.part = id;
  host.dataset.side = side;
  choose(-1);
  const ready = (async () => {
    if (!study) return false;
    try {
      const { mountTakuCutaway } = await import('../../hero/taku-cutaways.js?v=drift-1');
      if (dead) return false;
      renderer = mountTakuCutaway(viewport, {
        part: part.study,
        allow3D,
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
    heading,
    selectPiece: choose,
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

export function createInspector({ onCloseStudy, onRestoreStudy } = {}) {
  const panel = document.querySelector('#part-study');
  const host = document.querySelector('#part-study-host');
  const listeners = new AbortController();
  let assembly, opener;
  let live = true;
  function close({ restoreFocus = true } = {}) {
    if (!assembly) return;
    assembly.destroy();
    assembly = undefined;
    panel.hidden = true;
    if (restoreFocus && opener?.isConnected) opener.focus({ preventScroll: true });
    opener = undefined;
    if (history.state?.takuStudy) {
      const { takuStudy, ...state } = history.state;
      history.replaceState(state, '');
    }
    onCloseStudy?.();
  }
  function open(id, side = 'left', trigger = document.activeElement) {
    if (!live || !Object.hasOwn(robotParts, id)) return;
    const which = sideOf(id, side);
    assembly?.destroy();
    opener = trigger;
    panel.hidden = false;
    assembly = mountInlineStudy(host, id, which, {
      allow3D: document.querySelector('.taku-stage').dataset.graphics === 'hardware',
      onTrace: (piece) => {
        history.replaceState({ ...history.state, takuStudy: { id, side: which, piece } }, '');
      },
      onClose: close,
    });
    assembly.heading.focus({ preventScroll: true });
    return assembly.ready;
  }
  panel.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    },
    { signal: listeners.signal },
  );
  function restore(event) {
    if (event.persisted || performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return;
    const saved = history.state?.takuStudy;
    if (!saved || !Object.hasOwn(robotParts, saved.id)) return;
    if (onRestoreStudy) onRestoreStudy(saved.id, sideOf(saved.id, saved.side));
    else open(saved.id, sideOf(saved.id, saved.side), document.querySelector('#taku-canvas'));
    assembly?.selectPiece(saved.piece);
    host.querySelector('.cutaway-trace')?.focus({ preventScroll: true });
  }
  window.addEventListener('pageshow', restore, { signal: listeners.signal });
  return {
    open,
    close,
    dispose() {
      live = false;
      listeners.abort();
      assembly?.destroy();
    },
  };
}
