// The central exposure is plain HTML. Additional exposures share its crop and
// sit above it only once both images have decoded.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const touchInput = matchMedia('(hover: none)');
const connection = navigator.connection;
const directory = new URL('./media/specimens/', import.meta.url);

function stillOnly() {
  return reduceMotion.matches || connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType);
}

function mountSpecimen(plate) {
  const link = plate.closest('a');
  const poster = plate.querySelector('img');
  const optical = plate.dataset.planes.startsWith('optics-');
  let loading, planes;
  let position = 0;
  let pass = 0;
  let animations = [];
  let sawArrival = false;
  let inspecting = false;

  function setPosition(value) {
    position = value;
    if (!planes) return;
    planes[0].style.opacity = Math.max(0, -value);
    planes[1].style.opacity = Math.max(0, value);
  }

  async function loadPlanes() {
    await poster.decode();
    if (!inspecting || stillOnly() || document.hidden) return false;
    const images = plate.dataset.planes.split(' ').map(name => {
      const image = new Image();
      const prefix = new URL(name, directory).href;
      image.className = 'specimen-plane';
      image.alt = '';
      image.decoding = 'async';
      image.fetchPriority = 'low';
      image.sizes = poster.sizes;
      image.srcset = [640, 800, 1200, 1536].map(width => `${prefix}-${width}.webp ${width}w`).join(', ');
      image.src = `${prefix}-640.webp`;
      return image;
    });
    await Promise.all(images.map(image => image.decode()));
    planes = images;
    plate.append(...images);
    setPosition(position);
    return true;
  }

  function prepare() {
    if (stillOnly() || !poster.decode) return false;
    if (planes) return true;
    loading ??= loadPlanes().catch(() => false).finally(() => { loading = undefined; });
    return loading;
  }

  function stop() {
    pass++;
    for (const animation of animations) animation.cancel();
    animations = [];
  }

  function rest() {
    stop();
    inspecting = false;
    setPosition(0);
  }

  async function sweep() {
    rest();
    if (!plate.animate || stillOnly()) return false;
    inspecting = true;
    const current = pass;
    if (!await prepare() || pass !== current || stillOnly() || document.hidden) return false;
    animations = planes.map((image, index) => image.animate(
      { opacity: index === 0 ? [0, 1, 0, 0, 0] : [0, 0, 0, 1, 0] },
      { duration: 1900, easing: 'ease-in-out' }
    ));
    return true;
  }

  function inspect(event) {
    if (event.pointerType === 'touch' || stillOnly()) return;
    if (!inspecting) {
      inspecting = true;
      prepare();
    }
    stop();
    const box = plate.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
    const lateral = 2 * x - 1;
    // The lens axis rises toward the die. The vessel and pipe occupy different
    // heights near the middle of the relief. At its edges the lamp follows x.
    const value = optical
      ? 1.28 * lateral - 0.48 * (y - 0.5)
      : lateral + 4 * (y - 0.5) * (1 - lateral ** 2);
    setPosition(Math.max(-1, Math.min(1, value)));
  }
  plate.addEventListener('pointerenter', inspect);
  plate.addEventListener('pointermove', inspect);
  plate.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') rest(); });
  link.addEventListener('focus', () => { if (link.matches(':focus-visible')) sweep(); });
  link.addEventListener('blur', rest);
  window.addEventListener('pagehide', rest);
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(); });

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(async entries => {
    const entry = entries[entries.length - 1];
    if (!entry.isIntersecting) return rest();
    if (!sawArrival && touchInput.matches && entry.intersectionRatio >= 0.6) {
      if (await sweep()) sawArrival = true;
    }
  }, { threshold: [0, 0.6] });

  function refresh() {
    if (stillOnly()) return rest();
    if (touchInput.matches && !sawArrival) {
      observer.unobserve(plate);
      observer.observe(plate);
    }
  }
  observer.observe(plate);
  reduceMotion.addEventListener('change', refresh);
  connection?.addEventListener('change', refresh);
}

document.querySelectorAll('.chapter-features [data-planes]').forEach(mountSpecimen);
