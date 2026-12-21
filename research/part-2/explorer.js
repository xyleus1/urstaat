import { createInspector } from './part-inspector.js?v=columns-1';
import { installTouchCamera } from './taku-gestures.js?v=touch-1';
import { robotParts } from './robot-parts.js?v=gripper-1';
import { mountCallouts } from './robot-callouts.js?v=columns-1';
import { mountTakuAtmosphere } from './taku-atmosphere.js?v=drift-1';

const stage = document.querySelector('.taku-stage');
const surface = stage.querySelector('.taku-surface');
let canvas = document.querySelector('#taku-canvas');
const still = document.querySelector('#still');
const image = still.querySelector('img');
const status = stage.querySelector('.stage-status');
const tools = stage.querySelector('.stage-tools');
const zoomButtons = [...tools.querySelectorAll('[data-zoom]')];
const mobile = matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 1100px)');
const normalizeSide = (id, side) => robotParts[id].bilateral && side === 'right' ? 'right' : 'left';

function linkedView() {
  const fragment = location.hash.slice(1) || 'overview';
  const right = fragment.startsWith('right-');
  const id = right ? fragment.slice(6) : fragment;
  if (!Object.hasOwn(robotParts, id) || (right && !robotParts[id].bilateral)) return null;
  return [id, right ? 'right' : 'left'];
}
let [cameraView, cameraSide] = linkedView() || ['overview', 'left'];
let selectedPart = cameraView, selectedSide = cameraSide, openKey;
let controller, disposed = false;
let posterAnchors, posterSurfaces, decodedPlate;
const surfaceIds = ['overview', 'side', 'face', 'shoulder', 'elbow', 'wrist', 'claw', 'waist', 'base'];
const atmosphere = mountTakuAtmosphere(stage);
const callouts = mountCallouts(stage.querySelector('.robot-callouts'), openStudy);
const inspector = createInspector({
  onStudySelect(id, trigger) {
    const pin = stage.querySelector('[data-callout][data-part="' + id + '"]:not([hidden])');
    openStudy(id, pin?.dataset.side || selectedSide, trigger);
  },
  onPreview(id, active) {
    if (active) stage.dataset.preview = id;
    else if (stage.dataset.preview === id) delete stage.dataset.preview;
    else return;
    highlight();
  },
  onAtlasSelect(id, side) {
    mark(id, side);
    if (stage.dataset.mode !== 'live') showStill(id, normalizeSide(id, side));
  },
  onCloseStudy() {
    openKey = undefined;
    highlight();
  },
});

function highlight() {
  // A preview follows the visible pin, leaving the chosen arm and camera intact.
  const preview = stage.dataset.preview;
  const part = preview || selectedPart;
  const pinSide = callouts.select(part, preview ? undefined : selectedSide, openKey);
  controller?.selectPart(part, preview ? pinSide : selectedSide);
}
function mark(id, side) {
  if (!Object.hasOwn(robotParts, id)) return;
  delete stage.dataset.preview;
  selectedPart = id;
  selectedSide = normalizeSide(id, side);
  stage.dataset.part = selectedPart;
  stage.dataset.side = selectedSide;
  highlight();
}
function openStudy(id, side, opener) {
  if (!Object.hasOwn(robotParts, id)) return;
  const which = normalizeSide(id, side);
  if (openKey === id && opener?.matches('[data-callout]')) {
    inspector.close();
    return;
  }
  inspector.open(id, which, opener || canvas);
  openKey = id;
  mark(id, which);
  // A lower thumbnail can be visible while the top of the gallery is behind the ribbon.
  const panel = document.querySelector('#part-study');
  const box = panel.getBoundingClientRect();
  const extra = box.top + Math.min(box.height, 210) + 12 - innerHeight;
  if (box.top < document.querySelector('.chapter-ribbon').getBoundingClientRect().bottom) {
    panel.scrollIntoView({ block: 'start' });
  } else if (extra > 0) window.scrollBy({ top: extra });
}

