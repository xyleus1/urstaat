import contours from './profiles.json';

export const WIDTH = 1000;
export const COMPACT_WIDTH = 480;
export const HEIGHT = 500;
export const CX = 322;
export const CY = 239;
export const SCALE = 6.97;
export const DEG = Math.PI / 180;
export const TAU = 2 * Math.PI;
const raw = [0.38, -0.51, 0.773];
const n = Math.hypot(...raw);
export const eye = raw.map((x) => x / n);
const horizontal = Math.hypot(eye[0], eye[1]);
// Roll the orthographic instrument slightly within the print while retaining
// the steep enough viewing angle needed to see both complete tooth flanks.
export const roll = 7.5 * DEG;
const baseRight = [-eye[1] / horizontal, eye[0] / horizontal, 0];
const baseUp = [-eye[2] * baseRight[1], eye[2] * baseRight[0], horizontal];
export const right = baseRight.map((v, i) => v * Math.cos(roll) + baseUp[i] * Math.sin(roll));
export const up = baseUp.map((v, i) => v * Math.cos(roll) - baseRight[i] * Math.sin(roll));

export function project(x, y, z) {
  return [
    CX + SCALE * (x * right[0] + y * right[1] + z * right[2]),
    CY - SCALE * (x * up[0] + y * up[1] + z * up[2]),
  ];
}

export function rotate(x, y, angle) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return [c * x - s * y, s * x + c * y];
}

export function regular(radius, n = 96, offset = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * TAU) / n + offset;
    return [radius * Math.cos(a), radius * Math.sin(a)];
  });
}

function simplifyArc(points, tolerance) {
  const first = points[0],
    last = points.at(-1),
    dx = last[0] - first[0],
    dy = last[1] - first[1],
    d = dx * dx + dy * dy;
  let index = 0,
    error = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i],
      t = Math.max(0, Math.min(1, ((x - first[0]) * dx + (y - first[1]) * dy) / (d || 1)));
    const deviation = Math.hypot(x - first[0] - t * dx, y - first[1] - t * dy);
    if (deviation > error) {
      index = i;
      error = deviation;
    }
  }
  if (error <= tolerance) return [first, last];
  return [
    ...simplifyArc(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplifyArc(points.slice(index), tolerance),
  ];
}
export function gearContour(type, tolerance = 0.014) {
  const count = type === 'spur' ? 18 : 54,
    original = contours[type];
  const complete = [...original, rotate(...original[0], -TAU / count)];
  const tooth = simplifyArc(complete, tolerance).slice(0, -1);
  return Array.from({ length: count }, (_, i) =>
    tooth.map(([x, y]) => rotate(x, y, (-i * TAU) / count)),
  ).flat();
}
export const spur = gearContour('spur');
export const ring = gearContour('ring');
export const foot = Array.from({ length: 180 }, (_, i) => {
  const a = (i * TAU) / 180;
  const r = 33.8 + 4.3 * (0.5 + 0.5 * Math.cos(6 * (a - 40 * DEG))) ** 3;
  return [r * Math.cos(a), r * Math.sin(a)];
});
export const caseBolts = regular(29.91, 6, 13 * DEG);
export const mountHoles = regular(35.3, 6, 40 * DEG);
export const pins = regular(18, 3, 20 * DEG);
export const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
export const moved = (points, x, y) => points.map(([px, py]) => [px + x, py + y]);

export function pathOf(points) {
  const p = new Path2D();
  points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  p.closePath();
  return p;
}

export function outline(ctx, points) {
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
}

export function phaseAt(degrees) {
  const a = degrees * DEG;
  return { sun: a, carrier: a / 4, planet: 10 * DEG - a / 2 };
}

// Actual section planes are orthographic, so witnesses never acquire a spurious
// perspective phase. The mesh lens travels with one planet's line of centres.
const gearPath = pathOf(spur),
  ringPath = pathOf(ring);
const brass = '#d1ad67',
  body = '#232826';
