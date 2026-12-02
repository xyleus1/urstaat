import { chooseContext } from './driver.js';
import { openWorkerStudio } from './worker-host.js';
import { drawPlate, COMPACT_WIDTH, HEIGHT, WIDTH } from './plate.js';
import { drawReducer } from './lite.js';

function studioCanvas() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:absolute;inset:0 auto 0 0;width:64%;height:100%;pointer-events:none';
  canvas.setAttribute('aria-hidden', 'true');
  return canvas;
}
export function mountTransmission(stage, { lite = false } = {}) {
  let degrees = 0,
    disposed = false,
    studio = null,
    pending = !lite,
    candidate = null,
    handedOff = false;
  let presented;
  const ready = new Promise((resolve) => {
    presented = resolve;
  });
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw Error('Canvas 2D unavailable');
  stage.append(canvas);
  const controller = new AbortController(),
    inkCache = new Map();
  let width = 0,
    height = 0,
    pixelRatio = 0,
    frame = 0;
  function draw() {
    frame = 0;
    if (disposed || !width || !height) return;
    if (studio?.paintsPlate) {
      studio.draw(degrees);
      presented();
      return;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 2.25);
    const iw = Math.max(1, Math.round(width * ratio)),
      ih = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== iw || canvas.height !== ih) {
      canvas.width = iw;
      canvas.height = ih;
    }
    // Let the original CAD poster cover the loading interval at the common zero pose.
    const poster = stage.querySelector('img');
    if (pending && !degrees && poster && (!poster.complete || poster.naturalWidth)) {
      ctx.clearRect(0, 0, iw, ih);
      return;
    }
    ctx.setTransform(iw / WIDTH, 0, 0, ih / HEIGHT, 0, 0);
    drawPlate(ctx, degrees, width < COMPACT_WIDTH);
    if (studio) studio.draw(degrees);
    else drawReducer(ctx, degrees, inkCache);
    if (!pending) presented();
  }
  function requestDraw() {
    if (!disposed && !frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const rect = stage.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    if (rect.width === width && rect.height === height && pixelRatio === ratio) return;
    pixelRatio = ratio;
    width = rect.width;
    height = rect.height;
    studio?.resize(width, height, pixelRatio);
    requestDraw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(stage);
  window.addEventListener('resize', resize);
  resize();
  function abandonCandidate() {
    if (candidate && !handedOff) candidate.gl.getExtension('WEBGL_lose_context')?.loseContext();
    candidate = null;
  }
  const onLoss = () => {
    studio?.dispose();
    studio = null;
    abandonCandidate();
    pending = false;
    canvas.style.visibility = 'visible';
    stage.dataset.transmissionRenderer = 'canvas';
    delete stage.dataset.transmissionThread;
    requestDraw();
  };
  if (!lite) {
    const open = async () => {
      if (disposed || !pending) return;
      try {
        let scene;
        if (
          typeof Worker !== 'undefined' &&
          typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function'
        ) {
          performance.mark('transmission:worker-request');
          scene = await openWorkerStudio(stage, studioCanvas(), onLoss, controller.signal);
          if (!scene) {
            onLoss();
            return;
          }
          performance.mark('transmission:worker-first-frame');
          stage.dataset.transmissionThread = 'worker';
        } else {
          performance.mark('transmission:context-request');
          candidate = chooseContext(studioCanvas());
          performance.mark('transmission:context-ready');
          if (!candidate) {
            onLoss();
            return;
          }
          performance.mark('transmission:request-studio');
          const { createStudio } = await import('./transmission-studio.js');
          if (disposed || !pending) {
            abandonCandidate();
            return;
          }
          handedOff = true;
          scene = await createStudio(stage, onLoss, controller.signal, candidate);
          stage.dataset.transmissionThread = 'main';
        }
        if (disposed || !pending) {
          scene.dispose();
          return;
        }
        studio = scene;
        pending = false;
        stage.dataset.transmissionRenderer = 'webgl';
        if (scene.paintsPlate) canvas.style.visibility = 'hidden';
        studio.resize(width, height);
        requestDraw();
      } catch {
        if (!disposed) onLoss();
      }
    };
    // Let the poster and first control response paint before allocating a driver context.
    requestAnimationFrame(() => setTimeout(open, 0));
  } else stage.dataset.transmissionRenderer = 'canvas';
  return {
    ready,
    setPhase(value) {
      if (!Number.isFinite(value)) return;
      const next = Math.min(360, Math.max(0, value));
      if (next === degrees) return;
      if (pending) {
        // An early manual turn establishes the ink renderer for the visit.
        // Never swap shading underneath a hand already dragging the dial.
        controller.abort();
        onLoss();
      }
      degrees = next;
      requestDraw();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      observer.disconnect();
      window.removeEventListener('resize', resize);
      controller.abort();
      presented();
      if (frame) cancelAnimationFrame(frame);
      studio?.dispose();
      abandonCandidate();
      inkCache.clear();
      canvas.remove();
      delete stage.dataset.transmissionRenderer;
      delete stage.dataset.transmissionThread;
    },
  };
}
