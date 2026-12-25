import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import sharp from 'sharp';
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
const FREEPORT = 'co-68250e371b5901db';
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
  const camera = () => page.evaluate(() => window.__supplyAtlas.state.view.camera);
  const settled = () => page.waitForFunction(() => !window.__supplyAtlas.state.view.rendering, { timeout: 10000 });
  const point = id => page.evaluate(id => {
    const p = window.__supplyAtlas.point(id);
    const rect = document.querySelector('#network-canvas').getBoundingClientRect();
    return { x: rect.x + p.x, y: rect.y + p.y };
  }, id);
  const splitView = () => page.evaluate(() => {
    const { layerSeparation, camera: { x, y, zoom } } = window.__supplyAtlas.state.view;
    const { network, point } = window.__supplyAtlas;
    return { layerSeparation, x, y, zoom, positions: network.nodes.map(n => point(n.id)) };
  });
  const checkSplit = async () => {
    await settled();
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.view.layerSeparation), 1);
    assert.ok(await page.$$eval('#zoom-in, #zoom-out', buttons =>
      buttons.every(button => button.disabled || !button.checkVisibility({ visibilityProperty: true }))),
      'The fixed view has no active zoom controls');
    const clipped = await page.evaluate(() => {
      const { network, point } = window.__supplyAtlas;
      const canvas = document.querySelector('#network-canvas').getBoundingClientRect();
      const top = document.querySelector('.world-intro').getBoundingClientRect().bottom - canvas.top;
      const bottom = document.querySelector('.network-dock').getBoundingClientRect().top - canvas.top;
      return network.nodes.map(node => node.id).filter(id => {
        const p = point(id);
        return !(p && p.x > 0 && p.x < canvas.width && p.y > top && p.y < bottom);
      });
    });
    assert.deepEqual(clipped, [], 'All materials, companies and sites fit above the controls');
    const fixed = await splitView();
    return async message => {
      await settled();
      assert.equal(await page.$eval('#world-layers', el => el.getAttribute('aria-pressed')), 'true');
      assert.deepEqual(await splitView(), fixed, message);
    };
  };
  const checkPreview = async title => {
    const panel = await page.waitForSelector('#entity-panel:not(.is-pinned)[role="tooltip"]', { visible: true });
    assert.equal(await panel.$eval('h2#entity-title', el => el.textContent.trim()), title);
    assert.ok(await panel.$eval('p', el => el.innerText.trim()));
    assert.equal(await panel.$$eval('img', images => images.length), 1);
    await panel.$eval('img', img => img.decode());
    assert.equal(await panel.$('a, button'), null);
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
  const checkCard = async (title, use, mobile = false) => {
    const host = mobile ? '#drawer-content' : '#entity-panel.is-pinned[role="dialog"]';
    const card = await page.waitForSelector(host, { visible: true });
    await card.waitForSelector('button[aria-label="Close details"]', { visible: true });
    const details = await card.evaluate(async el => {
      const image = el.querySelector('img');
      await image.decode();
      const box = el.getBoundingClientRect();
      const rest = el.cloneNode(true);
      rest.querySelectorAll('h2, p, button').forEach(child => child.remove());
      return {
        elements: [...el.querySelectorAll('img, h2, p, button, a, input, select, details')].map(child => child.localName).sort(),
        title: el.querySelector('h2#entity-title')?.innerText.trim(), copy: el.querySelector('p')?.innerText.trim(),
        image: image.currentSrc, extraText: rest.textContent.trim(),
        onRight: box.left > innerWidth / 2 && box.right <= innerWidth + 1,
        fits: el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1,
      };
    });
    assert.deepEqual(details.elements, ['button', 'h2', 'img', 'p']);
    assert.equal(details.title, title);
    assert.ok(details.copy && details.copy.length <= 350, title + ' has a short description');
    if (use) assert.match(details.copy, use);
    assert.equal(details.extraText, '');
    assert.ok(details.fits, title + ' fits without scrolling');
    if (!mobile) assert.ok(details.onRight, 'The pinned card stays on the right');
    return details.image;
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
  const copperPhoto = await checkCard('Copper', /motor|winding|electrical/i);
  assert.match(copperPhoto, /copper/);
  await checkTools();
  assert.ok(await page.$('::-p-aria(Close details[role="button"])'));
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/copper-1440.png' });
  await settled();
  const pinned = await camera();
  await page.hover('#entity-panel');
  await page.mouse.wheel({ deltaY: 160 });
  await settled();
  assert.deepEqual(await camera(), pinned, 'Wheel events over the card leave the camera still');
  await page.click('#world-layers');
  await checkSplit();
  const [material, company, mine] = await Promise.all(['copper', FREEPORT, 'morenci'].map(point));
  assert.ok(material.y < company.y && company.y < mine.y, 'The split orders materials above companies above locations');
  assert.deepEqual(await page.evaluate(()=>window.__supplyAtlas.state.view.positions),originalPositions,'Separation preserves canonical layout');
  assert.equal(await page.$('#layer-separation, #layers-popup, wa-slider'),null,'Layer separation uses one toggle without a slider');
  assert.equal(await page.$eval('#world-layers',el=>el.getAttribute('aria-pressed')),'true');
  await page.click('#world-layers');
  await page.waitForFunction(()=>window.__supplyAtlas.state.view.layerSeparation===0);
  assert.equal(await page.$eval('#world-layers',el=>el.getAttribute('aria-pressed')),'false');
  await search('Freeport-McMoRan'); await selected(FREEPORT);
  const operatorLogo = await checkCard('Freeport-McMoRan', /copper/i);
  assert.notEqual(operatorLogo, copperPhoto);
  await search('Morenci'); await selected('morenci');
  assert.equal(await checkCard('Morenci', /copper/i), operatorLogo, 'The mine shows its operator’s logo');
  await page.click('#entity-panel [aria-label="Close details"]'); await closed();
  await page.click('#network-reset');
  await page.click('#world-sankey');
  await page.waitForSelector('#supply-sankey[data-sankey-ready="true"] svg', {visible:true,timeout:20000});
  assert.ok(await page.$eval('#supply-sankey svg', svg => svg.querySelectorAll('[data-sankey-node]').length>100));
  await page.screenshot({captureBeyondViewport:false,path:screenshots+'/sankey-1440.png'});
  assert.match(await page.$eval('#network-search', el => el.labels[0].textContent), /process/);
  const producer = `[data-sankey-node="producer:${FREEPORT}"] .sankey-node-hit`;
  await page.hover(producer);
  await checkPreview('Freeport-McMoRan');
  await page.click(producer); await selected(FREEPORT);
  assert.equal(await checkCard('Freeport-McMoRan', /copper/i), operatorLogo);
  await page.keyboard.press('Escape');
  await page.mouse.move(5, 5);
  await closed();
  await page.click('#world-sankey');
  assert.match(await page.$eval('#network-search', el => el.labels[0].textContent), /location/);
  await search('MP Materials');await selected(MP);
  const heading = await page.$('#entity-panel h2');
  await page.$eval('#network-search-form', form => form.requestSubmit());
  assert.ok(await heading.evaluate(el => el.isConnected), 'A duplicate submit should preserve the open record');
  await checkCard('MP Materials');
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/company-1440.png' });
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(()=>window.__supplyAtlas.state.layerSeparation),await page.evaluate(()=>window.__supplyAtlas.state.view.layerSeparation),'Restored camera and layer toggle remain synchronized');

  await search('PLS Group (Pilbara Minerals)'); await selected(PLS);
  await checkCard('PLS Group', /lithium|tantalum/i);
  await page.keyboard.press('Escape'); await closed();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'network-search', 'Keyboard selection returns focus to search');
  await search('Korea Zinc'); await selected(KOREA);
  await checkCard('Korea Zinc', /indium/i);
  await page.keyboard.press('Escape'); await closed();
  await search('Carbon fiber'); await selected('carbon-fiber');
  assert.match(await checkCard('Carbon fiber', /structur|composite/i), /carbon-fiber/);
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
    await checkCard('PLS Group', /tantalum/i);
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
  await checkCard('Korea Zinc', /indium/i);

  // Rapid selections leave only the last card visible.
  await page.evaluate(async ({ first, second }) => {
    await Promise.all([window.__supplyAtlas.selectEntity(first, { animate: false }), window.__supplyAtlas.selectEntity(second, { animate: false })]);
  }, { first: MP, second: KOREA });
  await selected(KOREA);
  await checkCard('Korea Zinc', /indium/i);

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
  const pinch = async center => {
    const finger = dx => ({ x: center.x + dx, y: center.y });
    await dispatchTouch('touchStart', finger(-50), finger(50));
    await dispatchTouch('touchMove', finger(-75), finger(75));
    await dispatchTouch('touchMove', finger(-100), finger(100));
    await dispatchTouch('touchEnd');
    await settled();
  };
  const pan = async center => {
    await dispatchTouch('touchStart', center);
    await dispatchTouch('touchMove', { x: center.x - 25, y: center.y });
    await dispatchTouch('touchMove', { x: center.x - 50, y: center.y });
    await dispatchTouch('touchEnd');
    await settled();
  };
  await page.tap('#world-layers');
  await page.waitForFunction(() => window.__supplyAtlas.state.layerSeparation === 1);
  const mobileFixed = await checkSplit();
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/world-layers-390.png' });
  const center = { x: 195, y: 360 };
  await pinch(center); await pan(center);
  await mobileFixed('Touch gestures leave the whole split visible');
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), null);
  await page.tap('#world-layers');
  await page.waitForFunction(() => window.__supplyAtlas.state.layerSeparation === 0);
  await settled();
  const touchCenter = await point('copper');
  const initialZoom = (await camera()).zoom;
  await pinch(touchCenter);
  assert.ok(Math.abs((await camera()).zoom / initialZoom - 2) < .05);
  const pinched = await point('copper');
  assert.ok(Math.hypot(pinched.x - touchCenter.x, pinched.y - touchCenter.y) < 3, 'Pinch stays centered on the specimen');
  await pan(touchCenter);
  assert.ok(Math.abs((await point('copper')).x - touchCenter.x + 50) < 3);
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), null);
  await touch.detach();
  await page.tap('#network-reset');
  await settled();
  await search('Korea Zinc'); await selected(KOREA);
  await page.waitForFunction(() => document.querySelector('#entity-drawer').open);
  await checkCard('Korea Zinc', /indium/i, true);
  assert.equal(await page.$eval('#entity-popup', element => element.active), false);
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/company-390.png' });
  await page.keyboard.press('Escape'); await closed(); await settled();
  const specimen = await point('copper');
  await page.touchscreen.tap(specimen.x, specimen.y); await selected('copper');
  await checkCard('Copper', /motor|winding|electrical/i, true);
  await page.screenshot({captureBeyondViewport:false, path: screenshots + '/copper-390.png' });
  await page.tap('#drawer-content [aria-label="Close details"]'); await closed();
  await search('Freeport-McMoRan'); await selected(FREEPORT);
  await checkCard('Freeport-McMoRan', /copper/i, true);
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

  // The split must be complete within the click handler even with motion enabled.
  const beforeSplit = await camera();
  assert.equal(await page.$eval('#world-layers', button => {
    button.click();
    return window.__supplyAtlas.state.view.layerSeparation;
  }), 1);
  await page.evaluate(() => new Promise(requestAnimationFrame));
  const firstSplitFrame = await splitView();
  const desktopFixed = await checkSplit();
  assert.deepEqual(await splitView(), firstSplitFrame, 'The split camera does not animate');
  await page.screenshot({captureBeyondViewport:false,path:screenshots+'/world-layers-1440.png'});
  const splitCopper = await point('copper');
  await page.mouse.move(splitCopper.x, splitCopper.y);
  await page.mouse.wheel({ deltaY: -180 });
  await page.mouse.down();
  await page.mouse.move(splitCopper.x + 95, splitCopper.y + 60, { steps: 4 });
  await page.mouse.up();
  await page.focus('#network-canvas canvas');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('=');
  await desktopFixed('Wheel, drag and keyboard navigation are disabled in split view');
  await page.mouse.click(splitCopper.x, splitCopper.y);
  await selected('copper');
  await checkCard('Copper');
  await desktopFixed('Picking a specimen leaves the split in place');
  await page.keyboard.press('Escape'); await closed();
  await desktopFixed('Closing the card preserves the split');

  await page.click('#world-layers'); await settled();
  const restored = await camera();
  assert.ok([beforeSplit, start].some(view => Math.abs(restored.zoom - view.zoom) < .001
    && Math.hypot(restored.x - view.x, restored.y - view.y) < 1), 'Rejoining restores a joined view');
  await page.click('#zoom-in'); await settled();
  assert.ok((await camera()).zoom > restored.zoom, 'Zoom controls work again after rejoining');

  await page.click('#world-layers');
  await desktopFixed('The same split fits the screen after zooming the joined view');
  await page.click('[data-family="energy-storage"]');
  await page.waitForFunction(() => window.__supplyAtlas.state.family === 'energy-storage');
  await desktopFixed('Filtering leaves the split in place');
  await page.click('#network-reset');
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.family), null);
  await desktopFixed('Reset clears the filter and stays split');
  await search('Gallium'); await selected('gallium');
  await desktopFixed('Search reveals the card without reframing the split');
  await page.click('#world-layers'); await settled();
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.view.layerSeparation), 0);
  await checkCard('Gallium');
  const galliumURL=page.url();
  await page.evaluate(()=>window.__supplyAtlas.selectEntity('magnesium-metal'));
  await selected('magnesium-metal');
  await checkCard('Magnesium metal');
  await page.goBack();await selected('gallium');assert.equal(page.url(),galliumURL);
  await checkCard('Gallium');
  await page.keyboard.press('Escape');await closed();
  await settled();
  assert.equal(await page.evaluate(() => window.__supplyAtlas.state.view.layerSeparation), 0,
    'The layer choice made with details open survives closing the record');

  assert.ok(requests.some(url => url.includes('/data/sankey.json')), 'Production Sankey loads its committed data');
  assert.equal(new Set(foreign).size, 0, `Foreign assets: ${[...new Set(foreign)].join('\n')}`);
  assert.equal(new Set(missing).size, 0, `Missing assets: ${[...new Set(missing)].join('\n')}`);
  assert.equal(new Set(errors).size, 0, `Browser errors: ${[...new Set(errors)].join('\n')}`);
  console.log('Supply network browser checks passed for compact previews and cards, wheel and touch gestures, fixed split view, Sankey selection, alias search, filters, deep links, rapid selection, mobile drawer, reduced motion, and local assets.');
} catch (error) {
  console.error(error.stack);
  console.error(JSON.stringify({ browserErrors: [...new Set(errors)], missing: [...new Set(missing)], foreign: [...new Set(foreign)] }, null, 2));
  throw error;
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
