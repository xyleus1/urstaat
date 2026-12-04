// A keyboard-only motion control keeps the requested hero free of utility text.
// System reduced-motion preferences remain the default accessibility control.
addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Escape' || !window.__robotHero) return;
  const hero = window.__robotHero;
  if (hero.status.active) hero.pause(); else hero.resume();
});

// Give the visible actuator's first moving frame priority over below-the-fold
// downloads. Navigation intent still starts the existing sections immediately.
let sectionsStarted = false, fallbackTimer = 0;
function startSections() {
  if (sectionsStarted) return;
  sectionsStarted = true;
  clearTimeout(fallbackTimer);
  removeEventListener('hero-motion-ready', startSections);
  removeEventListener('hero-startup-unavailable', startSections);
  removeEventListener('scroll', onScroll);
  removeEventListener('hashchange', startSections);
  document.removeEventListener('click', onNavigation);
  const graphHost = document.querySelector('#robotics-graph');
  if (graphHost) {
    // A fresh chapter link may scroll before the graph above it has a height.
    // Stop tracking that link as soon as the reader starts navigating themselves.
    const target = document.getElementById(location.hash.slice(1));
    const fresh = performance.getEntriesByType('navigation')[0]?.type === 'navigate';
    const chapter = fresh && target?.matches('#specimens, #teardown, #supply-chain') ? target : null;
    const intent = new AbortController();
    if (chapter) {
      for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
        window.addEventListener(type, () => intent.abort(), { signal: intent.signal, passive: true, once: true });
      }
    }
    import('./graph.js?v=orbit-2').then(({ mountGraph }) => {
      const below = document.getElementById('specimens');
      const priorTop = below?.getBoundingClientRect().top;
      window.__researchGraph = mountGraph(graphHost);
      if (chapter && !intent.signal.aborted && location.hash === '#' + chapter.id) {
        chapter.scrollIntoView({ block: 'start', behavior: 'instant' });
      } else if (priorTop <= 0) {
        window.scrollBy({ top: below.getBoundingClientRect().top - priorTop, behavior: 'instant' });
      }
    }).catch(error => { console.warn('Research trajectories could not start.', error); })
      .finally(() => intent.abort());
  }
  import('./videos.js?v=editorial-cleanup-1').then(({ mountVideos }) => mountVideos(document))
    .then(controller => { window.__researchVideos = controller; })
    .catch(error => {
      // Chapter links and their original posters remain usable if previews cannot load.
      console.warn('Chapter previews are unavailable.', error);
    });
}
function onScroll() { if (scrollY > 0) startSections(); }
function onNavigation(event) {
  const href = event.target.closest?.('a[href]')?.getAttribute('href');
  if (href?.startsWith('#') && href !== '#top') startSections();
}
const startup = window.__heroStartup;
if (!document.querySelector('#hero-motor') || matchMedia('(prefers-reduced-motion: reduce)').matches
  || (location.hash && location.hash !== '#top') || scrollY > 0
  || startup?.firstMotionAt != null || startup?.videoError) {
  startSections();
} else {
  addEventListener('hero-motion-ready', startSections, { once: true });
  addEventListener('hero-startup-unavailable', startSections, { once: true });
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('hashchange', startSections, { once: true });
  document.addEventListener('click', onNavigation);
  fallbackTimer = setTimeout(startSections, 8000);
}

// Use installed Areal as live type. Else show the same lettering as the figures
// once its print is ready, keeping the original text available for selection.
const colophon = document.querySelector('.landing-colophon');
if (colophon) {
  document.fonts.load('400 13px "ABC Areal"').catch(() => []).then(async faces => {
    if (faces.length) return;
    const print = new Image();
    print.src = new URL('./media/areal-footer-intelligence.png', import.meta.url);
    await print.decode();
    colophon.dataset.arealPrint = '';
  }).catch(() => {});
}
