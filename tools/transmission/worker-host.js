export function openWorkerStudio(stage, metal, onLoss, signal) {
  const paper = document.createElement('canvas');
  paper.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  paper.setAttribute('aria-hidden', 'true');
  const worker = new Worker(new URL('./transmission-worker.js', import.meta.url), {
    type: 'module',
  });
  const box = stage.getBoundingClientRect();
  let width = box.width,
    height = box.height,
    dpr = devicePixelRatio || 1,
    phase = 0,
    dirty = false,
    inFlight = false,
    dead = false;
  return new Promise((resolve, reject) => {
    let attached = false;
    // A suspended GPU process can leave the offscreen canvas silent without an error event.
    const startupTimer = setTimeout(fallback, 6500);
    function dispose() {
      if (dead) return;
      dead = true;
      clearTimeout(startupTimer);
      worker.terminate();
      paper.remove();
      metal.remove();
      signal.removeEventListener('abort', abort);
    }
    function abort() {
      dispose();
      reject(new DOMException('Aborted', 'AbortError'));
    }
    function fallback() {
      dispose();
      if (attached) onLoss();
      else resolve(null);
    }
    function flush() {
      if (!attached || !dirty || inFlight || dead) return;
      inFlight = true;
      dirty = false;
      worker.postMessage({ type: 'pose', width, height, phase, dpr });
    }
    const api = {
      paintsPlate: true,
      dispose,
      draw(value) {
        if (value !== phase) {
          phase = value;
          dirty = true;
        }
        flush();
      },
      resize(w, h, scale = devicePixelRatio || 1) {
        if (w !== width || h !== height || scale !== dpr) {
          dpr = scale;
          width = w;
          height = h;
          dirty = true;
        }
        flush();
      },
    };
    worker.onerror = fallback;
    worker.onmessage = ({ data }) => {
      if (dead) return;
      if (data.type === 'fallback') {
        fallback();
        return;
      }
      if (data.type === 'ready') {
        clearTimeout(startupTimer);
        stage.append(paper, metal);
        attached = true;
        resolve(api);
      }
      inFlight = false;
      flush();
    };
    signal.addEventListener('abort', abort, { once: true });
    if (signal.aborted) {
      abort();
      return;
    }
    try {
      const surface = metal.transferControlToOffscreen(),
        ink = paper.transferControlToOffscreen();
      worker.postMessage({ type: 'init', surface, ink, width, height, phase, dpr }, [surface, ink]);
    } catch {
      fallback();
    }
  });
}
