import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

import { encodeMotion } from './encode-motion.mjs';
const motion = process.argv.includes('--motion');
const [selection, ...profiles] = process.argv.slice(2).filter(arg => arg !== '--motion');
const require = createRequire(new URL('../../site/package.json', import.meta.url));
const puppeteer = require('puppeteer');
const sharp = require('sharp');
const layouts = {
  transmission: [
    ['desktop', 1440, 900], ['phone', 390, 844],
    ['tablet', 820, 900], ['large', 1920, 1080],
  ],
  lineage: [
    ['wide', 1440, 900], ['portrait', 390, 844], ['compact', 360, 640],
    ['square', 820, 900], ['landscape', 1024, 768], ['panorama', 1440, 620],
  ],
};

const { server, origin } = await startPreviewServer();
let browser;
try {
  // CI captures only the trusted local site. Its headless runner has no GPU;
  // explicitly opt into Chromium's software WebGL implementation for exports.
  browser = await puppeteer.launch({ headless: true, args: process.env.CI ? [
    '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  ] : [] });
  const page = await browser.newPage();
  page.setDefaultTimeout(120000);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin !== origin
      || ['/site/app.js', '/hero/mount.js', '/site/entrances.js'].includes(url.pathname)) request.abort();
    else request.continue();
  });
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  // Interception of each film frame would copy its entire body through CDP.
  page.removeAllListeners('request');
  await page.setRequestInterception(false);
  for (const [field, poses] of Object.entries(layouts)) {
    if (selection && field !== selection) continue;
    const dir = new URL(`../../site/media/${field}/actuator/`, import.meta.url);
    await mkdir(dir, { recursive: true });
    for (const [name, width, height] of poses) {
      if (profiles.length && !profiles.includes(name)) continue;
      await page.setViewport({ width, height, deviceScaleFactor: 1 });
      const frame = await page.evaluate(async ({ field, name }) => {
        const stage = document.querySelector(`[data-field="${field}"]`);
        const selected = [...stage.querySelectorAll('source')].find(item => matchMedia(item.media).matches);
        const filename = new URL(selected?.srcset || stage.querySelector('img').src, location.href).pathname.split('/').pop();
        if (filename !== name + '.png') throw new Error('Wrong responsive picture: ' + filename);
        const { mountAsciiScene } = await import('./site/entrance-actuator.js');
        window.captureScene = mountAsciiScene(stage, { allowSoftware: field === 'lineage' });
        return window.captureScene.snapshot(0);
      }, { field, name });
      const png = Buffer.from(frame.split(',')[1], 'base64');
      // The stock glyph field uses one ink with fewer than 256 coverage values.
      const { data, info } = await sharp(png).png({ palette: true, dither: 0, compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
      await writeFile(new URL(name + '.png', dir), data);
      if (motion) {
        const sourceFilm = field === 'lineage' && new URL('../source/' + name + '.mp4', dir);
        await encodeMotion(page, origin, new URL(name + '.mp4', dir), field, info.width / 2, info.height / 2, width <= 700, sourceFilm);
      }
      await page.evaluate(() => { window.captureScene.dispose(); window.captureScene = null; });
      console.log(`${field}/${name}: ${info.width}×${info.height} (${data.length} bytes)`);
    }
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
