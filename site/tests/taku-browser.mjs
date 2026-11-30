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
  const actual = await pin(page, 'face');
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
async function press(page, selector, mobile) {
  await page.waitForSelector(selector + ':enabled', { visible: true });
  return mobile ? page.tap(selector) : page.click(selector);
}
async function surfacePoint(page, id) {
  const [px, py] = await pin(page, id);
  const box = await (await page.$(canvas)).boundingBox();
  const x = box.x + px, y = box.y + py;
  assert.equal(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [x, y]), 'taku-canvas');
  return [x, y];
}

async function orbitDrag(page, client, mobile) {
  const [x, y] = await surfacePoint(page, 'elbow');
  if (mobile) return surfaceTouch(client, x, y, 62, -27);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 72, y - 28, { steps: 8 });
  await page.mouse.up();
}

async function waitForMovedPin(page, id, original, distance = 3) {
  await page.waitForFunction(([id, x, y, distance]) => {
    const pin = document.querySelector('g[data-part="' + id + '"] circle');
    return Math.hypot(+pin.getAttribute('cx') - x, +pin.getAttribute('cy') - y) > distance;
  }, {}, [id, ...original, distance]);
}

async function waitForFaceAt(page, position) {
  await page.waitForFunction(([x, y]) => {
    const pin = document.querySelector('g[data-part="face"] circle');
    // Visible-surface sampling can vary one cell between graphics tiers.
    const tolerance = Math.ceil(document.querySelector('#taku-canvas').clientWidth / 220) + 2;
    return Math.abs(+pin.getAttribute('cx') - x) <= tolerance && Math.abs(+pin.getAttribute('cy') - y) <= tolerance;
  }, {}, position);
}
async function resetPose(page, mobile, origin) {
  await press(page, '#reset', mobile);
  await waitForFaceAt(page, origin);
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
async function pressSurface(page, id, mobile) {
  const [x, y] = await surfacePoint(page, id);
  if (mobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}
async function surfaceTouch(client, x, y, dx, dy) {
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
    let holdReplacement;
    if (software) {
      await page.setCacheEnabled(false);
      await page.setRequestInterception(true);
      page.on('request', (r) => {
        if (r.url().includes('gpu-check.js')) {
          return r.respond({ status: 200, contentType: 'text/javascript', body: "self.postMessage('hardware');" });
        }
        if (holdReplacement && r.url().includes('taku-cpu.bin.gz')) return holdReplacement(r);
        return r.continue();
      });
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
    const tools = await page.$$eval('.stage-tools button', (buttons) =>
      buttons.map((button) => ({ label: button.textContent.trim(), visible: !!button.offsetHeight })),
    );
    assert.deepEqual(tools.map((t) => t.label), ['+', '−', 'Reset']);
    assert.ok(tools.every((t) => t.visible));
    assert.equal(await page.$('#engage-model'), null);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const size = () => page.$eval(canvas, (c) => [c.width, c.height]);
    const normal = await pin(page, 'elbow');
    const normalFace = await pin(page, 'face');
    const client = await page.createCDPSession();
    if (!mobile) {
      const box = await (await page.$(canvas)).boundingBox();
      await page.mouse.move(box.x + 22, box.y + 65);
      await page.mouse.wheel({ deltaY: 180 });
      await page.waitForFunction(() => scrollY > 18);
      await headerScroll(page);
    }
    // Start on a pickable joint with no prior tap, click, keyboard focus or toolbar input.
    const scrollBeforeDrag = await page.evaluate(() => scrollY);
    const originalSize = await size();
    const originalTier = await page.$eval('.taku-stage', (el) => el.dataset.tier);
    await orbitDrag(page, client, mobile);
    const sampleCell = Math.ceil(Math.max(...originalSize) / 220);
    await waitForMovedPin(page, 'elbow', normal, sampleCell + 2);
    assert.equal(await page.evaluate(() => scrollY), scrollBeforeDrag, 'Dragging the robot rotates in place');
    assert.equal(await page.$eval('#part-study', (el) => el.hidden), true, 'Dragging a joint does not open it');
    const rotatedTier = await page.$eval('.taku-stage', (el) => el.dataset.tier);
    if (rotatedTier === originalTier) {
      assert.deepEqual(await size(), originalSize, 'Rotating preserves render resolution');
    } else {
      assert.equal(rotatedTier, 'cpu', 'A slow graphics driver handed off to the software renderer');
    }
    await resetPose(page, mobile, normalFace);
    const resetFace = await pin(page, 'face');
    const resetTier = await page.$eval('.taku-stage', (e) => e.dataset.tier);
    await press(page, callout('face'), mobile);
    await page.waitForSelector('#part-study-host[data-part="face"]');
    await page.waitForSelector('.study-piece');
    assert.equal(await page.$$('.study-piece').then((a) => a.length), 6);
    assert.equal(await page.$eval('#supply-map', (map) => map.dataset.part), 'overview');
    await assertStationary(page, resetFace, resetTier, 'Inspecting a component preserves the camera');
    await press(page, '.study-close', mobile);
    await press(page, '[data-atlas-part="wrist"]', mobile);
    await page.waitForSelector('#supply-map[data-part="wrist"]');
    assert.equal(await page.$eval('.taku-stage', (stage) => stage.dataset.part), 'wrist');
    await assertStationary(page, resetFace, resetTier, 'Atlas tabs preserve the orbit');
    await headerScroll(page);
    const arm = await page.$eval(callout('elbow'), (el) => el.dataset.side);
    await pressSurface(page, 'elbow', mobile);
    await page.waitForSelector('#part-study-host[data-part="elbow"][data-side="' + arm + '"]');
    await press(page, '.study-close', mobile);
    await headerScroll(page);
    await press(page, '[data-zoom="1.25"]', mobile);
    await waitForMovedPin(page, 'face', normalFace);
    const enlargedFace = await pin(page, 'face');
    await press(page, '[data-zoom="0.8"]', mobile);
    await waitForMovedPin(page, 'face', enlargedFace);
    await resetPose(page, mobile, normalFace);
    await page.focus(canvas);
    const beforeKeyOrbit = await pin(page, 'elbow');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await waitForMovedPin(page, 'elbow', beforeKeyOrbit);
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
    // Native page scroll also remains available immediately outside the 3D surface.
    await headerScroll(page);
    if (mobile) await surfaceTouch(client, 16, 105, 0, -80);
    else {
      await page.mouse.move(12, 100);
      await page.mouse.wheel({ deltaY: 150 });
    }
    await page.waitForFunction(() => scrollY > 18);
    await headerScroll(page);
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
      const replacement = new Promise((resolve) => { holdReplacement = resolve; });
      await page.$eval(canvas, (el) =>
        el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(),
      );
      const request = await replacement;
      await press(page, '#reset', mobile);
      await press(page, '[data-zoom="1.25"]', mobile);
      await request.continue();
      await page.waitForSelector('[data-mode="live"][data-tier="cpu"][data-view="overview"]');
      await waitForFaceAt(page, enlargedFace);
      await resetPose(page, mobile, normalFace);
      const afterRecovery = await pin(page, 'elbow');
      await orbitDrag(page, client, mobile);
      await waitForMovedPin(page, 'elbow', afterRecovery);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      width +
        'px: direct orbit on the first drag, native page scrolling, zoom, reset, surface picking and deep links passed',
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
  assert.equal(await page.$('#engage-model'), null);
  assert.equal(await page.$$eval('.stage-tools button:disabled', (buttons) => buttons.length), 3);
  const posterBox = await (await page.$('#still')).boundingBox();
  const [posterX, posterY] = await pin(page, 'elbow');
  await page.mouse.move(posterBox.x + posterX, posterBox.y + posterY);
  await page.mouse.down();
  await page.mouse.move(posterBox.x + posterX + 145, posterBox.y + posterY - 52, { steps: 8 });
  await page.mouse.up();
  assert.equal(await page.$eval('#part-study', (el) => el.hidden), true);
  await (await blockedModel).continue();
  await page.waitForSelector(active);
  await frame(page);
  const loadedPin = await pin(page, 'elbow');
  await page.click('#reset');
  await waitForMovedPin(page, 'elbow', loadedPin);
  blockedModel = new Promise((resolve) => { hold = resolve; });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector(callout('face'));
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
