// Photograph the original vector machines before any text rendering. Both
// production histories now run together, with staggered material in flight.
import { spawn, execFileSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';
import { FACTORY_LOOP_SECONDS } from './continuous-flow.mjs';

const site = createRequire(new URL('../../site/package.json', import.meta.url));
const { launch } = site('puppeteer');
const sharp = site('sharp');
const output = new URL('../../site/media/lineage/source/', import.meta.url);
const layouts = ['wide', 'landscape', 'square', 'portrait', 'compact', 'panorama'];
const chosen = process.argv.slice(2);
if (chosen.some(name => !layouts.includes(name))) throw new Error(`Expected a layout from ${layouts.join(', ')}`);
const fps = 30;
const frames = Math.round(FACTORY_LOOP_SECONDS * fps);

function encoder() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return 'ffmpeg'; }
  catch { return execFileSync('python', ['-c', 'import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())'], { encoding: 'utf8' }).trim(); }
}
const ffmpeg = encoder();
await mkdir(output, { recursive: true });
const { server, origin } = await startPreviewServer();
const browser = await launch({ headless: true, args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding', ...(process.env.CI ? ['--no-sandbox'] : [])] });

async function capture(name) {
  const page = await browser.newPage();
  let film;
  try {
    await page.setRequestInterception(true);
    page.on('request', request => request.url() === origin + '/factory-source-capture'
      ? request.respond({ contentType: 'text/html', body: '<!doctype html><style>*{margin:0}body{overflow:hidden}</style><div id="press" data-field="lineage"></div>' })
      : request.continue());
    await page.goto(origin + '/factory-source-capture');
    const suffix = name === 'wide' ? '' : '-' + name;
    const url = `/site/media/lineage/landing-engraving${suffix}.svg`;
    const native = await page.evaluate(async url => {
      const root = new DOMParser().parseFromString(await (await fetch(url)).text(), 'image/svg+xml').documentElement;
      return { width: Number(root.getAttribute('width')), height: Number(root.getAttribute('height')) };
    }, url);
    await page.setViewport(native);
    await page.evaluate(async ({ url, native }) => {
      const { mountLineage } = await import('/site/lineage.js');
      const { prepareFactoryFlow } = await import('/tools/lineage/continuous-flow.mjs');
      const host = document.getElementById('press');
      // Reuse the unchanged drawing loader, not the study's one-batch clock.
      await mountLineage(host, { source: url });
      const svg = host.querySelector('svg');
      const flow = prepareFactoryFlow(svg);
      const style = document.createElementNS(svg.namespaceURI, 'style');
      style.textContent = '.ll-plate *{transition:none!important;animation:none!important}';
      svg.append(style);
      const serializer = new XMLSerializer();
      const surface = document.createElement('canvas');
      surface.width = 2 * native.width;
      surface.height = 2 * native.height;
      svg.setAttribute('width', surface.width);
      svg.setAttribute('height', surface.height);
      const ctx = surface.getContext('2d', { alpha: false });
      window.readFactoryFrame = async seconds => {
        flow.draw(seconds);
        const source = URL.createObjectURL(new Blob([serializer.serializeToString(svg)], { type: 'image/svg+xml' }));
        try {
          const frame = new Image();
          frame.src = source;
          await frame.decode();
          ctx.fillStyle = 'black';
          ctx.fillRect(0, 0, surface.width, surface.height);
          ctx.drawImage(frame, 0, 0);
          return surface.toDataURL('image/png').split(',')[1];
        } finally { URL.revokeObjectURL(source); }
      };
    }, { url, native });
    const args = [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', 'pipe:0',
      '-an', '-c:v', 'libx264', '-threads', '4', '-preset', 'fast', '-crf', '13',
      '-vf', 'scale=out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709',
      '-color_trc', 'bt709', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      fileURLToPath(new URL(name + '.mp4', output)),
    ];
    film = spawn(ffmpeg, args, { stdio: ['pipe', 'ignore', 'inherit'] });
    const closed = once(film, 'close');
    for (let index = 0; index < frames; index++) {
      // Exclude the duplicate endpoint: the next frame after the last frame
      // is frame zero, with no completed-batch hold or empty-line reset.
      const encoded = await page.evaluate(seconds => window.readFactoryFrame(seconds), index / fps);
      const frame = Buffer.from(encoded, 'base64');
      if (index === 0) await sharp(frame).webp({ lossless: true }).toFile(fileURLToPath(new URL(name + '.webp', output)));
      if (!film.stdin.write(frame)) await once(film.stdin, 'drain');
    }
    film.stdin.end();
    const [code] = await closed;
    if (code !== 0) throw new Error(`ffmpeg failed (${code})`);
    console.log(`${name}: ${native.width * 2} x ${native.height * 2}, ${frames} continuous poses`);
  } finally {
    if (film && film.exitCode === null) film.kill();
    await page.close();
  }
}

try {
  for (const layout of chosen.length ? chosen : layouts) await capture(layout);
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
