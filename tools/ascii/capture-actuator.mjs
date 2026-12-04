import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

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
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  page.setDefaultTimeout(120000);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin !== origin || url.pathname.endsWith('/site/app.js') || url.pathname.endsWith('/hero/mount.js')) request.abort();
    else request.continue();
  });
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  for (const [field, poses] of Object.entries(layouts)) {
    if (process.argv[2] && field !== process.argv[2]) continue;
    const dir = new URL(`../../site/media/${field}/actuator/`, import.meta.url);
    await mkdir(dir, { recursive: true });
    for (const [name, width, height] of poses) {
      await page.setViewport({ width, height, deviceScaleFactor: 1 });
      const frame = await page.evaluate(async ({ field, name }) => {
        const stage = document.querySelector(`[data-field="${field}"]`);
        const selected = [...stage.querySelectorAll('source')].find(item => matchMedia(item.media).matches);
        const filename = new URL(selected?.srcset || stage.querySelector('img').src, location.href).pathname.split('/').pop();
        if (filename !== name + '.png') throw new Error('Wrong responsive picture: ' + filename);
        const { mountAsciiScene } = await import('./site/entrance-actuator.js');
        const controller = mountAsciiScene(stage);
        try { return await controller.snapshot(0); }
        finally { controller.dispose(); }
      }, { field, name });
      const png = Buffer.from(frame.split(',')[1], 'base64');
      const { data, info } = await sharp(png).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
      await writeFile(new URL(name + '.png', dir), data);
      console.log(`${field}/${name}: ${info.width}×${info.height} (${data.length} bytes)`);
    }
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