function showStill(id = cameraView, side = cameraSide) {
  const base = 'stills/' + (side === 'right' ? 'right-' : '') + id;
  still.dataset.part = id;
  still.dataset.side = side;
  still.querySelector('source').srcset = base + '-mobile.webp?v=drift-1';
  image.src = base + '.webp?v=drift-1';
  image.alt = 'Dyna Taku, ' + robotParts[id].label.toLowerCase() + ' view.';
  if (stage.dataset.mode !== 'live' && image.complete) updatePosterLinks();
}
function posterGeometry() {
  if (!image.naturalWidth || !image.naturalHeight) return;
  const rect = image.getBoundingClientRect();
  const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
  const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
  return { rect, width, height, left: (rect.width - width) / 2, top: (rect.height - height) / 2 };
}
function updatePosterLinks() {
  if (stage.dataset.mode === 'live' || disposed) return;
  const g = posterGeometry();
  if (!g || !g.rect.width || !image.currentSrc) return;
  const name = new URL(image.currentSrc).pathname.split('/').pop();
  callouts.update((posterAnchors?.[name] || []).map(a => ({
    ...a, x: (g.left + a.x * g.width) / g.rect.width, y: (g.top + a.y * g.height) / g.rect.height,
  })));
}
image.addEventListener('load', updatePosterLinks);
const posterSize = new ResizeObserver(updatePosterLinks);
posterSize.observe(surface);
function useStills() {
  controller?.dispose();
  controller = undefined;
  stage.dataset.mode = 'stills';
  delete stage.dataset.settled;
  pendingYaw = pendingPitch = 0;
  pendingReset = false;
  pendingZoom.length = 0;
  tools.disabled = true;
  tools.hidden = true;
  canvas.removeAttribute('tabindex');
  canvas.setAttribute('aria-hidden', 'true');
  status.textContent = '3D unavailable';
  showStill(selectedPart, selectedSide);
}
function loadPosterPicking() {
  // Let the printed plate work as soon as it appears, including during a slow first live frame.
  fetch(new URL('assets/still-anchors.json?v=field-1', import.meta.url))
    .then(r => r.ok ? r.json() : {}).then(value => { posterAnchors = value; updatePosterLinks(); }).catch(() => {});
  fetch(new URL('assets/still-surfaces.json?v=field-1', import.meta.url))
    .then(r => r.ok ? r.json() : {}).then(value => { posterSurfaces = value; }).catch(() => {});
}
function posterHit(event) {
  const g = posterGeometry();
  if (stage.dataset.mode === 'live' || !g || !image.currentSrc) return;
  const filename = new URL(image.currentSrc).pathname.split('/').pop();
  const plate = posterSurfaces?.[filename];
  if (!plate) return;
  const [cols, rows, data] = plate;
  if (decodedPlate?.filename !== filename) {
    const runs = atob(data), pixels = new Uint8Array(cols * rows);
    let cursor = 0;
    for (let i = 0; i < runs.length; i += 2) {
      const count = runs.charCodeAt(i);
      pixels.fill(runs.charCodeAt(i + 1), cursor, cursor + count);
      cursor += count;
    }
    decodedPlate = { filename, pixels };
  }
  const x = Math.floor((event.clientX - g.rect.left - g.left) / g.width * cols);
  const y = Math.floor((event.clientY - g.rect.top - g.top) / g.height * rows);
  if (x < 0 || y < 0 || x >= cols || y >= rows) return;
  const code = decodedPlate.pixels[y * cols + x];
  if (code) return [surfaceIds[(code - 1) % 9], code > 9 ? 'right' : 'left'];
}
still.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  still.style.cursor = posterHit(event) ? 'pointer' : '';
});
still.addEventListener('click', event => {
  if (stage.dataset.mode !== 'stills') return;
  const hit = callouts.hitPin(event) || posterHit(event);
  if (hit) openStudy(...hit, still);
});

