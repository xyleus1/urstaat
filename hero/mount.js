import { mountAmbient } from './ambient.js?v=full-width-1';

const stage = document.getElementById('hero-motor');
if (stage) {
  const region = stage.closest('.hero-study');
  const video = document.getElementById('hero-startup');
  const ambient = mountAmbient(document.getElementById('hero-waves'), region);
  const compact = matchMedia('(width < 640px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const connection = navigator.connection;
  const startup = window.__heroStartup = { state: 'poster', started: performance.now(), firstMotionAt: null };
  let visible = false, away = false, manualPause = false, requestedMotion = false;
  let playing = false, profile = '', failed = false, frame = 0, pointerFrame = 0, pointerBox, tilt = '';
  const extension = video.canPlayType('video/mp4; codecs="avc1.42E01E"') ? 'mp4' : 'webm';

  function showFrame() {
    frame = 0;
    if (!playing || video.paused || video.readyState < 2) return;
    stage.dataset.frame = '';
    startup.state = 'video';
    if (startup.firstMotionAt === null) {
      startup.firstMotionAt = performance.now();
      window.dispatchEvent(new Event('hero-motion-ready'));
    }
  }
  function presented() {
    if (frame || stage.hasAttribute('data-frame')) return;
    if (video.requestVideoFrameCallback) frame = video.requestVideoFrameCallback(showFrame);
    else showFrame();
  }
  function showPoster() {
    if (frame) video.cancelVideoFrameCallback?.(frame);
    frame = 0;
    delete stage.dataset.frame;
    startup.state = 'poster';
  }
  function unavailable() {
    if (failed) return;
    failed = true;
    video.pause();
    showPoster();
    ambient.setPlaying(false);
    window.dispatchEvent(new Event('hero-startup-unavailable'));
  }
  function sync() {
    const quiet = reduced.matches || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType);
    const active = visible && !away && !document.hidden && !manualPause && (!quiet || requestedMotion);
    const next = compact.matches ? 'mobile' : 'desktop';
    if (!active) {
      playing = false;
      video.pause();
      ambient.setPlaying(false);
      if (quiet) showPoster();
      return;
    }
    if (profile !== next) {
      profile = next;
      failed = false;
      showPoster();
      video.src = new URL(`./exports/actuator-${profile}.${extension}`, import.meta.url).href;
      playing = false;
    }
    if (failed || playing) return;
    playing = true;
    video.play().catch(error => { if (error.name !== 'AbortError' && playing) unavailable(); });
  }
  video.addEventListener('playing', () => {
    if (!playing) return;
    presented();
    ambient.setPlaying(true);
  });
  video.addEventListener('error', unavailable);
  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    visible = entry.isIntersecting && entry.intersectionRatio >= .001;
    sync();
  }, { threshold: .001 });
  observer.observe(stage);
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', () => { requestedMotion = false; sync(); });
  connection?.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => { away = true; sync(); });
  window.addEventListener('pageshow', () => { away = false; sync(); });

  // The captured CAD already supplies the turn. Only its display transform follows
  // the pointer, so scrolling or moving the mouse never needs a mesh or shader.
  region.addEventListener('pointerenter', () => { pointerBox = region.getBoundingClientRect(); });
  region.addEventListener('pointermove', event => {
    if (!playing || !fine.matches || reduced.matches || !pointerBox) return;
    const x = (event.clientX - pointerBox.left) / pointerBox.width - .5;
    const y = (event.clientY - pointerBox.top) / pointerBox.height - .5;
    tilt = `translateX(-50%) perspective(1100px) rotateY(${2*x}deg) rotateX(${-2*y}deg)`;
    if (!pointerFrame) pointerFrame = requestAnimationFrame(() => { pointerFrame = 0; stage.style.transform = tilt; });
  }, { passive: true });
  region.addEventListener('pointerleave', () => {
    cancelAnimationFrame(pointerFrame); pointerFrame = 0; stage.style.removeProperty('transform');
  });
  window.__robotHero = {
    get status() { return { active: playing && !video.paused, paused: manualPause || video.paused, time: video.currentTime }; },
    pause() { manualPause = true; sync(); },
    resume() { manualPause = false; requestedMotion = true; sync(); },
  };
}
