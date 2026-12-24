import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import sharp from 'sharp';
import { startPreviewServer } from './preview-server.mjs';
import { getProductionChart } from '../supply-production-chart.mjs';

const { server, origin } = await startPreviewServer();
const screenshots = fileURLToPath(new URL('../../.qa/network/', import.meta.url));
await mkdir(screenshots, { recursive: true });
let browser;
const errors = [], missing = [], foreign = [], requests = [];
const PLS = 'co-436bcffefb8ebe99';
const PLS_ALIAS = 'co-74002a440d895473';
const MP = 'co-4ef9c3a520813a50';
const KOREA = 'co-1839650d72706cf5';
const evidence = JSON.parse(await readFile(new URL('../../supply-chain/data/world-materials.json', import.meta.url), 'utf8'));
try {
  browser = await puppeteer.launch({ headless: process.env.PUPPETEER_HEADLESS_MODE === 'shell' ? 'shell' : true, protocolTimeout: 60000, args: ['--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) missing.push(`${response.status()} ${response.url()}`);
  });
  let specimenRequested;
  const firstSpecimen = new Promise(resolve => { specimenRequested = resolve; });
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = request.url();
    requests.push(url);
    // A slow evidence download must not prevent the world from loading its textures.
    if (url.startsWith(origin + '/') && /\/materials\/cutouts\/.+-preview\.webp/.test(url)) specimenRequested();
    if (url.startsWith(origin + '/') && new URL(url).pathname.endsWith('/world-materials.json')) {
      firstSpecimen.then(() => request.continue());
      return;
    }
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
  const camera = () => page.evaluate(() => window.__supplyAtlas.state.view.camera);
  const settled = () => page.waitForFunction(() => !window.__supplyAtlas.state.view.rendering, { timeout: 10000 });
  const point = id => page.evaluate(id => {
    const p = window.__supplyAtlas.point(id);
    const rect = document.querySelector('#network-canvas').getBoundingClientRect();
    return { x: rect.x + p.x, y: rect.y + p.y };
  }, id);
  const checkPreview = async title => {
    const panel = await page.waitForSelector('#entity-panel:not(.is-pinned)[role="tooltip"]', { visible: true });
    assert.equal(await panel.$eval('h2#entity-title', el => el.textContent.trim()), title);
    assert.ok(await panel.$eval('p', el => el.innerText.trim()));
    assert.equal(await panel.$$eval('img', images => images.length), 1);
    await panel.$eval('img', img => img.decode());
    assert.equal(await panel.$('a, button, .entity-measurement, .entity-relations, .entity-detail'), null);
    assert.equal(await panel.evaluate(el => getComputedStyle(el).pointerEvents), 'none');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), null);
  };
  const checkTools = async () => {
    for (const name of ['Split layers', 'Sankey view', 'Zoom out', 'Zoom in', 'Reset material world']) {
      assert.ok(await page.$(`::-p-aria(${name}[role="button"])`), 'Missing accessible button: ' + name);
    }
  };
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
  const production = async (host, materialId, year = null) => {
    const expected = getProductionChart(evidence, materialId, { year });
    const selector = `${host} .entity-production[data-material="${materialId}"]`;
    await page.waitForSelector(selector, { timeout: 10000 });
    if (expected.rows.length) await page.waitForSelector(`${selector} .production-chart[data-chart-ready="true"] svg`, { timeout: 10000 });
    const actual = await page.evaluate(({ selector, host }) => {
      const section = document.querySelector(selector), chart = section.querySelector('.production-chart');
      const rows = [...section.querySelectorAll('.production-rows .production-row')].map(row => ({
        companyId: row.querySelector('[data-entity]')?.dataset.entity,
        share: Number(row.dataset.share), name: row.querySelector('.production-name').textContent,
        value: row.querySelector('.production-value').textContent,
      }));
      const first = section.querySelector('.production-rows .production-row');
      const plotWidth = chart && first ? chart.clientWidth
        - first.querySelector('.production-name').getBoundingClientRect().width
        - first.querySelector('.production-value').getBoundingClientRect().width - 24 : 0;
      const bars = [...section.querySelectorAll('.production-marks svg path, .production-marks svg rect')].flatMap(shape => {
        const style = getComputedStyle(shape), bounds = shape.getBBox();
        return style.fill === 'rgb(255, 255, 255)' && Number(style.fillOpacity) === 1
          && bounds.height >= 6 && bounds.height <= 8 ? [{ width: bounds.width, y: bounds.y }] : [];
      }).sort((a, b) => a.y - b.y);
      return { rows, bars, plotWidth, domainMax: Number(chart?.dataset.domainMax),
        scaleLabels: [...section.querySelectorAll('.production-scale span')].map(element => element.textContent.trim()),
        heading: section.querySelector('.production-heading').textContent,
        missing: section.querySelectorAll('.production-missing .production-row').length,
        hasChart: !!chart, overflow: section.scrollWidth > section.clientWidth + 1,
        pageOverflow: document.documentElement.scrollWidth > innerWidth,
        evidence: [...document.querySelectorAll(`${host} wa-details, ${host} a, ${host} button`)]
          .some(element => element.getAttribute('summary') === 'Evidence' || element.textContent.trim() === 'Evidence')
          || !!document.querySelector(`${host} .entity-evidence`),
      };
    }, { selector, host });
    assert.equal(actual.evidence, false, 'The Evidence control has been removed');
    assert.equal(actual.overflow, false, 'Production details fit their panel');
    assert.equal(actual.pageOverflow, false, 'Production details do not widen the page');
    if (expected.year) assert.ok(actual.heading.includes(String(expected.year)), `${materialId}: dated production heading`);
    assert.equal(actual.rows.length, expected.rows.length, `${materialId}: reported producers`);
    assert.equal(actual.missing, expected.unavailable.length, `${materialId}: unreported shares remain unreported`);
    actual.rows.forEach((row, index) => {
      assert.equal(row.companyId, expected.rows[index].companyId, `${materialId}: descending company order`);
      assert.ok(Math.abs(row.share - expected.rows[index].share) < 1e-12);
      assert.ok(row.name.trim() && row.value.endsWith('%'));
      assert.equal(row.value, `${(expected.rows[index].share * 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}%`,
        'Displayed values remain global shares when the visual scale is expanded');
      assert.ok(!index || actual.rows[index - 1].share >= row.share);
    });
    assert.equal(actual.bars.length, expected.rows.length, `${materialId}: every reported producer has a white SVG bar`);
    if (expected.rows.length) {
      assert.ok(actual.domainMax >= Math.max(...expected.rows.map(row => row.share * 100)) && actual.domainMax <= 100,
        'The percentage axis includes every company without exceeding global production');
      assert.deepEqual(actual.scaleLabels, ['0%', `${actual.domainMax.toLocaleString('en-US')}%`],
        'The expanded percentage scale is explicitly labeled');
    }
    actual.bars.forEach((bar, index) => {
      assert.ok(Math.abs(bar.width - actual.plotWidth * expected.rows[index].share * 100 / actual.domainMax) <= 1.25,
        `${materialId}: bar ${index} uses the labeled percentage scale and preserves its actual global share`);
    });
    assert.equal(actual.hasChart, expected.rows.length > 0, 'Unavailable production shares have no fabricated bars');
  };

  await go('/supply-chain/');
  const originalPositions = await page.evaluate(() => window.__supplyAtlas.state.view.positions);
  await settled();
  const idleFrames=await page.evaluate(()=>window.__supplyAtlas.state.view.frameCount);
  await new Promise(resolve=>setTimeout(resolve,400));
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.view.frameCount),idleFrames,'Idle world does not spend animation frames');
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/overview-1440.png' });

  // Hover and click the same specimen through the actual alpha-aware picking surface.
  const target = await point('copper');
  await page.mouse.move(target.x, target.y);
  await page.waitForFunction(id => window.__supplyAtlas.state.hover === id && document.querySelector('#entity-popup').active, { timeout: 10000 }, 'copper');
  await checkPreview('Copper');
  await page.mouse.click(target.x, target.y);
  await selected('copper');
  await page.waitForSelector('#entity-panel.is-pinned[role="dialog"]', { visible: true });
  await production('#entity-panel', 'copper');
  await checkTools();
  assert.ok(await page.$('::-p-aria(Close details[role="button"])'));
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/production-copper-1440.png' });
  await settled();
  const pinned = await camera();
  await page.hover('#entity-panel');
  await page.mouse.wheel({ deltaY: 160 });
  await page.waitForFunction(() => document.querySelector('#entity-panel').scrollTop > 0);
  await settled();
  assert.deepEqual(await camera(), pinned, 'Scrolling production details leaves the camera still');
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===1);
  await settled();
  const [material, company, mine] = await Promise.all(['copper', 'co-68250e371b5901db', 'morenci'].map(point));
  assert.ok(material.y < company.y && company.y < mine.y, 'The split orders materials above companies above locations');
  assert.deepEqual(await page.evaluate(()=>window.__supplyAtlas.state.view.positions),originalPositions,'Separation preserves canonical layout');
  assert.equal(await page.$('#layer-separation, #layers-popup, wa-slider'),null,'Layer separation uses one toggle without a slider');
  assert.equal(await page.$eval('#world-layers',el=>el.getAttribute('aria-pressed')),'true');
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===0);
  assert.equal(await page.$eval('#world-layers',el=>el.getAttribute('aria-pressed')),'false');
  await page.click('#entity-panel .production-rows [data-entity="co-68250e371b5901db"]');
  await selected('co-68250e371b5901db');
  await page.waitForSelector('#entity-panel .entity-locations');
  assert.match(await page.$eval('#entity-panel .entity-locations', element => element.textContent), /Morenci[\s\S]*72% ownership/);
  await page.click('#entity-panel [data-entity="morenci"]');await selected('morenci');
  assert.match(await page.$eval('#entity-panel', element => element.textContent), /72% ownership/);
  await page.click('#world-sankey');
  await page.waitForSelector('#supply-sankey[data-sankey-ready="true"] svg', {visible:true,timeout:20000});
  assert.ok(await page.$eval('#supply-sankey svg', svg => svg.querySelectorAll('[data-sankey-node]').length>100));
  await page.screenshot({captureBeyondViewport:false,path:screenshots+'/sankey-1440.png'});
  assert.match(await page.$eval('#network-search', el => el.labels[0].textContent), /process/);
  await page.hover('[data-sankey-node="producer:co-68250e371b5901db"] .sankey-node-hit');
  await checkPreview('Freeport-McMoRan');
  await page.mouse.move(5, 5);
  await closed();
  await page.click('#world-sankey');
  assert.match(await page.$eval('#network-search', el => el.labels[0].textContent), /location/);
  await search('MP Materials');await selected(MP);
  const heading = await page.$('#entity-panel h2');
  await page.$eval('#network-search-form', form => form.requestSubmit());
  assert.ok(await heading.evaluate(el => el.isConnected), 'A duplicate submit should preserve the open record');
  assert.ok(await page.$eval('#entity-panel .entity-locations', element => element.textContent.includes('Mountain Pass')));
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/company-1440.png' });
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.layerSeparation),await page.evaluate(()=>window.__supplyAtlas.state.view.layerSeparation),'Restored camera and layer toggle remain synchronized');

  await search('PLS Group (Pilbara Minerals)'); await selected(PLS);
  assert.equal(await page.$eval('#entity-panel h2', element => element.textContent), 'PLS Group');
  assert.ok(await page.$eval('#entity-panel', element => element.textContent.includes('Lithium') && element.textContent.includes('Tantalum')));
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'network-search', 'Keyboard selection returns focus to search');
  await search('Korea Zinc'); await selected(KOREA);
  await production('#entity-panel', 'indium', '2024');
  await page.keyboard.press('Escape'); await closed();
  await search('Carbon fiber'); await selected('carbon-fiber');
  await production('#entity-panel', 'carbon-fiber');
  assert.equal(await page.$eval('#entity-panel .production-unavailable', element => element.textContent), 'Global production shares unavailable');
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
    await production('#entity-panel', 'tantalum');
    const recordURL = page.url();
    await page.focus('.atlas-skip');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.activeElement.id === 'atlas');
    assert.equal(page.url(), recordURL + '#atlas', 'Skipping to the atlas stays on this chapter and record');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), PLS);
    const nav = await page.$$eval('.chapter-ribbon nav a', nodes => nodes.map(node => ({ text: node.textContent, url: node.href, current: node.getAttribute('aria-current') })));
    assert.deepEqual(nav, [
      { text: 'Paper', url: origin + '/research/', current: null },
      { text: 'Teardown', url: origin + '/research/part-2/', current: null },
      { text: 'Supply chain', url: origin + '/research/part-3/', current: 'page' },
    ]);
  }
  await go(`/research/part-3/?company=${KOREA}&material=indium&year=2024`);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), KOREA);
  await production('#entity-panel', 'indium', '2024');

  // Competing dossier/map loads must never replace the most recent selection.
  await page.evaluate(async ({ first, second }) => {
    await Promise.all([window.__supplyAtlas.selectEntity(first, { animate: false }), window.__supplyAtlas.selectEntity(second, { animate: false })]);
  }, { first: MP, second: KOREA });
  await selected(KOREA);
  assert.equal(await page.$eval('#entity-panel h2', element => element.textContent), 'Korea Zinc');
  assert.ok(await page.$eval('#entity-panel .entity-locations', element => !element.textContent.includes('Mountain Pass')));
  await production('#entity-panel', 'indium', '2024');

  // The default camera puts a bright aluminum specimen behind the title on a short phone.
  await page.setViewport({ width: 320, height: 568, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await go('/research/part-3/');
  const headingBox = await page.$('#page-title');
  const foreground = await headingBox.evaluate(el => {
    const rgb = getComputedStyle(el).color.match(/\d+/g).slice(0, 3).map(Number);
    el.style.color = 'transparent';
    return rgb;
  });
  const pixels = await sharp(await headingBox.screenshot({ captureBeyondViewport: false })).removeAlpha().raw().toBuffer();
  const linear = value => value < 11 ? value / 3294.6 : ((value / 255 + 0.055) / 1.055) ** 2.4;
  const luminance = (r, g, b) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  let brightest = 0;
  for (let i = 0; i < pixels.length; i += 3)
    brightest = Math.max(brightest, luminance(pixels[i], pixels[i + 1], pixels[i + 2]));
  const contrast = (luminance(...foreground) + 0.05) / (brightest + 0.05);
  assert.ok(contrast >= 4.5, 'Title contrast over the specimen is ' + contrast.toFixed(2));

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await go('/supply-chain/');
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/overview-390.png' });
  await checkTools();
  assert.ok(await page.$('::-p-aria(Material family[role="combobox"])'));
  assert.ok(await page.$eval('#family-select', element => element.getBoundingClientRect().width > 0));
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  // Use actual touchscreen events so a pinch or pan cannot silently turn into a tap.
  const touch = await page.createCDPSession();
  const dispatchTouch = (type, ...points) => touch.send('Input.dispatchTouchEvent', {
    type, touchPoints: points.map(({ x, y }, id) => ({ x, y, id })),
  });
  const touchCenter = await point('copper');
  const finger = dx => ({ x: touchCenter.x + dx, y: touchCenter.y });
  const initialZoom = (await camera()).zoom;
  await dispatchTouch('touchStart', finger(-50), finger(50));
  await dispatchTouch('touchMove', finger(-75), finger(75));
  await dispatchTouch('touchMove', finger(-100), finger(100));
  await dispatchTouch('touchEnd');
  await settled();
  assert.ok(Math.abs((await camera()).zoom / initialZoom - 2) < .05);
  const pinched = await point('copper');
  assert.ok(Math.hypot(pinched.x - touchCenter.x, pinched.y - touchCenter.y) < 3, 'Pinch stays centered on the specimen');
  await dispatchTouch('touchStart', touchCenter);
  await dispatchTouch('touchMove', finger(-25));
  await dispatchTouch('touchMove', finger(-50));
  await dispatchTouch('touchEnd');
  await settled();
  assert.ok(Math.abs((await point('copper')).x - touchCenter.x + 50) < 3);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), null);
  await touch.detach();
  await page.tap('#network-reset');
  await settled();
  await search('Korea Zinc'); await selected(KOREA);
  await page.waitForFunction(() => document.querySelector('#entity-drawer').open);
  await page.waitForSelector('#drawer-content h2', { visible: true });
  await page.waitForSelector('#drawer-content .entity-locations', { visible: true, timeout: 20000 });
  assert.equal(await page.$eval('#drawer-content h2', element => element.textContent), 'Korea Zinc');
  assert.equal(await page.$eval('#entity-popup', element => element.active), false);
  await production('#drawer-content', 'indium', '2024');
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/company-390.png' });
  await page.keyboard.press('Escape'); await closed();
  await search('Copper'); await selected('copper');
  await production('#drawer-content', 'copper');
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/production-copper-390.png' });
  await page.click('#drawer-content .production-rows [data-entity="co-68250e371b5901db"]');
  await selected('co-68250e371b5901db');
  await production('#drawer-content', 'copper');
  assert.equal(await page.$eval('#drawer-content h2', element => element.textContent), 'Freeport-McMoRan');
  await page.keyboard.press('Escape'); await closed();
  await page.$eval('#family-select', element => { element.value = 'electronics'; element.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'electronics');
  assert.deepEqual(await page.evaluate(() => window.__supplyAtlas.state.view.positions), originalPositions);

  await page.setViewport({width:1440,height:1000,deviceScaleFactor:1,isMobile:false,hasTouch:false});
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'no-preference'}]);
  await go('/supply-chain/');
  await settled();
  const start = await camera();
  const anchor = await point('copper');
  await page.mouse.move(anchor.x, anchor.y);
  const zooming = page.waitForFunction(ratio => {
    const { camera, rendering } = window.__supplyAtlas.state.view;
    return rendering && camera.ratio < ratio && camera.ratio;
  }, { polling: 'raf', timeout: 10000 }, start.ratio);
  await page.mouse.wheel({ deltaY: -180 });
  const intermediate = await (await zooming).jsonValue();
  await settled();
  const zoomed = await camera();
  assert.ok(zoomed.ratio < intermediate && zoomed.zoom > start.zoom, 'Wheel zoom advances over multiple frames');
  const moved = await point('copper');
  assert.ok(Math.hypot(moved.x - anchor.x, moved.y - anchor.y) < 8, 'The specimen stays under the cursor');
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.mouse.click(moved.x, moved.y);
  await selected('copper');
  await page.keyboard.press('Escape'); await closed(); await settled();
  assert.ok(Math.abs((await camera()).ratio - zoomed.ratio) < 0.001, 'Closing details restores the zoomed view');
  await page.mouse.wheel({ deltaY: 90 });
  await page.waitForFunction(ratio => window.__supplyAtlas.state.view.camera.ratio > ratio, {}, zoomed.ratio);
  await settled();

  // Reverse the transition in its first moving frame, even under software WebGL.
  const reversed = await page.$eval('#world-layers', async button => {
    button.click();
    for (let frame = 0; frame < 10; frame++) {
      await new Promise(requestAnimationFrame);
      const progress = window.__supplyAtlas.state.view.layerSeparation;
      if (progress > 0) {
        button.click();
        return progress;
      }
    }
  });
  assert.ok(reversed > 0 && reversed < 1, 'The second press occurred mid-transition');
  await settled();
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.view.layerSeparation), 0);
  assert.equal(await page.$eval('#world-layers', el => el.getAttribute('aria-pressed')), 'false');

  const separating=page.waitForFunction(()=>{const x=window.__supplyAtlas.state.view.layerSeparation;return x>0&&x<1;},{polling:'raf',timeout:10000});
  await page.click('#world-layers');
  await separating;
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===1,{timeout:5000});
  await settled();
  await page.screenshot({captureBeyondViewport:false,path:screenshots+'/world-layers-animated.png'});
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===0,{timeout:5000});
  const separatingBeforeRecord=page.waitForFunction(()=>{const x=window.__supplyAtlas.state.view.layerSeparation;return x>0&&x<1;},{polling:'raf',timeout:10000});
  await page.click('#world-layers');
  await separatingBeforeRecord;
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('copper'));
  await selected('copper');
  await page.keyboard.press('Escape');await closed();await settled();
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.view.layerSeparation),1,'Closing a record opened during separation restores the requested endpoint');
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('gallium'));
  await selected('gallium');
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===0,{timeout:5000});
  assert.match(await page.$eval('#entity-panel .entity-measurement',el=>el.textContent), /99%[\s\S]*2025/);
  const galliumURL=page.url();
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('magnesium-metal'));
  await selected('magnesium-metal');
  assert.match(await page.$eval('#entity-panel .entity-measurement',el=>el.textContent), /86%[\s\S]*2025/);
  await page.goBack();await selected('gallium');assert.equal(page.url(),galliumURL);
  await page.keyboard.press('Escape');await closed();
  await settled();
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.view.layerSeparation), 0,
    'The layer choice made with details open survives closing the record');

  assert.ok(requests.some(url => url.includes('/data/sankey.json')), 'Production Sankey loads its committed data');
  assert.equal(new Set(foreign).size, 0, `Foreign assets: ${[...new Set(foreign)].join('\n')}`);
  assert.equal(new Set(missing).size, 0, `Missing assets: ${[...new Set(missing)].join('\n')}`);
  assert.equal(new Set(errors).size, 0, `Browser errors: ${[...new Set(errors)].join('\n')}`);
  console.log('Supply network browser checks passed: white global-production percentage bars, descending clickable companies, unavailable shares, compact previews, wheel and touch gestures, layer transitions, production Sankey, alias/historical search, stable filters, deep links, rapid selection, mobile drawer, reduced motion, and local assets.');
} catch (error) {
  console.error(error.stack);
  console.error(JSON.stringify({ browserErrors: [...new Set(errors)], missing: [...new Set(missing)], foreign: [...new Set(foreign)] }, null, 2));
  throw error;
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