// The surface survives both initial loading and a slow GPU's handoff to Canvas 2D.
let loadingDrag, pendingYaw = 0, pendingPitch = 0;
function moveCamera(dx, dy, zoom = 1) {
  const scale = Math.PI / Math.max(1, surface.clientHeight);
  const yaw = -dx * scale * 2, pitch = -dy * scale;
  if (controller) {
    if (dx || dy) controller.orbitStep(yaw, pitch);
    if (zoom !== 1) controller.zoom(zoom);
  } else {
    pendingYaw += yaw;
    pendingPitch += pitch;
    if (zoom !== 1) pendingZoom.push(zoom);
  }
}
installTouchCamera(surface, moveCamera, { enabled: () => stage.dataset.mode !== 'stills' });
surface.addEventListener('pointerdown', event => {
  if (stage.dataset.mode === 'stills') return;
  if (!event.isPrimary) {
    // The other finger may land on a callout rather than the underlying canvas.
    controller?.cancelPick();
    loadingDrag = undefined;
    return;
  }
  if (event.target !== canvas && !still.contains(event.target)) return;
  if (event.button !== 0) return;
  const hit = callouts.hitPin(event) || posterHit(event);
  loadingDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, hit, moved: false, bridged: !controller };
  if (controller) return;
  if (event.pointerType !== 'touch' && still.contains(event.target)) still.focus({ preventScroll: true });
  surface.setPointerCapture(event.pointerId);
});
surface.addEventListener('pointermove', event => {
  if (loadingDrag?.id !== event.pointerId) return;
  if (!loadingDrag.bridged) {
    // The live renderer applies this move. Keep its endpoint in case it is replaced.
    if (loadingDrag.hit && Math.hypot(event.clientX - loadingDrag.x, event.clientY - loadingDrag.y) < 4) return;
    loadingDrag.moved = true;
    loadingDrag.x = event.clientX;
    loadingDrag.y = event.clientY;
    return;
  }
  const dx = event.clientX - loadingDrag.x, dy = event.clientY - loadingDrag.y;
  if (!loadingDrag.moved && Math.hypot(dx, dy) < 5) return;
  loadingDrag.moved = true;
  loadingDrag.x = event.clientX;
  loadingDrag.y = event.clientY;
  if (event.pointerType !== 'touch') moveCamera(dx, dy);
});
surface.addEventListener('pointerup', event => {
  if (loadingDrag?.id !== event.pointerId) return;
  const { moved, hit, x, y } = loadingDrag;
  loadingDrag = undefined;
  if (moved || !hit || Math.hypot(event.clientX - x, event.clientY - y) >= 5) return;
  // A pin can span a gap between the fingers. Resolve its tap before the
  // renderer picks a different surface through the gap.
  controller?.cancelPick();
  openStudy(...hit, controller ? canvas : still);
}, { capture: true });
surface.addEventListener('lostpointercapture', event => {
  if (loadingDrag?.id === event.pointerId && (!loadingDrag.bridged || event.target === surface)) loadingDrag = undefined;
});
surface.addEventListener('pointercancel', () => { loadingDrag = undefined; });

function setCamera(id, which) {
  pendingYaw = pendingPitch = 0;
  pendingReset = false;
  pendingZoom.length = 0;
  loadingDrag = undefined;
  cameraView = id;
  cameraSide = which;
  stage.dataset.view = id;
  if (controller) controller.setView(id, { side: which });
  else showStill();
}
addEventListener('hashchange', () => {
  const target = linkedView();
  if (!target) return;
  inspector.close({ restoreFocus: false });
  setCamera(...target);
  mark(...target);
  inspector.init(...target);
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (openKey) {
    event.preventDefault();
    inspector.close();
  } else if (event.target === canvas) {
    canvas.blur();
  }
});
let pendingReset = false;
const pendingZoom = [];
function applyCameraButton(button) {
  if (!button || button.matches(':disabled')) return;
  if (button.id === 'reset') {
    cameraView = 'overview';
    cameraSide = 'left';
    stage.dataset.view = cameraView;
    pendingYaw = pendingPitch = 0;
    pendingZoom.length = 0;
    pendingReset = !controller;
    controller?.reset();
    highlight();
  } else {
    const factor = Number(button.dataset.zoom);
    if (controller) controller.zoom(factor);
    else pendingZoom.push(factor);
  }
}

