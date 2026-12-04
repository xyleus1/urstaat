// A keyboard-only motion control keeps the requested hero free of utility text.
// System reduced-motion preferences remain the default accessibility control.
addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Escape' || !window.__robotHero) return;
  const hero = window.__robotHero;
  if (hero.status.active) hero.pause(); else hero.resume();
});

// Load each section when a reader approaches it, including direct chapter links.
function whenNear(element, start, margin = 200) {
  if (!element) return;
  if (!('IntersectionObserver' in window)) { start(); return; }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      start();
    }
  }, { rootMargin: `${margin}px 0px` });
  observer.observe(element);
}

const graphHost = document.querySelector('#robotics-graph');
whenNear(graphHost, () => {
  import('./graph.js?v=inspection-1').then(({ mountGraph }) => {
    // Hold the reader's place if they passed the graph before its import finished.
    const next = document.getElementById('specimens');
    const priorTop = next?.getBoundingClientRect().top;
    window.__researchGraph = mountGraph(graphHost);
    if (priorTop <= 0) {
      window.scrollBy({ top: next.getBoundingClientRect().top - priorTop, behavior: 'instant' });
    }
  }).catch(error => {
    graphHost.dataset.unavailable = '';
    console.warn('Research trajectories could not start.', error);
  });
}, 320);

whenNear(document.getElementById('contents'), () => {
  import('./videos.js?v=editorial-cleanup-1').then(({ mountVideos }) => mountVideos(document))
    .then(controller => { window.__researchVideos = controller; })
    .catch(error => { console.warn('Chapter previews are unavailable.', error); });
});

// Use installed Areal as live type. Else show the same lettering as the figures
// once its print is ready, keeping the original text available for selection.
const colophon = document.querySelector('.landing-colophon');
whenNear(colophon, () => {
  document.fonts.load('400 13px "ABC Areal"').catch(() => []).then(async faces => {
    if (faces.length) return;
    const print = new Image();
    print.src = new URL('./media/areal-footer-intelligence.png', import.meta.url);
    await print.decode();
    colophon.dataset.arealPrint = '';
  }).catch(() => {});
});

// The white chapter and footer share a palette. Observe the strip directly
// beneath the sticky ribbon so wheel scrolling, anchor jumps and restoration
// all switch at the same boundary without a per-scroll handler.
const ribbon = document.querySelector('.chapter-ribbon');
const whiteChapter = document.getElementById('supply-chain');
if (ribbon && whiteChapter) {
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  function syncRibbon() {
    const onPaper = whiteChapter.getBoundingClientRect().top <= ribbon.offsetHeight;
    ribbon.toggleAttribute('data-on-paper', onPaper);
    chromeColor?.setAttribute('content', onPaper ? '#ede9df' : '#080A0B');
  }
  let boundaryObserver, previousMargin;
  function watchBoundary() {
    const edge = ribbon.offsetHeight;
    const margin = `-${Math.max(0, edge - 1)}px 0px -${Math.max(0, document.documentElement.clientHeight - edge)}px 0px`;
    if (previousMargin === margin) return;
    previousMargin = margin;
    boundaryObserver?.disconnect();
    boundaryObserver = new IntersectionObserver(syncRibbon, { rootMargin: margin });
    boundaryObserver.observe(whiteChapter);
    const footer = document.getElementById('research-footer');
    if (footer) boundaryObserver.observe(footer);
    syncRibbon();
  }
  watchBoundary();
  new ResizeObserver(watchBoundary).observe(ribbon);
  window.addEventListener('resize', watchBoundary);
  window.addEventListener('pageshow', syncRibbon);
}
