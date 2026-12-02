import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  let pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const path = resolve(root, `.${pathname}`);
  if (!path.startsWith(root + '\\') && !path.startsWith(root + '/')) { response.writeHead(403).end(); return; }
  try { response.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(await readFile(path)); }
  catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ headless: true });
const errors = [], missing = [], foreign = [];
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1050 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) missing.push(`${response.status()} ${response.url()}`); });
  await page.setRequestInterception(true);
  page.on('request', request => {
    if (!request.url().startsWith(base) && !request.url().startsWith('data:')) { foreign.push(request.url()); request.abort(); }
    else request.continue();
  });
  const ready = () => page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true');
  const selectMaterial = async id => {
    await page.select('#material-select', id);
    await page.waitForFunction(id => window.__supplyAtlas.state.materialId === id, {}, id);
  };
  await page.goto(`${base}/supply-chain/`, { waitUntil: 'networkidle0' });
  await ready();
  assert.equal(await page.$eval('#producer-count', element => element.textContent), '3');
  assert.equal(await page.$$eval('.atlas-land path', elements => elements.length), 177);
  assert.equal(await page.$$eval('.directory-entry', elements => elements.length), 18);
  assert.equal(await page.$eval('#year-select', element => element.disabled), true);
  assert.equal(await page.$eval('#country-title', element => element.textContent.includes('China')), true);
  assert.ok(await page.$eval('#atlas-sources', element => element.querySelectorAll('a[href^="https://"]').length > 0));

  const mapPoint = await page.$eval('[data-site] .atlas-point-hit', element => {
    const bounds = element.getBoundingClientRect();
    return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
  });
  await page.mouse.move(mapPoint.x, mapPoint.y);
  await page.waitForSelector('#company-preview .cluster-choice', { visible: true });
  assert.equal(await page.$$eval('#company-preview .cluster-choice', elements => elements.length), 3);
  await page.click('#company-preview .cluster-choice');
  await page.waitForSelector('#company-inspector:not([hidden]) .inspector-title', { visible: true });
  assert.ok(await page.$eval('#company-inspector .inspector-title', element => element.textContent.length > 0));
  await page.click('#company-inspector summary');
  assert.ok(await page.$$eval('#company-inspector .source-list a', elements => elements.every(element => /^https?:/.test(element.href))));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelector('#company-inspector').hidden);

  await selectMaterial('copper');
  assert.equal(await page.$eval('#producer-count', element => element.textContent), '10');
  assert.equal(await page.$eval('#material-select', element => element.value), 'copper');
  await page.click('[data-camera="china"]');
  assert.equal(await page.$eval('[data-camera="china"]', element => element.getAttribute('aria-pressed')), 'true');
  await page.click('[data-camera="world"]');
  await selectMaterial('silver');
  assert.equal(await page.$eval('#year-select', element => element.disabled), false);
  await page.select('#year-select', '2025');
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.cohortId.includes('2025')), true);
  await page.select('#year-select', '2024');
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.cohortId.includes('2024')), true);
  await selectMaterial('neodymium-praseodymium');
  assert.equal(await page.$eval('#bubble-key', element => element.hidden), true);
  assert.ok(await page.$eval('#producer-list', element => element.textContent.length > 0));
  await selectMaterial('gallium');
  await page.type('#producer-search', 'Youying');
  assert.equal(await page.$$eval('#producer-list .producer', elements => elements.length), 1);
  await page.$eval('#producer-search', element => { element.value = ''; element.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.click('#map-expand');
  assert.equal(await page.$eval('#map-frame', element => element.classList.contains('is-expanded')), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#map-frame', element => element.classList.contains('is-expanded')), false);
  await page.setViewport({ width: 950, height: 1050 });
  await page.waitForFunction(() => document.querySelector('#supply-map').viewBox.baseVal.width < 600);
  const desktopScale = await page.evaluate(() => {
    const site = window.__supplyAtlas.state.sites.find(site => site.share !== null);
    const radius = Number(document.querySelector(`[data-site="${site.id}"] .atlas-point-bubble`).getAttribute('r'));
    return radius / Math.sqrt(site.share / .1);
  });
  assert.ok(Math.abs(desktopScale - 28) < .0001, 'a narrow desktop map still shares the desktop legend and rail scale');

  const mobile = await browser.newPage();
  mobile.on('pageerror', error => errors.push(error.message));
  await mobile.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await mobile.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await mobile.goto(`${base}/supply-chain/`, { waitUntil: 'networkidle0' });
  await mobile.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true');
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'mobile page has no horizontal overflow');
  await mobile.click('#producer-list .producer');
  await mobile.waitForFunction(() => document.querySelector('#company-sheet').open);
  assert.equal(await mobile.$eval('#company-sheet', element => element.contains(document.activeElement)), true);
  await mobile.keyboard.press('Escape');
  await mobile.waitForFunction(() => !document.querySelector('#company-sheet').open);
  assert.equal(await mobile.evaluate(() => document.activeElement.matches('#producer-list .producer')), true, 'closing the mobile sheet restores the producer trigger');
  await mobile.click('[data-camera="china"]');
  await mobile.waitForFunction(() => document.querySelector('.atlas-land').getAttribute('transform') !== 'translate(0,0) scale(1)');
  assert.equal(await mobile.evaluate(() => !!document.querySelector('#supply-map').__transition), false, 'reduced-motion camera does not leave a transition running');

  const offline = await browser.newPage();
  await offline.setRequestInterception(true);
  offline.on('request', request => new URL(request.url()).pathname.endsWith('/data/world.json') ? request.abort() : request.continue());
  await offline.goto(`${base}/supply-chain/`, { waitUntil: 'networkidle0' });
  await offline.waitForFunction(() => document.querySelector('#atlas-status').textContent.includes('could not load'));
  assert.equal(await offline.$$eval('.atlas-prerender-marks > g', elements => elements.length), 3, 'the useful initial map survives a runtime data fetch failure');
  assert.equal(await offline.$$eval('#producer-list .producer', elements => elements.length), 3);
  assert.deepEqual(errors, []);
  assert.deepEqual(missing, []);
  assert.deepEqual(foreign, []);
  console.log('Full supply atlas browser checks passed: offline first paint, local assets, 18-material directory, cluster-to-dossier, sources, material/year/search filters, reduced motion, expansion, mobile sheet, focus return, and no overflow.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
