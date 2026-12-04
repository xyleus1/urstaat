import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';
import { getProductionChart } from '../supply-production-chart.mjs';

// Run after build:supply. Keep this sequential with the other browser suites:
// the material world and the Sankey share one page and one browser process.
const { server, origin } = await startPreviewServer();
const screenshots = fileURLToPath(new URL('../../.qa/sankey/', import.meta.url));
const data = JSON.parse(await readFile(new URL('../../supply-chain/data/sankey.json', import.meta.url), 'utf8'));
const evidence = JSON.parse(await readFile(new URL('../../supply-chain/data/world-materials.json', import.meta.url), 'utf8'));
await mkdir(screenshots, { recursive: true });
const errors = [], missing = [], foreign = [], requests = [];
let browser;

try {
  browser = await puppeteer.launch({ headless: 'shell', protocolTimeout: 60000, args: ['--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  const capture = async name => {
    const client=await page.createCDPSession();
    try {const shot=await client.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(screenshots+'/'+name,Buffer.from(shot.data,'base64'));}
    finally {await client.detach();}
  };
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) missing.push(`${response.status()} ${response.url()}`);
  });
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = request.url(); requests.push(url);
    if (url.startsWith(origin + '/') || /^(?:data|blob):/.test(url)) request.continue();
    else { foreign.push(url); request.abort(); }
  });

  const ready = () => page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true' && !!window.__supplyAtlas, { timeout: 30000 });
  const flowReady = async () => {
    await page.waitForFunction(() => window.__supplyAtlas?.state.sankey && !!window.__supplyAtlas.state.flow, { timeout: 30000 });
    await page.waitForSelector('#supply-sankey svg [data-sankey-node]', { visible: true, timeout: 15000 });
    assert.equal(await page.$eval('#world-sankey', element => element.getAttribute('aria-pressed')), 'true');
    assert.equal(await page.$eval('#supply-sankey', element => element.hidden), false);
    const geometry = await page.$$eval('#supply-sankey svg path', paths => paths.map(path => path.getAttribute('d')).filter(Boolean));
    assert.ok(geometry.length > 0, 'Sankey contains real SVG connections');
    assert.ok(geometry.every(path => !/NaN|Infinity|undefined/.test(path)), 'Every Sankey path has finite geometry');
  };
  const go = async path => {
    const response = await page.goto(origin + path, { waitUntil: 'networkidle0' });
    assert.equal(response.status(), 200); await ready();
  };
  const selected = id => page.waitForFunction(id => window.__supplyAtlas.state.selected === id, { timeout: 10000 }, id);
  const close = async () => {
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !window.__supplyAtlas.state.selected && !document.querySelector('#entity-popup').active && !document.querySelector('#entity-drawer').open, { timeout: 10000 });
  };
  const nodeSelector = id => `[data-sankey-node=${JSON.stringify(id)}]`;
  const linkSelector = id => `[data-sankey-link=${JSON.stringify(id)}]`;
  const visibleNodeIds = () => page.$$eval('#supply-sankey [data-sankey-node]', nodes => nodes.map(node => node.dataset.sankeyNode));
  const activateNode = async id => {
    const selector = '#supply-sankey ' + nodeSelector(id);
    await page.waitForSelector(selector);
    await page.$eval(selector, node => { node.scrollIntoView({ block: 'center', inline: 'center' }); node.focus(); });
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.sankeyNode), id, 'SVG node is keyboard focusable');
    await page.keyboard.press('Enter');
  };
  const search = async text => {
    await page.click('#network-search');
    await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control');
    await page.keyboard.press('Backspace'); await page.type('#network-search', text); await page.keyboard.press('Enter');
  };
  const checkProduction = async host => {
    const expected = getProductionChart(evidence, 'copper');
    const selector = `${host} .entity-production[data-material="copper"]`;
    await page.waitForSelector(`${selector} .production-chart[data-chart-ready="true"] svg`, { timeout: 15000 });
    const rows = await page.$$eval(`${selector} .production-rows .production-row`, rows => rows.map(row => ({
      company: row.querySelector('[data-entity]').dataset.entity,
      share: Number(row.dataset.share), value: row.querySelector('.production-value').textContent,
    })));
    assert.deepEqual(rows.map(row => row.company), expected.rows.map(row => row.companyId), 'Sankey uses the same descending canonical production chart');
    rows.forEach((row, index) => {
      assert.ok(Math.abs(row.share - expected.rows[index].share) < 1e-12);
      assert.ok(row.value.endsWith('%'), 'Production remains percent of global production');
    });
    const whiteBars = await page.$$eval(`${selector} .production-marks svg path, ${selector} .production-marks svg rect`, shapes => shapes.filter(shape => {
      const bounds = shape.getBBox(), style = getComputedStyle(shape);
      return style.fill === 'rgb(255, 255, 255)' && Number(style.fillOpacity) === 1 && bounds.height >= 6 && bounds.height <= 8;
    }).length);
    assert.equal(whiteBars, expected.rows.length, 'Every producer retains its white bar');
  };

  // The old geography control is replaced; changing views keeps the material world intact.
  await go('/research/part-3/');
  assert.equal(await page.$('#world-geography, #world-map'), null);
  const originalPositions = await page.evaluate(() => window.__supplyAtlas.state.view.positions);
  await page.click('#world-sankey'); await flowReady();
  assert.equal(new URL(page.url()).searchParams.get('view'), 'sankey');
  assert.ok(data.nodes.every(node => node.stage <= 5 && !node.software), 'The release is production-only, ending at assemblies');
  const candidateIds = new Set(data.nodes.filter(node => node.candidate).map(node => node.id));
  const initialIds = await visibleNodeIds();
  assert.ok(initialIds.length > 100, 'Canonical production research is present');
  assert.ok(initialIds.every(id => !candidateIds.has(id)), 'Unverified company examples start hidden');
  const materialIds = data.nodes.filter(node => node.type === 'material' && node.entityId).map(node => node.id);
  assert.equal(materialIds.length, 18);
  assert.ok(materialIds.every(id => initialIds.includes(id)), 'Every existing material appears in the production view');
  await capture('production-overview-1440.png');console.log('Production overview and scope passed');

  await page.click('#sankey-candidates');
  await page.waitForFunction(() => document.querySelector('#sankey-candidates').getAttribute('aria-pressed') === 'true');
  const exampleIds = await visibleNodeIds();
  assert.ok(exampleIds.some(id => candidateIds.has(id)), 'Company examples appear only when requested');
  assert.ok(exampleIds.length > initialIds.length);
  await page.click('#sankey-candidates');
  await page.waitForFunction(() => document.querySelector('#sankey-candidates').getAttribute('aria-pressed') === 'false');
  assert.ok((await visibleNodeIds()).every(id => !candidateIds.has(id)));

  await page.click('[data-family="energy-storage"]');
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'energy-storage');
  const energyIds = await visibleNodeIds();
  assert.ok(energyIds.length > 0 && energyIds.length < initialIds.length);
  assert.ok(energyIds.every(id => data.nodes.find(node => node.id === id)?.familyIds.includes('energy-storage')));
  await page.click('[data-family=""]');
  await page.waitForFunction(() => window.__supplyAtlas.state.family === null);

  await activateNode('material:copper'); await selected('copper');
  await checkProduction('#entity-panel');
  assert.equal(new URL(page.url()).searchParams.get('node'), 'material:copper');
  await capture('production-copper-1440.png');console.log('Filters, candidates and production chart passed');
  await close();
  await page.$eval('#supply-sankey ' + nodeSelector('material:copper'), node => node.focus());
  await page.keyboard.press('l');
  const keyboardLink = await page.evaluate(() => document.activeElement?.dataset.sankeyLink);
  assert.ok(keyboardLink, 'L moves keyboard focus onto a real connecting ribbon');
  await page.keyboard.press('Enter'); await selected(keyboardLink);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.sankeyLink), keyboardLink);
  await close();
  await search('Copper'); await selected('copper'); await checkProduction('#entity-panel');
  await close();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'network-search', 'Closing a search result restores keyboard focus');

  // A process record keeps technical dependencies distinct from transactions.
  const process = data.nodes.find(node => node.type === 'process' && !node.candidate && node.sourceIds.some(id => data.sources[id]?.url));
  assert.ok(process, 'There is an inspectable sourced manufacturing process');
  await search(process.label); await selected(process.id);
  await page.waitForSelector('#entity-panel .sankey-record-sources a[href^="http"]');
  assert.ok((await page.$eval('#entity-panel', element => element.textContent)).includes(process.label));
  await close();

  const connection = data.links.find(link => link.type === 'verified' && !link.candidate && link.sourceIds.some(id => data.sources[id]?.url));
  assert.ok(connection, 'At least one actual documented production relationship is retained');
  await go(`/research/part-3/?view=sankey&link=${encodeURIComponent(connection.id)}`); await flowReady();
  await selected(connection.id);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.sankeyLink), connection.id);
  await page.waitForSelector('#entity-panel [data-relationship-type="verified"]');
  await page.waitForSelector('#entity-panel .sankey-record-sources a[href^="http"]');
  assert.ok(await page.$('#supply-sankey ' + linkSelector(connection.id)), 'The inspected relationship remains visible');
  await capture('production-relationship-1440.png');console.log('Keyboard, search and relationship deep link passed');
  await close();

  await page.click('#world-sankey');
  await page.waitForFunction(() => !window.__supplyAtlas.state.sankey);
  assert.equal(new URL(page.url()).searchParams.get('view'), null);
  assert.deepEqual(await page.evaluate(() => window.__supplyAtlas.state.view.positions), originalPositions, 'Sankey exploration does not alter material-world geometry');
  await page.goBack(); await flowReady();

  // A prefixed deployment route preserves graph deep links and confines scrolling.
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await go('/urstaat/research/part-3/?view=sankey&node=material%3Acopper'); await flowReady();
  await selected('copper');
  await page.waitForFunction(() => document.querySelector('#entity-drawer').open);
  await checkProduction('#drawer-content');
  assert.equal(await page.$eval('#entity-popup', element => element.active), false, 'Mobile uses its drawer instead of an overlapping desktop panel');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'The diagram does not widen the page');
  await capture('production-copper-390.png');
  await close();
  const scroll = await page.$eval('#supply-sankey', host => {
    const candidates = [host, ...host.querySelectorAll('*')];
    const scroller = candidates.find(element => element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 20 && /auto|scroll/.test(getComputedStyle(element).overflowX));
    if (!scroller) return null;
    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollLeft = Math.min(300, max);
    return { left: scroller.scrollLeft, max, width: scroller.clientWidth };
  });
  assert.ok(scroll && scroll.max > 0 && scroll.left > 0, 'Mobile pans horizontally inside the Sankey surface');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
  await capture('production-overview-390.png');

  assert.ok(requests.some(url => url.includes('/data/sankey.json')), 'The view loads its committed research graph');
  assert.equal(new Set(foreign).size, 0, `Foreign assets: ${[...new Set(foreign)].join('\n')}`);
  assert.equal(new Set(missing).size, 0, `Missing assets: ${[...new Set(missing)].join('\n')}`);
  assert.equal(new Set(errors).size, 0, `Browser errors: ${[...new Set(errors)].join('\n')}`);
  console.log('Production Sankey browser checks passed: all materials, sourced production relationships, candidates, family filters, keyboard search and selection, canonical percentage bars, deep links and Back, mobile drawer and contained scrolling, reduced motion, and self-hosted assets.');
} catch (error) {
  console.error(error.stack);
  console.error(JSON.stringify({ browserErrors: [...new Set(errors)], missing: [...new Set(missing)], foreign: [...new Set(foreign)] }, null, 2));
  throw error;
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
