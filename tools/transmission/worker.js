import { chooseContext } from './driver.js';
import { drawPlate, COMPACT_WIDTH, WIDTH, HEIGHT } from './plate.js';

// The housing and its three witnesses are drawn from one pose on this thread.
// Only one pose is in flight; a fast dial never accumulates stale frames.
let scene = null,
  ink = null,
  ctx = null,
  candidate = null,
  width = 0,
  height = 0,
  dpr = 1;
function render(phase) {
  const w = Math.max(1, Math.round(width * Math.min(dpr, 2.25)));
  const h = Math.max(1, Math.round(height * Math.min(dpr, 2.25)));
  if (ink.width !== w || ink.height !== h) {
    ink.width = w;
    ink.height = h;
  }
  ctx.setTransform(w / WIDTH, 0, 0, h / HEIGHT, 0, 0);
  drawPlate(ctx, phase, width < COMPACT_WIDTH);
  candidate.pixelRatio = dpr;
  scene.resize(width, height);
  scene.draw(phase);
}
self.onmessage = async ({ data }) => {
  try {
    ({ width, height, dpr } = data);
    if (data.type === 'init') {
      ink = data.ink;
      ctx = ink.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        self.postMessage({ type: 'fallback' });
        return;
      }
      candidate = chooseContext(data.surface);
      if (!candidate) {
        self.postMessage({ type: 'fallback' });
        return;
      }
      candidate.pixelRatio = dpr;
      const { createStudio } = await import('./transmission-studio.js');
      const stage = { getBoundingClientRect: () => ({ width, height }), append() {} };
      scene = await createStudio(
        stage,
        () => self.postMessage({ type: 'fallback' }),
        new AbortController().signal,
        candidate,
      );
      render(data.phase);
      self.postMessage({ type: 'ready', phase: data.phase });
    } else if (data.type === 'pose' && scene) {
      render(data.phase);
      self.postMessage({ type: 'painted', phase: data.phase });
    }
  } catch {
    self.postMessage({ type: 'fallback' });
  }
};
