import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
let browser;
try {
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  const specimenRequests = [];
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.includes('/media/specimens/')) specimenRequests.push(url.pathname);
    if (url.origin !== origin || url.pathname.includes('/hero/mount.js')) request.abort();
    else request.continue();
  });

  const follow = async (selector, url, activate = link => link.click()) => {
    const link = await page.waitForSelector(selector, { visible: true });
    const [response] = await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }), activate(link)]);
    assert.equal(response.status(), 200);
    assert.equal(page.url(), url);
  };
  const label = selector => page.$eval(selector, node => node.textContent.trim());
  const checkSpecimens = async () => {
    const plates = await page.$$('.chapter-plate');
    for (const plate of plates) {
      assert.match(await plate.evaluate(node => getComputedStyle(node).backgroundImage), /^url\(["']?data:image\/webp;base64,/);
      await plate.hover();
      await plate.$eval('img', poster => poster.decode());
      assert.equal((await plate.$$('img')).length, 1);
    }
    assert.equal(specimenRequests.length, 2);
    assert.ok(specimenRequests.every(path => /-middle-\d+\.webp$/.test(path)));

    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
    const inspections = [
      [['optics-near', 0.14, 0.70], ['optics-far', 0.86, 0.22]],
      [['relief-left', 0.52, 0.22], ['relief-right', 0.53, 0.75]],
    ];
    for (const [index, states] of inspections.entries()) {
      const plate = plates[index];
      const box = await plate.boundingBox();
      for (const [state, x, y] of states) {
        await page.mouse.move(box.x + box.width * x, box.y + box.height * y);
        await page.waitForFunction((target, name) => [...target.querySelectorAll('img')].some(image =>
          image.currentSrc.includes('/' + name + '-') && image.naturalWidth > 0 && Number(getComputedStyle(image).opacity) > 0.9
        ), { timeout: 5000 }, plate, state);
      }
    }
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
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
    await page.goto(home);
    await checkRibbon(home);
    await checkChapterLinks('.chapter-bar a', home);
    assert.equal(await label('#contents-title'), 'Contents');
    const videos = await page.$$eval('#contents .contents-tile', links => links.map(link => link.href));
    assert.equal(videos.length, 8);
    assert.equal(new Set(videos).size, 8);
    assert.ok(videos.every(href => href.startsWith(part1 + '#')));
    assert.deepEqual(await page.$$eval('nav.chapter-features a', links => links.map(link => link.href)), [part2 + '#face', part3]);
    assert.match(await label('.chapter-features a[href$="part-3/"]'), /Part 3/i);
    const positions = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const strip = box('.chapter-features');
      const [first, second] = [...document.querySelectorAll('.chapter-features a')].map(link => link.getBoundingClientRect());
      return { between: strip.top >= box('#contents').bottom - 1 && strip.bottom <= box('#trajectories').top + 1,
        stacked: second.top >= first.bottom - 1, sideBySide: second.left >= first.right - 1 };
    });
    assert.ok(positions.between);
    assert.ok(mobile ? positions.stacked : positions.sideBySide);
    if (!mobile) await checkSpecimens();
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

    const activateFeature = mobile ? link => link.tap() : async link => {
      await link.focus();
      await page.keyboard.press('Enter');
    };
    await follow('.chapter-features a[href$="#face"]', part2 + '#face', activateFeature);
    await checkRibbon(home, 'Teardown');
    await page.waitForFunction(() => document.querySelector('#supply-title')?.textContent.trim() === 'Head optics');
    assert.equal(await label('article h1'), 'Run before you walk — Part 2');
    assert.equal(await label('#model-title'), 'Dyna Taku');
    assert.ok(await page.$('#supply-map #supply-globe'), 'The robot page includes its original supply map');
    await page.goBack({ waitUntil: 'domcontentloaded' });
    assert.equal(page.url(), home);
    await follow('.chapter-features a[href$="part-3/"]', part3, activateFeature);
    await checkRibbon(home, 'Supply chain');
    await page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true');
    assert.equal(await label('#page-title'), 'The materials behind robotics');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.network.nodes.filter(node => node.type === 'material').length), 18);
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

  await page.setJavaScriptEnabled(false);
  await page.setViewport({ width: 320, height: 568, hasTouch: true, isMobile: true });
  const home = origin + '/urstaat/';
  await page.goto(home);
  await checkChapterLinks('.chapter-ribbon nav a', home);
  await checkChapterLinks('.chapter-bar a', home);
  await follow('.chapter-features a[href$="#face"]', home + 'research/part-2/#face', link => link.tap());
  await follow('.chapter-home', home);
  await follow('.chapter-features a[href$="part-3/"]', home + 'research/part-3/', link => link.tap());
  console.log('All chapter entrances, sticky navigation, Paper links and graph interactions passed at / and /urstaat/.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
