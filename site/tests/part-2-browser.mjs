import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
let browser;
try {
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  const requests = [];
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    requests.push(url.pathname);
    if (url.origin !== origin || url.pathname.includes('/hero/mount.js')) request.abort();
    else request.continue();
  });

  const follow = async (selector, url, activate = link => link.click()) => {
    const link = await page.waitForSelector(selector, { visible: true });
    const target = new URL(url);
    const [response] = await Promise.all([
      page.waitForResponse(res => res.request().isNavigationRequest()
        && res.request().frame() === page.mainFrame() && res.url().split('#')[0] === url.split('#')[0]),
      activate(link),
    ]);
    assert.equal(response.status(), 200);
    await page.waitForFunction(path => location.pathname === path && document.readyState !== 'loading', {}, target.pathname);
    const actual = new URL(page.url());
    if (target.searchParams.has('material')) actual.searchParams.delete('year');
    assert.equal(actual.href, target.href);
  };
  const label = selector => page.$eval(selector, node => node.textContent.trim());
  const checkFigures = async () => {
    await page.$eval('#specimens', node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
    for (const poster of await page.$$('.chapter-plate img')) await poster.evaluate(image => image.decode());
    assert.ok(!requests.some(path => /\/media\/specimens\/|\/transmission\/.*\.glb/.test(path)),
      'Reduced motion paints both studies without fetching the interactive gearbox');
    const dial = await page.waitForSelector('#input-turn', { visible: true });
    await dial.focus();
    await page.waitForSelector('[data-transmission-renderer="canvas"]');
    const fingerprint = () => page.$eval('[data-transmission-renderer="canvas"] canvas', async canvas => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      let result = 2166136261;
      for (let i = 0; i < pixels.length; i += 16) result = Math.imul(result ^ pixels[i], 16777619);
      return result;
    });
    const rest = await fingerprint();
    await page.keyboard.press('End');
    assert.equal(await label('.transmission-control output'), '360° → 90°');
    assert.notEqual(await fingerprint(), rest, 'The carrier and its section move on the reduced-motion drawing');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await dial.evaluate(node => node.getAttribute('aria-valuetext')), '359 degrees input, 89.75 degrees output');
    await page.keyboard.press('Home');
    assert.equal(await label('.transmission-control output'), '0° → 0°');
    assert.equal(await fingerprint(), rest, 'Returning the input restores the same material and geometry');
    const offcuts = '.lineage-control [data-route="offcuts"]', ore = '.lineage-control [data-route="ore"]';
    await page.click(ore);
    await page.waitForSelector('.ll-plate[data-route="ore"]');
    assert.equal(await page.$('.ll-plate [data-track="primary-cast"]'), null, 'The unconfirmed transfer has no motion track');
    assert.equal(await page.$eval(ore, node => node.getAttribute('aria-pressed')), 'true');
    assert.equal(await page.$eval(offcuts, node => node.getAttribute('aria-pressed')), 'false');
    await page.click(offcuts);
    await page.waitForSelector('.ll-plate[data-route="offcuts"]');
    assert.equal(await page.$eval(offcuts, node => node.getAttribute('aria-pressed')), 'true');
    assert.ok(!requests.some(path => /\/transmission\/.*\.glb/.test(path)),
      'The manual reduced-motion interaction uses lightweight geometry');
  };
  const checkChapterLinks = async (selector, home, current = null) => {
    const links = await page.$$eval(selector, nodes => nodes.map(node => {
      const box = node.getBoundingClientRect();
      return [node.textContent.trim(), node.href, node.getAttribute('aria-current'),
        box.width > 0 && box.height > 0 && box.left >= 0 && box.right <= innerWidth];
    }));
    assert.deepEqual(links, [
      ['Paper', 'research/'], ['Teardown', 'research/part-2/'], ['Supply chain', 'research/part-3/'],
    ].map(([name, path]) => [name, home + path, name === current ? 'page' : null, true]));
  };
  const checkRibbon = async (home, current = null) => {
    await checkChapterLinks('.chapter-ribbon nav a', home, current);
    if (page.url() !== home) assert.equal(await page.$eval('.chapter-home', node => node.href), home);
    const sticky = await page.evaluate(async () => {
      window.scrollTo({ top: 250, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      return { y: scrollY, top: document.querySelector('.chapter-ribbon').getBoundingClientRect().top };
    });
    if (current !== 'Supply chain') assert.ok(sticky.y > 0, 'Chapter can scroll');
    assert.equal(sticky.top, 0, 'Chapter navigation remains visible on scroll');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  };
  const checkGraphBar = async expanded => {
    const placement = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const row = box('.chapter-bar'), panel = box('.graph-panel');
      return {
        expanded: panel.height > 0,
        fits: row.height > 0 && row.top >= Math.max(box('#trajectories').bottom, panel.bottom) - 1
          && row.bottom <= box('.site-footer').top + 1,
      };
    });
    assert.equal(placement.expanded, expanded);
    assert.ok(placement.fits, 'Chapter navigation stays below the graph and above the footer');
  };
  const checkReadingAnchor = async hash => {
    const toggle = await page.$('.reading-contents-toggle');
    if (await toggle?.isVisible()) await toggle.click();
    await page.click(`.reading-contents a[href="${hash}"]`);
    await page.waitForFunction(hash => {
      const top = document.querySelector(hash).getBoundingClientRect().top;
      const ribbon = document.querySelector('.chapter-ribbon').getBoundingClientRect();
      return top >= ribbon.bottom && top < ribbon.bottom + 56
        && document.querySelector('.reading-contents [aria-current="location"]')?.hash === hash;
    }, {}, hash);
  };

  for (const mount of ['/', '/urstaat/']) {
    const home = origin + mount, part1 = home + 'research/', part2 = part1 + 'part-2/', part3 = part1 + 'part-3/';
    const mobile = mount === '/urstaat/';
    await page.setViewport(mobile ? { width: 390, height: 640, hasTouch: true, isMobile: true } : { width: 1280, height: 720 });
    requests.length = 0;
    await page.goto(home);
    await checkRibbon(home);
    await checkChapterLinks('.chapter-bar a', home);
    assert.equal(await label('#contents-title'), 'Contents');
    const videos = await page.$$eval('#contents .contents-tile', links => links.map(link => link.href));
    assert.equal(videos.length, 8);
    assert.equal(new Set(videos).size, 8);
    assert.ok(videos.every(href => href.startsWith(part1 + '#')));
    const shoulderLink = '.chapter-features a[href$="#shoulder"]';
    const aluminumLink = '.chapter-features a[href*="?material=aluminum"]';
    assert.deepEqual(await page.$$eval('nav.chapter-features a', links => links.map(link => link.href)),
      [part2 + '#shoulder', part3 + '?material=aluminum']);
    assert.equal(await label(aluminumLink), 'Supply chain');
    const positions = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const strip = box('.chapter-features');
      const [first, second] = [...document.querySelectorAll('.chapter-figure')].map(figure => figure.getBoundingClientRect());
      return { between: strip.top >= box('#contents').bottom - 1 && strip.bottom <= box('#trajectories').top + 1,
        stacked: second.top >= first.bottom - 1, sideBySide: second.left >= first.right - 1 };
    });
    assert.ok(positions.between);
    assert.ok(mobile ? positions.stacked : positions.sideBySide);
    await checkFigures();
    assert.deepEqual(await page.$eval('.footer-read', link => [link.textContent.trim(), link.href]), ['Read Part 1', part1]);

    await page.waitForSelector('.graph-open-year', { visible: true });
    assert.equal(await label('#trajectories-title'), 'When does knowing become doing?');
    await checkGraphBar(false);
    await page.click('.graph-open-year');
    await page.click('.graph-popup-choice[data-series="data"]');
    await page.click('.graph-expand:not(.graph-preview-back)');
    await page.waitForSelector('.graph-panel', { visible: true });
    await checkGraphBar(true);
    await page.click('.graph-panel-close');
    await page.waitForSelector('.graph-panel', { hidden: true });
    await checkGraphBar(false);

    const activateFeature = mobile ? async link => {
      const point = await link.evaluate(node => {
        const plate = node.closest('figure').querySelector('.chapter-plate');
        plate.scrollIntoView({ block: 'center', behavior: 'instant' });
        const box = plate.getBoundingClientRect();
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      });
      await page.touchscreen.tap(point.x, point.y);
    } : async link => {
      await link.focus();
      await page.keyboard.press('Enter');
    };
    await page.focus('#input-turn');
    await page.keyboard.press('End');
    await page.keyboard.press('ArrowLeft');
    await page.click('.lineage-control [data-route="ore"]');
    await follow(shoulderLink, part2 + '#shoulder', activateFeature);
    await checkRibbon(home, 'Teardown');
    await page.waitForFunction(() => document.querySelector('#supply-title')?.textContent.trim() === 'Shoulder actuator');
    assert.equal(await label('article h1'), 'Run before you walk — Part 2');
    assert.equal(await label('#model-title'), 'Dyna Taku');
    assert.ok(await page.$('#supply-map #supply-globe'), 'The robot page includes its original supply map');
    await page.goBack({ waitUntil: 'domcontentloaded' });
    assert.equal(page.url(), home);
    await page.waitForSelector('.lineage-control [data-route="ore"][aria-pressed="true"]');
    assert.equal(await label('.transmission-control output'), '359° → 89.75°');
    await follow(aluminumLink, part3 + '?material=aluminum', activateFeature);
    await checkRibbon(home, 'Supply chain');
    await page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), 'aluminum');
    assert.equal(await label('#page-title'), 'The materials behind robotics');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.network.nodes.filter(node => node.type === 'material').length), 18);
    if (await page.$eval('#entity-drawer', drawer => drawer.open)) {
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => {
        const link = document.querySelector('.chapter-home'), box = link.getBoundingClientRect();
        return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest('a') === link;
      });
    }
    await follow('.chapter-home', home);
    await page.waitForSelector('.graph-open-year', { visible: true });
    await follow('.site-footer a[href$="sources/"]', home + 'sources/');
    await checkRibbon(home);
    await checkReadingAnchor('#footage');
    await follow('.chapter-home', home);
    await page.waitForSelector('.graph-open-year', { visible: true });
    await follow('.chapter-bar a[href="research/"]', part1);
    await checkRibbon(home, 'Paper');
    assert.ok(await page.evaluate(urls => urls.every(url => document.getElementById(new URL(url).hash.slice(1))), videos));
    await checkReadingAnchor('#generalization');
    assert.ok(await page.$eval('.chapter-turn', link => {
      const row = link.getBoundingClientRect();
      return row.height > 0 && row.top >= document.querySelector('.essay-body').getBoundingClientRect().bottom - 1
        && row.bottom <= document.querySelector('.essay-end').getBoundingClientRect().top + 1;
    }), 'The chapter link follows the essay and precedes its utility footer');
    assert.equal(await label('.chapter-turn .chapter-action'), 'Read Part 2 →');
    assert.equal(await label('.chapter-turn .chapter-title'), 'Run before you walk — Part 2');
    await follow('.chapter-turn', part2);
  }

  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  const silentStudio = await page.evaluateOnNewDocument(() => {
    const NativeWorker = Worker;
    window.Worker = class extends NativeWorker {
      constructor(url, options) {
        super(String(url).endsWith('transmission-worker.js')
          ? URL.createObjectURL(new Blob(['self.onmessage = () => {}'], { type: 'text/javascript' }))
          : url, options);
      }
    };
  });
  await page.goto(origin + '/#specimens');
  await page.$eval('[data-study="transmission"]', el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForSelector('[data-transmission-renderer="canvas"]', { timeout: 18000 });
  await page.waitForFunction(() => document.querySelector('#input-turn').value === '360');
  await page.removeScriptToEvaluateOnNewDocument(silentStudio.identifier);

  await page.setJavaScriptEnabled(false);
  await page.setViewport({ width: 320, height: 568, hasTouch: true, isMobile: true });
  const home = origin + '/urstaat/';
  await page.goto(home);
  await checkChapterLinks('.chapter-ribbon nav a', home);
  await checkChapterLinks('.chapter-bar a', home);
  assert.ok(await page.$$eval('.study-controls', groups => groups.every(node => node.hidden)));
  await follow('.chapter-features a[href$="#shoulder"]', home + 'research/part-2/#shoulder', link => link.tap());
  await follow('.chapter-home', home);
  await follow('.chapter-features a[href*="?material=aluminum"]', home + 'research/part-3/?material=aluminum', link => link.tap());
  console.log('All chapter entrances, sticky navigation, Paper links and graph interactions passed at / and /urstaat/.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
