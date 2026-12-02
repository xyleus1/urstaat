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

const fields = {
  transmission: () => import('./drive-field.js').then(m => m.mountDriveField),
  lineage: () => import('./lineage.js?v=full-screen-1').then(m => m.mountResponsiveLineage),
};
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;

for (const stage of document.querySelectorAll('#specimens [data-field]')) {
  const section = stage.closest('section');
  const sky = section.querySelector('.chapter-air');
  const setBackgroundPlaying = sky && atmosphere(sky);
  let visible = false, away = false, scene, loading;
  function update() {
    const saveData = connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType);
    const playing = visible && !away && !document.hidden && !motion.matches && !saveData;
    setBackgroundPlaying?.(playing);
    if (scene) scene.setPlaying(playing);
    else if (playing && !loading) {
      loading = fields[stage.dataset.field]().then(mount => mount(stage)).then(result => {
        scene = result;
        update();
      }).catch(() => { loading = undefined; });
    }
  }
  if ('IntersectionObserver' in window) {
    const target = sky ? section : stage;
    function syncViewport() {
      // Rotation can queue an exit and an entry together. Read the settled
      // bounds, including when picture finishes selecting its next plate.
      const bounds = target.getBoundingClientRect();
      visible = bounds.top < innerHeight && bounds.bottom > 0 && bounds.width > 0;
      update();
    }
    const observer = new IntersectionObserver(syncViewport);
    observer.observe(target);
    if (!sky) {
      window.addEventListener('resize', syncViewport);
      stage.querySelector('picture img').addEventListener('load', syncViewport);
    }
  } else { visible = true; update(); }
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);
  connection?.addEventListener('change', update);
  window.addEventListener('pagehide', () => { away = true; update(); });
  window.addEventListener('pageshow', () => { away = false; update(); });
}
