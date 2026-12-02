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
    const world=await page.evaluate(()=>window.__supplyAtlas.state.view);
    assert.equal(world.ready,true);assert.equal(world.loadedMaterials,18);assert.equal(world.totalMaterials,18);
    assert.deepEqual(world.assetErrors,[]);assert.ok(world.drawCalls<35,'Specimens and paths use batched GPU draws');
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
  await page.waitForFunction(()=>!window.__supplyAtlas.state.view.rendering);
  const idleFrames=await page.evaluate(()=>window.__supplyAtlas.state.view.frameCount);
  await new Promise(resolve=>setTimeout(resolve,400));
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.view.frameCount),idleFrames,'Idle world does not spend animation frames');
  await page.screenshot({ path: screenshots + '/overview-1440.png' });

  // Exercise the specimen world's actual alpha-aware picking and hover bridge, not a
  // programmatic selection standing in for the interaction.
  const target = await page.evaluate(id => {
    const point = window.__supplyAtlas.point(id);
    const bounds = document.querySelector('#network-canvas').getBoundingClientRect();
    return { x: bounds.x + point.x, y: bounds.y + point.y };
  }, 'copper');
  await page.mouse.move(target.x, target.y);
  await page.waitForFunction(id => window.__supplyAtlas.state.hover === id && document.querySelector('#entity-popup').active, { timeout: 10000 }, 'copper');
  await page.waitForSelector('#entity-panel .entity-open', { visible: true });
  const openRecord = await page.$('#entity-panel .entity-open');
  await openRecord.hover();
  await new Promise(resolve => setTimeout(resolve, 320));
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.hover), 'copper', 'Hover preview survives crossing into its controls');
  await openRecord.click();
  await selected('copper');
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===1);
  assert.deepEqual(await page.evaluate(()=>window.__supplyAtlas.state.view.positions),originalPositions,'Depth separation preserves canonical layout');
  await page.$eval('#layer-separation',element=>{element.value=.45;element.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.view.layerSeparation),.45);
  await page.click('#world-layers');
  await page.click('#entity-panel [data-entity="co-68250e371b5901db"]');
  await selected('co-68250e371b5901db');
  await page.waitForSelector('#entity-panel .entity-locations');
  assert.match(await page.$eval('#entity-panel .entity-locations', element => element.textContent), /Morenci[\s\S]*72% ownership/);
  await page.click('#entity-panel [data-entity="morenci"]');await selected('morenci');
  assert.match(await page.$eval('#entity-panel', element => element.textContent), /72% ownership/);
  await page.click('#world-geography');
  await page.waitForSelector('#world-map[data-map-ready="true"] canvas.maplibregl-canvas', {visible:true,timeout:20000});
  assert.ok(await page.$eval('#world-map canvas', canvas => canvas.width>0&&canvas.height>0));
  await page.screenshot({path:screenshots+'/geography-1440.png'});
  await page.click('#world-geography');
  await search('MP Materials');await selected(MP);
  assert.ok(await page.$eval('#entity-panel .entity-locations', element => element.textContent.includes('Mountain Pass')));
  await page.screenshot({ path: screenshots + '/company-1440.png' });
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.layerSeparation),await page.evaluate(()=>window.__supplyAtlas.state.view.layerSeparation),'Restored camera and slider remain synchronized');

  await search('PLS Group (Pilbara Minerals)'); await selected(PLS);
  assert.equal(await page.$eval('#entity-panel h2', element => element.textContent), 'PLS Group');
  assert.ok(await page.$eval('#entity-panel', element => element.textContent.includes('Lithium') && element.textContent.includes('Tantalum')));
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
  await page.click('[data-family="electronics"]');
  await page.waitForFunction(()=>window.__supplyAtlas.state.family==='electronics');
  await page.goBack();await page.waitForFunction(()=>window.__supplyAtlas.state.family==='energy-storage');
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
  await page.waitForSelector('#drawer-content .entity-locations', { visible: true, timeout: 20000 });
  assert.equal(await page.$eval('#drawer-content h2', element => element.textContent), 'Korea Zinc');
  assert.equal(await page.$eval('#entity-popup', element => element.active), false);
  await page.screenshot({ path: screenshots + '/company-390.png' });
  await page.keyboard.press('Escape'); await closed();
  await page.$eval('#family-select', element => { element.value = 'electronics'; element.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'electronics');
  assert.deepEqual(await page.evaluate(() => window.__supplyAtlas.state.view.positions), originalPositions);

  // Motion uses the same scene and settles; the layer action is a transition,
  // not an endless animation loop or an immediate switch in normal motion mode.
  await page.setViewport({width:1440,height:1000,deviceScaleFactor:1,isMobile:false,hasTouch:false});
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
  await go('/supply-chain/');
  await page.click('#world-layers');
  await page.waitForFunction(()=>{const x=window.__supplyAtlas.state.view.layerSeparation;return x>0&&x<1;},{polling:'raf',timeout:5000});
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===1,{timeout:5000});
  await page.waitForFunction(()=>!window.__supplyAtlas.state.view.rendering,{timeout:10000});
  await page.screenshot({path:screenshots+'/world-layers-animated.png'});
  await page.click('#world-layers');
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('gallium'));
  await selected('gallium');
  assert.match(await page.$eval('#entity-panel .entity-measurement',el=>el.textContent), /99%[\s\S]*2025/);
  const galliumURL=page.url();
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('magnesium-metal'));
  await selected('magnesium-metal');
  assert.match(await page.$eval('#entity-panel .entity-measurement',el=>el.textContent), /86%[\s\S]*2025/);
  await page.goBack();await selected('gallium');assert.equal(page.url(),galliumURL);
  await page.keyboard.press('Escape');await closed();
  await page.waitForFunction(()=>!window.__supplyAtlas.state.view.rendering,{timeout:10000});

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
