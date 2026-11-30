import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
const live = process.argv.find((arg) => /^https?:/.test(arg));
const software = process.argv.includes('--software');
const browser = await puppeteer.launch({
  headless: 'shell',
  args: software
    ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    : ['--disable-gpu', '--disable-webgl'],
});
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const active = '.taku-stage[data-mode="live"]';
const canvas = '#taku-canvas';
const callout = (id) => `[data-callout][data-part="${id}"]:not([hidden])`;
const frame = (page) =>
  page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const pin = (page, id) =>
  page.$eval(`.robot-callouts g[data-part="${id}"] circle`, (node) => [
    Number(node.getAttribute('cx')),
    Number(node.getAttribute('cy')),
  ]);

async function assertStationary(page, expected, originalTier, message) {
  const actual = await pin(page, 'elbow');
  const tier = await page.$eval('.taku-stage', (el) => el.dataset.tier);
  if (tier === originalTier) assert.deepEqual(actual, expected, message);
  else {
    // WebGL locates the visible surface on a 220-sample label map. Canvas uses
    // its full raster when it takes over, so the physical pin can move one cell.
    const box = await (await page.$(canvas)).boundingBox();
    assert.ok(
      Math.max(...actual.map((n, i) => Math.abs(n - expected[i]))) <=
        Math.ceil(Math.max(box.width, box.height) / 220) + 2,
      message,
    );
  }
}
function press(page, selector, mobile) {
  return mobile ? page.tap(selector) : page.click(selector);
}
async function orbitDrag(page, client, mobile) {
  const b = await (await page.$(canvas)).boundingBox();
  if (mobile) return surfaceTouch(client, b, 76, -23);
  await page.mouse.move(b.x + b.width * 0.51, b.y + b.height * 0.76);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.62, b.y + b.height * 0.73, { steps: 8 });
  await page.mouse.up();
}
async function headerScroll(page) {
  // End any touch fling before starting the next, separate reader action.
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        let position = scrollY,
          stable = performance.now();
        function sample(now) {
          if (scrollY !== position) {
            position = scrollY;
            stable = now;
          }
          if (now - stable > 220) resolve();
          else requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      }),
  );
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await frame(page);
}
async function enterWithEmptyTap(page, mobile) {
  const b = await (await page.$(canvas)).boundingBox();
  const x = b.x + b.width * 0.09,
    y = b.y + b.height * 0.81;
  const hit = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [x, y]);
  assert.equal(hit, 'taku-canvas', 'The test presses empty model canvas');
  if (mobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}
async function pressSurface(page, id, mobile) {
  const [px, py] = await pin(page, id),
    box = await (await page.$(canvas)).boundingBox();
  const x = box.x + px,
    y = box.y + py;
  assert.equal(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [x, y]), 'taku-canvas');
  if (mobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}
