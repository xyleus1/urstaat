// The source artwork is also the no-JS rendering. Inline the same document
// only when a reader can use the material histories or the plate is visible.
const phase = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const ease = (u) => u * u * (3 - 2 * u);
const lift = (u) => Math.sin(u * Math.PI);
const setAttr = (el, name, value) => {
  const next = String(value);
  if (el.getAttribute(name) !== next) el.setAttribute(name, next);
};

// The strip and drum share an actual projected tangent. A pair of short
// longitudinal mill marks migrates over the unsupported web, passes behind
// the coil, then emerges on its visible cylindrical surface. The end-face
// occludes that surface naturally because it is painted last in the SVG.
function prepareWinding(svg, spec) {
  const get = (name) => svg.querySelector(`[data-live-path="${name}"]`);
  const standScale = spec.rollRadius / (3.7 * Math.hypot(...spec.basis[0]));
  const stock = get('web-face'),
    edge = get('web-edge');
  const grains = [...svg.querySelectorAll('[data-live-path="web-grain"]')].map((node) => [
    node,
    Number(node.dataset.widthAt),
  ]);
  const marks = ['a', 'b'].map((id) => ({
    infeed: get(`infeed-${id}`),
    ribbon: get(`ribbon-${id}`),
    drum: get(`drum-${id}`),
    rim: get(`rim-${id}`),
  }));
  const format = (point) => point.map((v) => Number(v.toFixed(2))).join(' ');
  const curve = (points) => `M${format(points[0])}C${points.slice(1).map(format).join(' ')}`;
  const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  const cubic = (points, t) => {
    const a = mix(points[0], points[1], t),
      b = mix(points[1], points[2], t),
      c = mix(points[2], points[3], t);
    return mix(mix(a, b, t), mix(b, c, t), t);
  };
  // The sheet passes under steady tension. Prepare a few subpixel sag
  // positions for take-up and release. Re-tessellating the entire engraved
  // surface at every video frame would needlessly stall mobile GPUs.
  const dies = [0, 1.8, 3.6, 5.4].map((sag) => {
    const bend = (c) => [c[0], [c[1][0], c[1][1] - sag], c[2], c[3]];
    const front = bend(spec.front),
      back = bend(spec.back);
    const median = front.map((p, i) => mix(p, back[i], 0.5));
    const lengths = [0];
    let previous = median[0];
    for (let i = 1; i <= 48; i++) {
      const pt = cubic(median, i / 48);
      lengths.push(lengths[i - 1] + Math.hypot(pt[0] - previous[0], pt[1] - previous[1]));
      previous = pt;
    }
    const surface = `${curve(front)}L${format(back[3])}C${[back[2], back[1], back[0]].map(format).join(' ')}Z`;
    const print = [
      [stock, surface],
      [edge, `${curve(front)} ${curve(back)}`],
      ...grains.map(([node, t]) => [node, curve(front.map((p, i) => mix(p, back[i], t)))]),
    ];
    return { front, back, lengths, span: lengths.at(-1), print };
  });
  // The second witness mark should reach the coil even on the longest sheet.
  const feedLength = Math.max(395, 44 * spec.rollRadius / 3.7 + 1.48 * dies[0].span + 1.3 * spec.coilRadius);
  const project = (x, y, z) =>
    spec.basis[0].map((a, k) => a * x + spec.basis[1][k] * y + spec.basis[2][k] * z);
  const determinant = (a, b) => a[0] * b[1] - a[1] * b[0];
  const entering =
    Math.atan2(-determinant(spec.basis[2], spec.basis[1]), determinant(spec.basis[0], spec.basis[1])) -
    Math.PI / 2;
  function stamp(node, front, back) {
    const dx = back[0] - front[0],
      dy = back[1] - front[1],
      length = Math.hypot(dx, dy);
    const matrix = [dx / 100, dy / 100, -dy / length, dx / length, ...front];
    node.setAttribute('transform', `matrix(${matrix.map((v) => Number(v.toFixed(4))).join(' ')})`);
    if (node.style.opacity !== '1') node.style.opacity = '1';
  }
  const hide = (node) => {
    if (node.style.opacity !== '0') node.style.opacity = '0';
  };
  let last = -1,
    lastDie = 0;
  function draw(u, transform) {
    if (u === last) return;
    last = u;
    const distance = ease(u) * feedLength;
    const index = Math.round(3 * Math.min(1, phase(u, 0, 0.17), 1 - phase(u, 0.85, 1)));
    const die = dies[index];
    if (index !== lastDie) {
      for (const [node, d] of die.print) node.setAttribute('d', d);
      lastDie = index;
    }
    for (const [i, mark] of marks.entries()) {
      const localScale = spec.rollRadius / 3.7;
      const travel = distance - 44 * localScale - i * die.span * 0.48;
      const feedX = travel / localScale;
      if (feedX >= -42 && feedX < 0) {
        // The incoming witness starts beyond the table edge. Its three
        // elevations follow the thick stock, reduction bite and exit gauge.
        const z =
          feedX < -9
            ? 29.2
            : feedX < -4.6
              ? 29.2 + ((feedX + 9) * (27.2 - 29.2)) / 4.4
              : 27.2 + ((feedX + 4.6) * (26.3 - 27.2)) / 4.6;
        stamp(mark.infeed, project(feedX, 13, z), project(feedX, -13, z));
      } else hide(mark.infeed);
      if (travel >= 0 && travel <= die.span) {
        const stop = Math.max(
          1,
          die.lengths.findIndex((v) => v >= travel),
        );
        const t =
          (stop - 1 + (travel - die.lengths[stop - 1]) / (die.lengths[stop] - die.lengths[stop - 1])) / 48;
        stamp(mark.ribbon, cubic(die.front, t), cubic(die.back, t));
        hide(mark.drum);
        hide(mark.rim);
      } else if (travel > die.span) {
        hide(mark.ribbon);
        const theta = spec.contact + (travel - die.span) / spec.coilRadius;
        mark.rim.setAttribute('transform', `rotate(${(-theta * 180) / Math.PI})`);
        if (mark.rim.style.opacity !== '1') mark.rim.style.opacity = '1';
        if (theta > entering && theta < entering + Math.PI) {
          const x = spec.bodyRadius * Math.cos(theta),
            z = spec.bodyZ + spec.bodyRadius * Math.sin(theta);
          stamp(mark.drum, project(x, 0, z), project(x, -spec.bodyDepth, z));
        } else hide(mark.drum);
      } else {
        hide(mark.ribbon);
        hide(mark.drum);
        hide(mark.rim);
      }
    }
    const roll = ((distance / spec.rollRadius) * 180) / Math.PI;
    const backup = ((distance / spec.backingRadius) * 180) / Math.PI;
    transform('top-roll', `rotate(${-roll})`);
    transform('bottom-roll', `rotate(${roll})`);
    transform('top-backup', `rotate(${backup})`);
    transform('bottom-backup', `rotate(${-backup})`);
    transform('winding', `rotate(${((-distance / spec.coilRadius) * 180) / Math.PI})`);
    const pitch = 8,
      advance = (distance / standScale) % pitch;
    transform('stock-scales', `translate(${spec.basis[0][0] * advance} ${spec.basis[0][1] * advance})`);
  }
  return {
    draw,
    reset() {
      last = -1;
      lastDie = 0;
    },
  };
}

