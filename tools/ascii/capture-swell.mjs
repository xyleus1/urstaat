import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

const require = createRequire(new URL('../../site/package.json', import.meta.url));
const puppeteer = require('puppeteer');
const sharp = require('sharp');
const { outputFiles: [kit] } = await require('esbuild').build({
  stdin: { contents: "export { background, swell } from 'asciify-engine/kit';", resolveDir: fileURLToPath(new URL('../../hero/', import.meta.url)) },
  format: 'esm', bundle: true, write: false,
});
const { server, origin } = await startPreviewServer();
let browser;
try {
  browser = await puppeteer.launch({ headless: true, args: ['--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  page.on('console', msg => { if (msg.type() === 'error') console.warn(msg.text()); });
  await page.setRequestInterception(true);
  page.on('request', request => {
    if (request.url() === origin + '/swell-capture') {
      request.respond({ contentType: 'text/html', body: '<!doctype html><style>@font-face{font-family:Plex;src:url(/hero/assets/IBMPlexMono-Regular.woff2)}html{color-scheme:dark}body{margin:0;background:transparent}#field{width:100vw;height:100vh;position:relative}</style><div id="field"></div>' });
    } else if (request.url() === origin + '/swell-kit.js') {
      request.respond({ contentType: 'text/javascript', body: kit.text });
    } else request.continue();
  });

  // Supply an absolute phase to the original procedural shader during capture.
  // The WebGL call still renders the same glyph atlas, spacing and transparency.
  await page.evaluateOnNewDocument(() => {
    const gl = WebGL2RenderingContext.prototype, locations = new WeakSet();
    const get = gl.getUniformLocation, set = gl.uniform1f;
    gl.getUniformLocation = function (program, name) {
      const location = get.call(this, program, name);
      if (location && name === 'uTime') locations.add(location);
      return location;
    };
    gl.uniform1f = function (location, value) {
      return set.call(this, location, locations.has(location) ? window.capturePhase : value);
    };
    window.capturePhase = 0;
  });

  for (const [layout, width, height] of [
    ['wide', 1680, 480], ['small', 730, 340],
    ['panorama', 2880, 480], ['ultrawide', 5120, 480],
  ]) {
    if (process.argv[2] && process.argv[2] !== layout) continue;
    console.log(`Rendering ${layout}`);
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(origin + '/swell-capture');
    await page.evaluate(async ({ width }) => {
      const element = document.getElementById('field');
      element.style.width = width + 'px';
      const { background, swell } = await import('/swell-kit.js');
      await document.fonts.load('12px Plex');
      window.waves = background(element, {
        preset: swell, palette: '#DCE2E6', speed: .2, cellSize: 12, cursor: 'fluid',
        mark: 'glyph', opacity: .22, lazy: false, clear: false,
        look: { font: 'Plex, monospace', fontWeight: 400, glyphScale: 1, cellAspect: .6,
          charset: ' .,:-=+*#%@', hover: 'fluid', tap: 'none',
          fluid: { radius: .12, force: .3, dissipation: 1.3, refraction: .012, glow: .15, curl: 12, resolution: 96 },
          post: { bloom: 0, scanlines: 0, grain: 0, chroma: 0, curvature: 0 } },
      });
      if (!window.waves.supported) throw new Error('WebGL2 is required to capture the swell.');
      await Promise.race([window.waves.field.ready, new Promise((_, reject) => setTimeout(() => reject(new Error('Swell surface failed to initialize')), 30000))]);
    }, { width });
    const field = await page.$('#field');
    const snapshots = [];
    for (const [frame, phase] of [0, 2].entries()) {
      await page.evaluate(phase => { window.capturePhase = phase; window.waves.field.redraw(); }, phase);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const png = await field.screenshot({ omitBackground: true });
      if (snapshots.some(previous => previous.equals(png))) throw new Error('The wave phase did not change');
      snapshots.push(png);
      const path = new URL(`../../hero/exports/swell-${layout}-${frame}.webp`, import.meta.url);
      const info = await sharp(png).webp({ lossless: true, effort: 6 }).toFile(fileURLToPath(path));
      console.log(`${layout} phase ${phase}: ${info.size} bytes`);
    }
    await page.evaluate(() => window.waves.destroy());
  }
} finally {
  await browser?.close();
  server.close();
}
