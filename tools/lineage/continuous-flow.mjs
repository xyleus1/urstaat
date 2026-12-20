// Build-time, steady-state counterpart to the study's single-batch animation.
// A bounded pool of specimens keeps every documented route occupied; the
// unsupported primary-metal connection remains an unanimated, capped stub.
export const FACTORY_LOOP_SECONDS = 12;
export const modulo = (value, period) => ((value % period) + period) % period;
export const phaseAt = (time, period, offset = 0) => modulo(time - offset, period) / period;
const clamp = (x) => Math.max(0, Math.min(1, x));
const phase = (t, a, b) => clamp((t - a) / (b - a));
const ease = (u) => u * u * (3 - 2 * u);
const pulse = (u) => (1 - Math.cos(2 * Math.PI * u)) / 2;
const fade = (u) => Math.min(1, u * 12, (1 - u) * 12);
const tau = 2 * Math.PI;
const mix = (a, b, u) => a.map((x, i) => x + (b[i] - x) * u);
const cubic = (p, u) => mix(mix(mix(p[0], p[1], u), mix(p[1], p[2], u), u), mix(mix(p[1], p[2], u), mix(p[2], p[3], u), u), u);
const fmt = (x) => String(Number(x.toFixed(5)));

// Three slots, each six seconds long: a new parcel enters every two seconds.
// Negative offsets prefill the line at frame zero, not after a startup delay.
export function transferPhases(seconds) {
  return [0, 2, 4].map(offset => phaseAt(seconds, 6, offset));
}

