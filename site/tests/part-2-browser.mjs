import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
let browser;
try {
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin !== origin || url.pathname.includes('/hero/mount.js')) request.abort();
    else request.continue();
  });

  const follow = async (selector, url) => {
    const [response] = await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }), page.click(selector)]);
    assert.equal(response.status(), 200);
    assert.equal(page.url(), url);
  };
  const label = selector => page.$eval(selector, node => node.textContent.trim());
  const checkRibbon = async (home, current) => {
    const links = await page.$$eval('.chapter-ribbon nav a', nodes => nodes.map(node => [
      node.textContent.trim(), node.href, node.getAttribute('aria-current'), node.offsetHeight > 0,
    ]));
    assert.deepEqual(links, [
      ['Paper', 'research/'], ['Teardown', 'research/part-2/'], ['Supply chain', 'research/part-3/'],
    ].map(([name, path]) => [name, home + path, name === current ? 'page' : null, true]));
    if (current) assert.equal(await page.$eval('.chapter-home', node => node.href), home);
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
    assert.ok(placement.fits, 'Read Part 2 stays below the graph and above the footer');
  };

  for (const mount of ['/', '/urstaat/']) {
    const home = origin + mount, part1 = home + 'research/', part2 = part1 + 'part-2/', part3 = part1 + 'part-3/';
    await page.setViewport(mount === '/' ? { width: 1280, height: 720 } : { width: 390, height: 640 });
    await page.goto(home);
    await checkRibbon(home, null);
    const barTitle = await label('.chapter-bar .chapter-title');
    assert.equal(await label('.chapter-bar .chapter-action'), 'Read Part 2 →');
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

    await follow('.chapter-bar', part2);
    assert.equal(await label('article h1'), barTitle);
    assert.equal(await label('#model-title'), 'Dyna Taku');
    assert.ok(await page.$('#supply-map #supply-globe'), 'The robot page includes its original supply map');
    assert.equal(await label('.reading-header .back-link'), 'Back to Part 1');
    await follow('.reading-header .back-link', part1);
    await follow('.chapter-ribbon nav a:last-child', part3);
    await checkRibbon(home, 'Supply chain');
    assert.equal(await page.$eval('main', node => node.innerHTML.trim()), '', 'Supply chain has an empty content area');
    assert.equal(await page.$('script'), null, 'The empty page loads no atlas scripts');
    await follow('.chapter-home', home);
    await follow('.chapter-ribbon nav a:first-child', part1);
    await checkRibbon(home, 'Paper');
    const contentsButton = await page.$('.reading-contents-toggle');
    if (await contentsButton?.isVisible()) await contentsButton.click();
    await page.click('.reading-contents a[href="#generalization"]');
    await page.waitForFunction(() => {
      const top = document.querySelector('#generalization').getBoundingClientRect().top;
      const ribbon = document.querySelector('.chapter-ribbon').getBoundingClientRect();
      return top >= ribbon.bottom && top < ribbon.bottom + 56
        && document.querySelector('.reading-contents [aria-current="location"]')?.hash === '#generalization';
    });
    assert.ok(await page.$eval('.chapter-turn', link => {
      const row = link.getBoundingClientRect();
      return row.height > 0 && row.top >= document.querySelector('.essay-body').getBoundingClientRect().bottom - 1
        && row.bottom <= document.querySelector('.essay-end').getBoundingClientRect().top + 1;
    }), 'The chapter link follows the essay and precedes its utility footer');
    assert.equal(await label('.chapter-turn .chapter-action'), 'Read Part 2 →');
    assert.equal(await label('.chapter-turn .chapter-title'), barTitle);
    await follow('.chapter-turn', part2);
  }
  console.log('Chapter navigation, restored robot page, empty Supply chain page and graph layout passed at / and /urstaat/.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
