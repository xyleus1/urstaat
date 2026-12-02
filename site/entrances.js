const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = navigator.connection;
const economical = () => reducedMotion.matches || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType);
const saved = history.state?.chapterFigures ?? {};
const choices = { ...saved };
let saveTimer;

// Back can recreate the document on memory-constrained devices.
function remember(choice) {
  Object.assign(choices, choice);
  saveTimer ??= setTimeout(saveChoices, 500);
}
function saveChoices() {
  if (saveTimer === undefined) return;
  clearTimeout(saveTimer);
  saveTimer = undefined;
  history.replaceState({ ...history.state, chapterFigures: choices }, '');
}
window.addEventListener('pagehide', saveChoices);
document.querySelector('#specimens')?.addEventListener('click', event => {
  if (event.target.closest('a')) saveChoices();
});

// Integrate a half-cosine speed ramp at each end. Through the middle of
// the turn, equally spaced teeth pass the contact window at equal intervals.
function motorTravel(t) {
  const ramp = 0.16;
  const edge = Math.min(t, 1 - t);
  if (edge >= ramp) return (t - ramp / 2) / (1 - ramp);
  const travel = (edge - ramp / Math.PI * Math.sin(Math.PI * edge / ramp)) / (2 * (1 - ramp));
  return t < 0.5 ? travel : 1 - travel;
}

// One observer also handles background tabs and back/forward-cache restores.
function watchFigure(figure, onVisibility) {
  let fraction = 0;
  function update() {
    const visible = fraction > 0 && document.visibilityState === 'visible';
    onVisibility(visible, visible && fraction >= 0.4);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      fraction = entry.intersectionRatio;
      update();
    }, { threshold: [0, 0.01, 0.4] }).observe(figure);
  } else {
    fraction = 1;
    update();
  }
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  window.addEventListener('pagehide', () => onVisibility(false));
  reducedMotion.addEventListener('change', update);
  connection?.addEventListener('change', update);
}

function setupTransmission(figure) {
  const stage = figure.querySelector('.chapter-plate');
  const controls = figure.querySelector('.study-controls');
  const dial = controls.querySelector('input');
  const [inputText, outputText] = controls.querySelectorAll('output span');
  let scene, loading, playback;
  let manual = Number.isFinite(saved.turn) && saved.turn >= 0 && saved.turn <= 360;
  let phase = manual ? saved.turn : 0;
  let visible = false, introduced = false, displayedInput;

  function draw(degrees) {
    phase = degrees;
    scene?.setPhase(degrees);
    const input = Math.round(degrees);
    const output = input / 4;
    dial.value = input;
    if (displayedInput !== input) {
      displayedInput = input;
      inputText.textContent = `${input}°`;
      outputText.textContent = `${output}°`;
      dial.setAttribute('aria-valuetext', `${input} degrees input, ${output} degrees output`);
    }
  }

  async function load() {
    if (!loading) {
      loading = import('../hero/transmission.js').then(({ mountTransmission }) =>
        mountTransmission(stage, { lite: Boolean(economical()) })
      ).then(result => {
        scene = result;
        controls.hidden = false;
        draw(phase);
        return scene;
      }).catch(() => {
        loading = null;
        controls.hidden = true;
        return null;
      });
    }
    return loading;
  }
  function stop() {
    playback?.stop();
    playback = null;
  }
  function takeControl() {
    manual = true;
    stop();
    void load();
  }
  for (const event of ['pointerdown', 'focus', 'keydown']) dial.addEventListener(event, takeControl);
  dial.addEventListener('input', () => {
    takeControl();
    draw(Number(dial.value));
  });
  dial.addEventListener('change', () => remember({ turn: Number(dial.value) }));
  draw(phase);
  watchFigure(figure, async (active, inReadingPosition) => {
    visible = active;
    if (!visible) {
      playback?.pause();
      return;
    }
    if (manual) {
      await load();
      return;
    }
    if (economical()) {
      stop();
      return;
    }
    if (introduced) {
      playback?.play();
      return;
    }
    if (!inReadingPosition) return;
    const renderer = await load();
    if (!renderer) return;
    await renderer.ready;
    if (!visible || economical() || manual || introduced) return;
    const { animateValue } = await import('./vendor/entrance-motion.js').catch(() => ({}));
    if (!animateValue || !visible || economical() || manual || introduced) return;
    introduced = true;
    playback = animateValue({
      keyframes: [phase, 360], duration: 4050, ease: motorTravel, onUpdate: draw,
      onComplete: () => { playback = null; },
    });
  });
  controls.hidden = false;
}

function setupLineage(figure) {
  const stage = figure.querySelector('.chapter-plate');
  const controls = figure.querySelector('.study-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const restored = saved.route === 'ore' || saved.route === 'offcuts';
  let route = restored ? saved.route : 'offcuts', introduced = restored;
  let scene, loading, revision = 0;

  async function trace(animate) {
    const request = ++revision;
    if (!loading) {
      loading = import('./lineage.js').then(({ mountLineage }) => mountLineage(stage)).then(result => {
        scene = result;
        controls.hidden = false;
      }).catch(() => {
        loading = null;
        controls.hidden = true;
      });
    }
    await loading;
    if (request === revision) scene?.setRoute(route, { animate: animate && !economical() });
  }
  function reflectRoute() {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.route === route));
  }
  reflectRoute();
  for (const button of buttons) {
    button.addEventListener('click', () => {
      route = button.dataset.route;
      introduced = true;
      reflectRoute();
      remember({ route });
      void trace(true);
    });
  }
  watchFigure(figure, (active, inReadingPosition) => {
    if (active && restored && !loading) {
      void trace(false);
    } else if (!active || economical()) {
      scene?.setRoute(route, { animate: false });
    } else if (inReadingPosition && !introduced) {
      introduced = true;
      void trace(true);
    }
  });
  controls.hidden = false;
}

const transmission = document.querySelector('[data-study="transmission"]');
const lineage = document.querySelector('[data-study="lineage"]');
for (const image of document.querySelectorAll('.chapter-plate img')) {
  const showPoster = () => { image.style.visibility = image.naturalWidth ? '' : 'hidden'; };
  image.addEventListener('error', showPoster);
  image.addEventListener('load', showPoster);
  if (image.complete) showPoster();
}
if (transmission) setupTransmission(transmission);
if (lineage) setupLineage(lineage);
