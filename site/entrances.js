// A stationary dot grid catches a slowly travelling band of light. Points vary in
// brightness instead of changing position, like the stipple on the front page.
function atmosphere(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let width = 0, height = 0, dots = [], timer, elapsed = 0, started;
  function draw(time) {
    const size = canvas.getBoundingClientRect();
    const w = Math.round(size.width), h = Math.round(size.height);
    if (!w || !h) return;
    if (w !== width || h !== height) {
      canvas.width = width = w;
      canvas.height = height = h;
      const pitch = w < 650 ? 9 : 12;
      dots = [];
      for (let row = 0, y = 3; y < h; row++, y += pitch) {
        for (let col = 0, x = row % 2 * pitch / 2; x < w; col++, x += pitch) {
          const u = x / w;
          const n = ((row * 71 + col * 37 + col * row * 11) % 101) / 101;
          const bent = y / h + .14 * Math.sin(u * 5.7 - .9) - .09 * u;
          const weight = Math.exp(-15 * (bent - .49) ** 2) * (.22 + .78 * u);
          if (n * weight > .045) dots.push([Math.round(x), y, bent * 20 + 1.35 * u, n * weight]);
        }
      }
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#abb1b2';
    const phase = time * .00026;
    for (const [x, y, path, gain] of dots) {
      const light = .5 + .5 * Math.cos(path + phase + .38 * Math.sin(path * .63 - phase * .3));
      ctx.globalAlpha = (.023 + .32 * light ** 3) * gain;
      ctx.fillRect(x, y, 1.25, 1.25);
    }
    ctx.globalAlpha = 1;
  }
  function tick() {
    draw(elapsed + performance.now() - started);
    timer = setTimeout(tick, 110);
  }
  return playing => {
    if (playing && started === undefined) {
      started = performance.now();
      tick();
    } else if (!playing && started !== undefined) {
      elapsed += performance.now() - started;
      started = undefined;
      clearTimeout(timer);
    }
  };
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;

for (const stage of document.querySelectorAll('#specimens [data-field]')) {
  const section = stage.closest('section');
  const sky = section.querySelector('.chapter-air');
  const setBackgroundPlaying = sky && atmosphere(sky);
  const picture = stage.querySelector('picture');
  const choices = [...picture.querySelectorAll('source')].map(source => ({
    media: matchMedia(source.media), src: source.srcset,
  }));
  let visible = false, away = false, video, currentURL;

  function stopFilm() {
    if (!video) return;
    const old = video;
    video = currentURL = undefined;
    delete stage.dataset.asciiLive;
    old.pause();
    old.removeAttribute('src');
    old.load();
    old.remove();
  }

  function startFilm(url) {
    stopFilm();
    currentURL = url;
    const player = document.createElement('video');
    video = player;
    player.className = 'actuator-loop';
    player.preload = 'none';
    player.muted = true;
    player.loop = true;
    player.playsInline = true;
    player.disablePictureInPicture = true;
    player.setAttribute('aria-hidden', 'true');
    player.addEventListener('playing', () => {
      if (video === player && player.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) stage.dataset.asciiLive = '';
    });
    player.addEventListener('error', () => {
      if (video === player) delete stage.dataset.asciiLive;
    });
    player.src = url;
    stage.append(player);
  }

  function update() {
    const saveData = connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType);
    const allowed = !motion.matches && !saveData;
    const playing = allowed && visible && !away && !document.hidden;
    setBackgroundPlaying?.(playing);
    if (!allowed) { stopFilm(); return; }
    if (!playing && !video) return;

    // The responsive picture is the source of truth for both the still and film.
    const poster = choices.find(choice => choice.media.matches)?.src || picture.querySelector('img').src;
    const film = new URL(poster, document.baseURI);
    film.pathname = film.pathname.replace(/\.png$/, '.mp4');
    if (!playing) {
      if (currentURL !== film.href) stopFilm();
      else video.pause();
      return;
    }
    if (currentURL !== film.href) startFilm(film.href);
    if (video.paused && !video.error) video.play().catch(() => {});
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio >= .001;
      update();
    }, { threshold: .001 }).observe(sky ? section : stage);
  } else { visible = true; update(); }
  choices.forEach(choice => choice.media.addEventListener('change', update));
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);
  connection?.addEventListener('change', update);
  window.addEventListener('pagehide', () => { away = true; update(); });
  window.addEventListener('pageshow', () => { away = false; update(); });
}
