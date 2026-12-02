// Small engraved machine parts, projected in a common axonometric camera.
// Slabs and vertical vessels use the MIT-licensed Anatomy solid generator.
import { iso, pathOf, slabOf, cylinder } from './iso.mjs';

export const camera = { origin: [0, 0], scale: 1, azimuth: 66, elevation: 22 };
export const project = (x, y, z) => iso([x, y, z], camera);
export const formatNumber = (value) => String(Number(value.toFixed(2)));
export const pointString = ([x, y]) => `${formatNumber(x)} ${formatNumber(y)}`;
export const path = (d, css = 'line', extra = '') => `<path class="${css}" d="${d}" ${extra}/>`;
export const line = (points, css = 'line', extra = '') =>
  path(pathOf(points.map((v) => project(...v))), css, extra);
export const face = (points, css = 'paper', extra = '') =>
  path(
    pathOf(
      points.map((v) => project(...v)),
      true,
    ),
    css,
    extra,
  );
export const group = (contents, attrs = '') => `<g ${attrs}>${contents}</g>`;
export const place = (art, x, y, scale = 1, cls = '', attrs = '') =>
  group(
    art,
    `class="${cls}" transform="translate(${formatNumber(x)} ${formatNumber(y)}) scale(${formatNumber(scale)})" ${attrs}`,
  );
export const sequence = (count, func) => Array.from({ length: count }, (_, i) => func(i)).join('');
export const printEscape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function solidDrawing(geometry, finish) {
  // Use only its visible outer boundary and two lit faces. Filled adjacent
  // shade contours are unstroked so they share metal convincingly at any DPI.
  const shades = geometry.shades.map((d, i) => (d ? path(d, `shade s${i}`) : '')).join('');
  return group(
    path(geometry.fill, 'base') +
      shades +
      path(geometry.top, 'top') +
      path(geometry.outline + geometry.crease, 'rim'),
    `class="${finish}"`,
  );
}
export function block(x, y, z, w, d, h, finish = 'metal', radius = 0) {
  return solidDrawing(slabOf({ x, y, w, d, r: radius }, z, h, camera, radius ? 2 : 1), finish);
}
export function tank(x, y, z, radius, h, finish = 'metal') {
  return solidDrawing(cylinder(x, y, radius, z, h, camera, 16), finish);
}

// A plane parallel to the machine's front elevation. Native SVG ellipses
// here stay exact even in enormous circulation drums and tiny shaft collars.
export function frontPlane(x, y, z) {
  const [a, b] = project(1, 0, 0),
    [c, d] = project(0, 0, -1);
  return `matrix(${[a, b, c, d, ...project(x, y, z)].map(formatNumber).join(' ')})`;
}
export function disc(x, y, z, r, cls = 'paper', inside = '') {
  return group(
    `<circle r="${formatNumber(r)}" class="${cls}"/>${inside}`,
    `transform="${frontPlane(x, y, z)}"`,
  );
}
const axisPoint = (x, y, z, r, theta) => [x + r * Math.cos(theta), y, z + r * Math.sin(theta)];
export function barrel(x, y, z, r, d, option = {}) {
  // The ring normal lies in XZ. The visible envelope between its two
  // projected ellipse copies is bounded by their common tangencies.
  const t0 =
    Math.atan2(
      Math.sin((camera.elevation * Math.PI) / 180),
      Math.cos((camera.azimuth * Math.PI) / 180) * Math.cos((camera.elevation * Math.PI) / 180),
    ) -
    Math.PI / 2;
  const t1 = t0 + Math.PI;
  const radial = (yy, t) => project(...axisPoint(x, yy, z, r, t));
  const contour = Array.from({ length: 15 }, (_, i) => t0 + ((t1 - t0) * i) / 14);
  const cover = path(
    pathOf(
      [...contour.map((t) => radial(y, t)), ...contour.toReversed().map((t) => radial(y + d, t))],
      true,
    ),
    'shell',
  );
  const panels = sequence(14, (i) => {
    const a = contour[i],
      b = contour[i + 1];
    return path(
      pathOf([radial(y, a), radial(y, b), radial(y + d, b), radial(y + d, a)], true),
      `band band${i}`,
    );
  });
  const limits = [t0, t1].map((a) => path(pathOf([radial(y, a), radial(y + d, a)]), 'rim')).join('');
  return group(
    disc(x, y, z, r, 'shell') +
      cover +
      panels +
      limits +
      disc(x, y + d, z, r, 'shell', option.face || ''),
    `class="${option.finish || 'drum'}"`,
  );
}
export function tube(points, width = 3, cls = '') {
  const d = pathOf(points.map((v) => project(...v)));
  return group(
    path(d, 'tube-dark', `stroke-width="${formatNumber(width + 1.1)}"`) +
      path(d, 'tube-light', `stroke-width="${formatNumber(width)}"`),
    `class="${cls}"`,
  );
}
export const circle = (r, c = 'rim', more = '') => `<circle r="${r}" class="${c}" ${more}/>`;
export const repeatCircle = (count, radius, dotSize, cls = 'ink') =>
  sequence(count, (i) => {
    const phi = (i * 2 * Math.PI) / count;
    return `<circle cx="${formatNumber(radius * Math.cos(phi))}" cy="${formatNumber(radius * Math.sin(phi))}" r="${dotSize}" class="${cls}"/>`;
  });
export function ladder(x, y, z, h, w = 4) {
  return (
    line(
      [
        [x, y, z],
        [x, y, z + h],
      ],
      'detail',
    ) +
    line(
      [
        [x + w, y, z],
        [x + w, y, z + h],
      ],
      'detail',
    ) +
    sequence(Math.floor(h / 3.5), (i) =>
      line(
        [
          [x, y, z + i * 3.5],
          [x + w, y, z + i * 3.5],
        ],
        'fine',
      ),
    )
  );
}
export function treads(x, y, z, w, d, pitch = 4) {
  return sequence(Math.floor(w / pitch), (i) =>
    line(
      [
        [x + i * pitch, y, z],
        [x + i * pitch, y + d, z],
      ],
      'hair',
    ),
  );
}
// Place a family of parallel engraved cuts inside any polygon (including a
// concave industrial section). Pair intersections on each cutting ray. The
// result is one path of real, resolution-independent pen strokes per face.
export function engraving(polygon, project, pitch = 2, slope = 0.72, cls = 'section-ink') {
  const length = Math.hypot(1, slope),
    u = [1 / length, slope / length],
    v = [-u[1], u[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const heights = polygon.map((point) => dot(point, v));
  const d = [];
  for (
    let ray = Math.floor(Math.min(...heights) / pitch) * pitch + 0.31;
    ray < Math.max(...heights);
    ray += pitch
  ) {
    const crossings = [];
    for (let i = 0; i < polygon.length; i++) {
      const j = (i + 1) % polygon.length,
        h0 = heights[i],
        h1 = heights[j];
      if ((h0 <= ray && ray < h1) || (h1 <= ray && ray < h0)) {
        const t = (ray - h0) / (h1 - h0);
        crossings.push(polygon[i].map((a, k) => a + (polygon[j][k] - a) * t));
      }
    }
    crossings.sort((a, b) => dot(a, u) - dot(b, u));
    for (let i = 0; i + 1 < crossings.length; i += 2)
      d.push(pathOf([project(crossings[i]), project(crossings[i + 1])]));
  }
  return path(d.join(''), cls);
}
export function section(front, y, finish = 'section-paper', pitch = 2, slope = 0.72) {
  const map = ([x, z]) => project(x, y, z);
  return path(pathOf(front.map(map), true), finish) + engraving(front, map, pitch, slope);
}
