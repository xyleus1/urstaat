// One exposure contains all four CAD cameras. The film carries a white-on-black
// silhouette beneath the color views, preserving real transparency on every decoder.
export function mountDriveField(stage) {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.preload = 'none';
  video.disablePictureInPicture = true;
  video.setAttribute('aria-hidden', 'true');
  stage.append(video);

  const exposures = [
    ['drive-body', 0, 0, 384],
    ['drive-sun', 384, 0, 128],
    ['drive-planet', 384, 128, 128],
    ['drive-carrier', 384, 256, 128],
  ].map(([name, x, y, size]) => {
    const canvas = document.createElement('canvas');
    canvas.className = name;
    canvas.width = canvas.height = size;
    canvas.setAttribute('aria-hidden', 'true');
    stage.append(canvas);
    const context = canvas.getContext('2d');
    const image = context?.createImageData(size, size);
    return { canvas, context, image, words:image && new Uint32Array(image.data.buffer), x, y, size };
  });
  const strip = document.createElement('canvas');
  strip.width = 512;
  strip.height = 768;
  const reader = strip.getContext('2d', { alpha:false, willReadFrequently:true });

  function developExposure() {
    reader.drawImage(video, 0, 0);
    const rgba = reader.getImageData(0, 0, strip.width, strip.height).data;
    const sourceWords = new Uint32Array(rgba.buffer);
    const maskStart = 512 * 384;
    // Some media decoders expose a playing clock before they can supply pixels.
    // The case wall crosses this field at every input angle.
    let visible = 0;
    for (let y = 55; y < 330; y += 35)
      for (let x = 40; x < 355; x += 35) {
        const p = y * 512 + x;
        if (rgba[4*p] > 25 && rgba[4*(p+maskStart)] > 245) visible++;
      }
    if (visible < 8) return false;
    for (const { context, image, words, x, y, size } of exposures) {
      let target = 0;
      for (let row = 0; row < size; row++) {
        const start = (row + y) * 512 + x;
        for (let col = 0; col < size; col++, target++) {
          const source = start + col;
          const alpha = rgba[4 * (source + maskStart)];
          if (alpha <= 5) words[target] = 0;
          else if (alpha >= 250) words[target] = sourceWords[source];
          else {
            // The RGB exposure was photographed against black. Recover its edge
            // color before the browser composites it over the animated backdrop.
            const gain = 255 / alpha;
            for (let ch = 0; ch < 3; ch++) image.data[4*target+ch] = rgba[4*source+ch]*gain;
            image.data[4*target+3] = alpha;
          }
        }
      }
      context.putImageData(image, 0, 0);
    }
    return true;
  }

  let playing = false, disposed = false, ticket = null, lastFrame = -1, misses = 0;
  let useImage = false, imageReady;
  async function playImage() {
    useImage = true;
    cancelFrame();
    video.pause();
    if (!playing || disposed) return;
    const url = new URL('./media/transmission/field-motion.webp', import.meta.url).href;
    if (!imageReady) {
      const film = new Image();
      film.src = url;
      imageReady = film.decode().then(() => true, () => false);
    }
    if (!await imageReady || !playing || disposed) return;
    for (const {context,size} of exposures) context?.clearRect(0,0,size,size);
    stage.style.setProperty('--drive-film', 'url("'+url+'")');
    stage.dataset.driveNative = '';
    delete stage.dataset.driveLive;
  }
  function cancelFrame() {
    if (ticket === null) return;
    cancelAnimationFrame(ticket);
    ticket = null;
  }
  function requestFrame() {
    if (playing && !disposed && !useImage && ticket === null)
      ticket = requestAnimationFrame(paint);
  }
  function paint() {
    ticket = null;
    if (!playing || disposed) return;
    const frame = Math.floor(video.currentTime * 24);
    if (video.readyState >= 2 && frame !== lastFrame) {
      lastFrame = frame;
      const available = video.videoWidth === strip.width && video.videoHeight === strip.height && developExposure();
      if (available) {
        misses = 0;
        if (!stage.hasAttribute('data-drive-live')) stage.dataset.driveLive = '';
      } else if (++misses >= 4) {
        void playImage();
        return;
      }
    }
    requestFrame();
  }
  function showStills() {
    cancelFrame();
    video.pause();
    delete stage.dataset.driveLive;
  }
  video.addEventListener('error', playImage);
  video.addEventListener('playing', requestFrame);
  return {
    setPlaying(active) {
      if (playing === active || disposed) return;
      playing = active;
      if (!active) {
        cancelFrame();
        video.pause();
        delete stage.dataset.driveNative;
        return;
      }
      if (useImage || !reader || exposures.some(({context}) => !context) ||
          !video.canPlayType('video/mp4; codecs="avc1.64001e"')) {
        void playImage();
        return;
      }
      if (!video.src) video.src = new URL('./media/transmission/field-turn.mp4', import.meta.url).href;
      video.play().catch(() => { if (video.paused && playing && !disposed) void playImage(); });
    },
    dispose() {
      disposed = true;
      video.removeEventListener('error', playImage);
      video.removeEventListener('playing', requestFrame);
      showStills();
      video.removeAttribute('src');
      video.load();
      video.remove();
      for (const { canvas } of exposures) canvas.remove();
      delete stage.dataset.driveNative;
      stage.style.removeProperty('--drive-film');
    },
  };
}