function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
}
function ringLine(ctx, r, color, width = 0.18) {
  circle(ctx, 0, 0, r);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function face(ctx, path, fill, stroke, width) {
  ctx.fillStyle = fill;
  ctx.fill(path);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke(path);
}
function hex(ctx, x, y, r, phase = 0) {
  const p = pathOf(moved(regular(r, 6, phase), x, y));
  face(ctx, p, '#202522', '#9fa39c', 0.11);
}
function shaftGlyph(ctx, a) {
  ctx.save();
  ctx.rotate(88 * DEG);
  ctx.fillStyle = '#b9b9a7';
  const zero = pathOf([
    [10.44, 0],
    [11.31, -0.52],
    [11.31, 0.52],
  ]);
  ctx.fill(zero);
  ctx.restore();
  ctx.save();
  ctx.rotate(a);
  face(ctx, gearPath, '#626963', '#c3c7bc', 0.22);
  circle(ctx, 0, 0, 6.84);
  ctx.fillStyle = '#414840';
  ctx.fill();
  ringLine(ctx, 6.7, '#92998e', 0.14);
  ringLine(ctx, 5.9, '#697166');
  circle(ctx, 0, 0, 3.75);
  ctx.fillStyle = '#9da29a';
  ctx.fill();
  ringLine(ctx, 3.72, '#d0d2c7', 0.17);
  hex(ctx, 0, 0, 1.42, Math.PI / 6);
  ctx.rotate(88 * DEG);
  face(
    ctx,
    pathOf([
      [1.5, -0.37],
      [3.28, -0.46],
      [3.48, 0],
      [3.28, 0.46],
      [1.5, 0.37],
    ]),
    brass,
    brass,
    0.11,
  );
  face(
    ctx,
    pathOf([
      [4.2, -0.46],
      [6.68, -0.46],
      [6.68, 0.46],
      [4.2, 0.46],
    ]),
    brass,
    brass,
    0.09,
  );
  ctx.restore();
}
// In the carrier frame, the ring and planet roll at the same pitch-line
// velocity. Conjugate flank contact advances along the 20? line of action
// by one base pitch for each passing tooth. Finite tooth tips bound the two
// ends of that path, so one or two highlighted pairs can carry the load.
const pressure = contours.pressureAngle * DEG;
const ringPitchRadius = 27 * contours.module,
  planetPitchRadius = 9 * contours.module;
const ringBase = ringPitchRadius * Math.cos(pressure);
const planetBase = planetPitchRadius * Math.cos(pressure);
const ringTip = ringPitchRadius - contours.ringAddendum * contours.module;
const planetTip = planetPitchRadius + contours.module;
const entry = Math.sqrt(ringTip ** 2 - ringBase ** 2) - ringPitchRadius * Math.sin(pressure);
const exit = Math.sqrt(planetTip ** 2 - planetBase ** 2) - planetPitchRadius * Math.sin(pressure);
const ringTooth = TAU / 54,
  halfSpace = (Math.PI / 2 + contours.ringBacklash * Math.tan(pressure)) / 54;
function contactWitnesses(ctx, ringAngle, small) {
  const point = (s) => [ringPitchRadius + s * Math.sin(pressure), s * Math.cos(pressure)];
  const cycle = (((ringAngle + halfSpace) % ringTooth) + ringTooth) % ringTooth;
  ctx.strokeStyle = '#a9a78f';
  ctx.lineWidth = small ? 0.12 : 0.085;
  ctx.setLineDash([0.28, 0.32]);
  ctx.beginPath();
  ctx.moveTo(...point(entry));
  ctx.lineTo(...point(exit));
  ctx.stroke();
  ctx.setLineDash([]);
  for (let k = -2; k <= 1; k++) {
    const s = ringBase * (cycle + k * ringTooth);
    if (s < entry || s > exit) continue;
    const strength = Math.min(1, (s - entry) / 0.31, (exit - s) / 0.31);
    const [x, y] = point(s);
    ctx.globalAlpha = 0.3 + 0.7 * strength;
    ctx.strokeStyle = '#f1d393';
    ctx.lineWidth = small ? 0.28 : 0.17;
    ctx.beginPath();
    ctx.moveTo(...point(s - 0.42));
    ctx.lineTo(...point(s + 0.42));
    ctx.stroke();
    circle(ctx, x, y, small ? 0.26 : 0.2);
    ctx.fillStyle = '#ffdea0';
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function meshGlyph(ctx, p, small) {
  const a = 20 * DEG + p.carrier,
    rimAngle = (180 / 54) * DEG - a,
    pinionAngle = p.planet - a;
  ctx.save();
  circle(ctx, 0, 0, 10.52);
  ctx.clip();
  ctx.scale(small ? 1.95 : 1.53, small ? 1.95 : 1.53);
  ctx.rotate(-0.32);
  ctx.translate(-27, 0);
  ctx.save();
  ctx.rotate(rimAngle);
  const annulus = new Path2D();
  annulus.arc(0, 0, 34, 0, TAU);
  annulus.addPath(ringPath);
  ctx.fillStyle = '#92988e';
  ctx.fill(annulus, 'evenodd');
  ctx.strokeStyle = '#e0e2d7';
  ctx.lineWidth = small ? 0.28 : 0.2;
  ctx.stroke(ringPath);
  if (!small) {
    ctx.save();
    ctx.clip(annulus, 'evenodd');
    ctx.strokeStyle = '#687168';
    ctx.lineWidth = 0.1;
    for (let i = -52; i < 54; i += 1.36) {
      ctx.beginPath();
      ctx.moveTo(i, -38);
      ctx.lineTo(i + 43, 38);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(18, 0);
  ctx.rotate(pinionAngle);
  face(ctx, gearPath, '#323b37', '#c1c8bb', small ? 0.3 : 0.21);
  ringLine(ctx, 7.12, '#7b857a', 0.15);
  ctx.restore();
  contactWitnesses(ctx, rimAngle, small);
  ctx.restore();
}
function carrierGlyph(ctx, a, small) {
  ringLine(ctx, 9.94, '#535b55', 0.13);
  // Fixed index plate. A quarter turn of the carrier carries its witness
  // from the first engraved cut to the second. The scale never turns.
  ctx.strokeStyle = '#a8afa1';
  ctx.lineWidth = small ? 0.32 : 0.17;
  ctx.beginPath();
  ctx.arc(0, 0, 10.01, 20 * DEG, 110 * DEG);
  ctx.stroke();
  for (let i = 0; i <= 3; i++) {
    ctx.save();
    ctx.rotate((20 + i * 30) * DEG);
    ctx.beginPath();
    ctx.moveTo(i === 0 || i === 3 ? 8.8 : 9.55, 0);
    ctx.lineTo(10.39, 0);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.scale(0.465, 0.465);
  ctx.rotate(a);
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((20 + 120 * i) * DEG);
    const arm = pathOf([
      [1, -2.8],
      [16, -1.8],
      [18, -2.7],
      [18, 2.7],
      [16, 1.8],
      [1, 2.8],
    ]);
    face(ctx, arm, '#717b71', '#bdc4b8', 0.24);
    circle(ctx, 18, 0, 3.88);
    ctx.fillStyle = '#869087';
    ctx.fill();
    ctx.strokeStyle = '#c1c6bc';
    ctx.stroke();
    circle(ctx, 18, 0, 2.48);
    ctx.fillStyle = '#b3b9ad';
    ctx.fill();
    hex(ctx, 18, 0, 1.02);
    ctx.strokeStyle = '#2e382e';
    ctx.lineWidth = 0.88;
    ctx.beginPath();
    ctx.moveTo(7.7, 0);
    ctx.lineTo(13.9, 0);
    ctx.stroke();
    if (!i) {
      ctx.strokeStyle = brass;
      ctx.lineWidth = 1.28;
      ctx.beginPath();
      ctx.moveTo(5.9, -1.4);
      ctx.lineTo(13.6, -1.03);
      ctx.stroke();
    }
    ctx.restore();
  }
  circle(ctx, 0, 0, 5.91);
  ctx.fillStyle = '#8a9387';
  ctx.fill();
  ctx.strokeStyle = '#cbd1c5';
  ctx.lineWidth = 0.24;
  ctx.stroke();
  circle(ctx, 0, 0, 4.22);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = '#b0b9ab';
  ctx.stroke();
  ctx.restore();
}
function section(ctx, i, p, small) {
  const y = [94, 250, 406][i],
    x = small ? 732 : 744;
  const radius = 47;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#545a55';
  ctx.lineWidth = 0.8;
  ctx.setLineDash([1.3, 3.4]);
  circle(ctx, 0, 0, radius + 6);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let k = 0; k < 4; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(radius + 3, 0);
    ctx.lineTo(radius + 9.5, 0);
    ctx.stroke();
    ctx.restore();
  }
  ctx.scale(radius / 10.6, -radius / 10.6);
  if (i === 0) shaftGlyph(ctx, p.sun);
  else if (i === 1) meshGlyph(ctx, p, small);
  else carrierGlyph(ctx, p.carrier, small);
  ctx.restore();
  const label = ['Input', 'Mesh', 'Output'][i],
    desc = ['18T SUN', '54T RING', 'CARRIER'][i];
  ctx.textBaseline = 'middle';
  ctx.font = small ? '31px Arial, sans-serif' : '23px Arial, sans-serif';
  ctx.fillStyle = '#c5c8be';
  ctx.fillText(label, small ? 805 : 819, y + (small ? 0 : -8));
  if (!small) {
    ctx.font = '13px ui-monospace, Consolas, monospace';
    ctx.fillStyle = '#91988d';
    ctx.fillText(desc, 820, y + 16);
  }
}

export function drawPlate(ctx, degrees, small) {
  const gradient = ctx.createRadialGradient(259, 117, 20, 420, 241, 806);
  gradient.addColorStop(0, '#2d302e');
  gradient.addColorStop(0.58, '#1c201e');
  gradient.addColorStop(1, '#171b19');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  // Cast-shape grounding is deliberately quieter than the metal.
  const floor = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  floor.addColorStop(0, 'rgba(4,7,6,.65)');
  floor.addColorStop(0.55, 'rgba(4,7,6,.28)');
  floor.addColorStop(1, 'rgba(4,7,6,0)');
  ctx.save();
  ctx.translate(CX, CY);
  ctx.rotate(roll);
  ctx.translate(320 - CX, 400 - CY);
  ctx.scale(250, 52);
  ctx.fillStyle = floor;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  ctx.strokeStyle = '#414741';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(640, 38);
  ctx.lineTo(640, 462);
  ctx.stroke();
  const p = phaseAt(degrees);
  for (let i = 0; i < 3; i++) section(ctx, i, p, small);
}
