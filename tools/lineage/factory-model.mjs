// Millimetre-like workshop units. X follows the production line, Y is up
// and the front of each machine faces +Z. Three.js is used only at build time.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
const require = createRequire(new URL('../../hero/package.json', import.meta.url));
const T = require('three');
const TAU = Math.PI * 2;
const { RoundedBoxGeometry } = await import(
  new URL(
    '../../hero/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js',
    import.meta.url,
  )
);
let station = 0,
  movement = 0;
const paint = {
  iron: 0,
  cast: 1,
  pewter: 2,
  alloy: 3,
  bright: 4,
  dark: 5,
  clay: 6,
  brass: 7,
  hot: 8,
  band: 9,
};
const vertices = [],
  normals = [],
  faces = [],
  finishes = [],
  members = [];

function part(geo, x, y, z, mat, rotation = [0, 0, 0]) {
  const pos = geo.attributes.position,
    normal = geo.attributes.normal;
  const q = new T.Quaternion().setFromEuler(new T.Euler(...rotation));
  const p = new T.Vector3(),
    n = new T.Vector3(),
    start = vertices.length / 3;
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyQuaternion(q);
    n.fromBufferAttribute(normal, i).applyQuaternion(q);
    vertices.push(p.x + x, p.y + y, p.z + z);
    normals.push(n.x, n.y, n.z);
    finishes.push(paint[mat]);
    members.push(station, movement);
  }
  const ix = geo.index?.array ?? Array.from({ length: pos.count }, (_, i) => i);
  for (const i of ix) faces.push(start + i);
}
function box(x, y, z, w, h, d, m = 'cast', r = 0, rot) {
  const geom = r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d);
  part(geom, x, y, z, m, rot);
}
function cyl(x, y, z, r, h, axis = 'y', m = 'iron', r2 = r, segments = 24) {
  part(
    new T.CylinderGeometry(r2, r, h, segments),
    x,
    y,
    z,
    m,
    axis === 'z' ? [Math.PI / 2, 0, 0] : axis === 'x' ? [0, 0, -Math.PI / 2] : [0, 0, 0],
  );
}
function rod(a, b, r, mat = 'iron') {
  const u = new T.Vector3(...a),
    v = new T.Vector3(...b),
    delta = v.clone().sub(u);
  const geom = new T.CylinderGeometry(r, r, delta.length(), 8);
  geom.applyQuaternion(
    new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()),
  );
  const mid = u.add(v).multiplyScalar(0.5);
  part(geom, mid.x, mid.y, mid.z, mat);
}
function tor(x, y, z, r, t, m = 'cast') {
  part(new T.TorusGeometry(r, t, 6, 46), x, y, z, m);
}
function prism(shape, x, y, z, depth, m, bevel = 0) {
  const geo = new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: !!bevel,
    bevelSegments: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    steps: 1,
    curveSegments: 12,
  });
  part(geo, x, y, z, m);
}
function polygon(points) {
  const s = new T.Shape();
  s.moveTo(...points[0]);
  for (const p of points.slice(1)) s.lineTo(...p);
  s.closePath();
  return s;
}
function tread(x, y, z, l, h, d, mat) {
  const s = new T.Shape(),
    r = h / 2;
  s.moveTo(-l / 2 + r, -r);
  s.lineTo(l / 2 - r, -r);
  s.absarc(l / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-l / 2 + r, r);
  s.absarc(-l / 2 + r, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  s.closePath();
  prism(s, x, y, z, d, mat, 0.06);
}
function rockerRoller(x, y, z, r, width, mat = 'alloy') {
  cyl(x, y, z, r, width, 'z', mat);
  cyl(x, y, z + width / 2 + 0.12, r * 0.47, 0.28, 'z', 'iron');
}
function support(x, z, w = 1.1, h = 2.1) {
  box(x, 0.18, z, w + 1, 0.35, 1.55, 'iron', 0.07);
  box(x, h / 2, z, w, h, 0.77, 'cast', 0.07);
}
function table(from, to, z = 0, height = 2.05, width = 3.05) {
  const len = to - from,
    mid = (to + from) / 2;
  for (const side of [-1, 1]) {
    const dz = z + side * (width / 2 + 0.16);
    box(mid, height - 0.51, dz, len, 0.64, 0.25, 'iron', 0.05);
    for (const x of [from + 0.7, to - 0.7]) support(x, dz, 0.44, height - 0.4);
  }
  const count = Math.ceil(len / 1.04);
  for (let i = 0; i < count; i++)
    cyl(from + ((i + 0.5) * len) / count, height - 0.29, z, 0.29, width, 'z', 'pewter', 0.29, 12);
}
function stationAt(id, build) {
  station = id;
  movement = 0;
  build();
}
function moving(id, build) {
  movement = id;
  build();
  movement = 0;
}
function mine() {
  // Successive cuts widen toward the surface, leaving a recessed pit floor
  // and a crescent ramp through the benches at the front left.
  for (let level = 0; level < 4; level++) {
    const n = 40,
      outline = [];
    for (let i = 0; i < n; i++) {
      const angle = (i * 2 * Math.PI) / n,
        wobble = 1 + 0.059 * Math.sin(5 * angle) + 0.043 * Math.cos(3 * angle);
      outline.push([
        Math.cos(angle) * (7.25 - 0.13 * level) * wobble,
        Math.sin(angle) * (4.05 - 0.07 * level) * wobble,
      ]);
    }
    const ground = polygon(outline);
    if (level > 0) {
      const hole = new T.Path();
      for (let i = 0; i <= n; i++) {
        const a = (-i * TAU) / n,
          r = 1 + 0.038 * Math.cos(3 * a),
          ramp = Math.cos(a + 0.42) > 0.68 ? 0.63 : 1;
        const x = -0.45 + (2.48 + level * 0.72) * Math.cos(a) * r * ramp,
          z = -0.36 + (1.14 + level * 0.41) * Math.sin(a) * r;
        if (i === 0) hole.moveTo(x, z);
        else hole.lineTo(x, z);
      }
      hole.closePath();
      ground.holes.push(hole);
    }
    const geometry = new T.ExtrudeGeometry(ground, { depth: 0.62, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    part(geometry, -0.3, level * 0.58, 0, level % 2 ? 'clay' : 'cast');
  }
  for (const z of [-2.4, -0.7]) {
    tread(3.45, 2.83, z, 3.7, 0.83, 0.56, 'dark');
    for (const x of [2.27, 3.44, 4.61]) cyl(x, 2.82, z + 0.57, 0.3, 0.11, 'z', 'cast', 0.3, 12);
  }
  cyl(3.4, 3.31, -1.15, 1.21, 0.39, 'y', 'iron');
  box(3.53, 3.88, -1.15, 3.48, 1.03, 1.82, 'pewter', 0.3);
  box(2.98, 4.64, -0.75, 1.36, 1.34, 1.02, 'cast', 0.17);
  box(2.79, 4.75, -0.22, 0.86, 0.74, 0.06, 'dark');
  for (const z of [-1.78, -1.28]) {
    rod([2.76, 4.02, z], [0.2, 6.24, z], 0.28, 'pewter');
    rod([0.2, 6.24, z], [-1.84, 2.35, z], 0.24, 'pewter');
    rod([2.85, 4.2, z], [0.83, 6.07, z], 0.11, 'bright');
    cyl(0.2, 6.24, z, 0.39, 0.33, 'z', 'iron');
  }
  prism(
    polygon([
      [-0.74, 0.62],
      [0.28, 0.39],
      [0.6, -0.49],
      [-0.3, -0.56],
      [-0.77, -0.13],
    ]),
    -1.84,
    1.98,
    -1.96,
    1.43,
    'iron',
    0.05,
  );
}
function refinery() {
  box(0, 0.23, 0, 12.3, 0.46, 7.55, 'iron', 0.17);
  for (const [x, z, r, h] of [
    [-2.9, 0.65, 1.92, 5.1],
    [1.1, -1.52, 1.7, 6.3],
    [3.67, 1, 1.38, 6.9],
  ]) {
    cyl(x, h / 2 + 0.37, z, r, h, 'y', 'pewter');
    const profile = [0, 0.26, 0.57, 0.79, 0.93, 1].map(
      (a) => new T.Vector2(r * Math.cos((a * Math.PI) / 2), 0.63 * Math.sin((a * Math.PI) / 2)),
    );
    part(new T.LatheGeometry(profile, 32), x, h + 0.37, z, 'alloy');
    cyl(x, h + 0.84, z, r * 0.26, 0.37, 'y', 'iron');
    for (const level of [1.15, h - 0.15]) cyl(x, level, z, r + 0.05, 0.18, 'y', 'alloy');
  }
  for (const z of [-1, 1]) {
    rod([-4, 1.1, z + 2.1], [2.9, 1.1, z + 2.1], 0.24, 'alloy');
    rod([2.9, 1.1, z + 2.1], [2.9, 2.1, z + 2.1], 0.24, 'pewter');
  }
  rod([-2.95, 5.58, 0.6], [-2.95, 6.6, 0.6], 0.15, 'alloy');
  rod([-2.95, 6.6, 0.6], [0.9, 6.6, 0.6], 0.15, 'alloy');
  for (const x of [3.35, 3.85]) rod([x, 0.63, 2.46], [x, 7.34, 2.46], 0.075, 'bright');
  for (let i = 0; i < 8; i++)
    rod([3.35, 1.04 + 0.76 * i, 2.46], [3.85, 1.04 + 0.76 * i, 2.46], 0.062, 'pewter');
  box(-0.1, 2.98, 3.35, 10.3, 0.34, 1, 'iron', 0.07);
  for (const x of [-4.9, -2.6, 0.15, 2.9, 4.7])
    rod([x, 3.06, 3.73], [x, 3.87, 3.73], 0.065, 'alloy');
  rod([-4.9, 3.87, 3.73], [4.7, 3.87, 3.73], 0.07, 'alloy');
}
function smelter() {
  box(0, 0.49, 0, 12.3, 0.98, 6.65, 'iron', 0.28);
  box(0, 1.52, 0.04, 10.7, 1.75, 4.9, 'cast', 0.41);
  box(0, 2.42, 0, 9.75, 0.16, 3.97, 'dark', 0.25);
  for (const x of [-4.6, 4.6]) {
    box(x, 3.8, -1.8, 0.55, 6, 1, 'pewter', 0.12);
    box(x, 3.42, 1.9, 0.48, 4.6, 0.8, 'cast', 0.1);
  }
  box(0, 7.05, -1.48, 10.4, 0.88, 1.64, 'alloy', 0.14);
  box(-0.12, 6.15, -1.54, 9.59, 0.34, 1.05, 'iron', 0.06);
  for (const x of [-3.5, -1.2, 1.2, 3.5]) {
    box(x, 4.95, -0.59, 0.47, 3.05, 0.58, 'alloy', 0.05);
    box(x, 3.29, -0.38, 1.65, 1.19, 2.25, 'dark', 0.15);
  }
  for (const x of [-4.1, 4.1]) {
    cyl(x, 5.05, -2.27, 0.26, 2.65, 'y', 'pewter');
    cyl(x, 3.88, -2.27, 0.43, 0.46, 'y', 'iron');
  }
  for (const x of [-3.6, -1.21, 1.21, 3.6]) box(x, 2.32, 1.87, 0.77, 0.19, 0.62, 'brass', 0.06);
  for (let i = 0; i < 3; i++) box(-3.1 + i * 2.5, 0.84, 2.46, 2.01, 0.48, 0.96, 'alloy', 0.12);
}
function sorter() {
  table(-7.15, 6.7, 0, 2.4, 3.25);
  box(-0.65, 2.17, 0, 8.8, 0.52, 3.28, 'dark', 0.16);
  for (const z of [-2.05, 2.05]) {
    box(1.47, 4.02, z, 0.96, 3.7, 0.57, 'pewter', 0.12);
    box(1.47, 2.33, z, 1.58, 0.48, 1.06, 'iron', 0.09);
  }
  box(1.48, 6.03, 0, 2.67, 1.34, 4.9, 'alloy', 0.27);
  box(1.49, 6.02, 2.48, 1.94, 0.77, 0.12, 'iron', 0.16);
  for (const x of [1.03, 1.61, 2.0]) cyl(x, 6.02, 2.57, 0.095, 0.07, 'z', 'alloy');
  rod([1.31, 5.46, -1.92], [0.09, 4.35, -1.92], 0.19, 'cast');
  box(-3.41, 3.18, -1.6, 2.1, 0.21, 0.73, 'alloy', 0.045);
  box(1.54, 5.38, 0, 1.5, 0.42, 3.02, 'iron', 0.11);
  cyl(1.57, 5.05, 0, 0.54, 0.48, 'y', 'dark');
  cyl(1.57, 4.78, 0, 0.31, 0.12, 'y', 'brass');
  box(-3.28, 2.65, -1.48, 1.5, 0.7, 0.55, 'cast', 0.1);
  for (let i = 0; i < 4; i++) cyl(-3.84 + i * 0.38, 2.67, -1.08, 0.103, 0.32, 'z', 'bright');
  // Pneumatic eject bin and opposite receiving chute.
  const hopper = polygon([
    [-1.39, 0.66],
    [1.39, 0.66],
    [0.73, -0.86],
    [-0.7, -0.86],
  ]);
  prism(hopper, -3.4, 1.16, 2.03, 1.7, 'cast', 0.07);
  box(-3.4, 1.88, 2.89, 2.91, 0.16, 1.86, 'alloy', 0.03);
  box(-3.4, 1.99, 2.89, 2.5, 0.1, 1.49, 'dark', 0.05);
}
function furnace() {
  box(-0.13, 0.34, 0, 11.8, 0.69, 6.55, 'iron', 0.18);
  // Both the charging end and a section of the near wall are open. A blank
  // remains visible on the hearth as it crosses the physical door jamb.
  box(0.59, 2.75, -2.23, 7.24, 4.79, 0.62, 'cast', 0.19);
  box(0.52, 3.12, -1.86, 6.41, 2.85, 0.15, 'dark', 0.09);
  box(-2.84, 2.69, -0.32, 0.52, 4.7, 4.33, 'cast', 0.17);
  box(0.57, 1.01, -0.15, 7.33, 0.96, 4.68, 'cast', 0.21);
  box(0.45, 1.62, -0.12, 6.73, 0.39, 3.92, 'dark', 0.15);
  box(-0.84, 1.86, -0.08, 3.89, 0.17, 3.06, 'brass', 0.11);
  const jamb = polygon([
    [-3.52, 0],
    [-2.77, 0],
    [-2.77, 1.87],
    [-2.15, 2.53],
    [2.15, 2.53],
    [2.72, 1.87],
    [2.72, 0],
    [3.52, 0],
    [3.52, 3.26],
    [-3.52, 3.26],
  ]);
  prism(jamb, 0.59, 1.7, 1.8, 0.55, 'pewter', 0.12);
  box(0.69, 5.26, -0.23, 7.51, 0.58, 4.99, 'pewter', 0.28);
  const crown = polygon([
    [-3.48, 0],
    [-2.81, 0.64],
    [1.69, 1.07],
    [3.48, 0],
  ]);
  prism(crown, 0.63, 5.52, -2.41, 4.36, 'cast', 0.1);
  rod([-2.91, 4.99, 2.52], [4.01, 4.99, 2.52], 0.15, 'alloy');
  for (const x of [-2.51, 3.63]) box(x, 3.04, 2.53, 0.22, 2.65, 0.22, 'iron', 0.045);
  // An open charge aperture on the right and a tap spout on the left.
  for (const z of [-1.57, 1.52]) box(4.16, 3.12, z, 0.47, 2.85, 0.42, 'iron', 0.08);
  box(4.09, 1.99, -0.02, 0.84, 0.23, 2.99, 'hot', 0.045);
  cyl(-0.73, 7.3, -1.15, 0.78, 3.65, 'y', 'iron', 0.61);
  cyl(-0.73, 9.13, -1.15, 0.79, 0.33, 'y', 'alloy');
  for (const y of [6.39, 7.97]) cyl(-0.73, y, -1.15, 0.8, 0.14, 'y', 'pewter');
  box(-3.54, 2.3, -0.02, 1.18, 0.52, 1.41, 'dark', 0.1);
  box(-4.06, 2.01, -0.02, 1.74, 0.21, 0.75, 'hot', 0.05, [0, 0, 0.15]);
  box(-5.16, 1.6, -0.02, 1.55, 0.65, 2.51, 'pewter', 0.09);
  box(-5.2, 1.96, -0.02, 1.15, 0.11, 1.67, 'brass', 0.05);
}
function mill() {
  table(-7.3, 7.3, 0, 2.13, 3.15);
  // Sectioned back and front stand housings leave the roll nip legible.
  for (const z of [-2.18, 2.18]) {
    for (const x of [-2.72, 2.72]) {
      box(x, 0.35, z, 1.85, 0.7, 1.79, 'iron', 0.15);
      box(x, 3.95, z, 1.1, 7.2, 1.02, 'cast', 0.2);
      box(x, 3.98, z, 1.53, 0.72, 1.26, 'pewter', 0.11);
    }
    box(0, 7.45, z, 6.6, 1.17, 1.42, 'alloy', 0.22);
    for (const x of [-1.53, 1.53]) {
      cyl(x, 8.2, z, 0.4, 0.64, 'y', 'iron');
      cyl(x, 8.55, z, 0.55, 0.21, 'y', 'pewter');
    }
  }
  for (const [y, r] of [
    [4.74, 1.14],
    [3.0, 0.59],
    [1.86, 0.52],
    [0.6, 0.74],
  ]) {
    rockerRoller(0, y, 0, r, 4.84);
    cyl(0, y, 2.81, r * 0.39, 0.69, 'z', 'alloy');
  }
  cyl(2.06, 2.75, -3.33, 1.12, 2.3, 'z', 'iron');
  for (let i = 0; i < 6; i++) cyl(2.06, 2.75, -4.31 + i * 0.32, 1.16, 0.08, 'z', 'cast');
}
function coiler() {
  table(3.3, 6.9, 0, 1.24, 3.15);
  box(-0.2, 0.32, -0.1, 10.35, 0.65, 6.52, 'iron', 0.18);
  const cheek = polygon([
    [-2.57, -1.28],
    [2.63, -1.28],
    [2.08, -0.67],
    [0.72, 1.15],
    [-0.64, 1.15],
    [-1.95, -0.64],
  ]);
  prism(cheek, -0.52, 1.88, -2.53, 0.92, 'cast', 0.15);
  for (const x of [-2.45, 1.8]) rockerRoller(x, 1.57, -0.08, 0.74, 4.82, 'pewter');
  cyl(-0.38, 4.04, -2.89, 1.79, 2.65, 'z', 'iron');
  cyl(-0.38, 4.04, -1.65, 1.31, 0.56, 'z', 'pewter');
  // A wound roll with a real bore. Give the open end one continuous spiral.
  moving(8, () => {
    const outer = 3.13,
      bore = 1.16,
      len = 3.38,
      t = [];
    const p = [
      new T.Vector2(bore, -len / 2),
      new T.Vector2(outer - 0.08, -len / 2),
      new T.Vector2(outer, -len / 2 + 0.1),
      new T.Vector2(outer, len / 2 - 0.1),
      new T.Vector2(outer - 0.08, len / 2),
      new T.Vector2(bore, len / 2),
      new T.Vector2(bore - 0.05, len / 2 - 0.09),
      new T.Vector2(bore - 0.05, -len / 2 + 0.08),
      new T.Vector2(bore, -len / 2),
    ];
    const geo = new T.LatheGeometry(p, 72);
    geo.rotateX(Math.PI / 2);
    part(geo, -0.38, 4.04, 0, 'alloy');
    for (let i = 0; i <= 152; i++) {
      const a = (i / 152) * 9 * Math.PI,
        rr = bore + 0.03 + ((outer - bore - 0.14) * i) / 152;
      t.push(new T.Vector3(-0.38 + Math.cos(a) * rr, 4.04 + Math.sin(a) * rr, len / 2 + 0.005));
    }
    part(new T.TubeGeometry(new T.CatmullRomCurve3(t), 154, 0.048, 4, false), 0, 0, 0, 'cast');
    for (const a of [0.7, 2.8, 4.9]) {
      const x = -0.38 + Math.cos(a) * 3.128,
        y = 4.04 + Math.sin(a) * 3.128;
      box(x, y, 0, 0.075, 0.13, 3.11, 'pewter', 0.015, [0, 0, a]);
    }
  });
  cyl(-0.38, 4.04, 0.1, 0.55, 3.82, 'z', 'iron');
}
stationAt(0, mine);
stationAt(1, refinery);
stationAt(2, smelter);
stationAt(3, sorter);
stationAt(4, furnace);
stationAt(5, mill);
stationAt(6, coiler);

// Utilities between neighbouring stations share their working elevations.
stationAt(3, () => {
  table(-12.4, -7.1, 0, 2.36, 3.25);
  for (const group of [1, 2])
    moving(group, () => {
      const s = polygon([
        [-2.14, -1.34],
        [0.48, -1.34],
        [0.85, -0.73],
        [2.1, -0.69],
        [1.85, 1.27],
        [-0.39, 1.39],
        [-0.79, 0.99],
        [-2.09, 0.97],
      ]);
      const die = new T.Path();
      die.absellipse(-0.24, 0, 0.77, 0.57, 0, Math.PI * 2, true);
      s.holes.push(die);
      const g = new T.ExtrudeGeometry(s, {
        depth: 0.13,
        bevelEnabled: true,
        bevelSize: 0.045,
        bevelThickness: 0.028,
        bevelSegments: 1,
        curveSegments: 10,
      });
      g.rotateX(-Math.PI / 2);
      part(g, 0, 2.51, 0, group === 1 ? 'bright' : 'alloy');
    });
  moving(3, () => box(1.55, 2.69, 0, 0.16, 0.07, 2.87, 'hot', 0.02));
});
stationAt(4, () => {
  table(-10.91, -5.5, 0, 1.94, 3.15);
  for (const group of [4, 5])
    moving(group, () => box(0, 2.21, 0, 4.47, 0.54, 2.82, 'bright', 0.095));
  moving(6, () => {
    box(4.53, 3.17, 0.02, 0.24, 1.28, 2.88, 'pewter', 0.1);
    for (const dz of [-0.76, 0.76]) box(4.67, 3.17, dz, 0.09, 0.96, 0.12, 'cast');
  });
});
stationAt(5, () => {
  const top = (x) => 2.43 + x * 0.088;
  const x0 = -17.08,
    x1 = 0.08;
  box((x0 + x1) / 2, top((x0 + x1) / 2), 0, x1 - x0, 0.13, 2.93, 'alloy', 0, [0, 0, 0.0878]);
  for (const i of [7, 9])
    moving(i, () => {
      box(0, 0, 0, 0.52, 0.034, 2.89, 'bright', 0, [0, 0, 0.0878]);
      box(0.47, 0.028, -0.36, 0.15, 0.037, 2.16, 'pewter', 0, [0, 0, 0.0878]);
    });
  for (const [g, y, r] of [
    [10, 3, 0.59],
    [11, 1.86, 0.52],
    [12, 4.74, 1.14],
  ]) {
    moving(g, () => box(r * 0.22, y, 2.92, r * 0.37, 0.106, 0.073, 'bright', 0.02));
  }
});
// The Brazilian chain terminates at the smelter's stack of local ingots.
// Its slurry and alumina lines do not cross to the lower French sheet line.
stationAt(0, () => {
  for (const z of [-0.36, 0.36]) {
    rod([-6.8, 0.93, z], [-13.4, 0.93, z], 0.143, 'cast');
    for (const x of [-8.55, -12.3]) box(x, 0.49, z, 0.45, 0.73, 0.83, 'iron', 0.06);
  }
});
stationAt(1, () => {
  rod([-5.5, 1.6, 0], [-12.45, 2.1, 0], 0.22, 'pewter');
  for (const x of [-7.2, -11.3]) {
    rod([x, 0.1, 0], [x, 1.8, 0], 0.14, 'iron');
    box(x, 0.21, 0, 0.63, 0.42, 0.7, 'cast');
  }
});

// Weld by position, normal, material and articulated group. The entire field
// streams as a single compact little-endian mesh.
const verts = [],
  indices = [],
  lookup = new Map();
for (const i of faces) {
  const row = [
    ...vertices.slice(i * 3, i * 3 + 3).map((v) => Math.round(v * 512)),
    ...normals.slice(i * 3, i * 3 + 3).map((v) => Math.round(v * 127)),
    finishes[i],
    members[i * 2],
    members[i * 2 + 1],
  ];
  const key = row.join(',');
  if (!lookup.has(key)) {
    lookup.set(key, verts.length);
    verts.push(row);
  }
  indices.push(lookup.get(key));
}
if (verts.length > 65535) throw Error('Factory mesh exceeds 16-bit indices');
const bytes = Buffer.alloc(8 + verts.length * 12 + indices.length * 2);
bytes.writeUInt32LE(verts.length, 0);
bytes.writeUInt32LE(indices.length, 4);
// Split the quantized streams into byte planes. Adjacent mesh vertices
// and triangle indices have short deltas that gzip can encode efficiently.
for (let k = 0; k < 3; k++) {
  const at = 8 + 2 * k * verts.length;
  let prev = 0;
  for (let i = 0; i < verts.length; i++) {
    const value = verts[i][k],
      delta = value - prev;
    prev = value;
    bytes[at + i] = delta & 255;
    bytes[at + verts.length + i] = (delta >> 8) & 255;
  }
}
for (let k = 3; k < 9; k++) {
  const at = 8 + (3 + k) * verts.length;
  for (let i = 0; i < verts.length; i++) bytes[at + i] = verts[i][k] & 255;
}
const at = 8 + verts.length * 12;
let prevIndex = 0;
indices.forEach((v, k) => {
  const delta = v - prevIndex;
  prevIndex = v;
  bytes[at + k] = delta & 255;
  bytes[at + indices.length + k] = (delta >> 8) & 255;
});
const packed = gzipSync(bytes, { level: 9 });
await writeFile(new URL('../../site/media/lineage/factory-mesh.gz', import.meta.url), packed);
console.log(
  verts.length,
  'vertices,',
  indices.length / 3,
  'triangles,',
  packed.length,
  'compressed bytes',
);
