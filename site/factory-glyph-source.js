import { FACTORY_LOOP_SECONDS } from '../tools/lineage/continuous-flow.mjs';

// Unlettered frames from the original two-route SVG animation.
// The hero field reads RGB luminance. Its first glyph is blank at RGB zero,
// so the black surround survives a native H.264 decoder as empty paper.
// Integer offsets in the 2× source film center each route's visible envelope.
// The two cut heights trace empty paper between the rows, from left to right.
const layouts = {
  wide:      { oreX: -26, metalX: -2, y: -1, cut: [.34, .57] },
  landscape: { oreX:  30, metalX: -4, y: -8, cut: [.32, .48] },
  square:    { oreX:  -5, metalX: -29, y: -9, cut: [.27, .42] },
  portrait:  { oreX:   6, metalX: -6, y: 16, cut: [.39, .39] },
  compact:   { oreX:   6, metalX: -7, y: 19, cut: [.377, .377] },
  panorama:  { oreX:  88, metalX:  4, y: 14, cut: [.315, .565] },
};
const sourceURL = (stem, ext) => new URL(`./media/lineage/source/${stem}.${ext}`, import.meta.url);

function positionRoutes(canvas, { oreX, metalX, y, cut }) {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d', { alpha: false });
  const rows = [[oreX, 0], [metalX, height]].map(([x, edge]) => {
    const clip = new Path2D();
    clip.moveTo(0, edge);
    clip.lineTo(width, edge);
    clip.lineTo(width, height * cut[1]);
    clip.lineTo(0, height * cut[0]);
    clip.closePath();
    return { x, clip };
  });
  return frame => {
    for (const { x, clip } of rows) {
      ctx.save();
      ctx.translate(x, y);
      ctx.clip(clip);
      ctx.drawImage(frame, 0, 0);
      ctx.restore();
    }
  };
}

function videoEvent(video, name, signal) {
  return new Promise((resolve, reject) => {
    function finish() {
      video.removeEventListener(name, ready);
      video.removeEventListener('error', failed);
      signal.removeEventListener('abort', failed);
    }
    function ready() { finish(); resolve(); }
    function failed() { finish(); reject(signal.reason || video.error || new Error('Factory film unavailable')); }
    if (signal.aborted || video.error) { failed(); return; }
    video.addEventListener(name, ready);
    video.addEventListener('error', failed);
    signal.addEventListener('abort', failed, { once: true });
  });
}

export async function createFactoryGlyphSource(stem, { signal } = {}) {
  if (!Object.hasOwn(layouts, stem)) throw new Error(`Unknown factory layout: ${stem}`);
  const response = await fetch(sourceURL(stem, 'webp'), { signal });
  if (!response.ok) throw new Error(`Factory source unavailable (${response.status})`);
  const still = await createImageBitmap(await response.blob());
  const canvas = document.createElement('canvas');
  canvas.width = still.width;
  canvas.height = still.height;
  const paintRoutes = positionRoutes(canvas, layouts[stem]);
  paintRoutes(still);
  still.close();
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.disablePictureInPicture = true;
  const lifetime = new AbortController();
  const duration = FACTORY_LOOP_SECONDS;
  let loaded, disposed = false, playing = false, painted = -1;

  function loadFilm() {
    if (!loaded) {
      loaded = videoEvent(video, 'loadeddata', lifetime.signal);
      video.preload = 'auto';
      video.src = sourceURL(stem, 'mp4').href;
      video.load();
    }
    return loaded;
  }
  function paint() {
    if (disposed || video.seeking || video.readyState < 2 || video.currentTime === painted) return false;
    paintRoutes(video);
    painted = video.currentTime;
    return true;
  }
  async function seek(seconds) {
    await loadFilm();
    const position = ((seconds % duration) + duration) % duration;
    if (Math.abs(position - video.currentTime) > 0.0001) {
      const seeking = videoEvent(video, 'seeked', lifetime.signal);
      video.currentTime = position;
      await seeking;
    }
    return paint();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    lifetime.abort();
    signal?.removeEventListener('abort', dispose);
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  if (signal?.aborted) { dispose(); throw signal.reason; }
  signal?.addEventListener('abort', dispose, { once: true });
  return {
    canvas, width: canvas.width, height: canvas.height, duration,
    setPlaying(active) {
      if (disposed || active === playing) return;
      playing = active;
      if (!active) { video.pause(); return; }
      // Some mobile decoders wait for play() before supplying loadeddata.
      // Keep the lossless first pose visible if media playback is unavailable.
      loadFilm().catch(() => {});
      video.play().catch(() => {});
    },
    // During playback the native decoder owns the clock. A paused caller can
    // await a specific pose for a still or a deterministic comparison.
    draw(seconds, decodedFrame) {
      if (decodedFrame) { paintRoutes(decodedFrame); return true; }
      if (!playing && Number.isFinite(seconds) && !disposed && (loaded || seconds !== 0)) return seek(seconds);
      return paint();
    },
    dispose,
  };
}
