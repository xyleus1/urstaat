import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import puppeteer from 'puppeteer';

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const world = JSON.parse(await readFile(resolve(site, '../supply-chain/data/world.json'), 'utf8'));
const bundle = await build({
  stdin: { contents: "import {createSupplyMap} from './supply-map.js'; window.createSupplyMap=createSupplyMap;", resolveDir: site },
  bundle: true, write: false, format: 'iife', platform: 'browser', target: 'es2020',
});
const browser = await puppeteer.launch({ headless: true });
const errors = [];
try {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewport({ width: 1200, height: 800 });
  await page.setContent('<!doctype html><html lang="en"><style>body{margin:0;background:#080a0b}svg{display:block;width:100%;height:620px}footer{height:1000px}</style><svg id="map"></svg><footer></footer></html>');
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await page.evaluate(world => {
    window.events = [];
    window.reduceMapMotion = true;
    window.atlas = window.createSupplyMap({
      svg: document.querySelector('#map'), world, reducedMotion: () => window.reduceMapMotion,
      onHover: payload => window.events.push({ type: 'hover', ...payload }),
      onCluster: payload => window.events.push({ type: 'cluster', ...payload }),
      onSelect: site => window.events.push({ type: 'select', site }),
    });
    window.atlas.setData({ sites: [
      { id: 'china-a', companyId: 'company-a', name: 'China A', latitude: 35, longitude: 110, share: .1 },
      { id: 'china-b', companyId: 'company-b', name: 'China B', latitude: 35, longitude: 110, share: null },
      { id: 'usa', companyId: 'company-c', name: 'United States', latitude: 39, longitude: -110, share: .4 },
      { id: 'missing', companyId: 'company-d', name: 'Missing coordinates', latitude: null, longitude: null, share: .1 },
    ] });
  }, world);
  await page.waitForFunction(() => document.querySelectorAll('[data-site]').length === 3);
  const point = id => page.$eval(`[data-site="${id}"] .atlas-point-hit`, element => {
    const bounds = element.getBoundingClientRect();
    return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
  });
  const china = await point('china-b');
  await page.mouse.move(china.x, china.y);
  await page.waitForFunction(() => window.events.some(event => event.type === 'cluster'));
  const cluster = await page.evaluate(() => window.events.findLast(event => event.type === 'cluster'));
  assert.deepEqual(cluster.sites.map(site => site.id).sort(), ['china-a', 'china-b']);
  assert.ok(cluster.anchor.width > 0 && Number.isFinite(cluster.anchor.x));
  await page.mouse.click(china.x, china.y);
  assert.equal(await page.evaluate(() => window.events.at(-1).eventType), 'select');

  await page.$eval('[data-site="usa"]', node => node.focus());
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => window.events.at(-1).site.id), 'usa');
  assert.equal(await page.evaluate(() => window.events.at(-1).type), 'select');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.site), 'china-b');

  const before = await page.$eval('[data-site="china-a"] .atlas-point-bubble', node => Number(node.getAttribute('r')));
  assert.equal(before, 28);
  await page.$eval('[data-site="usa"]', node => node.focus());
  await page.evaluate(() => window.atlas.focus('china'));
  await page.waitForFunction(() => document.querySelector('.atlas-land').getAttribute('transform') !== 'translate(0,0) scale(1)');
  assert.equal(await page.$$eval('[data-site][tabindex="0"][visibility="visible"]', elements => elements.length), 1, 'zooming the previously focused point offscreen retains a map tab stop');
  assert.equal(await page.$eval('[data-site="china-a"] .atlas-point-bubble', node => Number(node.getAttribute('r'))), before, 'geographic zoom cannot inflate production');
  await page.evaluate(() => window.atlas.reset());
  await page.waitForFunction(() => document.querySelector('.atlas-land').getAttribute('transform') === 'translate(0,0) scale(1)');
  await page.mouse.move(600, 500);
  await page.mouse.wheel({ deltaY: 150 });
  await page.waitForFunction(() => window.scrollY > 0);
  assert.equal(await page.$eval('.atlas-land', node => node.getAttribute('transform')), 'translate(0,0) scale(1)', 'unmodified wheel scrolls the page');

  await page.setViewport({ width: 390, height: 844 });
  await page.waitForFunction(() => document.querySelector('#map').viewBox.baseVal.width === 390);
  assert.equal(await page.$eval('[data-site="china-a"] .atlas-point-bubble', node => Number(node.getAttribute('r'))), 18);
  await page.evaluate(() => window.atlas.setSelected('company-b'));
  assert.equal(await page.$eval('[data-site="china-b"]', node => node.getAttribute('aria-pressed')), 'true');
  await page.evaluate(() => { window.reduceMapMotion = false; window.atlas.focus('china'); });
  await page.waitForFunction(() => !document.querySelector('#map').__transition);
  assert.notEqual(await page.$eval('.atlas-land', node => node.getAttribute('transform')), 'translate(0,0) scale(1)', 'D3 camera transition completes without a second renderer');
  const zoomBeforeResize = await page.$eval('#map', node => node.__zoom.k);
  await page.setViewport({ width: 768, height: 844 });
  await page.waitForFunction(() => document.querySelector('#map').viewBox.baseVal.width === 768);
  assert.equal(await page.$eval('#map', node => node.__zoom.k), zoomBeforeResize, 'responsive resize preserves the selected geographic zoom');
  await page.evaluate(() => window.atlas.destroy());
  assert.deepEqual(errors, []);
  console.log('Supply map browser checks passed: shared cluster preview, keyboard selection, fixed zoom area, ordinary page scroll, mobile rescale, selected state, and teardown.');
} finally {
  await browser.close();
}
