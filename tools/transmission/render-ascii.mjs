// Set FFMPEG_PATH if ffmpeg is not on PATH. The original 32-second CAD
// exposure contains four synchronized cameras above a separate alpha matte.
import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { diffRows, writeEdition } from '../ascii/edition.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const fromHero = createRequire(new URL('../../hero/package.json', import.meta.url));
const { toAsciiGrid } = fromHero('asciify-engine/headless');
const { FIELD_PHOTO_CHARSET } = fromHero('asciify-engine/field');
const film = join(root, 'site/media/transmission/field-turn.mp4');
const target = join(root, 'site/media/transmission/ascii');
const proofDirectory = join(root, '.qa/ascii-teardown');
const ink = '#C7CDD0';
const strokeEm = 0.055;
const duration = 32, fps = 12;
const filmWidth = 512, filmHeight = 384;
const frameStride = filmWidth * filmHeight;

// Black and white references come from the tooth roots and machined faces in
// each camera's exposure. Reuse them throughout the turn to avoid flicker.
function exposure(black, white, gamma) {
  return Uint8Array.from({ length: 256 }, (_, i) => {
    const light = Math.max(0, Math.min(1, (i - black) / (white - black)));
    return Math.round(255 * light ** gamma);
  });
}
const cameras = [
  { id: 'body', x: 0, y: 0, size: 384, desktop: 672, phone: 359, curve: exposure(42, 163, .98) },
  { id: 'sun', x: 384, y: 0, size: 128, desktop: 190, phone: 90, curve: exposure(34, 133, .82) },
  { id: 'planet', x: 384, y: 128, size: 128, desktop: 219, phone: 107, curve: exposure(56, 185, .98) },
  { id: 'carrier', x: 384, y: 256, size: 128, desktop: 203, phone: 99, curve: exposure(29, 144, .90) },
];

// The upper half already contains radiance premultiplied against black. Its
// anti-aliased silhouettes naturally go to blank characters outside the case.
const decoded = spawnSync(process.env.FFMPEG_PATH || 'ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-threads', '2', '-i', film,
  '-vf', `select=not(mod(n\\,${24 / fps})),crop=${filmWidth}:${filmHeight}:0:0`,
  '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'gray', 'pipe:1',
], { maxBuffer: 120 * 1024 * 1024, windowsHide: true });
if (decoded.error) throw decoded.error;
if (decoded.status !== 0) throw Error(decoded.stderr.toString());
const pixels = decoded.stdout;
const frameCount = pixels.length / frameStride;
if (frameCount !== fps * duration) throw Error(`Unexpected gearbox frame count: ${frameCount}`);

// Lock the fixed case to its original exposure so compression noise cannot
// stir its characters while the planets orbit inside.
const fixed = new Uint8Array(frameStride);
for (let p = 0; p < frameStride; p++) {
  let low = 255, high = 0;
  for (let frame = 0; frame < frameCount; frame += 11) {
    const light = pixels[frame * frameStride + p];
    low = Math.min(low, light);
    high = Math.max(high, light);
  }
  fixed[p] = high - low <= 10;
}

function take(camera, frame) {
  const { size, curve } = camera;
  const stride = size + 1;
  const data = new Uint8Array(size * size);
  const integral = new Int32Array(stride * stride);
  for (let y = 0; y < size; y++) {
    let sum = 0;
    for (let x = 0; x < size; x++) {
      const p = (y + camera.y) * filmWidth + camera.x + x;
      const light = pixels[fixed[p] ? p : frame * frameStride + p];
      data[y * size + x] = light;
      sum += light;
      integral[(y + 1) * stride + x + 1] = integral[y * stride + x + 1] + sum;
    }
  }
  const radius = camera.id === 'body' ? 4 : 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const left = Math.max(0, x - radius), right = Math.min(size, x + radius + 1);
      const top = Math.max(0, y - radius), bottom = Math.min(size, y + radius + 1);
      const total = integral[bottom * stride + right] + integral[top * stride + left]
        - integral[top * stride + right] - integral[bottom * stride + left];
      const mean = total / ((right - left) * (bottom - top));
      const p = y * size + x, light = data[p];
      const liftedEdge = Math.round(light + .96 * (light - mean));
      data[p] = curve[Math.max(0, Math.min(255, liftedEdge))];
    }
  }
  return { width: size, height: size, data, channels: 1 };
}

function typeset(image, displaySize, previous) {
  const rows = Math.round(displaySize / 4), columns = Math.round(displaySize / 2.4);
  const options = {
    rows, columns, cellAspect: 1 / .6, charset: FIELD_PHOTO_CHARSET,
    levels: 'none', background: 'dark', dither: false, sharpness: 1.6,
  };
  const shape = toAsciiGrid(image, { ...options, mode: 'shape', previous });
  const tones = toAsciiGrid(image, { ...options, mode: 'tone' });
  const { width, data } = image;
  const dx = Math.max(1, Math.round(width / columns)), dy = Math.max(1, Math.round(width / rows));
  const sample = (x, y) => data[Math.max(0, Math.min(width - 1, y)) * width + Math.max(0, Math.min(width - 1, x))];
  // Shape matching describes the edges of teeth and apertures. Use the full
  // hero ramp on smooth metal, where the headless shape matcher saturates at #.
  const lines = shape.lines.map((line, y) => {
    let result = '';
    for (let x = 0; x < columns; x++) {
      const px = Math.floor((x + .5) * width / columns), py = Math.floor((y + .5) * width / rows);
      const slope = Math.max(
        Math.abs(sample(px - dx, py) - sample(px + dx, py)),
        Math.abs(sample(px, py - dy) - sample(px, py + dy)),
      );
      const tone = tones.lines[y][x];
      const contour = slope > 70 && FIELD_PHOTO_CHARSET.indexOf(tone) > 3 && line[x] !== '#';
      result += contour ? line[x] : tone;
    }
    return result;
  });
  return { ...shape, lines };
}

const variants = ['desktop', 'phone'];
const proofFrames = [0, 32, 64];
const proofs = Object.fromEntries(variants.map(variant =>
  [variant, { variant, font: 'IBM Plex Mono', ink, strokeEm, parts: {} }]));
await mkdir(proofDirectory, { recursive: true });
for (const camera of cameras) {
  const editions = new Map(), previous = new Map();
  for (let f = 0; f < frameCount; f++) {
    const input = take(camera, f);
    for (const variant of variants) {
      const width = camera[variant];
      const grid = typeset(input, width, previous.get(variant));
      if (f === 0) {
        editions.set(variant, { width, height: width, duration, strokeEm, lines: grid.lines, frames: [] });
        proofs[variant].parts[camera.id] = { width, height: width, cols: grid.columns, rows: grid.rows, poses: [] };
      } else {
        editions.get(variant).frames.push(diffRows(previous.get(variant).lines, grid.lines));
      }
      if (proofFrames.includes(f)) proofs[variant].parts[camera.id].poses.push({ seconds: f / fps, lines: grid.lines });
      previous.set(variant, grid);
    }
  }
  for (const [variant, edition] of editions) {
    await writeEdition(join(target, variant + '-' + camera.id), edition, ink);
  }
  console.log('Wrote the ' + camera.id + ' at both display sizes.');
}
for (const variant of variants) {
  const name = variant === 'desktop' ? 'desk' : variant;
  await writeFile(join(proofDirectory, 'figma-' + name + '.json'), JSON.stringify(proofs[variant]));
}
