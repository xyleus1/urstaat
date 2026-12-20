import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { startPreviewServer } from './preview-server.mjs';
import { FACTORY_LOOP_SECONDS, transferPhases } from '../../tools/lineage/continuous-flow.mjs';
const require = createRequire(new URL('../package.json', import.meta.url));
const { launch } = require('puppeteer');
const sharp = require('sharp');
const output = new URL('../../artifacts/factory-flow/', import.meta.url);
await mkdir(output, { recursive: true });
for (let frame = 0; frame < FACTORY_LOOP_SECONDS * 120; frame++) {
  const t = frame / 120;
  const phases = transferPhases(t);
  assert.equal(phases.length, 3);
  assert(phases.every(u => u >= 0 && u < 1));
  assert(phases.filter(u => u > 1 / 12 && u < 11 / 12).length >= 2);
  phases.forEach((u, i) => assert(Math.abs(u - transferPhases(t + FACTORY_LOOP_SECONDS)[i]) < 1e-12));
}
const { server, origin } = await startPreviewServer();
const browser = await launch({ headless: true, args: process.env.CI ? ['--no-sandbox'] : [] });
const results = [];
try {
  for (const name of ['wide', 'landscape', 'square', 'portrait', 'compact', 'panorama']) {
    const page = await browser.newPage();
    try {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.setRequestInterception(true);
      page.on('request', request => {
        if (request.url() === origin + '/factory-flow-test') {
          request.respond({ contentType: 'text/html', body: '<!doctype html><style>*{margin:0}body{background:#fff}</style><div id="press" data-field="lineage"></div>' });
        } else if (new URL(request.url()).origin !== origin) request.abort();
        else request.continue();
      });
      await page.goto(origin + '/factory-flow-test');
      const dimensions = await page.evaluate(async name => {
        const { mountLineage } = await import('/site/lineage.js');
        const suffix = name === 'wide' ? '' : '-' + name;
        await mountLineage(document.getElementById('press'), { source: `/site/media/lineage/landing-engraving${suffix}.svg` });
        const svg = document.querySelector('svg');
        return { width: Number(svg.getAttribute('width')), height: Number(svg.getAttribute('height')) };
      }, name);
      await page.setViewport(dimensions);
      await page.evaluate(async native => {
        const { createFactoryCapture } = await import('/tools/lineage/capture-frame.mjs');
        window.flow = createFactoryCapture(document.querySelector('svg'), native);
      }, dimensions);
      async function capture(seconds, label) {
        const encoded = await page.evaluate(t => window.flow.readFrame(t), seconds);
        const png = Buffer.from(encoded, 'base64');
        await writeFile(new URL(name + '-' + label + '.png', output), png);
        return sharp(png).raw().toBuffer();
      }
      const first = await capture(0, 'start');
      const stats = await page.evaluate(duration => {
        const svg = document.querySelector('svg');
        const count = svg.querySelectorAll('*').length;
        const routes = ['sorted-cast', 'cast-sheet', 'ore-refinery', 'refinery-smelter'];
        const pools = routes.map(route => {
          const nodes = [...svg.querySelectorAll(`[data-flow-piece^="${route}-"]`)];
          if (nodes.length !== 3) throw new Error('Wrong transfer pool size: ' + route);
          return { route, nodes };
        });
        let minimum = routes.length * 3;
        for (let frame = 0; frame < duration * 24; frame++) {
          window.flow.draw(frame / 24);
          let visible = 0;
          for (const pool of pools) {
            const { route, nodes } = pool;
            const position = nodes[0].getAttribute('transform');
            if (!position || position === pool.previous) throw new Error('Stalled transfer: ' + route);
            pool.previous = position;
            const onTrack = nodes.filter(node => Number(node.style.opacity) > .9).length;
            if (onTrack < 2) throw new Error('Empty pipeline at frame ' + frame + ': ' + route);
            visible += onTrack;
          }
          minimum = Math.min(minimum, visible);
          if (/NaN|Infinity/.test(svg.outerHTML)) throw new Error('Invalid geometry at frame ' + frame);
          if (svg.querySelectorAll('*').length !== count) throw new Error('Specimen pool grew');
        }
        const ids = [...svg.querySelectorAll('[id]')].map(node => node.id);
        if (new Set(ids).size !== ids.length) throw new Error('Duplicate SVG IDs');
        return { minimum, elements: count, sampledFrames: duration * 24 };
      }, FACTORY_LOOP_SECONDS);
      const wrapped = await capture(FACTORY_LOOP_SECONDS, 'wrapped');
      assert(first.equals(wrapped), name + ': loop endpoint differs from initial frame');
      const later = await capture(1, 'moving');
      assert(!first.equals(later), name + ': factory is not moving');
      assert.deepEqual(errors, []);
      results.push({ name, ...dimensions, ...stats, loopEndpointMatches: true });
      console.log(name, stats, 'PASS');
    } finally { await page.close(); }
  }
  await writeFile(new URL('results.json', output), JSON.stringify(results, null, 2));
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