// Some touch browsers swallow the first synthesized click after a quick orbit swipe.
let toolbarTap, handledTouchButton;
tools.addEventListener('pointerdown', event => {
  handledTouchButton = undefined;
  const button = event.target.closest('button');
  toolbarTap = event.pointerType === 'touch' && event.isPrimary && button
    ? { id: event.pointerId, button, x: event.clientX, y: event.clientY } : undefined;
});
tools.addEventListener('pointermove', event => {
  if (toolbarTap?.id === event.pointerId && Math.hypot(event.clientX - toolbarTap.x, event.clientY - toolbarTap.y) > 8)
    toolbarTap = undefined;
});
tools.addEventListener('pointercancel', () => { toolbarTap = undefined; });
tools.addEventListener('pointerup', event => {
  if (toolbarTap?.id !== event.pointerId) return;
  const { button, x, y } = toolbarTap;
  toolbarTap = undefined;
  if (Math.hypot(event.clientX - x, event.clientY - y) > 8 || !button.contains(document.elementFromPoint(event.clientX, event.clientY))) return;
  handledTouchButton = button;
  button.focus({ preventScroll: true });
  applyCameraButton(button);
});
tools.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (event.detail && handledTouchButton === button) {
    handledTouchButton = undefined;
    return;
  }
  applyCameraButton(button);
});

function graphicsReady() {
  if (!window.WebGL2RenderingContext) return Promise.resolve('unavailable');
  if (!window.Worker || !window.OffscreenCanvas) return Promise.resolve('unknown');
  return new Promise((resolve) => {
    let worker;
    try {
      worker = new Worker(new URL('gpu-check.js?v=studio-3', import.meta.url));
    } catch {
      resolve('unknown');
      return;
    }
    let timer = setTimeout(() => finish('unavailable'), 1900);
    function finish(result) {
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    }
    worker.onmessage = ({ data }) => {
      if (data !== 'probing') finish(data);
    };
    worker.onerror = () => finish('unknown');
  });
}

