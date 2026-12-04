// Typeset the two documented material routes from their actual illustrated machinery.
// The original press operator supplies every pose, including the unconnected ore terminus.
import { writeFile, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { diffRows, posterSvg, writeEdition } from '../ascii/edition.mjs';
import { startPreviewServer } from '../../site/tests/preview-server.mjs';

const root = new URL('../../', import.meta.url);
const files = new URL('site/media/lineage/ascii/', root);
const proofs = new URL('.qa/ascii-factory/', root);
const figma = new URL('figma/', proofs);
const requireSite = createRequire(new URL('site/package.json', root));
const requireHero = createRequire(new URL('hero/package.json', root));
const { FIELD_PHOTO_CHARSET } = requireHero('asciify-engine/field');
const { launch } = requireSite('puppeteer');
const sharp = requireSite('sharp');
const ink = '#34382f',
  paper = '#ede9df',
  strokeEm = 0.033;
const layouts = [
  ['wide', 960, 520],
  ['portrait', 420, 808],
  ['landscape', 880, 640],
  ['square', 700, 760],
  ['compact', 420, 688],
  ['panorama', 1260, 480],
];

const option = (name) => process.argv.find((arg) => arg.startsWith('--' + name + '='))?.split('=')[1];
const selected = option('layouts')?.split(',');
const proofOnly = process.argv.includes('--proof-only');
const prefix = 'final-';
const fps = 12;
const recovered = 5.9 * 1.5,
  primary = 4.45 * 1.5,
  hold = 0.9;
const duration = recovered + primary + hold * 2;
const count = Math.round(fps * duration);
await Promise.all([files, proofs, figma].map((path) => mkdir(path, { recursive: true })));

function position(seconds) {
  if (seconds < recovered + hold) return ['offcuts', Math.min(1, seconds / recovered)];
  return ['ore', Math.min(1, (seconds - recovered - hold) / primary)];
}
const { server, origin } = await startPreviewServer();
const browser = await launch({ headless: true, args: ['--disable-background-timer-throttling'] });
try {
  for (const [name, width, height] of layouts.filter(([name]) => !selected || selected.includes(name))) {
    const page = await browser.newPage();
    await page.setViewport({ width, height });
    await page.setRequestInterception(true);
    page.on('request', async (request) => {
      if (request.url() === origin + '/ascii-studio') {
        await request.respond({
          contentType: 'text/html',
          body: '<!doctype html><style>*{margin:0}body{overflow:hidden}</style><div id="press"></div>',
        });
      } else await request.continue();
    });
    await page.goto(origin + '/ascii-studio');
    const source =
      '/site/media/lineage/landing-engraving' + (name === 'wide' ? '' : '-' + name) + '.svg';
    const landmarks = await page.evaluate(
      async ({ source, width, height, charset }) => {
        const { mountLineage } = await import('/site/lineage.js');
        const { imageToAsciiGrid } = await import('/hero/node_modules/asciify-engine/dist/headless.js');
        // Drive the original pose function synchronously at each specified instant.
        window.requestAnimationFrame = () => 1;
        window.cancelAnimationFrame = () => {};
        const host = document.querySelector('#press');
        const press = await mountLineage(host, { source });
        const svg = host.querySelector('svg');
        const style = document.createElementNS(svg.namespaceURI, 'style');
        svg.append(style);
        style.textContent = await (await fetch('/tools/lineage/ascii-plate.css')).text();
        const capture = document.createElement('canvas');
        capture.width = width * 2;
        capture.height = height * 2;
        const ctx = capture.getContext('2d', { willReadFrequently: true });
        const columns = Math.round(width / 2.42);
        const rows = Math.round((height / width) * columns * 0.6);
        const shapes = Array.from(svg.children).filter(
          (el) => !['title', 'desc', 'metadata', 'defs', 'style'].includes(el.localName),
        );
        const bounds = shapes
          .filter(
            (el) =>
              el.hasAttribute('data-node') ||
              el.hasAttribute('data-machine') ||
              el.hasAttribute('data-product'),
          )
          .map((el) => {
            const name = el.dataset.node || el.dataset.machine || el.dataset.product;
            const { x, y, width: w, height: h } = el.getBoundingClientRect();
            return { name, x, y, width: w, height: h };
          });
        // The press curve keeps the paper and specular highlights neutral while
        // pulling the machine midtones into weightier characters.
        const stops = [0, 0.035, 0.09, 0.165, 0.29, 0.49, 0.74, 0.95, 1];
        const inkCurve = Uint8Array.from({ length: 256 }, (_, value) => {
          const u = (value / 255) * (stops.length - 1),
            n = Math.min(stops.length - 2, Math.floor(u));
          return Math.round(255 * (stops[n] + (u - n) * (stops[n + 1] - stops[n])));
        });
        const opts = {
          columns,
          rows,
          background: 'light',
          charset,
          levels: 'none',
          mode: 'shape',
          dither: false,
          contrast: 1.18,
          sharpness: 1.56,
          detail: 2,
        };
        let previous;
        window.captureGrid = async (route, fraction, steady = true) => {
          press.setRoute(route, { resumeAt: fraction * (route === 'ore' ? 4450 : 5900) });
          const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
          const link = URL.createObjectURL(blob),
            image = new Image();
          try {
            image.src = link;
            await image.decode();
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, capture.width, capture.height);
            ctx.drawImage(image, 0, 0, capture.width, capture.height);
            const sample = ctx.getImageData(0, 0, capture.width, capture.height);
            const pix = sample.data;
            for (let i = 0; i < pix.length; i += 4) {
              if (pix[i] === 255 && pix[i + 1] === 255 && pix[i + 2] === 255) continue;
              pix[i] = inkCurve[pix[i]];
              pix[i + 1] = inkCurve[pix[i + 1]];
              pix[i + 2] = inkCurve[pix[i + 2]];
            }
            ctx.putImageData(sample, 0, 0);
            const grid = imageToAsciiGrid(capture, { ...opts, previous: steady ? previous : undefined });
            // Shape matching captures contours; the stock tone matcher has the
            // broad B/N/D/0 faces needed for the deepest milled recesses.
            const tone = imageToAsciiGrid(capture, { ...opts, mode: 'tone' });
            for (let y = 0; y < grid.rows; y++) {
              const shaped = [...grid.lines[y]];
              for (let x = 0; x < grid.columns; x++) {
                const solid = tone.lines[y][x];
                if ('BNDR0'.includes(solid)) shaped[x] = solid;
              }
              grid.lines[y] = shaped.join('');
            }
            if (steady) previous = grid;
            return grid.lines;
          } finally {
            URL.revokeObjectURL(link);
          }
        };
        return bounds;
      },
      { source, width, height, charset: FIELD_PHOTO_CHARSET },
    );
    console.log('Capturing', name);

    // Send the same rows to Figma as the live player, with master coordinates for
    // component grouping. Material samples here correspond to real production poses.
    if (name === 'wide' || name === 'portrait') {
      for (const [shot, route, time] of [
        ['offcuts', 'offcuts', 0.227],
        ['ore', 'ore', 0.48],
        ['winding', 'offcuts', 0.84],
      ]) {
        const lines = await page.evaluate((...pose) => window.captureGrid(...pose), route, time, false);
        const spec = {
          width,
          height,
          columns: lines[0].length,
          rows: lines.length,
          lines,
          ink,
          paper,
          landmarks,
          strokeEm,
        };
        await writeFile(new URL(name + '-' + shot + '.json', figma), JSON.stringify(spec));
        const artwork = posterSvg(spec, ink);
        await writeFile(new URL(prefix + name + '-' + shot + '.svg', proofs), artwork);
      }
    }
    const lines = await page.evaluate(() => window.captureGrid('offcuts', 0));
    if (name === 'wide' || name === 'portrait') {
      await writeFile(
        new URL(name + '-poster.json', figma),
        JSON.stringify({
          width,
          height,
          columns: lines[0].length,
          rows: lines.length,
          lines,
          ink,
          paper,
          strokeEm,
          landmarks,
        }),
      );
    }
    const svg = posterSvg({ width, height, lines, strokeEm }, ink);
    const rendered = await page.evaluate(
      async ({ svg, width, height, paper }) => {
        const file = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
        try {
          const img = new Image();
          img.src = file;
          await img.decode();
          const c = document.createElement('canvas');
          c.width = width * 1.5;
          c.height = height * 1.5;
          const x = c.getContext('2d');
          x.fillStyle = paper;
          x.fillRect(0, 0, c.width, c.height);
          x.drawImage(img, 0, 0, c.width, c.height);
          return c.toDataURL('image/png').split(',')[1];
        } finally {
          URL.revokeObjectURL(file);
        }
      },
      { svg, width, height, paper },
    );
    await sharp(Buffer.from(rendered, 'base64'))
      .png({ palette: true })
      .toFile(fileURLToPath(new URL(prefix + name + '.png', proofs)));
    if (!proofOnly) {
      let previous = lines;
      const frames = [];
      for (let frame = 1; frame < count; frame++) {
        const [route, fraction] = position((frame / count) * duration);
        const next = await page.evaluate((...pose) => window.captureGrid(...pose), route, fraction);
        frames.push(diffRows(previous, next));
        previous = next;
        if (frame % 48 === 0) console.log(name, frame, '/', count);
      }
      await writeEdition(
        new URL(name, files),
        { width, height, lines, duration, frames, strokeEm },
        ink,
      );
      const reel = await stat(new URL(name + '.json.gz', files));
      console.log(name, lines[0].length + ' x ' + lines.length, reel.size + ' bytes motion');
    } else console.log('Proof', name, lines[0].length, 'columns', lines.length, 'rows');
    await page.close();
  }
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
