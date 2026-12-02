import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
const screenshots = fileURLToPath(new URL('../../.qa/network/', import.meta.url));
await mkdir(screenshots, { recursive: true });
let browser;
const errors = [], missing = [], foreign = [], requests = [];
const PLS = 'co-436bcffefb8ebe99';
const PLS_ALIAS = 'co-74002a440d895473';
const MP = 'co-4ef9c3a520813a50';
const KOREA = 'co-1839650d72706cf5';
try {
  browser = await puppeteer.launch({ headless: true, args: ['--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) missing.push(`${response.status()} ${response.url()}`);
  });
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = request.url();
    requests.push(url);
    if (url.startsWith(origin + '/') || /^(?:data|blob):/.test(url)) request.continue();
    else { foreign.push(url); request.abort(); }
  });

  const ready = async () => {
    await page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true' && !!window.__supplyAtlas, { timeout: 20000 });
    assert.notEqual(await page.evaluate(() => document.documentElement.dataset.networkFallback), 'true');
    assert.equal(await page.$eval('#network-fallback', element => element.hidden), true);
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.nodeCount), 183);
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.edgeCount), 200);
    assert.ok(await page.$eval('#network-canvas', element => element.querySelectorAll('canvas').length > 0));
  };
  const selected = id => page.waitForFunction(id => window.__supplyAtlas.state.selected === id, { timeout: 10000 }, id);
  const closed = () => page.waitForFunction(() => !window.__supplyAtlas.state.selected && !document.querySelector('#entity-popup').active && !document.querySelector('#entity-drawer').open);
  const search = async text => {
    await page.click('#network-search');
    await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control');
    await page.keyboard.press('Backspace'); await page.type('#network-search', text);
    await page.keyboard.press('Enter');
  };
  const go = async path => {
    const response = await page.goto(origin + path, { waitUntil: 'networkidle0' });
    assert.equal(response.status(), 200); await ready();
  };

  await go('/supply-chain/');
  const originalPositions = await page.evaluate(() => window.__supplyAtlas.state.view.positions);
  await page.screenshot({ path: screenshots + '/overview-1440.png' });

  // Exercise Sigma's actual pointer picking and the popup hover bridge, not a
  // programmatic selection standing in for the interaction.
  const target = await page.evaluate(id => {
    const point = window.__supplyAtlas.point(id);
    const bounds = document.querySelector('#network-canvas').getBoundingClientRect();
    return { x: bounds.x + point.x, y: bounds.y + point.y };
  }, MP);
  await page.mouse.move(target.x, target.y);
  await page.waitForFunction(id => window.__supplyAtlas.state.hover === id && document.querySelector('#entity-popup').active, { timeout: 10000 }, MP);
  await page.waitForSelector('#entity-panel .entity-open', { visible: true });
  const openRecord = await page.$('#entity-panel .entity-open');
  await openRecord.hover();
  await new Promise(resolve => setTimeout(resolve, 320));
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.hover), MP, 'Hover preview survives crossing into its controls');
  await openRecord.click();
  await selected(MP);
  await page.waitForSelector('#entity-panel .entity-map[data-map-ready="true"]', { visible: true, timeout: 20000 });
  await page.waitForSelector('#entity-panel .entity-map canvas.maplibregl-canvas', { visible: true, timeout: 20000 });
  assert.ok(await page.$eval('#entity-panel .entity-map canvas', canvas => canvas.width > 0 && canvas.height > 0));
  assert.ok(await page.$eval('#entity-panel .entity-locations', element => element.textContent.includes('Mountain Pass')));
  await page.screenshot({ path: screenshots + '/company-1440.png' });
  await page.keyboard.press('Escape'); await closed();

  await search('PLS Group (Pilbara Minerals)'); await selected(PLS);
  assert.equal(await page.$eval('#entity-panel h2', element => element.textContent), 'PLS Group');
  assert.ok(await page.$eval('#entity-panel .entity-relations', element => element.textContent.includes('Lithium') && element.textContent.includes('Tantalum')));
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'network-search', 'Keyboard selection returns focus to search');
  await search('Korea Zinc'); await selected(KOREA);
  await page.waitForSelector('#entity-panel .evidence-record');
  assert.ok(await page.$eval('#entity-panel .entity-evidence', element => element.textContent.includes('Indium') && element.textContent.includes('2024')));
  await page.keyboard.press('Escape'); await closed();

  await page.click('[data-family="energy-storage"]');
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'energy-storage');
  assert.deepEqual(await page.evaluate(() => window.__supplyAtlas.state.view.positions), originalPositions, 'Filtering never relays out the scene');
  assert.equal(await page.$eval('[data-family="energy-storage"]', element => element.getAttribute('aria-pressed')), 'true');
  await page.click('#network-reset');
  await page.waitForFunction(() => window.__supplyAtlas.state.family === null);

  for (const route of ['/supply-chain/', '/research/part-3/']) {
    await go(`${route}?company=${PLS_ALIAS}&material=tantalum`);
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), PLS);
    assert.ok(await page.$eval('#entity-panel .evidence-record', element => element.textContent.includes('Tantalum')));
    const nav = await page.$$eval('.chapter-ribbon nav a', nodes => nodes.map(node => ({ text: node.textContent, url: node.href, current: node.getAttribute('aria-current') })));
    assert.deepEqual(nav, [
      { text: 'Paper', url: origin + '/research/', current: null },
      { text: 'Teardown', url: origin + '/research/part-2/', current: null },
      { text: 'Supply chain', url: origin + '/research/part-3/', current: 'page' },
    ]);
  }
  await go(`/research/part-3/?company=${KOREA}&material=indium&year=2024`);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), KOREA);
  assert.ok(await page.$eval('#entity-panel .entity-evidence', element => element.textContent.includes('2024')));

  // Competing dossier/map loads must never replace the most recent selection.
  await page.evaluate(async ({ first, second }) => {
    await Promise.all([window.__supplyAtlas.selectEntity(first, { animate: false }), window.__supplyAtlas.selectEntity(second, { animate: false })]);
  }, { first: MP, second: KOREA });
  await selected(KOREA);
  assert.equal(await page.$eval('#entity-panel h2', element => element.textContent), 'Korea Zinc');
  assert.ok(await page.$eval('#entity-panel .entity-locations', element => !element.textContent.includes('Mountain Pass')));
  assert.ok(await page.$eval('#entity-panel .entity-evidence', element => element.textContent.includes('Indium')));

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await go('/supply-chain/');
  await page.screenshot({ path: screenshots + '/overview-390.png' });
  assert.ok(await page.$eval('#family-select', element => element.getBoundingClientRect().width > 0));
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await search('Korea Zinc'); await selected(KOREA);
  await page.waitForFunction(() => document.querySelector('#entity-drawer').open);
  await page.waitForSelector('#drawer-content h2', { visible: true });
  await page.waitForSelector('#drawer-content .entity-map[data-map-ready="true"]', { visible: true, timeout: 20000 });
  assert.equal(await page.$eval('#drawer-content h2', element => element.textContent), 'Korea Zinc');
  assert.equal(await page.$eval('#entity-popup', element => element.active), false);
  await page.screenshot({ path: screenshots + '/company-390.png' });
  await page.keyboard.press('Escape'); await closed();
  await page.$eval('#family-select', element => { element.value = 'electronics'; element.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'electronics');
  assert.deepEqual(await page.evaluate(() => window.__supplyAtlas.state.view.positions), originalPositions);

  assert.ok(requests.some(url => url.includes('maplibre') && url.includes('worker')), 'Company geography loads its self-hosted worker');
  assert.equal(new Set(foreign).size, 0, `Foreign assets: ${[...new Set(foreign)].join('\n')}`);
  assert.equal(new Set(missing).size, 0, `Missing assets: ${[...new Set(missing)].join('\n')}`);
  assert.equal(new Set(errors).size, 0, `Browser errors: ${[...new Set(errors)].join('\n')}`);
  console.log('Supply network browser checks passed: pointer preview, pinned geography, alias/historical search, stable filters, deep links, rapid selection, mobile drawer, reduced motion, and local assets.');
} catch (error) {
  console.error(JSON.stringify({ browserErrors: [...new Set(errors)], missing: [...new Set(missing)], foreign: [...new Set(foreign)] }, null, 2));
  throw error;
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
