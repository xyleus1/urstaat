import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';
import { parts, edges, nodes } from '../../research/part-2/supply-data.js';
import { studyCatalog } from '../../research/part-2/robot-parts.js';

const preview = await startPreviewServer();
const live = process.argv.find((arg) => /^https?:/.test(arg));
let browser;
const frame = (p) =>
  p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

async function checkSequence(page, id, mobile) {
  const routes = await page.$eval('#stage-index', (diagram) => {
    const steps = [...diagram.querySelectorAll('[data-site]')].map(el =>
      [el.dataset.site, el.getBoundingClientRect()],
    );
    const at = (point, side) => steps.find(([, rect]) =>
      Math.abs(rect[side] - point.x) <= 2 && point.y >= rect.top && point.y <= rect.bottom,
    )?.[0];
    return [...diagram.querySelectorAll('path[data-wire]')].map(line => {
      const key = line.dataset.wire;
      const hit = diagram.querySelector('path.wire-hit[role="button"][data-edge="' + key + '"]');
      const length = line.getTotalLength(), style = getComputedStyle(line);
      const point = distance => line.getPointAtLength(distance).matrixTransform(line.getScreenCTM());
      const start = point(0), end = point(length);
      return {
        key, length, from: at(start, 'right'), to: at(end, 'left'), forward: end.x > start.x,
        selected: line.classList.contains('is-selected'),
        solid: style.strokeDasharray === 'none',
        visible: style.stroke !== 'none' && Number(style.opacity) > 0 && style.markerEnd !== 'none',
        name: hit?.tabIndex === 0 && !hit.closest('[aria-hidden="true"]') &&
          hit.getAttribute('d') === line.getAttribute('d') && hit.getAttribute('aria-label'),
      };
    });
  });
  assert.deepEqual(routes.map(r => r.key).sort(), [...parts[id].edgeIds].sort(), 'Every connection has a line');
  for (const route of routes) {
    const edge = edges[route.key];
    assert.deepEqual([route.from, route.to], [edge.from, edge.to], 'Arrow joins the right stages for ' + route.key);
    assert.ok(route.visible && route.forward && route.length > 0, route.key);
    assert.equal(route.solid, edge.scope === 'verified-relationship', route.key);
    assert.ok(route.name && route.name.includes(nodes[edge.from].label) && route.name.includes(nodes[edge.to].label));
  }

  // A curved line rarely passes through the center of its bounding box. Hit its actual stroke.
  const [choice] = routes.filter(route => !route.selected).sort((a, b) => a.length - b.length);
  const target = await page.$('path[data-edge="' + choice.key + '"]');
  await target.evaluate(el => el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }));
  await frame(page);
  const point = await target.evaluate(el => {
    for (const t of [0.5, 0.25, 0.75, 0.1, 0.9]) {
      const p = el.getPointAtLength(t * el.getTotalLength()).matrixTransform(el.getScreenCTM());
      const x = Math.round(p.x), y = Math.round(p.y);
      if (document.elementFromPoint(x, y) === el) return { x, y };
    }
  });
  assert.ok(point, 'Pointer can reach the connection ' + choice.key);
  if (mobile) await page.touchscreen.tap(point.x, point.y);
  else await page.mouse.click(point.x, point.y);
  await checkEvidence(choice.key);
  if (id === 'claw') {
    const lastStep = (await page.$$('#stage-index [data-site]')).at(-1);
    for (const [index, key] of ['Enter', 'Space'].entries()) {
      await lastStep.focus();
      for (let n = 0; n <= index; n++) await page.keyboard.press('Tab');
      const route = await page.evaluate(() => document.activeElement.dataset.edge);
      assert.equal(route, routes[index].key);
      await page.keyboard.press(key);
      await checkEvidence(route);
    }
  }
  async function checkEvidence(key) {
    const edge = edges[key];
    assert.equal(await page.$eval('#step-detail h3:focus', el => el.textContent), edge.label);
    assert.equal(await page.$eval('[data-wire].is-selected', el => el.dataset.wire), key);
    assert.deepEqual(
      await page.$$eval('[data-site].is-endpoint', steps => steps.map(el => el.dataset.site).sort()),
      [edge.from, edge.to].sort(),
    );
    assert.deepEqual(
      await page.$$eval('#step-detail .supply-sources a', links => links.map(a => a.getAttribute('href'))),
      [...new Set(edge.sources.map(source => source.url))],
      'The selected connection opens its own evidence',
    );
  }
}

