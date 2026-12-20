const stage = document.getElementById('hero-motor');
if (stage) {
  const video = document.getElementById('hero-startup');
  const waves = document.getElementById('hero-waves');
  const compact = matchMedia('(width < 640px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const startup = window.__heroStartup = { state: 'poster', started: performance.now(), firstMotionAt: null };
  let visible = false, away = false, manualPause = false, requestedMotion = false;
  let playing = false, profile = '', failed = false, frame = 0;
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
    if (waves) waves.dataset.swell = 'paused';
    window.dispatchEvent(new Event('hero-startup-unavailable'));
  }
  function sync() {
    const quiet = reduced.matches || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType);
    const active = visible && !away && !document.hidden && !manualPause && (!quiet || requestedMotion);
    const next = compact.matches ? 'mobile' : 'desktop';
    if (!active) {
      playing = false;
      video.pause();
      if (waves) waves.dataset.swell = 'paused';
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
    if (waves) waves.dataset.swell = 'playing';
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

  window.__robotHero = {
    get status() { return { active: playing && !video.paused, paused: manualPause || video.paused, time: video.currentTime }; },
    pause() { manualPause = true; sync(); },
    resume() { manualPause = false; requestedMotion = true; sync(); },
  };
}