export function mountResponsiveLineage(stage) {
  const print = stage.querySelector('picture img');
  let source, controller, press, playback, playing = false;

  // The browser chooses the composition for both the static print and its
  // moving paths. A rotation can finish loading a different print mid-take.
  function update() {
    if (print.currentSrc !== source) {
      source = print.currentSrc;
      if (press) {
        playback = press.playback();
        press.dispose();
        press = null;
      }
      controller?.abort();
      controller = null;
    }
    if (press) {
      press.setPlaying(playing);
      return;
    }
    if (!source || !playing || controller) return;
    const job = new AbortController();
    controller = job;
    mountLineage(stage, { source, signal: job.signal, playback })
      .then(result => {
        if (job.signal.aborted) { result.dispose(); return; }
        press = result;
        press.setPlaying(playing);
      })
      .catch(() => { /* The native print remains visible if the live copy fails. */ })
      .finally(() => { if (controller === job) controller = null; });
  }
  print.addEventListener('load', update);
  return {
    setPlaying(active) { playing = active; update(); },
    dispose() {
      playing = false;
      print.removeEventListener('load', update);
      controller?.abort();
      press?.dispose();
    },
  };
}

export async function mountLineage(stage, { source, signal: fetchSignal, playback } = {}) {
  const print = stage.querySelector('img');
  const url = source || print?.currentSrc || print?.src || new URL('./media/lineage/study.svg', import.meta.url);
  const response = await fetch(url, { signal: fetchSignal });
  if (!response.ok) throw new Error(`Aluminium drawing unavailable (${response.status})`);
  const documentSVG = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  const svg = document.importNode(documentSVG.documentElement, true);
  if (svg.localName !== 'svg' || !svg.classList.contains('ll-plate'))
    throw new Error('Invalid aluminium drawing');
  if (fetchSignal?.aborted) throw new DOMException('The print changed', 'AbortError');
  if (playback) svg.dataset.route = playback.route;
  svg.setAttribute('aria-hidden', 'true');
  stage.append(svg);

  const pieces = Object.fromEntries(
    [...svg.querySelectorAll('[data-motion]')].map((node) => [node.dataset.motion, node]),
  );
  const routes = JSON.parse(svg.querySelector('metadata').textContent).animated;
  const web = JSON.parse(svg.querySelector('[data-web]').dataset.web);
  // These published edges stay fixed while mechanisms move. Measure each
  // path once, avoiding synchronous layout reads inside an animation frame.
  const tracks = Object.fromEntries(
    [...svg.querySelectorAll('[data-track]')].map((path) => {
      const length = path.getTotalLength(),
        count = Math.max(12, Math.ceil(length / 3));
      return [
        path.dataset.track,
        Array.from({ length: count + 1 }, (_, i) => {
          const point = path.getPointAtLength((length * i) / count);
          return [point.x, point.y];
        }),
      ];
    }),
  );
  const laserLine = svg.querySelector('[data-beam-path]');
  const laserCone = svg.querySelector('[data-beam-cone]');
  const printedPaths = [...svg.querySelectorAll('[data-beam-path],[data-beam-cone],[data-live-path]')].map(
    (node) => [node, node.getAttribute('d')],
  );
  const bath = svg.querySelector('[data-live-path="bath-volume"]');
  const foam = svg.querySelector('[data-live-path="bath-crest"]');
  const meltStream = svg.querySelector('[data-melt-stream]');
  const at = (name) => pieces[name].dataset.center.split(' ').map(Number);
  const pad = svg.querySelector('[data-live-path="pot-pad"]');
  const cut = svg.querySelector('[data-vessel-slice]');
  const slurry = svg.querySelector('[data-live-path="slurry-level"]');
  const slurryCrest = svg.querySelector('[data-live-path="slurry-crest"]');
  const lens = pieces.laser.dataset.lens.split(' ').map(Number);
  const gatePivot = pieces.gate.dataset.pivot;
  const winding = prepareWinding(svg, web);
  // These three assemblies carry hundreds of static engraved curves. Keep
  // their surfaces available to the compositor only during a rolling take.
  const millSurfaces = svg.querySelectorAll(
    '[data-machine="four-high-stand"],[data-web],[data-node="al-sheet"]',
  );
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let sequence = 0,
    request = 0,
    disposed = false,
    canonical = true;
  let playing = false, elapsed = playback?.elapsed || 0;

  const compact = () => {
    const width = stage.clientWidth;
    svg.dataset.optics = width <= 340 ? 'micro' : width <= 470 ? 'small' : width <= 719 ? 'medium' : 'wide';
  };
  compact();
  const sizeObserver = 'ResizeObserver' in window ? new ResizeObserver(compact) : null;
  if (sizeObserver) sizeObserver.observe(stage);
  else window.addEventListener('resize', compact);

  function transform(name, value) {
    const node = pieces[name];
    if (node && node.getAttribute('transform') !== value) node.setAttribute('transform', value);
  }
  function opacity(name, value) {
    const node = pieces[name],
      next = String(value);
    if (node && node.style.opacity !== next) node.style.opacity = next;
  }
  function endFrames() {
    ++sequence;
    cancelAnimationFrame(request);
    request = 0;
    for (const surface of millSurfaces) surface.style.removeProperty('will-change');
    svg.dataset.animating = 'false';
    delete svg.dataset.activeEdge;
  }
  function stop() {
    endFrames();
    svg.dataset.transition = 'off';
    if (canonical) return;
    canonical = true;
    for (const [path, d] of printedPaths) {
      path.setAttribute('d', d);
      if (path.classList.contains('travel-ink')) {
        path.removeAttribute('transform');
        path.style.removeProperty('opacity');
      }
    }
    meltStream.removeAttribute('stroke-dasharray');
    winding.reset();
    setAttr(cut, 'y', '-26');
    setAttr(cut, 'height', '21');
    for (const piece of Object.values(pieces)) {
      piece.removeAttribute('transform');
      piece.style.removeProperty('opacity');
    }
  }
  function stopIfHidden() {
    if (document.hidden || preference.matches) stop();
  }
  document.addEventListener('visibilitychange', stopIfHidden);
  preference.addEventListener('change', stopIfHidden);

  function activeEdge(id) {
    if (id && svg.dataset.activeEdge !== id) svg.dataset.activeEdge = id;
    if (!id && svg.dataset.activeEdge) delete svg.dataset.activeEdge;
  }
  function signal(id, fraction, process) {
    if (!id) {
      activeEdge(process);
      opacity('signal', 0);
      return;
    }
    const points = tracks[id],
      sample = fraction * (points.length - 1),
      i = Math.min(points.length - 2, Math.floor(sample));
    const [a, b] = [points[i], points[i + 1]],
      q = sample - i;
    const point = { x: a[0] + (b[0] - a[0]) * q, y: a[1] + (b[1] - a[1]) * q };
    const rotation = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    activeEdge(id);
    pieces.signal.dataset.material =
      id === routes.offcuts[1] ? 'trim' : id === routes.ore[0] ? 'slurry' : 'powder';
    transform('signal', `translate(${point.x} ${point.y}) rotate(${rotation})`);
    // Short fades at the pipe's two open ends keep the evidence lines clean.
    opacity('signal', Math.min(1, fraction * 14, (1 - fraction) * 14));
  }
  // Map a rigid sheet's original projected XY plane onto that plane after
  // pitching and yawing in 3D. Its punched openings foreshorten with it.
  const basis = web.basis;
  const [axisX, axisY, axisZ] = basis;
  const inverse = axisX[0] * axisY[1] - axisX[1] * axisY[0];
  function flightMatrix(start, x, y, yaw, pitch) {
    const cy = Math.cos(yaw),
      sy = Math.sin(yaw),
      cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    const U = axisX.map((a, k) => a * cy + axisY[k] * sy);
    const V = axisX.map((a, k) => -a * sy * cp + axisY[k] * cy * cp + axisZ[k] * sp);
    const [a, b] = U.map((q, k) => (q * axisY[1] - V[k] * axisX[1]) / inverse);
    const [c, d] = U.map((q, k) => (V[k] * axisX[0] - q * axisY[0]) / inverse);
    return `matrix(${a} ${b} ${c} ${d} ${x - a * start[0] - c * start[1]} ${y - b * start[0] - d * start[1]})`;
  }
  const remnants = [
    {
      name: 'drop',
      start: at('drop'),
      lip: [36.2, -13.8],
      bin: [58.1, -3.8],
      feedAt: 0,
      released: 0.91,
      lands: 1.29,
      tumble: 21,
      reload: 5.32,
    },
    {
      name: 'eject',
      start: at('eject'),
      lip: [39.8, -16.8],
      bin: [89.6, 1.3],
      feedAt: 0.16,
      released: 1.5,
      lands: 1.91,
      tumble: -39,
      reload: 5.47,
    },
  ];
  function convey(remnant, seconds) {
    const { name, start, lip, bin, feedAt, released, lands, tumble, reload } = remnant;
    let x,
      y,
      angle = 0,
      alpha = 1;
    if (seconds <= released) {
      const u = phase(seconds, feedAt, released);
      x = start[0] + (lip[0] - start[0]) * u;
      y = start[1] + (lip[1] - start[1]) * u;
    } else if (seconds < reload) {
      const u = phase(seconds, released, lands);
      x = lip[0] + (bin[0] - lip[0]) * u;
      y = lip[1] + (bin[1] - lip[1]) * u * u;
      angle = u * tumble;
      alpha = 1 - phase(seconds, lands - 0.04, lands + 0.12);
    } else {
      const u = ease(phase(seconds, reload, 5.86));
      x = start[0] - (1 - u) * 7;
      y = start[1] - (1 - u) * 1.18;
      alpha = u;
    }
    const airborne = seconds > released && seconds < lands + 0.12;
    const arc = Math.sin(Math.PI * phase(seconds, released, lands));
    const pitch = arc * (name === 'drop' ? -0.24 : 0.15);
    const motion = airborne
      ? flightMatrix(start, x, y, (angle * Math.PI) / 180, pitch)
      : `translate(${x - start[0]} ${y - start[1]})`;
    const airborneFace = pieces[`air-${name}`].firstElementChild;
    if (airborne) {
      const metal = name === 'drop' ? [201, 151, 107] : [206, 209, 186];
      airborneFace.setAttribute(
        'fill',
        `rgb(${metal.map((v) => Math.round(v + (237 - v) * arc * 0.34)).join(' ')})`,
      );
    }
    transform(name, motion);
    transform(`air-${name}`, motion);
    opacity(name, airborne ? 0 : alpha);
    opacity(`air-${name}`, airborne ? alpha : 0);
    return { x, y, alpha };
  }
  function takeOffcuts(t) {
    const seconds = t * 5.9;
    const partsOnBelt = remnants.map((part) => convey(part, seconds));
    const inspected = partsOnBelt.find((part) => seconds < 1.5 && Math.abs(part.x + 3 - lens[0]) < 8);
    if (inspected) {
      const x = inspected.x + 3,
        y = inspected.y - 0.5;
      const intensity = 1 - Math.abs(x - lens[0]) / 8;
      laserLine.setAttribute('d', `M${lens.join(' ')}L${x} ${y}`);
      laserCone.setAttribute('d', `M${lens.join(' ')}L${x - 0.9} ${y}L${x + 0.9} ${y}Z`);
      transform('strike', `translate(${x} ${y})`);
      opacity('strike', intensity);
      opacity('laser', 0.24 + intensity * 0.76);
    } else {
      opacity('strike', 0);
      opacity('laser', 0.12);
    }
    const jet = lift(phase(seconds, 1.44, 1.67));
    opacity('jet', jet);
    transform('gate', `rotate(${-9 * jet} ${gatePivot})`);
    transform('close-bin', `translate(0 ${1.4 * lift(phase(seconds, 1.23, 1.46))})`);
    transform('far-bin', `translate(0 ${1.7 * lift(phase(seconds, 1.82, 2.1))})`);
    const shipping = phase(seconds, 1.94, 2.95);
    const rolling = phase(seconds, 3.52, 4.06);
    if (shipping > 0 && shipping < 1) signal(routes.offcuts[1], ease(shipping));
    else if (rolling > 0 && seconds < 5.8) signal(null, 0, routes.offcuts[2]);
    else signal(null, 0, seconds < 1.94 ? routes.offcuts[0] : undefined);
    const charge = lift(phase(seconds, 2.49, 3.42)),
      drain = lift(phase(seconds, 3.05, 3.95));
    transform('charge-door', `translate(0 ${-8.1 * charge})`);
    const height = -14 - charge * 2.2 + drain * 1.9;
    const motion = Math.sin(seconds * 13) * (charge + drain) * 0.63;
    const crest = `M-28 ${height}C-21 ${height + motion} -16 ${height - motion} -10 ${height}S1 ${height - motion} 5 ${height + motion * 0.4}`;
    setAttr(bath, 'd', `${crest}V-10H-28Z`);
    setAttr(foam, 'd', crest);
    opacity('pour', 0.18 + 0.82 * drain);
    setAttr(meltStream, 'stroke-dasharray', `${Math.max(0.025, ease(phase(seconds, 3.01, 3.42)))} 1`);
    transform('slab', `translate(0 ${ease(phase(seconds, 2.97, 3.64)) * 3.8})`);
    if (seconds >= 3.55) winding.draw(phase(seconds, 3.55, 5.78), transform);
  }
  function takeOre(t) {
    const seconds = t * 4.45;
    const digging = lift(phase(seconds, 0, 0.79));
    transform('bucket', `rotate(${-12.8 * digging} ${pieces.bucket.dataset.pivot})`);
    transform('bucket-tip', `rotate(${20.5 * digging} ${pieces['bucket-tip'].dataset.pivot})`);
    const crush = phase(seconds, 0.39, 0.84);
    transform('ore-chip', `translate(${0.5 * crush} ${3.8 * crush * crush})`);
    opacity('ore-chip', 1 - phase(seconds, 0.71, 0.86));
    const ore = phase(seconds, 0.71, 1.55),
      alumina = phase(seconds, 2.43, 3.17);
    const pump = ease(phase(seconds, 1.34, 2.42));
    transform('refiner', `rotate(${pump * 218})`);
    const sectionHeight = 3.6 + 17.4 * ease(phase(seconds, 1.32, 2.12));
    setAttr(cut, 'y', String(-5 - sectionHeight));
    setAttr(cut, 'height', String(sectionHeight));
    const rising = lift(phase(seconds, 1.47, 2.68));
    const level = -15.8 - rising * 3.2,
      wave = Math.sin(seconds * 10) * rising * 0.9;
    const liquid = `M-4.7 ${level}Q0 ${level - 1.3 + wave} 4.7 ${level + 0.3}`;
    setAttr(slurry, 'd', `${liquid}V-6.6Q0 -5.7 -4.7 -6.7Z`);
    setAttr(slurryCrest, 'd', liquid);
    transform('slurry-grains', `translate(${rising * 0.83} ${wave * 1.24})`);

    const grain = phase(seconds, 2.05, 2.56);
    transform('powder', `translate(0 ${grain * grain * 3.2})`);
    opacity('powder', 0.19 + 0.81 * lift(grain));
    if (ore > 0 && ore < 1) signal(routes.ore[0], ease(ore));
    else if (alumina > 0 && alumina < 1) signal(routes.ore[1], ease(alumina));
    else signal(null);
    const setAnodes = ease(phase(seconds, 3.04, 3.8));
    transform('anode', `translate(0 ${2.6 * setAnodes})`);
    const metal = ease(phase(seconds, 3.24, 3.98));
    setAttr(pad, 'd', `M-19 -5H16.4L18 ${-7.1 - metal * 0.8}H-19.6Z`);
    const casting = phase(seconds, 3.76, 4.19);
    transform('ingot', `translate(${-2.6 * (1 - ease(casting))} ${-4.6 * (1 - ease(casting))})`);
    opacity('ingot', phase(seconds, 3.66, 3.88));
    // The cast metal stays at Albras. No transfer starts on the open stubs.
  }
  function setRoute(route, { animate = true, resumeAt = 0 } = {}) {
    if (disposed || !Object.hasOwn(routes, route)) return;
    stop();
    svg.dataset.route = route;
    const bounds = stage.getBoundingClientRect();
    if (
      !animate ||
      preference.matches ||
      document.hidden ||
      (!playing && (bounds.bottom <= 0 || bounds.top >= innerHeight)) ||
      !bounds.width
    )
      return;
    const current = sequence;
    const started = performance.now();
    const duration = (route === 'ore' ? 4450 : 5900) * (playing ? 1.5 : 1);
    let lastFrame = started;
    let played = resumeAt;
    let lastPose = -1;
    svg.dataset.transition = 'on';
    svg.dataset.animating = 'true';
    if (route === 'offcuts') {
      for (const surface of millSurfaces) surface.style.willChange = 'transform';
    }
    canonical = false;
    function tick(now) {
      if (current !== sequence || disposed) return;
      if (!stage.isConnected || document.hidden || preference.matches) {
        stop();
        return;
      }
      // Keep the normal pace on low-refresh displays. A very long layout
      // frame resumes from the last visible operation instead of skipping
      // it. The sorter has shorter mechanical events than the ore route.
      const delta = Math.max(0, now - lastFrame);
      if (playing && delta > 0 && delta < 1000 / 30) {
        request = requestAnimationFrame(tick);
        return;
      }
      played += delta > 480 ? 80 : Math.min(delta, route === 'ore' ? 260 : 160);
      lastFrame = now;
      if (playing) elapsed = played;
      const t = Math.min(1, played / duration);
      if (t !== lastPose) {
        if (route === 'ore') takeOre(t);
        else takeOffcuts(t);
        lastPose = t;
      }
      // Hold the finished metal briefly before following the other route.
      if (played >= duration + (playing ? 900 : 0)) {
        if (playing) {
          elapsed = 0;
          setRoute(route === 'offcuts' ? 'ore' : 'offcuts');
        } else endFrames();
        return;
      }
      request = requestAnimationFrame(tick);
    }
    tick(started);
  }
  const viewportObserver = stage.dataset.field !== 'lineage' &&
    'IntersectionObserver' in window &&
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && request) stop();
    });
  if (viewportObserver) viewportObserver.observe(stage);
  return {
    setRoute,
    playback() { return { route: svg.dataset.route, elapsed }; },
    setPlaying(active) {
      if (playing === active || disposed) return;
      playing = active;
      stage.toggleAttribute('data-press-running', active);
      if (active) setRoute(svg.dataset.route || 'offcuts', { resumeAt: elapsed });
      else endFrames();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      if (sizeObserver) sizeObserver.disconnect();
      else window.removeEventListener('resize', compact);
      if (viewportObserver) viewportObserver.disconnect();
      document.removeEventListener('visibilitychange', stopIfHidden);
      preference.removeEventListener('change', stopIfHidden);
      stage.removeAttribute('data-press-running');
      svg.remove();
    },
  };
}
