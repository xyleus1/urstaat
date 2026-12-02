import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';
const { build } = createRequire(new URL('../../hero/package.json', import.meta.url))('esbuild');
const root = fileURLToPath(new URL('../../', import.meta.url));
const require = createRequire(new URL('../../site/package.json', import.meta.url));
const tmp = path.join(root, '.qa/transmission');
await mkdir(tmp, { recursive: true });
await build({
  absWorkingDir: root,
  entryPoints: ['tools/transmission/bake-probe.js'],
  outfile: '.qa/transmission/probe-export.js',
  nodePaths: [path.join(root, 'hero/node_modules')],
  bundle: true,
  format: 'esm',
});
const { server, origin } = await startPreviewServer();
let browser;
try {
  const args = process.argv.includes('--software')
    ? ['--enable-webgl', '--enable-unsafe-swiftshader', '--use-angle=swiftshader']
    : [];
  browser = await require('puppeteer').launch({ headless: true, args });
  const page = await browser.newPage();
  await page.goto(origin + '/.qa/transmission/probe-export.js');
  await page.setContent('<!doctype html><title>Studio bake</title>');
  const capture = await page.evaluate(async () => {
    const { bakeProbe } = await import('./probe-export.js');
    return bakeProbe();
  });
  const raw = Buffer.from(capture.rgba, 'base64');
  const half = (u) => {
    const frac = u & 1023,
      exp = (u >> 10) & 31;
    return (
      (u & 32768 ? -1 : 1) * 2 ** (exp ? exp - 15 : -14) * (exp ? 1 + frac / 1024 : frac / 1024)
    );
  };
  const packed = Buffer.alloc(4 + capture.width * capture.height * 4);
  packed.writeUInt16LE(capture.width, 0);
  packed.writeUInt16LE(capture.height, 2);
  let error = 0,
    samples = 0;
  for (let i = 0; i < capture.width * capture.height; i++) {
    const rgb = [0, 1, 2].map((k) => half(raw.readUInt16LE(8 * i + 2 * k)));
    const m = Math.min(255, Math.max(1, Math.ceil((Math.max(...rgb) * 255) / 8)));
    for (let k = 0; k < 3; k++) {
      const q = Math.round(Math.max(0, Math.min(1, rgb[k] / ((8 * m) / 255))) * 255);
      packed[4 + i * 4 + k] = q;
      error += (((q / 255) * 8 * m) / 255 - rgb[k]) ** 2;
      samples++;
    }
    packed[4 + i * 4 + 3] = m;
  }
  // Delta-code each row so gzip can share flat and slowly changing studio values.
  for (let row = 0; row < capture.height; row++) {
    const base = 4 + row * capture.width * 4;
    for (let j = capture.width * 4 - 1; j >= 4; j--)
      packed[base + j] = (packed[base + j] - packed[base + j - 4]) & 255;
  }
  const gz = gzipSync(packed, { level: 9 });
  await writeFile(path.join(root, 'site/media/transmission/studio.probe.gz'), gz);
  console.log(
    JSON.stringify({
      width: capture.width,
      height: capture.height,
      gzip: gz.length,
      linearColorRMSE: Math.sqrt(error / samples),
    }),
  );
} finally {
  await browser?.close();
  server.close();
}
