// Archive the shared glyph field as a muted, seekable film. Keep the layer
// neutral outside the ink so the page can composite its own contours beneath it.
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { rename, rm } from 'node:fs/promises';
import { FACTORY_LOOP_SECONDS } from '../lineage/continuous-flow.mjs';

function ffmpegPath() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return 'ffmpeg'; }
  catch { return execFileSync('python', ['-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'], { encoding: 'utf8' }).trim(); }
}

// Read one complete unlettered pose at a time. Seeking the H.264 source for
// every frame would repeatedly decode an entire keyframe interval.
async function* pngFrames(stream) {
  let bytes = Buffer.alloc(0), offset = 8;
  for await (const chunk of stream) {
    bytes = bytes.length ? Buffer.concat([bytes, chunk]) : chunk;
    while (offset + 12 <= bytes.length) {
      const next = offset + 12 + bytes.readUInt32BE(offset);
      if (next > bytes.length) break;
      const complete = bytes.toString('ascii', offset + 4, offset + 8) === 'IEND';
      offset = next;
      if (complete) {
        yield bytes.subarray(0, offset);
        bytes = bytes.subarray(offset);
        offset = 8;
      }
    }
  }
}

export async function encodeMotion(page, origin, output, field, cssWidth, cssHeight, phone, sourceFilm) {
  const fps = 24;
  const transmission = field === 'transmission';
  const frames = Math.round((transmission ? 32 : FACTORY_LOOP_SECONDS) * fps);
  const density = transmission ? (phone ? 1.25 : 1) : (phone ? 1.5 : 1.25);
  const scale = Math.min(density, 1920 / cssWidth);
  const width = 2 * Math.round(cssWidth * scale / 2);
  const height = 2 * Math.round(cssHeight * scale / 2);
  const temp = fileURLToPath(output) + '.tmp.mp4';
  const binary = ffmpegPath();
  const decode = sourceFilm && spawn(binary, [
    '-hide_banner', '-loglevel', 'error', '-threads', '2', '-i', fileURLToPath(sourceFilm),
    '-an', '-vf', 'fps=' + fps, '-threads', '2', '-c:v', 'png', '-compression_level', '1',
    '-pix_fmt', 'rgb24', '-f', 'image2pipe', 'pipe:1',
  ], { stdio: ['ignore', 'pipe', 'inherit'] });
  const sourceFrames = decode && pngFrames(decode.stdout);
  const proc = spawn(binary, [
    '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png',
    '-framerate', String(fps), '-i', 'pipe:0', '-an',
    '-c:v', 'libx264', '-threads', '2', '-preset', 'slow', '-crf', transmission ? '28' : '25',
    '-vf', 'scale=out_color_matrix=bt709', '-color_primaries', 'bt709',
    '-colorspace', 'bt709', '-color_trc', 'bt709', '-pix_fmt', 'yuv420p',
    '-g', String(4 * fps), '-movflags', '+faststart', temp,
  ], { stdio: ['pipe', 'ignore', 'inherit'] });
  const closed = once(proc, 'close');
  let received = 0;
  const sink = createServer(async (req, res) => {
    if (req.headers.origin !== origin) { res.writeHead(403).end(); return; }
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Cache-Control', 'no-store');
    if (sourceFrames && req.method === 'GET' && req.url === '/source') {
      try {
        const { value } = await sourceFrames.next();
        if (!value) throw new Error('Missing source pose');
        res.setHeader('Content-Type', 'image/png');
        res.setHeader('Content-Length', value.length);
        res.end(value);
      } catch { res.writeHead(500).end(); }
      return;
    }
    if (req.method !== 'POST' || req.url !== '/frame') { res.writeHead(400).end(); return; }
    if (!Number(req.headers['content-length']) || proc.stdin.destroyed) {
      res.writeHead(400).end(); return;
    }
    req.pipe(proc.stdin, { end: false });
    req.once('end', () => { received++; res.writeHead(204).end(); });
  });
  await new Promise(resolve => sink.listen(0, '127.0.0.1', resolve));
  const address = 'http://127.0.0.1:' + sink.address().port;
  try {
    // Batches bound CDP call time and retain a single renderer and decoder.
    for (let offset = 0; offset < frames; offset += 48) {
      await page.evaluate(async (args) => {
        const { offset, end, width, height, field, fps, address, hasSourceFilm } = args;
        if (!window.motionOutput) {
          const canvas = document.createElement('canvas');
          canvas.width = width; canvas.height = height;
          window.motionOutput = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
        }
        const ctx = window.motionOutput;
        const source = document.querySelector('[data-field="' + field + '"] .actuator-surface canvas');
        ctx.imageSmoothingQuality = 'high';
        for (let i = offset; i < end; i++) {
          if (Math.abs(source.width * args.scale / 2 - width) > 2 || Math.abs(source.height * args.scale / 2 - height) > 2) {
            throw new Error('Actuator capture viewport changed');
          }
          if (hasSourceFilm) {
            const raw = await fetch(address + '/source');
            if (!raw.ok) throw new Error('Factory frame unavailable');
            const frame = await createImageBitmap(await raw.blob());
            try { await window.captureScene.renderAt(i / fps, i ? frame : undefined); }
            finally { frame.close(); }
          } else {
            await window.captureScene.renderAt(i / fps);
          }
          ctx.fillStyle = field === 'lineage' ? '#fff' : '#000';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(source, 0, 0, width, height);
          // Chromium schedules toBlob in idle slices. Use a synchronous lossless
          // encode so a high-resolution timeline also progresses in a background tab.
          const png = ctx.canvas.toDataURL('image/png');
          const body = Uint8Array.fromBase64(png.slice(png.indexOf(',') + 1));
          const response = await fetch(address + '/frame', { method: 'POST', body });
          if (!response.ok) throw new Error('Frame transfer failed: ' + response.status);
        }
      }, { offset, end: Math.min(frames, offset + 48), width, height, field, fps, address, scale, hasSourceFilm: Boolean(sourceFilm) });
      if (offset % 144 === 0) console.log(`  ${output.pathname.split('/').pop()}: ${Math.min(frames, offset + 48)}/${frames}`);
    }
    proc.stdin.end();
    const [code] = await closed;
    if (code || received !== frames) throw new Error('Incomplete actuator film');
    await rename(temp, fileURLToPath(output));
  } finally {
    if (decode && decode.exitCode === null) decode.kill();
    if (proc.exitCode === null) { proc.kill(); await closed.catch(() => {}); }
    await new Promise(resolve => sink.close(resolve));
    await rm(temp, { force: true });
    if (!page.isClosed()) await page.evaluate(() => { window.motionOutput = null; }).catch(() => {});
  }
}
