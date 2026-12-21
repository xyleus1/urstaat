import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
const live = process.argv.find((arg) => /^https?:/.test(arg));
const software = process.argv.includes('--software');
const hardware = process.argv.includes('--hardware');
const browser = await puppeteer.launch({
  headless: 'shell',
  args: software
    ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    : hardware ? ['--enable-gpu'] : ['--disable-gpu', '--disable-webgl'],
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
  const { normalFace: actual, tier } = await pose(page);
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
// A slow GPU can hand off to Canvas 2D between browser round trips.
// Compare each pin with the graphics tier that actually positioned it.
function pose(page) {
  return page.$eval('.taku-stage', stage => {
    function position(part) {
      const node = stage.querySelector('g[data-part="' + part + '"] circle');
      return ['cx', 'cy'].map(key => Number(node.getAttribute(key)));
    }
    return { normal: position('claw'), normalFace: position('face'), tier: stage.dataset.tier };
  });
}
async function press(page, selector, mobile) {
  await page.waitForSelector(selector + ':enabled', { visible: true });
  return mobile ? page.tap(selector) : page.click(selector);
}
async function surfacePoint(page, id, dx = 0) {
  const [px, py] = await pin(page, id);
  const box = await (await page.$(canvas)).boundingBox();
  const x = box.x + px + dx, y = box.y + py;
  assert.equal(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [x, y]), 'taku-canvas');
  return [x, y];
}

async function orbitDrag(page, client, mobile) {
  const [x, y] = await surfacePoint(page, 'claw');
  if (mobile) return surfaceTouch(client, x, y, -54, -30, 2);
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
async function pressSurface(page, id, mobile, dx = 0) {
  const [x, y] = await surfacePoint(page, id, dx);
  if (mobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}
async function checkAtlasPreview(page, side) {
  const tab = '[data-atlas-part="claw"]';
  const selection = () => page.evaluate(() => [
    document.querySelector('.taku-stage').dataset.part,
    document.querySelector('.taku-stage').dataset.view,
    document.querySelector('#supply-map').dataset.part,
    document.querySelector('[data-atlas-part][aria-pressed="true"]').dataset.atlasPart,
    document.querySelector('#part-study').hidden,
    location.hash,
  ]);
  await page.mouse.move(4, 4);
  await page.focus(canvas);
  await page.$eval(tab, el => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
  await frame(page);
  const initial = await selection();
  const [x, y] = await pin(page, 'claw');
  const box = await (await page.$(canvas)).boundingBox();
  // Sample the gripper above its pin, excluding the leader and the button itself.
  const top = await page.evaluate(() => scrollY);
  const clip = {
    x: Math.round(box.x + x) - 45,
    y: Math.round(top + box.y + y) - 55,
    width: 90, height: 45,
  };
  const picture = () => page.screenshot({ clip });
  const before = Buffer.from(await picture());
  async function assertPreview(active) {
    await page.waitForSelector(active
      ? '.taku-stage[data-preview="claw"] ' + callout('claw') + '[data-selected][data-side="' + side + '"]'
      : '.taku-stage:not([data-preview])');
    assert.deepEqual(await selection(), initial, 'Preview preserves the selected part, evidence and camera');
    // A worker may still be painting the next frame.
    for (let i = 0; i < 10; i++) {
      await frame(page);
      const changed = !before.equals(await picture());
      if (changed === active) return;
    }
    assert.fail(side + ' gripper did not ' + (active ? 'highlight' : 'return to its original appearance'));
  }
  await page.hover(tab);
  await assertPreview(true);
  await page.mouse.move(4, 4);
  await assertPreview(false);
  await page.focus('[data-atlas-part="wrist"]');
  await page.keyboard.press('Tab');
  await assertPreview(true);
  await page.focus('#supply-title');
  await assertPreview(false);
  await headerScroll(page);
}

async function surfaceTouch(client, x, y, dx, dy, fingers = 1) {
  const points = (step) => Array.from({ length: fingers }, (_, id) => ({
    id: id + 1, x: x + dx * step / 5 - id * 68, y: y + dy * step / 5,
  }));
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points(0) });
  for (let i = 1; i <= 5; i++)
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: points(i),
    });
  await wait(95);
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
async function checkSecondaryViewer(page, client, selector) {
  const element = await page.waitForSelector(selector, { visible: true });
  await element.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await frame(page);
  const box = await element.boundingBox();
  const x = box.x + box.width / 2 + 34, y = box.y + box.height / 2;
  const top = await page.evaluate(() => scrollY);
  // Keep the viewport fixed. An offscreen capture can temporarily resize it to 1x1.
  const picture = () => element.screenshot({ captureBeyondViewport: false });
  // The canvas can be visible before its first live frame has been composited.
  // Start the gesture from a settled image, even on software WebGL.
  let before = Buffer.from(await picture());
  for (let i = 0; i < 8; i++) {
    await frame(page);
    const sample = Buffer.from(await picture());
    if (before.equals(sample)) break;
    before = sample;
  }
  await surfaceTouch(client, x, y, 0, -84);
  await page.waitForFunction(start => scrollY > start + 20, {}, top);
  await headerScroll(page);
  await page.evaluate(start => scrollTo({ top: start, behavior: 'instant' }), top);
  await frame(page);
  assert.ok(before.equals(await picture()), selector + ' stays still while reading');
  await surfaceTouch(client, x, y, 0, -46, 2);
  await frame(page);
  assert.equal(await page.evaluate(() => scrollY), top, selector + ' rotates without scrolling');
  assert.ok(!before.equals(await picture()), selector + ' responds to a vertical two-finger drag');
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
      if (message.text().includes('GL_INVALID_FRAMEBUFFER_OPERATION')) errors.push(message.text());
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
    assert.equal(await page.$$eval('[data-atlas-part]', (parts) => parts.length), 8);
    assert.equal(await page.$('[data-atlas-part="elbow"]'), null);
    assert.equal(await page.$eval('[data-atlas-part="claw"]', (tab) => tab.textContent), 'End effector');
    const labels = await page.$$eval('[data-callout]', (buttons) =>
      buttons.map((b) => [b.dataset.part, b.textContent, b.getAttribute('aria-label')]),
    );
    assert.deepEqual(labels.map(([id]) => id).sort(), ['claw', 'face', 'overview', 'shoulder', 'wrist']);
    assert.equal(labels.find(([id]) => id === 'claw')[1], 'End effector');
    if (!mobile) await checkAtlasPreview(page, 'left');
    // Mimic new font metrics while the camera and viewport remain stationary.
    const caption = await page.$(callout('face'));
    await caption.evaluate(el => { el.style.letterSpacing = '1.25px'; });
    await frame(page);
    const offset = await caption.evaluate(el => {
      const surface = el.closest('.robot-callouts');
      const start = surface.querySelector('g[data-part="face"] path').getPointAtLength(0);
      return Math.abs(el.getBoundingClientRect().right - surface.getBoundingClientRect().left - start.x);
    });
    assert.ok(offset < 1.5, 'Leader stays attached when label width changes');
    await caption.evaluate(el => { el.style.removeProperty('letter-spacing'); });
    await frame(page);
    assert.ok(labels.every(([, text, name]) => !/\bleft\b|\bright\b|\b[LR]\./i.test(text + ' ' + name)));
    const tools = await page.$$eval('.stage-tools button', (buttons) =>
      buttons.map((button) => ({ label: button.textContent.trim(), visible: !!button.offsetHeight })),
    );
    assert.deepEqual(tools.map((t) => t.label), ['−', '+', 'Reset']);
    assert.ok(tools.every((t) => t.visible));
    assert.equal(await page.$('#engage-model'), null);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const size = () => page.$eval(canvas, (c) => [c.width, c.height]);
    const client = await page.createCDPSession();
    if (mobile) {
      await page.waitForSelector('.stage-tools .touch-hint', { visible: true });
      const { normalFace, tier } = await pose(page);
      const [x, y] = await surfacePoint(page, 'claw');
      await surfaceTouch(client, x, y, 7, -120);
      await page.waitForFunction(() => scrollY > 50);
      await headerScroll(page);
      await assertStationary(page, normalFace, tier, 'One finger scrolls without moving the camera');
      assert.ok(await page.$eval('#part-study', el => el.hidden), 'A swipe over a joint is not a tap');
      await surfaceTouch(client, x, y, -60, 0);
      await frame(page);
      await assertStationary(page, normalFace, tier, 'A single sideways swipe cannot rotate the camera');
      assert.ok(await page.$eval('#part-study', el => el.hidden));
    } else {
      const box = await (await page.$(canvas)).boundingBox();
      await page.mouse.move(box.x + 22, box.y + 65);
      await page.mouse.wheel({ deltaY: 180 });
      await page.waitForFunction(() => scrollY > 18);
      await headerScroll(page);
    }
    // Rotate directly over a pickable joint without an activation tap.
    await page.waitForSelector('.taku-stage[data-settled="overview"]');
    const { normal, normalFace, tier } = await pose(page);
    const scrollBeforeDrag = await page.evaluate(() => scrollY);
    const originalSize = await size();
    await orbitDrag(page, client, mobile);
    const sampleCell = Math.ceil(Math.max(...originalSize) / 220);
    await waitForMovedPin(page, 'claw', normal, sampleCell + 2);
    assert.equal(await page.evaluate(() => scrollY), scrollBeforeDrag, 'Dragging the robot rotates in place');
    assert.equal(await page.$eval('#part-study', (el) => el.hidden), true, 'Dragging a joint does not open it');
    const rotatedTier = await page.$eval('.taku-stage', (el) => el.dataset.tier);
    if (rotatedTier === tier) {
      assert.deepEqual(await size(), originalSize, 'Rotating preserves render resolution');
    } else {
      assert.equal(rotatedTier, 'cpu', 'A slow graphics driver handed off to the software renderer');
    }
    await resetPose(page, mobile, normalFace);
    if (mobile) {
      // The still finger shouldn't pick the gripper when the other starts over a label.
      const [x, y] = await surfacePoint(page, 'claw');
      const label = await (await page.$(callout('face'))).boundingBox();
      const touches = dx => [{ id: 1, x, y }, {
        id: 2, x: label.x + label.width / 2 + dx, y: label.y + label.height / 2,
      }];
      await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: touches(0) });
      for (const dx of [10, 20, 30, 40])
        await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: touches(dx) });
      await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await waitForMovedPin(page, 'face', normalFace);
      await resetPose(page, mobile, normalFace);
      assert.ok(await page.$eval('#part-study', el => el.hidden), 'A pinch across a label cannot select a joint');
    }
    const { normalFace: resetFace, tier: resetTier } = await pose(page);
    await press(page, callout('face'), mobile);
    await page.waitForSelector('#part-study-host[data-part="face"]');
    await page.waitForSelector('.study-piece');
    assert.equal(await page.$$('.study-piece').then((a) => a.length), 6);
    assert.equal(await page.$eval('#supply-map', (map) => map.dataset.part), 'overview');
    await assertStationary(page, resetFace, resetTier, 'Inspecting a component preserves the camera');
    if (mobile) await checkSecondaryViewer(page, client, '.cutaway-study[data-mode="live"] .cutaway-canvas');
    await press(page, '.study-close', mobile);
    await press(page, '[data-atlas-part="wrist"]', mobile);
    await page.waitForSelector('#supply-map[data-part="wrist"]');
    assert.equal(await page.$eval('.taku-stage', (stage) => stage.dataset.part), 'wrist');
    await assertStationary(page, resetFace, resetTier, 'Atlas tabs preserve the orbit');
    if (mobile) await checkSecondaryViewer(page, client, '#supply-globe');
    await headerScroll(page);
    const arm = await page.$eval(callout('claw'), (el) => el.dataset.side);
    await pressSurface(page, 'claw', mobile);
    await page.waitForSelector(
      '#part-study-host[data-part="claw"][data-side="' + arm + '"] [data-cutaway-mode="live"]',
    );
    assert.match(await page.$eval('.cutaway-poster', img => new URL(img.src).pathname), /\/gripper\.webp$/);
    await press(page, '.study-close', mobile);
    await headerScroll(page);
    await press(page, '[data-zoom="1.25"]', mobile);
    await waitForMovedPin(page, 'face', normalFace);
    const enlargedFace = await pin(page, 'face');
    await press(page, '[data-zoom="0.8"]', mobile);
    await waitForMovedPin(page, 'face', enlargedFace);
    await resetPose(page, mobile, normalFace);
    await page.focus(canvas);
    const beforeKeyOrbit = await pin(page, 'claw');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await waitForMovedPin(page, 'claw', beforeKeyOrbit);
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
      assert.equal(await page.evaluate(() => visualViewport.scale), 1, 'Pinching the model leaves the page scale alone');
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
    // Existing links and the cap evidence remain accessible without duplicating the shoulder study.
    await page.evaluate(() => { location.hash = 'right-elbow'; });
    await page.waitForSelector('[data-settled="elbow"][data-part="elbow"][data-side="right"]');
    await page.focus(canvas);
    await page.keyboard.press('Enter');
    await page.waitForSelector('#part-study-host[data-part="elbow"][data-side="right"] .study-detail');
    assert.equal(await page.$('.study-piece, .cutaway-canvas'), null);
    await page.keyboard.press('Escape');
    await headerScroll(page);
    await page.evaluate(() => { location.hash = 'right-claw'; });
    await page.waitForSelector('[data-settled="claw"][data-part="claw"][data-side="right"]');
    await page.waitForSelector(callout('claw') + '[data-side="right"]');
    // Hit the green pad off the pin to exercise the live renderer's own surface picking.
    await pressSurface(page, 'claw', mobile, -12);
    await page.waitForSelector('#part-study-host[data-part="claw"][data-side="right"] .study-piece');
    assert.doesNotMatch(await page.$eval('.study-title', (e) => e.textContent), /\b(left|right)\b/i);
    await page.keyboard.press('Escape');
    if (!mobile) {
      await page.click('[data-atlas-part="base"]');
      await page.waitForSelector('#supply-map[data-part="base"]');
      await checkAtlasPreview(page, 'right');
    }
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
      const afterRecovery = await pin(page, 'claw');
      await orbitDrag(page, client, mobile);
      await waitForMovedPin(page, 'claw', afterRecovery);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      width + 'px (' + tier + '): direct orbit, native page scrolling, zoom, reset, surface picking and deep links passed',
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
  const [posterX, posterY] = await pin(page, 'claw');
  await page.mouse.move(posterBox.x + posterX, posterBox.y + posterY);
  await page.mouse.down();
  await page.mouse.move(posterBox.x + posterX + 145, posterBox.y + posterY - 52, { steps: 8 });
  await page.mouse.up();
  assert.equal(await page.$eval('#part-study', (el) => el.hidden), true);
  await (await blockedModel).continue();
  await page.waitForSelector(active);
  await frame(page);
  const loadedPin = await pin(page, 'claw');
  await page.click('#reset');
  await waitForMovedPin(page, 'claw', loadedPin);
  // The poster must let readers scroll while a cold model download is in flight.
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.setCacheEnabled(false);
  const client = await page.createCDPSession();
  blockedModel = new Promise((resolve) => { hold = resolve; });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector(callout('face'));
  const poster = await (await page.$('#still')).boundingBox();
  const y = poster.y + poster.height / 2;
  await surfaceTouch(client, 195, y, 0, -120);
  await page.waitForFunction(() => scrollY > 50);
  await headerScroll(page);
  assert.ok(await page.$eval('#part-study', el => el.hidden));
  await surfaceTouch(client, 229, y, 46, -28, 2);
  assert.equal(await page.evaluate(() => scrollY), 0);
  await (await blockedModel).continue();
  await page.waitForSelector(active);
  await frame(page);
  const turned = await pin(page, 'claw');
  await page.tap('#reset');
  await waitForMovedPin(page, 'claw', turned);
  await page.setViewport({ width: 1200, height: 850, isMobile: false, hasTouch: false });
  blockedModel = new Promise((resolve) => { hold = resolve; });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForSelector(callout('face'));
  await page.click(callout('face'));
  await page.waitForSelector('#part-study-host[data-part="face"] .study-piece');
  await page.click('.study-close');
  await (await blockedModel).abort();
  await page.waitForSelector('.taku-stage[data-mode="stills"]');
  assert.equal(await page.$eval('.stage-tools', (t) => t.hidden), true);
  // Return from the selected optics plate and hit a finger of the unlabelled right
  // gripper. This exercises the poster surface mask independently of the callout pin.
  await page.evaluate(() => { location.hash = 'overview'; });
  await page.waitForSelector('#still[data-part="overview"]');
  await page.waitForSelector(callout('claw'), { visible: true });
  const finger = await page.$eval('#still img', async img => {
    await img.decode();
    // The contained portrait and landscape plates have different surface masks.
    const box = img.getBoundingClientRect();
    const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    const x = img.naturalWidth < img.naturalHeight ? 0.326 : 0.429;
    return [box.x + box.width / 2 + (x - 0.5) * img.naturalWidth * scale,
      box.y + box.height / 2 + (0.642 - 0.5) * img.naturalHeight * scale];
  });
  await page.mouse.click(...finger);
  await page.waitForSelector('#part-study-host[data-part="claw"][data-side="right"] .study-piece');
  await page.click('.study-close');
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
