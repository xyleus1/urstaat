// Unlettered frames from the original two-route SVG animation.
// The hero field reads RGB luminance. Its first glyph is blank at RGB zero,
// so the black surround survives a native H.264 decoder as empty paper.
const layouts = new Set(['wide', 'landscape', 'square', 'portrait', 'compact', 'panorama']);
const sourceURL = (stem, ext) => new URL(`./media/lineage/source/${stem}.${ext}`, import.meta.url);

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
  if (!layouts.has(stem)) throw new Error(`Unknown factory layout: ${stem}`);
  const response = await fetch(sourceURL(stem, 'webp'), { signal });
  if (!response.ok) throw new Error(`Factory source unavailable (${response.status})`);
  const still = await createImageBitmap(await response.blob());
  const canvas = document.createElement('canvas');
  canvas.width = still.width;
  canvas.height = still.height;
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.drawImage(still, 0, 0);
  still.close();
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.disablePictureInPicture = true;
  const lifetime = new AbortController();
  const duration = 520 / 30;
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
    ctx.drawImage(video, 0, 0);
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
    draw(seconds) {
      if (!playing && Number.isFinite(seconds) && !disposed && (loaded || seconds !== 0)) return seek(seconds);
      return paint();
    },
    dispose,
  };
}