async function surfaceTouch(client, box, dx, dy) {
  const x = box.x + box.width * 0.56,
    y = box.y + box.height * 0.76;
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let i = 1; i <= 5; i++)
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + (dx * i) / 5, y: y + (dy * i) / 5 }],
    });
  await wait(95);
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
try {
  const requestedWidth = process.argv.find((arg) => arg.startsWith('--width='))?.slice(8);
  const widths = requestedWidth ? [Number(requestedWidth)] : [320, 390, 1440];
  for (const width of process.argv.includes('--posters-only') ? [] : widths) {
    const mobile = width < 500;
    const page = await browser.newPage();
    await page.bringToFront();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'warn' || message.type() === 'error') console.warn(message.text());
    });
    await page.setViewport({ width, height: mobile ? 844 : 900, isMobile: mobile, hasTouch: mobile });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    if (software) {
      await page.setRequestInterception(true);
      page.on('request', (r) =>
        r.url().includes('gpu-check.js')
          ? r.respond({ status: 200, contentType: 'text/javascript', body: "self.postMessage('hardware');" })
          : r.continue(),
      );
    }
    const url = live || origin + (mobile ? '/urstaat' : '') + '/research/part-2/';
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    try {
      await page.waitForSelector(active, { timeout: 60000 });
    } catch (error) {
      console.error(
        'Viewer failed to start',
        width,
        errors,
        await page.$eval('.taku-stage', (el) => ({ ...el.dataset })),
      );
      throw error;
    }
    await page.waitForSelector(callout('face'), { visible: true });
    assert.equal(await page.$$('[data-shot]').then((a) => a.length), 0);
    await page.waitForSelector('#supply-map[data-part="overview"]');
    assert.equal(await page.$$eval('[data-atlas-part]', (parts) => parts.length), 9);
    const labels = await page.$$eval('[data-callout]', (buttons) =>
      buttons.map((b) => [b.dataset.part, b.textContent, b.getAttribute('aria-label')]),
    );
    assert.equal(labels.length, 5);
    assert.equal(new Set(labels.map(([id]) => id)).size, labels.length);
    assert.ok(labels.every(([, text, name]) => !/\bleft\b|\bright\b|\b[LR]\./i.test(text + ' ' + name)));
    assert.equal(await page.$eval('.taku-stage', (e) => e.dataset.engaged), 'false');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const normal = await pin(page, 'elbow');
    const normalTier = await page.$eval('.taku-stage', (e) => e.dataset.tier);
    const initialBox = await (await page.$(canvas)).boundingBox();
    const client = await page.createCDPSession();
    if (mobile) await surfaceTouch(client, initialBox, 0, -105);
    else {
      await page.mouse.move(initialBox.x + 22, initialBox.y + 65);
      await page.mouse.wheel({ deltaY: 180 });
    }
    await page.waitForFunction(() => scrollY > 18);
    assert.equal(
      await page.$eval('.taku-stage', (e) => e.dataset.engaged),
      'false',
      'Page scrolling stays native',
    );
    await headerScroll(page);
    await press(page, callout('face'), mobile);
    await page.waitForSelector('#part-study-host[data-part="face"]');
    await page.waitForSelector('.study-piece');
    assert.equal(await page.$$('.study-piece').then((a) => a.length), 6);
    assert.equal(await page.$eval('#supply-map', (map) => map.dataset.part), 'overview');
    await assertStationary(page, normal, normalTier, 'Inspecting a component preserves the camera');
    await press(page, '.study-close', mobile);
    await press(page, '[data-atlas-part="wrist"]', mobile);
    await page.waitForSelector('#supply-map[data-part="wrist"]');
    assert.equal(await page.$eval('.taku-stage', (stage) => stage.dataset.part), 'wrist');
    await assertStationary(page, normal, normalTier, 'Atlas tabs preserve the orbit');
    await headerScroll(page);
    await pressSurface(page, 'elbow', mobile);
    await page.waitForSelector('#part-study-host[data-part="elbow"][data-side="left"]');
    assert.equal(
      await page.$eval('.taku-stage', (e) => e.dataset.engaged),
      'false',
      'Tapping a physical part opens its study without capturing page gestures',
    );
    await press(page, '.study-close', mobile);
    await headerScroll(page);
    await press(page, '#engage-model', mobile);
    await page.waitForSelector('[data-engaged="true"] [data-zoom="1.25"]', { visible: true });
    assert.equal(await page.$eval('#engage-model', (b) => b.textContent), 'Done');
    assert.match(await page.$eval('#orbit-hint', (h) => h.textContent), /Drag to rotate/);
    await press(page, '#engage-model', mobile);
    await page.waitForSelector('[data-engaged="false"]');
    assert.equal(await page.$eval('[data-zoom]', (b) => b.getClientRects().length), 0);
    await orbitDrag(page, client, mobile);
    await wait(160);
    assert.equal(
      await page.$eval('.taku-stage', (e) => e.dataset.engaged),
      'false',
      'Done leaves the next drag in page mode',
    );
    await assertStationary(page, normal, normalTier, 'An inactive drag does not move the camera');
    await headerScroll(page);
    await enterWithEmptyTap(page, mobile);
    await page.waitForSelector('[data-engaged="true"]');
    const size = () => page.$eval(canvas, (c) => [c.width, c.height]);
    const originalSize = await size();
    const originalPin = await pin(page, 'elbow');
    await orbitDrag(page, client, mobile);
    await page.waitForFunction(
      ([px, py]) => {
        const pin = document.querySelector('g[data-part="elbow"] circle');
        return +pin.getAttribute('cx') !== px || +pin.getAttribute('cy') !== py;
      },
      {},
      originalPin,
    );
    assert.deepEqual(await size(), originalSize, 'Rotating preserves render resolution');
    await press(page, '#engage-model', mobile);
    await page.focus(canvas);
    await page.keyboard.press('Enter');
    await page.waitForSelector('[data-engaged="true"]');
    await press(page, '#reset', mobile);
    await frame(page);
    const faceBeforeZoom = await pin(page, 'face');
    await press(page, '[data-zoom="1.25"]', mobile);
    await page.waitForFunction(
      ([x, y]) => {
        const pin = document.querySelector('g[data-part="face"] circle');
        return x !== +pin.getAttribute('cx') || y !== +pin.getAttribute('cy');
      },
      {},
      faceBeforeZoom,
    );
    await page.focus(canvas);
    for (let i = 0; i < 20; i++) await page.keyboard.press('+');
    await page.waitForSelector('[data-zoom="1.25"]:disabled');
    const zoomBox = await (await page.$(canvas)).boundingBox();
    if (mobile) {
      const x = zoomBox.x + zoomBox.width * 0.5,
        y = zoomBox.y + zoomBox.height * 0.7;
      const touches = (span) => [
        { id: 1, x: x - span / 2, y },
        { id: 2, x: x + span / 2, y },
      ];
      for (let n = 0; n < 7; n++) {
        if (await page.$('[data-zoom="0.8"]:disabled')) break;
        await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: touches(160) });
        for (const span of [132, 110, 86, 65, 40])
          await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: touches(span) });
        await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await wait(160);
      }
    } else {
      await page.mouse.move(zoomBox.x + zoomBox.width * 0.09, zoomBox.y + zoomBox.height * 0.81);
      for (let i = 0; i < 22; i++) {
        if (await page.$('[data-zoom="0.8"]:disabled')) break;
        await page.mouse.wheel({ deltaY: 190 });
        await wait(45);
      }
    }
    await page.waitForSelector('[data-zoom="0.8"]:disabled');
    await page.keyboard.press('Escape');
    await page.waitForSelector('[data-engaged="false"]');
    await page.evaluate(() => {
      location.hash = 'right-elbow';
    });
    await page.waitForSelector('[data-settled="elbow"][data-part="elbow"][data-side="right"]');
    await page.waitForSelector(callout('elbow') + '[data-side="right"]');
    await pressSurface(page, 'elbow', mobile);
    await page.waitForSelector('#part-study-host[data-part="elbow"][data-side="right"]');
    assert.doesNotMatch(await page.$eval('.study-title', (e) => e.textContent), /\b(left|right)\b/i);
    await page.keyboard.press('Escape');
    if (
      software &&
      width === 390 &&
      (await page.$eval('.taku-stage', (el) => el.dataset.tier === 'mobile'))
    ) {
      await page.$eval(canvas, (el) =>
        el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(),
      );
      await page.waitForSelector('[data-mode="live"][data-tier="cpu"][data-part="elbow"][data-side="right"]');
      await page.waitForSelector(callout('elbow') + '[data-side="right"]');
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      width +
        'px: mode toggle, native scroll, orbit, zoom, unsided labels, surface picking and deep links passed',
    );
  }

  // A slow or failed renderer must leave both poster picking and evidence usable.
  const page = await browser.newPage();
  await page.bringToFront();
  await page.setViewport({ width: 1200, height: 850 });
  await page.setRequestInterception(true);
  let hold;
  let blockedModel = new Promise((resolve) => {
    hold = resolve;
  });
  page.on('request', (r) =>
    /gpu-check\.js/.test(r.url())
      ? r.respond({ status: 200, contentType: 'text/javascript', body: "self.postMessage('unavailable');" })
      : /taku-cpu\.bin\.gz/.test(r.url())
        ? hold(r)
        : r.continue(),
  );
  await page.goto(live || origin + '/research/part-2/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector(callout('face'));
  assert.equal(await page.$eval('.taku-stage', (e) => e.dataset.mode), 'loading');
  await page.click('#engage-model');
  await page.waitForSelector('[data-mode="loading"][data-awaiting-orbit="true"]');
  assert.equal(await page.$eval('#engage-model', (b) => b.textContent), 'Cancel');
  await (await blockedModel).continue();
  await page.waitForSelector('[data-mode="live"][data-engaged="true"]');
  assert.equal(
    await page.$eval('#engage-model', (b) => b.textContent),
    'Done',
    'A queued request enters 3D when its first frame arrives',
  );
  await page.click('#engage-model');
  blockedModel = new Promise((resolve) => {
    hold = resolve;
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector(callout('face'));
  await page.click('#engage-model');
  await page.waitForSelector('[data-awaiting-orbit="true"]');
  await page.click('#engage-model');
  await page.waitForSelector('[data-awaiting-orbit="false"]');
  await page.click(callout('face'));
  await page.waitForSelector('#part-study-host[data-part="face"] .study-piece');
  await page.click('.study-close');
  await (await blockedModel).abort();
  await page.waitForSelector('.taku-stage[data-mode="stills"]');
  assert.equal(await page.$eval('.stage-tools', (t) => t.hidden), true);
  await page.click(callout('face'));
  await page.waitForSelector('#part-study-host[data-part="face"] .study-piece');
  await page.click('.study-piece[data-piece="1"]');
  const robotUrl = page.url();
  await page.click('.cutaway-trace');
  await page.waitForSelector('#supply-map[data-part="face"] [data-site="imager"][aria-current="true"]');
  assert.equal(page.url(), robotUrl);
  assert.equal(await page.$eval('#part-study', (panel) => panel.hidden), true);
  await page.close();
  console.log('Poster-only inspection and Trace passed');
} finally {
  await browser.close();
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
}