let generation = 0;
let request;
let deadline;
async function openRenderer(graphics) {
  const session = ++generation;
  clearTimeout(deadline);
  request?.abort();
  const oldCanvas = canvas;
  const previous = controller?.getState();
  tools.disabled = !previous;
  if (previous && loadingDrag && !loadingDrag.bridged && oldCanvas.hasPointerCapture(loadingDrag.id)) {
    loadingDrag.bridged = true;
    surface.setPointerCapture(loadingDrag.id);
  }
  controller?.dispose();
  controller = undefined;
  const hardware = graphics === 'hardware' || graphics === 'unknown';
  const tier = hardware ? (mobile.matches ? 'mobile' : 'desktop') : 'cpu';
  stage.dataset.graphics = graphics;
  if (!previous) {
    stage.dataset.mode = 'loading';
    stage.dataset.tier = tier;
  } else delete stage.dataset.settled;
  if (!previous) showStill(selectedPart, selectedSide);
  status.textContent = previous ? '' : 'Loading model';
  const fresh = canvas.cloneNode(false);
  fresh.removeAttribute('style');
  fresh.removeAttribute('data-part-hovered');
  if (previous) {
    fresh.removeAttribute('id');
    fresh.style.visibility = 'hidden';
    oldCanvas.after(fresh);
  } else {
    oldCanvas.replaceWith(fresh);
    canvas = fresh;
  }
  const opening = cameraView,
    openingSide = cameraSide;
  const stale = () => disposed || session !== generation;
  const callbacks = {
    canvas: fresh,
    initialView: opening,
    initialSide: openingSide,
    previous,
    onSettled(id) {
      if (!stale()) stage.dataset.settled = id;
    },
    onPick(id, side) {
      if (!stale()) openStudy(id, side, canvas);
    },
    onInspect(id, side) {
      if (stale()) return;
      if (stage.dataset.preview) openStudy(selectedPart, selectedSide, canvas);
      else openStudy(id, side, canvas);
    },
    onAnchors(anchors, pose) {
      if (stale()) return;
      callouts.update(anchors);
      if (pose) atmosphere.setPose(pose);
    },
    onZoomChange({ canZoomIn, canZoomOut }) {
      if (stale()) return;
      for (const b of zoomButtons) {
        const disabled = Number(b.dataset.zoom) > 1 ? !canZoomIn : !canZoomOut;
        if (b.disabled !== disabled) b.disabled = disabled;
      }
    },
    onError(error) {
      if (stale()) return;
      if (hardware) {
        openRenderer('unavailable');
        return;
      }
      useStills();
      console.warn('The interactive robot could not initialize.', error);
    },
  };
  try {
    let next;
    if (hardware) {
      // A successful context probe may still precede a blocked real shader compile.
      // The replacement canvas is independent of the abandoned driver context.
      request = new AbortController();
      const assetUrl = new URL('assets/taku-' + tier + '.glb', import.meta.url).href;
      const assetData = fetch(assetUrl, { signal: request.signal }).then((response) => {
        if (!response.ok) throw Error('Model returned HTTP ' + response.status);
        return response.arrayBuffer();
      });
      assetData.catch(() => {});
      const [{ mountTaku }] = await Promise.all([import('./taku-viewer.min.js?v=startup-1'), assetData]);
      if (stale()) return;
      deadline = setTimeout(() => {
        if (!stale()) openRenderer('unavailable');
      }, 6500);
      next = await mountTaku({
        ...callbacks,
        assetUrl,
        assetData,
        mobile: mobile.matches,
        antialiasing: mobile.matches ? 'software' : 'auto',
        onSlow: () => {
          if (!stale()) openRenderer('slow');
        },
      });
    } else {
      const { mountCpu } = await import('./taku-cpu.js?v=touch-1');
      if (stale()) return;
      next = await mountCpu(callbacks);
    }
    if (stale()) {
      next.dispose();
      if (previous) fresh.remove();
      return;
    }
    clearTimeout(deadline);
    controller = next;
    const restoreFocus = document.activeElement === oldCanvas || document.activeElement === still;
    if (previous) {
      oldCanvas.remove();
      fresh.id = 'taku-canvas';
      fresh.style.removeProperty('visibility');
      canvas = fresh;
    }
    if (hardware) stage.dataset.graphics = 'hardware';
    stage.dataset.tier = tier;
    stage.dataset.mode = 'live';
    if (pendingReset || cameraView !== opening || cameraSide !== openingSide) controller.setView(cameraView, { immediate: true, side: cameraSide });
    else stage.dataset.settled = cameraView;
    pendingReset = false;
    for (const factor of pendingZoom) controller.zoom(factor);
    pendingZoom.length = 0;
    highlight();
    canvas.removeAttribute('aria-hidden');
    canvas.tabIndex = 0;
    if (pendingYaw || pendingPitch) {
      controller.orbitStep(pendingYaw, pendingPitch);
      pendingYaw = pendingPitch = 0;
    }
    if (restoreFocus) canvas.focus({ preventScroll: true });
    tools.disabled = false;
    status.textContent = '';
    tools.hidden = false;
    performance.mark('taku-interactive');
  } catch (error) {
    if (stale()) return;
    clearTimeout(deadline);
    if (hardware) {
      await openRenderer('unavailable');
      return;
    }
    if (previous) {
      fresh.remove();
      canvas = oldCanvas;
    }
    useStills();
    console.warn('The interactive robot could not initialize.', error);
  }
}

async function start() {
  stage.dataset.mode = 'loading';
  tools.hidden = false;
  status.textContent = 'Loading model';
  const graphics = await graphicsReady();
  if (!disposed) await openRenderer(graphics);
}

addEventListener('pagehide', (event) => {
  if (event.persisted) return;
  disposed = true;
  clearTimeout(deadline);
  request?.abort();
  callouts.dispose();
  atmosphere.dispose();
  posterSize.disconnect();
  inspector.dispose();
  controller?.dispose();
});

stage.dataset.view = cameraView;
mark(selectedPart, selectedSide);
inspector.init(cameraView, cameraSide);
showStill();
loadPosterPicking();
start();
