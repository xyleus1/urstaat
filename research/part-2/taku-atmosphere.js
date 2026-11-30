// The point sheets are painted once at their viewport size. Their independent
// compositor transforms keep the field moving without competing with robot draws.
const TAU = Math.PI * 2;
const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));

function paintSheet(canvas, near, width, height, ratio) {
  const ctx = canvas.getContext('2d');
  canvas.width = Math.ceil(width * ratio);
  canvas.height = Math.ceil(height * ratio);
  ctx.scale(ratio, ratio);

  const compact = width < 650;
  const cols = Math.ceil(width / (near ? 7.4 : 6.6)) + 10;
  const rows = compact ? 24 : 34;
  const paths = Array.from({ length: 12 }, () => new Path2D());
  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    const edge = Math.pow(Math.sin(Math.PI * v), .55);
    for (let col = 0; col <= cols; col++) {
      const t = (col + .42 * (row % 2)) / cols;
      const wave = TAU * t;
      // Offset each row around the crest, so the dots describe depth even at rest.
      const x = width * (1.16 * t - .08) + height * (v - .5) * (near ? .20 : -.16)
        * Math.cos(wave * .77 + (near ? .25 : -.8));
      const crest = near
        ? .67 - .235 * Math.cos(wave * .83 - .86) + .05 * Math.sin(wave * 1.85 + .13)
        : .32 + .172 * Math.sin(wave * .97 - .5) + .06 * Math.cos(wave * 1.65 - .5);
      const spread = near ? .34 + .17 * Math.sin(wave - .1) : .22 - .15 * Math.sin(wave * .95 + 1.5);
      const y = height * (crest + (v - .5) * spread + Math.sin(Math.PI * v) *
        (.05 * Math.sin(wave * 1.46 + (near ? .2 : 2.7))));
      const flank = Math.min(1, Math.abs(x / width - .5) * 2.5);
      const light = near
        ? .65 + .35 * Math.cos(wave * 1.15 - v * 2.2)
        : .63 + .37 * Math.cos(wave * 1.25 - v * 1.6 + 2.1);
      const texture = Math.sin(col * 12.3 + row * 2.9) * .07;
      const strength = clamp((.22 + .78 * flank) * (.18 + .82 * edge) * light + texture, 0, 1);
      const level = Math.min(11, Math.floor(strength * 12));
      if (!level) continue;
      const radius = (near ? .52 : .41) + (near ? .94 : .70) * strength;
      paths[level].moveTo(x + radius, y);
      paths[level].arc(x, y, radius, 0, TAU);
    }
  }
  for (let i = 1; i < paths.length; i++) {
    ctx.fillStyle = 'rgba(197,197,197,' + ((near ? .66 : .52) * i / 11).toFixed(3) + ')';
    ctx.fill(paths[i]);
  }
}

export function mountTakuAtmosphere(stage) {
  const host = stage.querySelector('.taku-surface') || stage;
  const field = document.createElement('div');
  field.className = 'taku-atmosphere';
  field.setAttribute('aria-hidden', 'true');
  const far = document.createElement('canvas'), near = document.createElement('canvas');
  if (!far.getContext('2d') || !near.getContext('2d')) return { setPose() {}, dispose() {} };
  field.append(far, near);
  host.prepend(field);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, ratio = 0, visible = false, origin, current, transform;
  function parallax() {
    let x = 0, y = 0;
    if (origin && current && !reduced.matches) {
      x = Math.sin(current.yaw - origin.yaw) * Math.min(9, width * .012);
      y = Math.sin(current.pitch - origin.pitch) * Math.min(6, height * .015);
    }
    const next = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
    if (next !== transform) field.style.transform = transform = next;
  }
  function refresh() {
    field.classList.toggle('is-moving', visible && !document.hidden && !reduced.matches && stage.dataset.mode === 'live');
    parallax();
  }
  function resize() {
    const w = field.offsetWidth, h = field.offsetHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    if (!w || !h || (w === width && h === height && dpr === ratio)) return;
    width = w; height = h; ratio = dpr;
    paintSheet(far, false, width, height, ratio);
    paintSheet(near, true, width, height, ratio);
  }
  const size = new ResizeObserver(resize), mode = new MutationObserver(refresh);
  const intersection = new IntersectionObserver(entries => { visible = entries.at(-1).isIntersecting; refresh(); });
  size.observe(host);
  mode.observe(stage, { attributes: true, attributeFilter: ['data-mode'] });
  intersection.observe(host);
  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  resize();
  return {
    setPose(pose) {
      if (!Number.isFinite(pose?.yaw) || !Number.isFinite(pose?.pitch)) return;
      origin ||= pose;
      current = pose;
      parallax();
    },
    dispose() {
      size.disconnect();
      mode.disconnect();
      intersection.disconnect();
      reduced.removeEventListener('change', refresh);
      document.removeEventListener('visibilitychange', refresh);
      field.remove();
    },
  };
}