export function prepareFactoryFlow(svg) {
  const get = (selector) => {
    const node = svg.querySelector(selector);
    if (!node) throw new Error(`Missing factory geometry: ${selector}`);
    return node;
  };
  const pieces = Object.fromEntries([...svg.querySelectorAll('[data-motion]')].map(node => [node.dataset.motion, node]));
  const live = (name) => get(`[data-live-path="${name}"]`);
  const set = (node, attr, value) => node.setAttribute(attr, String(value));
  const opacity = (node, value) => { node.style.opacity = fmt(value); };
  const transform = (name, value) => set(pieces[name], 'transform', value);
  let serial = 0;
  function clone(template, label) {
    const node = template.cloneNode(true);
    // Specimens contain geometry only. Give any inherited IDs unique names,
    // including references, so multiple slots never alias an SVG definition.
    const ids = new Map();
    for (const el of [node, ...node.querySelectorAll('[id]')]) {
      if (el.id) { ids.set(el.id, `flow-${serial}-${el.id}`); el.id = ids.get(el.id); }
    }
    for (const el of [node, ...node.querySelectorAll('*')]) {
      el.removeAttribute('data-motion');
      for (const attr of [...el.attributes]) {
        let value = attr.value;
        for (const [oldID, newID] of ids) value = value.replaceAll(`url(#${oldID})`, `url(#${newID})`).replaceAll(`="#${oldID}"`, `="#${newID}"`);
        if (ids.has(value.slice(1)) && value.startsWith('#')) value = '#' + ids.get(value.slice(1));
        if (attr.value !== value) el.setAttribute(attr.name, value);
      }
    }
    node.dataset.flowPiece = `${label}-${serial++}`;
    if (template.dataset.motion) node.dataset.motion = `${template.dataset.motion}-flow-${serial}`;
    template.parentNode.insertBefore(node, template.nextSibling);
    return node;
  }
  svg.dataset.route = 'flow';
  svg.dataset.animating = 'true';
  svg.dataset.transition = 'off';
  // A complete frame is set on every call, including seeks and loop wrap.
  const web = JSON.parse(get('[data-web]').dataset.web);
  const basis = web.basis;
  const project = (x, y, z) => basis[0].map((a, k) => a * x + basis[1][k] * y + basis[2][k] * z);
  const transferSpecs = [
    ['ore-refinery', 'slurry'], ['refinery-smelter', 'powder'],
    ['sorted-cast', 'trim'], ['cast-sheet', 'slab'],
  ];
  const transfers = transferSpecs.map(([id, material]) => {
    const path = get(`[data-track="${id}"]`);
    const length = path.getTotalLength();
    // Sample once; capture frames do not trigger repeated layout measurements.
    const count = Math.max(24, Math.ceil(length / 2));
    const points = Array.from({ length: count + 1 }, (_, i) => {
      const p = path.getPointAtLength(length * i / count); return [p.x, p.y];
    });
    const nodes = transferPhases(0).map(() => {
      const node = clone(pieces.signal, id);
      node.dataset.material = material;
      // Keep the silhouettes legible after the ASCII conversion. The final
      // transfer uses the casting machine's own slab, centered on its track.
      if (material === 'slab') {
        const slab = pieces.slab.cloneNode(true);
        slab.removeAttribute('data-motion');
        set(slab, 'transform', 'scale(.82 .6) translate(-25.45 1.35)');
        node.classList.remove('sample');
        node.replaceChildren(slab);
      } else if (material !== 'trim') {
        set(node.querySelector('.sample-' + material), 'transform', 'scale(1.3 2.1)');
      }
      return node;
    });
    return { points, nodes };
  });
  opacity(pieces.signal, 0);

  const remnants = [
    { name: 'drop', lip: [36.2, -13.8], bin: [58.1, -3.8], release: 1.4, land: 1.95, tumble: 21, offset: 0 },
    { name: 'eject', lip: [39.8, -16.8], bin: [89.6, 1.3], release: 1.5, land: 2.05, tumble: -39, offset: 1 },
  ].flatMap(spec => {
    const template = pieces[spec.name], air = pieces[`air-${spec.name}`];
    const start = template.dataset.center.split(' ').map(Number);
    const slots = [0, 2].map(offset => ({ ...spec, offset: offset + spec.offset, start,
      node: clone(template, spec.name), air: clone(air, `air-${spec.name}`) }));
    opacity(template, 0); opacity(air, 0);
    return slots;
  });
  const lens = pieces.laser.dataset.lens.split(' ').map(Number);
  const laserLine = get('[data-beam-path]'), laserCone = get('[data-beam-cone]');
  const laserPrint = [laserLine.getAttribute('d'), laserCone.getAttribute('d')];
  const [axisX, axisY, axisZ] = basis;
  const inverse = axisX[0] * axisY[1] - axisX[1] * axisY[0];
  function flight(start, x, y, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const U = axisX.map((a, k) => a * cy + axisY[k] * sy);
    const V = axisX.map((a, k) => -a * sy * cp + axisY[k] * cy * cp + axisZ[k] * sp);
    const [a, b] = U.map((q, k) => (q * axisY[1] - V[k] * axisX[1]) / inverse);
    const [c, d] = U.map((q, k) => (V[k] * axisX[0] - U[k] * axisY[0]) / inverse);
    return `matrix(${[a, b, c, d, x - a * start[0] - c * start[1], y - b * start[0] - d * start[1]].map(fmt).join(' ')})`;
  }
  // The native strip has a real projected tangent. Witness marks travel over
  // that same curve, then wrap around the coil; no extra factory is painted.
  const median = web.front.map((p, i) => mix(p, web.back[i], .5));
  const lengths = [0]; let last = median[0];
  for (let i = 1; i <= 96; i++) {
    const p = cubic(median, i / 96); lengths.push(lengths.at(-1) + Math.hypot(p[0] - last[0], p[1] - last[1])); last = p;
  }
  const span = lengths.at(-1), localScale = web.rollRadius / 3.7;
  const feedLength = 44 * localScale + span + tau * web.coilRadius;
  const marks = ['a', 'b'].map(id => Object.fromEntries(['infeed', 'ribbon', 'drum', 'rim'].map(part => [part, live(`${part}-${id}`)])));
  const determinant = (a, b) => a[0] * b[1] - a[1] * b[0];
  const entering = Math.atan2(-determinant(basis[2], basis[1]), determinant(basis[0], basis[1])) - Math.PI / 2;
  function stamp(node, front, back) {
    const dx = back[0] - front[0], dy = back[1] - front[1], length = Math.hypot(dx, dy);
    set(node, 'transform', `matrix(${[dx / 100, dy / 100, -dy / length, dx / length, ...front].map(fmt).join(' ')})`);
    opacity(node, 1);
  }
  const bath = live('bath-volume'), foam = live('bath-crest');
  const slurry = live('slurry-level'), slurryCrest = live('slurry-crest');
  const pad = live('pot-pad'), cut = get('[data-vessel-slice]'), stream = get('[data-melt-stream]');

  return {
    draw(seconds) {
      if (!Number.isFinite(seconds)) throw new TypeError('Factory time must be finite');
      const t = modulo(seconds, FACTORY_LOOP_SECONDS);
      const phases = transferPhases(t);
      transfers.forEach(({ points, nodes }) => {
        phases.forEach((u, n) => {
          const sample = u * (points.length - 1), i = Math.min(points.length - 2, Math.floor(sample));
          const a = points[i], b = points[i + 1], p = mix(a, b, sample - i);
          const angle = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
          set(nodes[n], 'transform', `translate(${p.map(fmt).join(' ')}) rotate(${fmt(angle)})`);
          opacity(nodes[n], fade(u));
        });
      });
      let inspected, jet = 0, closeBin = 0, farBin = 0;
      for (const part of remnants) {
        const s = modulo(t - part.offset, 4);
        const feed = phase(s, 0, part.release), fall = phase(s, part.release, part.land);
        const airborne = s > part.release;
        const [x, y] = airborne
          ? [part.lip[0] + (part.bin[0] - part.lip[0]) * fall, part.lip[1] + (part.bin[1] - part.lip[1]) * fall * fall]
          : mix(part.start, part.lip, feed);
        const alpha = Math.min(phase(s, 0, .15), 1 - phase(s, part.land - .04, part.land + .15));
        const matrix = airborne ? flight(part.start, x, y, fall * part.tumble * Math.PI / 180, Math.sin(fall * Math.PI) * (part.name === 'drop' ? -.24 : .15))
          : `translate(${fmt(x - part.start[0])} ${fmt(y - part.start[1])})`;
        set(part.node, 'transform', matrix); set(part.air, 'transform', matrix);
        opacity(part.node, airborne ? 0 : alpha); opacity(part.air, airborne ? alpha : 0);
        if (!airborne && alpha > .5 && Math.abs(x + 3 - lens[0]) < 8) inspected = { x: x + 3, y: y - .5 };
        if (part.name === 'eject') jet = Math.max(jet, Math.sin(Math.PI * phase(s, part.release - .06, part.release + .23)));
        const bounce = Math.sin(Math.PI * phase(s, part.land - .06, part.land + .2));
        if (part.name === 'drop') closeBin = Math.max(closeBin, bounce); else farBin = Math.max(farBin, bounce);
      }
      if (inspected) {
        const { x, y } = inspected, strength = 1 - Math.abs(x - lens[0]) / 8;
        set(laserLine, 'd', `M${lens.join(' ')}L${x} ${y}`);
        set(laserCone, 'd', `M${lens.join(' ')}L${x - .9} ${y}L${x + .9} ${y}Z`);
        transform('strike', `translate(${x} ${y})`); opacity(pieces.strike, strength); opacity(pieces.laser, .24 + strength * .76);
      } else {
        set(laserLine, 'd', laserPrint[0]); set(laserCone, 'd', laserPrint[1]);
        transform('strike', 'translate(0 0)'); opacity(pieces.strike, 0); opacity(pieces.laser, .12);
      }
      opacity(pieces.jet, jet); transform('gate', `rotate(${-9 * jet} ${pieces.gate.dataset.pivot})`);
      transform('close-bin', `translate(0 ${1.4 * closeBin})`); transform('far-bin', `translate(0 ${1.7 * farBin})`);

      const dig = pulse(phaseAt(t, 2));
      transform('bucket', `rotate(${-12.8 * dig} ${pieces.bucket.dataset.pivot})`);
      transform('bucket-tip', `rotate(${20.5 * dig} ${pieces['bucket-tip'].dataset.pivot})`);
      const chip = phaseAt(t, 2, .4);
      transform('ore-chip', `translate(${.5 * chip} ${3.8 * chip * chip})`); opacity(pieces['ore-chip'], fade(chip));
      transform('refiner', `rotate(${360 * phaseAt(t, 4)})`);
      const rising = pulse(phaseAt(t, 4, 1)), level = -15.8 - rising * 3.2;
      const wave = Math.sin(t * tau / 2) * .7;
      set(cut, 'y', -26); set(cut, 'height', 21);
      const liquid = `M-4.7 ${level}Q0 ${level - 1.3 + wave} 4.7 ${level + .3}`;
      set(slurry, 'd', `${liquid}V-6.6Q0 -5.7 -4.7 -6.7Z`); set(slurryCrest, 'd', liquid);
      transform('slurry-grains', `translate(${rising * .83} ${wave * 1.24})`);
      const grain = phaseAt(t, 2, 1);
      transform('powder', `translate(0 ${grain * grain * 3.2})`); opacity(pieces.powder, fade(grain));
      transform('anode', `translate(0 ${1.3 + .6 * Math.sin(t * tau / 4)})`);
      set(pad, 'd', `M-19 -5H16.4L18 ${-7.5 - .4 * rising}H-19.6Z`);
      const ingot = phaseAt(t, 2, 1.5);
      transform('ingot', `translate(${-2.6 * (1 - ease(ingot))} ${-4.6 * (1 - ease(ingot))})`); opacity(pieces.ingot, fade(ingot));
      // The ingot never leaves Albras along the unsupported primary-cast stub.
      const charge = pulse(phaseAt(t, 4, 1.5)), drain = pulse(phaseAt(t, 4, 2.5));
      transform('charge-door', `translate(0 ${-8.1 * charge})`);
      const height = -14 - charge * 2.2 + drain * 1.9, ripple = Math.sin(t * tau) * .6;
      const crest = `M-28 ${height}C-21 ${height + ripple} -16 ${height - ripple} -10 ${height}S1 ${height - ripple} 5 ${height + ripple * .4}`;
      set(bath, 'd', `${crest}V-10H-28Z`); set(foam, 'd', crest);
      opacity(pieces.pour, .65 + .35 * drain); set(stream, 'stroke-dasharray', '1 1');
      const slab = phaseAt(t, 4, 2);
      transform('slab', `translate(0 ${3.8 * slab})`); opacity(pieces.slab, fade(slab));

      for (const [i, mark] of marks.entries()) {
        for (const node of Object.values(mark)) opacity(node, 0);
        const travel = phaseAt(t, 6, i * 3) * feedLength - 44 * localScale;
        const x = travel / localScale;
        if (x >= -42 && x < 0) {
          const z = x < -9 ? 29.2 : x < -4.6 ? 29.2 + (x + 9) * (27.2 - 29.2) / 4.4 : 27.2 + (x + 4.6) * (26.3 - 27.2) / 4.6;
          stamp(mark.infeed, project(x, 13, z), project(x, -13, z));
        }
        if (travel >= 0 && travel <= span) {
          const stop = Math.max(1, lengths.findIndex(value => value >= travel));
          const u = (stop - 1 + (travel - lengths[stop - 1]) / (lengths[stop] - lengths[stop - 1])) / 96;
          stamp(mark.ribbon, cubic(web.front, u), cubic(web.back, u));
        } else if (travel > span) {
          const theta = web.contact + (travel - span) / web.coilRadius;
          if (theta > entering && theta < entering + Math.PI) {
            stamp(mark.drum, project(web.bodyRadius * Math.cos(theta), 0, web.bodyZ + web.bodyRadius * Math.sin(theta)), project(web.bodyRadius * Math.cos(theta), -web.bodyDepth, web.bodyZ + web.bodyRadius * Math.sin(theta)));
          }
          set(mark.rim, 'transform', `rotate(${-theta * 180 / Math.PI})`);
          opacity(mark.rim, Math.min(1, (feedLength - 44 * localScale - travel) / (web.coilRadius * .3)));
        }
      }
      // Whole turns over the exported loop keep engraved roller seams aligned.
      const turns = radius => Math.max(1, Math.round(2 * feedLength / (tau * radius)));
      const angle = radius => 360 * t / FACTORY_LOOP_SECONDS * turns(radius);
      transform('top-roll', `rotate(${-angle(web.rollRadius)})`); transform('bottom-roll', `rotate(${angle(web.rollRadius)})`);
      transform('top-backup', `rotate(${angle(web.backingRadius)})`); transform('bottom-backup', `rotate(${-angle(web.backingRadius)})`);
      transform('winding', `rotate(${-angle(web.coilRadius)})`);
      const advance = phaseAt(t, 2) * 8;
      transform('stock-scales', `translate(${basis[0][0] * advance} ${basis[0][1] * advance})`);
    },
  };
}