try {
  for (const [width, noWebGL] of [
    [390, true],
    [1440, false],
  ]) {
    browser = await puppeteer.launch({
      headless: 'shell',
      args: noWebGL
        ? ['--disable-gpu', '--disable-webgl']
        : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    });
    const page = await browser.newPage(),
      errors = [],
      requests = [];
    await page.bringToFront();
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      requests.push(r.url());
    });
    await page.setViewport({
      width,
      height: width < 500 ? 844 : 900,
      isMobile: width < 500,
      hasTouch: width < 500,
      deviceScaleFactor: width < 500 ? 2 : 1,
    });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    const url = live || preview.origin + (noWebGL ? '/urstaat/' : '/') + 'research/part-2/';
    const checkSources = async selector => {
      const links = await page.$$eval(selector, nodes => nodes.map(link => {
        const rect = link.getBoundingClientRect();
        return { text: link.textContent, width: rect.width, height: rect.height };
      }));
      assert.ok(links.length, 'Source links present in ' + selector);
      for (const link of links) {
        assert.ok(link.height >= (width < 500 ? 44 : 24), link.text + ' needs a larger target');
        assert.ok(link.width >= 24 && link.width <= width, 'Readable source width for ' + link.text);
      }
    };
    console.log('Checking ' + width + 'px at ' + url);
    await page.goto(url + '#right-elbow', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.taku-stage[data-mode="live"]', { timeout: 60000 });
    await page.waitForSelector('#supply-map[data-part="elbow"] .index-step');
    const tabs = await page.$$eval('[data-atlas-part]', (links) => links.map((el) => el.dataset.atlasPart));
    assert.deepEqual(tabs, Object.keys(parts).filter((id) => id !== 'elbow'));
    await page.waitForSelector('[data-site="cap"][aria-current="true"]');
    assert.equal(await page.$eval('#part-study', (el) => el.hidden), true);
    assert.equal(await page.$('.cutaway-slider, #cutaway-dialog'), null);
    assert.ok(!requests.some((u) => /cutaways\/[^/]+\.bin\.gz/.test(u)), 'Geometry loads on opening a study');
    assert.equal(await page.evaluate(() => scrollY), 0);
    const gallery = '.study-rail .study-gallery button[data-study]';
    assert.deepEqual(
      await page.$$eval(gallery, buttons => buttons.filter(b => b.offsetWidth && b.offsetHeight).map(b => b.dataset.study).sort()),
      ['claw', 'face', 'overview', 'shoulder', 'wrist'],
    );
    const layout = await page.$eval('.taku-instrument', instrument => {
      const [globe, robot, studies] = ['.atlas-plate', '.taku-stage', '.study-rail']
        .map(selector => instrument.querySelector(selector).getBoundingClientRect());
      return {
        columns: globe.right <= robot.left && robot.right <= studies.left &&
          Math.max(globe.top, robot.top, studies.top) < Math.min(globe.bottom, robot.bottom, studies.bottom),
        below: document.querySelector('.chain-index').getBoundingClientRect().top >=
          Math.max(globe.bottom, robot.bottom, studies.bottom),
      };
    });
    if (width >= 960) assert.ok(layout.columns, 'Globe, robot and studies share a row in that order');
    assert.ok(layout.below, 'The manufacturing sequence follows all three views');
    const camera = await page.$eval('.taku-stage', (stage) => stage.dataset.view);
    // Legacy elbow links still expose all cap evidence without a second actuator tab.
    for (const id of ['elbow', ...tabs]) {
      const p = parts[id];
      console.log('  ' + id + ' · ' + p.edgeIds.length + ' connections');
      if (id !== 'elbow') await activateInView('[data-atlas-part="' + id + '"]');
      await page.waitForSelector('#supply-map[data-part="' + id + '"]');
      assert.doesNotMatch(await page.$eval('.supply-heading', el => el.innerText), /^\s*Inputs\s*$/im);
      assert.ok(
        await page.$$eval('.index-step', (steps) =>
          steps.every(
            (step) =>
              step.querySelector('.identity-name')?.textContent.trim() &&
              step.querySelector('.identity-flag[aria-label]') &&
              getComputedStyle(step).backgroundColor !== 'rgba(0, 0, 0, 0)' &&
              getComputedStyle(step).borderTopStyle === 'solid' &&
              !getComputedStyle(step.querySelector('.sequence-stage'))
                .fontFamily.toLowerCase()
                .includes('mono'),
          ),
        ),
        'Each stage has a visible boundary, company, site flag and sans-serif category',
      );
      if (width > 500) {
        await page.hover('.index-step');
        const site = await page.$eval('.index-step', el => el.dataset.site);
        assert.deepEqual(
          await page.$$eval('[data-wire].is-traced', lines => lines.map(el => el.dataset.wire).sort()),
          p.edgeIds.filter(key => edges[key].from === site || edges[key].to === site).sort(),
          'Hover traces precisely the connections for this operation',
        );
      }
      await activateInView('.index-step');
      assert.ok(await page.$eval('#step-detail .identity-name', (e) => e.textContent.trim()));
      assert.ok(await page.$$eval('#step-detail .identity-name, #step-detail .step-location', (items) =>
        items.every(el => getComputedStyle(el).fontFamily === getComputedStyle(document.body).fontFamily),
      ), 'Company and location use the page typeface');
      assert.ok(await page.$eval('#step-detail .supply-sources a', (a) => a.href.startsWith('https://')));
      await checkSources('#step-detail .supply-sources a');
      await activateInView('#step-detail .connection-link');
      await page.waitForSelector('.edge-ends .connection-link');
      assert.equal(await page.$$('.edge-ends button').then((a) => a.length), 2);
      await frame(page);
      await checkSequence(page, id, width < 500);
      const ids = new Set(p.edgeIds.flatMap((k) => [edges[k].from, edges[k].to]));
      assert.equal(await page.$$('.index-step').then((x) => x.length), ids.size);
      if (id === 'shoulder') {
        // The longest sequence must be reachable without dragging a diagram.
        await page.$eval('.sequence-window', el => { el.scrollLeft = 0; });
        await frame(page);
        await activateInView('[data-sequence-scroll="1"]');
        await frame(page);
        assert.ok(await page.$eval('.sequence-window', el => el.scrollLeft > 0));
        await activateInView('[data-sequence-scroll="-1"]');
        await frame(page);
        assert.ok(await page.$eval('.sequence-window', el => el.scrollLeft < 2));
      }
    }
    await page.click('[data-projection="flat"]');
    await frame(page);
    // Hit the ink of a real transcontinental connection, independently of the HTML index.
    await activateInView('[data-atlas-part="shoulder"]');
    await page.waitForSelector('#supply-map[data-part="shoulder"] [data-site="motor"]');
    await page.click('[data-site="motor"]');
    await page.$eval('#supply-globe', (c) => c.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await frame(page);
    const points = await page.$eval('#supply-globe', (c) => {
      const bounds = c.getBoundingClientRect(),
        w = c.width,
        h = c.height;
      const data = c.getContext('2d').getImageData(0, 0, w, h).data,
        tiles = new Map();
      for (let y = 4; y < h - 4; y += 2)
        for (let x = 4; x < w - 4; x += 2) {
          const k = 4 * (y * w + x);
          // Bright neutral ink is reserved for the active routes, arrows and selected pin.
          if (data[k] >= 248 && data[k + 1] >= 248 && data[k + 2] >= 248) {
            const cell = (x >> 5) + ',' + (y >> 5);
            if (!tiles.has(cell))
              tiles.set(cell, [
                bounds.left + ((x + 0.5) * bounds.width) / w,
                bounds.top + ((y + 0.5) * bounds.height) / h,
              ]);
          }
        }
      return [...tiles.values()];
    });
    let pickedRoute = false;
    for (const [x, y] of points.slice(0, 30)) {
      await page.mouse.click(x, y);
      if (await page.$('.edge-ends')) {
        pickedRoute = true;
        break;
      }
    }
    assert.ok(pickedRoute, 'Selecting a drawn route opens its manufacturing evidence');
    assert.equal(await page.$eval('.map-step', el => el.textContent), await page.$eval('#step-detail h3', el => el.textContent));
    await frame(page);
    const flat = await page.$eval('#supply-globe', (c) => c.toDataURL());
    await page.click('[data-projection="globe"]');
    await frame(page);
    assert.notEqual(await page.$eval('#supply-globe', (c) => c.toDataURL()), flat);
    const grayscale = await page.$eval('#supply-globe', (canvas) => {
      const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] !== data[i + 1] || data[i + 1] !== data[i + 2]) return false;
      }
      return true;
    });
    assert.ok(grayscale, 'Land, routes, labels and the selected site stay grayscale');
    await page.focus('#supply-globe');
    await page.keyboard.press('ArrowRight');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.equal(
      await page.$eval('.taku-stage', (stage) => stage.dataset.view),
      camera,
      'Atlas tabs keep the same camera',
    );
    async function activateInView(selector) {
      const control = await page.waitForSelector(selector, { visible: true });
      // The sticky chapter ribbon can cover a control after a jump between the two sections.
      await control.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await frame(page);
      assert.ok(await control.evaluate((el) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(left + width / 2, top + height / 2));
      }), 'The pointer must reach ' + selector);
      if (width < 500) await control.tap();
      else await control.click();
    }
    const shoulder = gallery + '[data-study="shoulder"]';
    await activateInView(shoulder);
    await page.waitForSelector('#part-study-host[data-part="shoulder"] .study-piece', { visible: true });
    assert.ok(await page.$eval('.study-head', el => el.getBoundingClientRect().top >=
      document.querySelector('.chapter-ribbon').getBoundingClientRect().bottom));
    await page.keyboard.press('Escape');
    await page.waitForSelector(shoulder, { visible: true });
    assert.equal(await page.evaluate(selector => document.activeElement.matches(selector), shoulder), true);
    // A camera deep link establishes a visible physical callout. Independently choose
    // another atlas network, then open the callout without submitting a Trace.
    let firstScene;
    for (const [id, study, piece, expected] of [
      ['overview', 'panel', 3, 'al-sheet'],
      ['face', 'optics', 1, 'imager'],
      ['shoulder', 'actuator', 2, 'magnet'],
      ['claw', 'gripper', 5, 'pad'],
      ['wrist', 'wrist', 2, 'rollers'],
    ]) {
      await page.evaluate((part) => {
        location.hash = part;
      }, id);
      await page.waitForSelector('.taku-stage[data-view="' + id + '"]');
      await activateInView('[data-atlas-part="base"]');
      await page.waitForSelector('#supply-map[data-part="base"]');
      const opener = '[data-callout][data-part="' + id + '"]:not([hidden])';
      await activateInView(opener);
      await page.waitForSelector('#part-study:not([hidden]) [data-cutaway-mode="live"]');
      const scene = await page.$eval('.taku-instrument', instrument => {
        const origin = instrument.getBoundingClientRect();
        const box = instrument.querySelector('.study-rail .cutaway-scene').getBoundingClientRect();
        return [box.x - origin.x, box.y - origin.y, box.width, box.height];
      });
      firstScene ??= scene;
      assert.ok(scene.every((n, i) => Math.abs(n - firstScene[i]) <= 1), 'Consistent image placement for ' + study);
      assert.equal(await page.$eval('#supply-map', (el) => el.dataset.part), 'base');
      const controls = await page.$$('.study-piece');
      assert.equal(controls.length, studyCatalog[study].parts.length);
      assert.equal(
        await page.$$eval('.study-piece', (items) => items.every((el) => el.offsetWidth && el.offsetHeight)),
        true,
      );
      assert.equal(await page.$('.cutaway-explode, .cutaway-slider, .cutaway-reset'), null);
      const poster = await page.$eval('.cutaway-poster', (el) => new URL(el.src).pathname);
      assert.ok(poster.endsWith('/cutaways/' + study + '.webp'), poster);
      await activateInView('.study-sources summary');
      await page.waitForSelector('.study-sources[open] p', { visible: true });
      const sourceCount = studyCatalog[study].links.length;
      assert.equal(await page.$$eval('.study-sources a', nodes => nodes.length), sourceCount);
      if (sourceCount) await checkSources('.study-sources a');
      await activateInView('.study-sources summary');
      await controls[piece].focus();
      await page.keyboard.press('Enter');
      assert.equal(await controls[piece].evaluate((el) => el.getAttribute('aria-pressed')), 'true');
      assert.equal(
        await page.$eval('#supply-map', (el) => el.dataset.part),
        'base',
        'Picking a piece leaves the atlas alone',
      );
      await page.focus('.cutaway-trace');
      await page.keyboard.press('Escape');
      assert.equal(await page.$eval('#part-study', (el) => el.hidden), true);
      assert.equal(await page.evaluate(() => document.activeElement.matches('[data-callout]')), true);
      await page.keyboard.press('Enter');
      await page.waitForSelector('.study-piece');
      await page.click('.study-piece[data-piece="' + piece + '"]');
      await page.click('.cutaway-trace');
      await page.waitForSelector(
        '#supply-map[data-part="' + id + '"] [data-site="' + expected + '"][aria-current="true"]',
      );
      assert.equal(await page.$eval('#part-study', (el) => el.hidden), true, 'Trace closes the study');
      assert.equal(await page.evaluate(() => document.activeElement.matches('#step-detail h3')), true);
      assert.equal(
        await page.$$eval('[data-wire]', (items) => items.length),
        parts[id].edgeIds.length,
        'Trace preserves the complete network',
      );
    }
    for (const id of ['side', 'waist', 'base']) {
      await activateInView('[data-atlas-part="' + id + '"]');
      await page.waitForSelector('#supply-map[data-part="' + id + '"]');
      await page.focus('#taku-canvas');
      await page.keyboard.press('Enter');
      await page.waitForSelector('#part-study:not([hidden]) #part-study-host[data-part="' + id + '"]');
      assert.equal(await page.$('.study-piece, .cutaway-canvas'), null);
      await page.click('.cutaway-trace');
      await page.waitForSelector('[data-site="' + parts[id].focusNode + '"][aria-current="true"]');
      assert.equal(await page.$eval('#part-study', (el) => el.hidden), true);
    }
    assert.deepEqual(errors, []);
    await page.close();
    await browser.close();
    browser = null;
    console.log(width + 'px passed nine supply maps, full process diagrams and five exploded assemblies');
  }
} finally {
  await browser?.close();
  preview.server.close();
}
