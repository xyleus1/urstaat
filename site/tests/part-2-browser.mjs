import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';
import { startPreviewServer } from './preview-server.mjs';

const { server, origin } = await startPreviewServer();
let browser;
try {
  browser = await puppeteer.launch({
    headless: true,
    // Headless Linux can report no pointer even when Puppeteer moves a mouse.
    args: ['--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2'],
  });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setRequestInterception(true);
  let motionRequests = 0, blockMotion = false, graphGate, graphRequested;
  page.on('request', async request => {
    const url = new URL(request.url());
    if (url.pathname === '/site/graph.js' && graphGate) { graphRequested(); await graphGate; }
    if (/\/(lineage|transmission)\/actuator\/[^/]+\.mp4$/.test(url.pathname)) {
      motionRequests++;
      if (blockMotion) { request.abort(); return; }
    }
    if (url.origin !== origin) request.abort();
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
  const shoulderLink = '#specimens a[href$="#shoulder"]';
  const aluminumLink = '#specimens a[href*="?material=aluminum"]';
  const checkFields = async home => {
    const sections = await page.$$('#specimens section');
    assert.equal(sections.length, 2);
    const [width, height] = await page.evaluate(() => [document.documentElement.clientWidth, innerHeight]);
    let linkInset;
    let previousBottom = await page.$eval('#trajectories', node => node.getBoundingClientRect().bottom + scrollY);
    for (const [i, section] of sections.entries()) {
      await section.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const field = await section.$('[data-field]');
      const images = await field.$$('img');
      for (const image of images) await image.evaluate(img => img.decode());
      assert.equal(images.length, 1);
      assert.ok(await field.evaluate(el => [...el.querySelectorAll('img')].every(img =>
        img.naturalWidth > 0 && /\/actuator\/[^/]+\.png$/.test(new URL(img.currentSrc).pathname))),
      'The complete ASCII illustration is available as a static picture');
      const info = await section.evaluate(el => {
        const box = el.getBoundingClientRect(), link = el.querySelector('a'), cta = link.getBoundingClientRect();
        const name = el.getAttribute('aria-label') || document.getElementById(el.getAttribute('aria-labelledby'))?.textContent.trim();
        return { name, label: link.textContent.trim(), text: el.innerText.trim(), url: link.href, top: box.top + scrollY, bottom: box.bottom + scrollY,
          left: box.left, right: box.right, field: el.querySelector('[data-field]').dataset.field,
          linkInset: [box.right - cta.right, box.bottom - cta.bottom], ctaX: (cta.left + cta.width / 2 - box.left) / box.width, ctaY: (cta.top + cta.height / 2 - box.top) / box.height,
          controls: el.querySelectorAll('input, button, figcaption, output').length, links: el.querySelectorAll('a').length };
      });
      assert.equal(info.name, ['Teardown', 'Supply chain'][i]);
      assert.equal(info.field, ['transmission', 'lineage'][i]);
      const arrow = width <= 768 && page.isJavaScriptEnabled() ? '\u2197\ufe0e' : '';
      assert.equal(info.label, ['See more', 'See the supply chain'][i] + arrow);
      assert.equal(info.text.replace(/\s+(?=\u2197)/u, ''), info.label, 'Only the chapter link has visible text');
      assert.equal(info.url, home + ['research/part-2/#shoulder', 'research/part-3/?material=aluminum'][i]);
      assert.equal(info.controls, 0);
      assert.equal(info.links, 1);
      assert.ok(Math.abs(info.left) <= 1 && Math.abs(info.right - width) <= 1, info.name + ' spans the page');
      assert.ok(info.top >= previousBottom - 1, info.name + ' follows the previous section');
      assert.ok(info.ctaY >= 0.7 && info.ctaY <= 1, info.name + ' link sits at the bottom');
      assert.ok(info.ctaX > 0.5, info.name + ' link sits on the right');
      if (i === 0) linkInset = info.linkInset;
      if (i === 1) {
        assert.deepEqual(info.linkInset, linkInset, 'Both chapter links share their right and bottom insets');
        assert.ok(Math.abs(info.bottom - info.top - height) <= 1, 'Supply chain fills the viewport height');
      }
      previousBottom = info.bottom;
    }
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
  const checkPaperRibbon = async light => {
    await page.waitForFunction(light => {
      const ribbon = document.querySelector('.chapter-ribbon');
      if (ribbon.hasAttribute('data-on-paper') !== light) return false;
      const paper = getComputedStyle(document.querySelector('#supply-chain')).backgroundColor;
      return (getComputedStyle(ribbon).backgroundColor === paper) === light
        && [...ribbon.querySelectorAll('nav a')].every(link =>
          (getComputedStyle(link).color === 'rgb(16, 17, 16)') === light);
    }, {}, light);
  };
  const crossPaperBoundary = async () => {
    const scroll = distance => page.evaluate(distance => {
      const edge = document.querySelector('.chapter-ribbon').offsetHeight;
      const white = document.querySelector('#supply-chain').getBoundingClientRect().top + scrollY;
      scrollTo({ top: white - edge + distance, behavior: 'instant' });
    }, distance);
    await scroll(12); await checkPaperRibbon(true);
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await checkPaperRibbon(true);
    await scroll(-12); await checkPaperRibbon(false);
  };
  const checkLandingEnd = async () => {
    const footer = 'footer.landing-colophon#research-footer';
    const sectionIds = await page.$$eval('main section[id], footer[id]', sections => sections.map(el => el.id));
    assert.deepEqual(sectionIds.slice(sectionIds.indexOf('contents')), ['contents', 'trajectories', 'teardown', 'supply-chain', 'research-footer']);
    assert.equal(await page.$('.chapter-bar'), null);
    const end = await page.$eval(footer, el => {
      const supply = document.getElementById('supply-chain'), bounds = el.getBoundingClientRect();
      return {
        gap: bounds.top - supply.getBoundingClientRect().bottom,
        trailingSpace: document.documentElement.scrollHeight - (bounds.bottom + scrollY),
        fullWidth: Math.abs(bounds.left) < 1 && Math.abs(bounds.right - document.documentElement.clientWidth) < 1,
        color: getComputedStyle(el).backgroundColor, supplyColor: getComputedStyle(supply).backgroundColor,
        controls: el.querySelectorAll('a, nav, button').length,
        quote: el.querySelector('blockquote')?.innerText.trim(),
        author: el.querySelector('figcaption')?.innerText.trim(), text: el.innerText.replace(/\s+/g, ' ').trim(),
      };
    });
    assert.ok(Math.abs(end.gap) <= 1 && Math.abs(end.trailingSpace) <= 1 && end.fullWidth,
      'The colophon meets the supply chain edge to edge and fills the bottom of the page');
    assert.equal(end.supplyColor, 'rgb(237, 233, 223)');
    assert.equal(end.color, end.supplyColor);
    assert.equal(end.controls, 0);
    assert.equal(end.quote, '“To this extent, intelligence is what engineers its reality by enriching the very reality of which it is a part.”');
    assert.equal(end.author, 'Reza Negarestani');
    assert.equal(end.text, end.quote + ' ' + end.author);
  };
  const checkGraphPlacement = async expanded => {
    const placement = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const graph = box('#trajectories'), panel = box('.graph-panel');
      return {
        expanded: panel.height > 0,
        fits: graph.top >= box('#contents').bottom - 1
          && graph.bottom <= box('#teardown').top + 1
          && (panel.height === 0 || panel.bottom <= graph.bottom + 1),
      };
    });
    assert.equal(placement.expanded, expanded);
    assert.ok(placement.fits, 'The graph and its expanded panel fit between Contents and Teardown');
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
    assert.equal(await label('#contents-title'), 'Contents');
    const videos = await page.$$eval('#contents .contents-tile', links => links.map(link => link.href));
    assert.equal(videos.length, 8);
    assert.equal(new Set(videos).size, 8);
    assert.ok(videos.every(href => href.startsWith(part1 + '#')));
    await checkFields(home);
    await checkLandingEnd();
    await crossPaperBoundary();

    await page.$eval('#trajectories', el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForSelector('.graph-open-year', { visible: true });
    assert.equal(await label('#trajectories-title'), 'When does knowing become doing?');
    await checkGraphPlacement(false);
    await page.click('.graph-open-year');
    await page.click('.graph-popup-choice[data-series="data"]');
    await page.click('.graph-expand:not(.graph-preview-back)');
    await page.waitForSelector('.graph-panel', { visible: true });
    await checkGraphPlacement(true);
    await page.click('.graph-panel-close');
    await page.waitForSelector('.graph-panel', { hidden: true });
    await checkGraphPlacement(false);

    const activateFeature = mobile ? async link => {
      await link.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await link.tap();
    } : async link => {
      await link.focus();
      await page.keyboard.press('Enter');
    };
    await follow(shoulderLink, part2 + '#shoulder', activateFeature);
    await checkRibbon(home, 'Teardown');
    await page.waitForSelector('#supply-map[data-part="shoulder"] .index-step');
    assert.ok(await page.$('article h1.screen-reader'));
    assert.equal(await label('h2#supply-title'), 'Manufacturing sequence');
    assert.equal(await page.$('.taku-heading, .supply-heading, .map-step, #map-use, [data-atlas-part]'), null);
    assert.ok(await page.$('.taku-instrument .atlas-plate #supply-globe'));
    const assumption = await label('.supply-assumption');
    assert.equal(assumption, 'theoretical domestic supply, assume no China');
    assert.ok(await page.$eval('article', (el, note) => el.innerText.trim().endsWith(note), assumption));
    await page.goBack({ waitUntil: 'domcontentloaded' });
    assert.equal(page.url(), home);
    await follow(aluminumLink, part3 + '?material=aluminum', activateFeature);
    await checkRibbon(home, 'Supply chain');
    await page.waitForFunction(() => document.documentElement.dataset.atlasReady === 'true');
    assert.equal(await page.evaluate(() => window.__supplyAtlas.state.selected), 'aluminum');
    assert.equal(await label('#page-title'), 'Material supply');
    const materialHeading = await page.waitForSelector(mobile ? '#drawer-content h2' : '#entity-panel h2', { visible: true });
    assert.equal(await materialHeading.evaluate(el => el.textContent.trim()), 'Aluminum');
    if (await page.$eval('#entity-drawer', drawer => drawer.open)) {
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => {
        const link = document.querySelector('.chapter-home'), box = link.getBoundingClientRect();
        return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest('a') === link;
      });
    }
    await follow('.chapter-home', home);
    await follow('.chapter-ribbon nav a[href="research/"]', part1);
    await checkRibbon(home, 'Paper');
    assert.ok(await page.evaluate(urls => urls.every(url => document.getElementById(new URL(url).hash.slice(1))), videos));
    await checkReadingAnchor('#generalization');
    assert.equal(await page.$('.chapter-turn'), null, 'The paper has no duplicate teardown link at the bottom');
    await follow('.essay-end a[href$="sources/"]', home + 'sources/');
    await checkRibbon(home);
    await checkReadingAnchor('#footage');
    await follow('.chapter-ribbon nav a[href$="research/"]', part1);
    await follow('.chapter-ribbon nav a[href$="part-2/"]', part2);
    await page.waitForSelector('#supply-map[data-part="shoulder"] .index-step');
    await page.waitForSelector('#part-study-host[data-part="shoulder"] .study-piece', { visible: true });
    assert.equal(await page.$eval('#part-select', select => select.value), 'shoulder');
  }

  await page.goto(origin + '/');
  await page.waitForFunction(() => !!window.__robotHero);
  assert.equal(await page.$eval('#hero-startup', video => video.currentSrc), '', 'Reduced motion loads only the hero poster');
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  await page.waitForFunction(() => document.querySelector('#hero-motor').hasAttribute('data-frame')
    && document.querySelector('#hero-startup').currentTime > 0);
  assert.ok(await page.$eval('#hero-startup', video => video.currentSrc.endsWith('/actuator-mobile.mp4')));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelector('#hero-startup').paused);
  const stoppedAt = await page.$eval('#hero-startup', video => video.currentTime);
  await page.keyboard.press('Escape');
  await page.waitForFunction(stoppedAt => document.querySelector('#hero-startup').currentTime > stoppedAt + .1
    && document.querySelector('#hero-waves').dataset.swell === 'playing', {}, stoppedAt);
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.waitForFunction(() => document.querySelector('#hero-startup').paused
    && !document.querySelector('#hero-motor').hasAttribute('data-frame'));
  assert.equal(motionRequests, 0, 'Reduced motion uses the static character prints');
  let releaseGraph;
  const chartRequest = new Promise(resolve => { graphRequested = resolve; });
  graphGate = new Promise(resolve => { releaseGraph = resolve; });
  await page.goto(origin + '/?late-graph#supply-chain', { waitUntil: 'domcontentloaded' });
  const supplyTop = () => document.querySelector('#supply-chain').getBoundingClientRect().top;
  await page.waitForFunction(() => Math.abs(document.querySelector('#supply-chain').getBoundingClientRect().top) < 2);
  await checkPaperRibbon(true);
  assert.equal(await page.$('.graph-open-year'), null, 'The direct factory link works before the graph is loaded');
  await page.$eval('#trajectories', el => el.scrollIntoView({ behavior: 'instant' }));
  await chartRequest;
  await page.$eval('#supply-chain', el => el.scrollIntoView({ behavior: 'instant' }));
  releaseGraph();
  graphGate = undefined;
  await page.waitForSelector('.graph-open-year');
  assert.ok(Math.abs(await page.evaluate(supplyTop)) < 2, 'Loading the graph keeps the reader on the factory');
  await page.goto(origin + '/');
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  assert.equal(motionRequests, 0, 'The hero loads without either entrance animation');
  await page.goto(origin + '/#specimens');
  // Isolate the machinery from the ambient background so drifting dots cannot
  // make a still gearbox or production line pass the motion check.
  await page.addStyleTag({ content: '.chapter-air { visibility: hidden !important; }' });
  const checkInkMotion = async field => {
    await page.waitForFunction(el => el.hasAttribute('data-ascii-live'), {}, field);
    const film = await field.$('video.actuator-loop');
    const geometry = await film.evaluate(player => {
      const poster = new URL(player.parentNode.querySelector('img').currentSrc);
      poster.pathname = poster.pathname.replace(/\.png$/, '.mp4');
      return { selected: player.currentSrc === poster.href, moving: !player.paused && player.readyState >= 2,
        loop: player.loop, muted: player.muted, inline: player.playsInline, width: player.videoWidth };
    });
    assert.ok(geometry.selected && geometry.moving && geometry.loop && geometry.muted && geometry.inline
      && geometry.width > 0, JSON.stringify(geometry));
    // Sample the decoded frames directly. The ambient animation cannot change these pixels.
    const changed = await film.evaluate(async player => {
      const canvas = document.createElement('canvas');
      canvas.width = 200;
      canvas.height = Math.max(1, Math.round(200 * player.videoHeight / player.videoWidth));
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      function pixels() {
        ctx.drawImage(player, 0, 0, canvas.width, canvas.height);
        return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      }
      const first = pixels(), start = player.currentTime, until = performance.now() + 8000;
      while (performance.now() < until) {
        await new Promise(resolve => setTimeout(resolve, 250));
        if (player.currentTime !== start && pixels().some((value, i) => Math.abs(first[i] - value) > 4)) return true;
      }
      return false;
    });
    assert.ok(changed, 'Decoded glyphs move within the film');
    assert.ok(await field.evaluate(() => performance.getEntriesByType('resource').every(entry =>
      !/\/(hero-renderer\.js|reducer\.glb\.gz)$|\/lineage\/source\//.test(new URL(entry.name).pathname))),
    'Landing animations work without fetching rendering code or their source geometry');
  };
  for (const field of await page.$$('#specimens [data-field]')) {
    await field.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await field.evaluate(el => Promise.all([...el.querySelectorAll('img')].map(img => img.decode())));
    await checkInkMotion(field);
  }

  const supply = await page.$('#supply-chain [data-field]');
  let source = await supply.$eval('picture img', img => img.currentSrc);
  for (const [width, height] of [[844, 390], [390, 844]]) {
    await page.setViewport({ width, height, hasTouch: true, isMobile: true });
    await supply.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForFunction((stage, previous, width, height) => {
      if (innerWidth !== width || innerHeight !== height) return false;
      const img = stage.querySelector('picture img');
      const choice = [...stage.querySelectorAll('picture source')].find(node => matchMedia(node.media).matches) || img;
      const expected = new URL(choice.getAttribute('srcset') || img.src, location.href).href;
      const mounted = stage.querySelectorAll('video.actuator-loop');
      const ratio = Number(choice.getAttribute('width')) / Number(choice.getAttribute('height'));
      return img.complete && img.currentSrc === expected && expected !== previous
        && stage.hasAttribute('data-ascii-live') && mounted.length === 1
        && Math.abs(mounted[0].videoWidth / mounted[0].videoHeight - ratio) < 0.01;
    }, {}, supply, source, width, height);
    await checkInkMotion(supply);
    source = await supply.$eval('picture img', img => img.currentSrc);
  }

  blockMotion = true;
  await page.goto(origin + '/?ascii-fallback');
  const sample = await page.$('#supply-chain .lineage-print');
  const failed = page.waitForRequest(req => /\/lineage\/actuator\/[^/]+\.mp4$/.test(new URL(req.url()).pathname));
  await sample.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await failed;
  await sample.$eval('img', img => img.decode());
  assert.ok(await sample.evaluate(el => !el.hasAttribute('data-ascii-live')
    && getComputedStyle(el.querySelector('picture')).visibility === 'visible'),
  'A failed animation download keeps the selected ASCII poster visible');
  blockMotion = false;

  await page.setViewport({ width: 2560, height: 1080 });
  await page.goto(origin + '/');
  await page.waitForSelector('#hero-motor[data-frame]');
  assert.ok(await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches));
  const heroTransforms = () => page.evaluate(async () => {
    await new Promise(requestAnimationFrame);
    return [...document.querySelectorAll('#hero-motor, #hero-waves > *')].map(node => getComputedStyle(node).transform);
  });
  const initial = await heroTransforms();
  const motor = await page.$eval('#hero-motor', node => node.getBoundingClientRect().toJSON());
  await page.mouse.move(motor.left + motor.width * .25, motor.top + motor.height * .4, { steps: 5 });
  assert.deepEqual(await heroTransforms(), initial, 'Hover keeps the actuator and background fixed during playback');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelector('#hero-startup').paused);
  await page.mouse.move(motor.left + motor.width * .75, motor.top + motor.height * .6, { steps: 5 });
  assert.deepEqual(await heroTransforms(), initial, 'Hover keeps the paused artwork fixed');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.querySelector('#hero-waves').dataset.swell === 'playing');
  for (const [width, height] of [[2560, 1080], [3440, 1440], [5120, 1440]]) {
    await page.setViewport({ width, height });
    const coverage = await page.evaluate(async () => {
      const { clientWidth, scrollWidth } = document.documentElement;
      const motor = document.querySelector('#hero-motor').getBoundingClientRect();
      const layers = [...document.querySelectorAll('#hero-waves .swell-phase')];
      const bounds = layers.map(layer => layer.getBoundingClientRect());
      const running = layers.every(layer => getComputedStyle(layer).animationPlayState === 'running');
      // A full-width box can still contain a narrow or transparent print.
      // Compare the actual glyphs at both margins using the centered cover crop.
      const prints = await Promise.all(layers.map(async layer => {
        const img = new Image();
        img.src = getComputedStyle(layer).backgroundImage.match(/url\("([^"]+)"\)/)[1];
        await img.decode();
        return img;
      }));
      const canvas = document.createElement('canvas');
      canvas.width = 48;
      canvas.height = Math.round(bounds[0].height * .65);
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const edges = [0, clientWidth - canvas.width].map(x => {
        const [first, next] = prints.map(img => {
          const scale = Math.max(clientWidth / img.width, bounds[0].height / img.height);
          const w = img.width * scale, h = img.height * scale;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, (clientWidth - w) / 2 - x, (canvas.height - h) / 2, w, h);
          return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        });
        return first.some((value, i) => i % 4 === 3 && Math.abs(value - next[i]) > 8);
      });
      return { running, edges, full: bounds.every(r => r.left === 0 && r.right === clientWidth),
        centered: Math.abs(motor.left + motor.width / 2 - clientWidth / 2) < 1, fits: scrollWidth === clientWidth };
    });
    assert.deepEqual(coverage, { running: true, edges: [true, true], full: true, centered: true, fits: true },
      `The hero reaches both edges at ${width}px and keeps the assembly centered`);
  }

  await page.setJavaScriptEnabled(false);
  await page.setViewport({ width: 320, height: 568, hasTouch: true, isMobile: true });
  const home = origin + '/urstaat/';
  await page.goto(home);
  await checkChapterLinks('.chapter-ribbon nav a', home);
  await checkLandingEnd();
  await checkFields(home);
  await follow(shoulderLink, home + 'research/part-2/#shoulder', link => link.tap());
  await follow('.chapter-home', home);
  await follow(aluminumLink, home + 'research/part-3/?material=aluminum', link => link.tap());
  console.log('All chapter entrances, sticky navigation, Paper links and graph interactions passed at / and /urstaat/.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
