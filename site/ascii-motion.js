// The SVG and motion file beside it are two editions of the same character grid.
// A picture chooses the composition, including when a phone rotates.
async function readPrint(poster, signal) {
  const url = new URL(poster);
  url.pathname = url.pathname.replace(/\.svg$/, '.json.gz');
  const response = await fetch(url, { signal, priority: 'low' });
  if (!response.ok) throw new Error('Motion print unavailable');
  const bytes = new Uint8Array(await response.arrayBuffer());
  // Some static hosts serve .gz as content-encoded; others serve it as a file.
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return JSON.parse(new TextDecoder().decode(bytes));
  const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(decoded).json();
}

async function makeView(picture, source, edition) {
  const { width, height, lines, duration, frames, alphabet } = edition;
  const columns = lines[0].length, rows = lines.length;
  const first = new TextEncoder().encode(lines.join(''));
  const cells = first.slice();
  const canvas = document.createElement('canvas');
  canvas.className = picture.className;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const strip = new Image();
  const url = URL.createObjectURL(new Blob([edition.atlas], { type: 'image/svg+xml' }));
  try {
    strip.src = url;
    await strip.decode();
  } finally {
    URL.revokeObjectURL(url);
  }
  const glyph = new Uint8Array(128);
  for (let i = 0; i < alphabet.length; i++) glyph[alphabet.charCodeAt(i)] = i;
  const atlas = document.createElement('canvas');
  const pen = atlas.getContext('2d', { willReadFrequently: true });
  const painted = new Uint8Array(first.length);
  const stamps = new Map();
  let xs, ys, bitmap, pixels, last = -1;
  const step = duration * 1000 / (frames.length + 1);

  function resize() {
    const box = picture.getBoundingClientRect();
    const dpr = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    const scale = Math.min(box.width / width * dpr, box.height / height * dpr, 3200 / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
    if (xs && canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    const cw = w / columns, ch = h / rows;
    xs = Array.from({ length: columns + 1 }, (_, i) => Math.round(i * cw));
    ys = Array.from({ length: rows + 1 }, (_, i) => Math.round(i * ch));
    // Round the grid *positions*, not its pitch. There are at most four pixel
    // sizes for the cells. Rasterize each once so moving teeth keep their weight.
    stamps.clear();
    for (const dw of new Set([Math.floor(cw), Math.ceil(cw)])) {
      for (const dh of new Set([Math.floor(ch), Math.ceil(ch)])) {
        if (!dw || !dh) continue;
        atlas.width = dw * alphabet.length;
        atlas.height = dh;
        pen.drawImage(strip, 0, 0, atlas.width, dh);
        const rgba = pen.getImageData(0, 0, atlas.width, dh);
        stamps.set(dw * 1024 + dh, new Uint32Array(rgba.data.buffer));
      }
    }
    bitmap = ctx.createImageData(w, h);
    pixels = new Uint32Array(bitmap.data.buffer);
    painted.fill(32);
    last = -1;
  }

  function draw(elapsed) {
    const frame = Math.floor(elapsed / step) % (frames.length + 1);
    if (frame === last) return;
    const rebuild = last < 0 || frame < last;
    if (rebuild) cells.set(first);
    for (let f = rebuild ? 0 : last; f < frame; f++) {
      for (const [offset, text] of frames[f]) {
        for (let i = 0; i < text.length; i++) {
          cells[offset + i] = text.charCodeAt(i);
        }
      }
    }
    // When a frame was missed, the state above has already advanced. Stamp
    // the visible result once; never replay obsolete intermediate drawings.
    let left = canvas.width, top = canvas.height, right = 0, bottom = 0;
    for (let i = 0; i < cells.length; i++) {
      const mark = cells[i];
      if (painted[i] === mark) continue;
      painted[i] = mark;
      const col = i % columns, row = Math.floor(i / columns);
      const x = xs[col], y = ys[row], dw = xs[col + 1] - x, dh = ys[row + 1] - y;
      if (!dw || !dh) continue;
      const sheet = stamps.get(dw * 1024 + dh);
      for (let py = 0; py < dh; py++) {
        let src = (py * alphabet.length + glyph[mark]) * dw;
        let dst = (y + py) * canvas.width + x;
        for (let px = 0; px < dw; px++) pixels[dst++] = sheet[src++];
      }
      left = Math.min(left, x); top = Math.min(top, y);
      right = Math.max(right, x + dw); bottom = Math.max(bottom, y + dh);
    }
    if (right > left) ctx.putImageData(bitmap, 0, 0, left, top, right - left, bottom - top);
    last = frame;
  }
  return { source, canvas, step, resize, draw };
}

export function mountAsciiScene(stage) {
  const pictures = [...stage.querySelectorAll('picture')];
  const images = pictures.map(p => p.querySelector('img'));
  let views = [], playing = false, pending, timer, loadingKey = '';
  let elapsed = 0, start;

  function hold() {
    clearTimeout(timer);
    if (start !== undefined) elapsed += performance.now() - start;
    start = undefined;
    delete stage.dataset.asciiLive;
  }
  function tick() {
    const time = elapsed + performance.now() - start;
    for (const view of views) view.draw(time);
    const next = Math.min(...views.map(view => view.step - time % view.step));
    timer = setTimeout(tick, Math.max(12, Math.ceil(next) + 1));
  }
  function show() {
    for (const view of views) view.resize();
    if (start === undefined) start = performance.now();
    clearTimeout(timer);
    tick();
    stage.dataset.asciiLive = '';
  }
  async function sync() {
    if (!playing) return;
    const sources = images.map(img => img.currentSrc);
    if (!sources.every(Boolean)) return;
    if (views.length === pictures.length && views.every((view, i) => view.source === sources[i])) {
      show();
      return;
    }
    const key = sources.join('\n');
    if (loadingKey === key) return;
    hold();
    pending?.abort();
    const request = new AbortController();
    pending = request;
    loadingKey = key;
    try {
      const ready = await Promise.all(sources.map(async (source, i) =>
        makeView(pictures[i], source, await readPrint(source, request.signal))));
      if (request.signal.aborted || !playing || images.some((img, i) => img.currentSrc !== sources[i])) return;
      for (const view of views) view.canvas.remove();
      views = ready;
      stage.append(...views.map(view => view.canvas));
      show();
    } catch {
      // The selected SVG remains fully visible on a slow or unsupported device.
    } finally {
      if (pending === request) { pending = undefined; loadingKey = ''; }
    }
  }
  for (const img of images) img.addEventListener('load', sync);
  new ResizeObserver(sync).observe(stage);
  return {
    setPlaying(value) {
      if (playing === value) return;
      playing = value;
      if (playing) void sync();
      else { hold(); pending?.abort(); pending = undefined; loadingKey = ''; }
    },
  };
}
