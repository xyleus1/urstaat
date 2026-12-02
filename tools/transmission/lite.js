import {
  project,
  rotate,
  regular,
  moved,
  gearContour,
  ring,
  foot,
  pins,
  caseBolts,
  mountHoles,
  HEIGHT,
  SCALE,
  eye,
  DEG,
  TAU,
  phaseAt,
  pathOf,
} from './plate.js';

const simplifiedSpur = gearContour('spur', 0.12);
const detailedSpur = gearContour('spur', 0.044);
// Ground the section ink in the same axial outlines used by the STEP solids.
export function drawReducer(ctx, degrees, cache) {
  const p = phaseAt(degrees);
  const matrix = ctx.getTransform();
  const width = Math.ceil(640 * matrix.a),
    height = Math.ceil(HEIGHT * matrix.d);
  if (cache.width !== width || cache.height !== height) {
    cache.clear();
    cache.width = width;
    cache.height = height;
  }
  function cached(key, paint) {
    if (!cache.has(key)) {
      const layer = document.createElement('canvas');
      layer.width = width;
      layer.height = height;
      const screen = ctx;
      ctx = layer.getContext('2d', { willReadFrequently: true });
      ctx.setTransform(matrix.a, 0, 0, matrix.d, 0, 0);
      paint();
      ctx = screen;
      cache.set(key, layer);
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(cache.get(key), 0, 0);
    ctx.restore();
  }
  const rigid = (points, angle = 0, x = 0, y = 0) => {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    return points.map(([u, v]) => [c * u - s * v + x, s * u + c * v + y]);
  };
  function loopsPath(loops, z) {
    const path = new Path2D();
    for (const loop of loops) {
      loop.forEach(([x, y], i) => {
        const [u, v] = project(x, y, z);
        if (i) path.lineTo(u, v);
        else path.moveTo(u, v);
      });
      path.closePath();
    }
    return path;
  }
  const metals = {
    oxide: ['#222725', '#626863', '#303634', '#535a56'],
    cast: ['#2d3331', '#5b625f', '#3e4542', '#747a74'],
    steel: ['#666f6a', '#c3c8bb', '#89928a', '#dadccf'],
    cut: ['#8b938c', '#d3d4c7', '#a2aaa1', '#e4e3d3'],
    dark: ['#3a4240', '#85908b', '#5a655f', '#b2bbb0'],
    brass: ['#8e703d', '#e7c47a', '#bb995a', '#eed297'],
  };
  function face(loops, z, key, line = 0.55) {
    const m = metals[key];
    const path = loopsPath(loops, z);
    const g = ctx.createLinearGradient(128, 60, 552, 381);
    g.addColorStop(0, m[1]);
    g.addColorStop(0.31, m[2]);
    g.addColorStop(0.39, m[1]);
    g.addColorStop(0.63, m[2]);
    g.addColorStop(1, m[0]);
    ctx.fillStyle = g;
    ctx.fill(path, 'evenodd');
    if (line) {
      ctx.strokeStyle = m[3];
      ctx.lineWidth = line;
      ctx.stroke(path);
    }
    return path;
  }
  function marks(loops, z, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(loopsPath(loops, z));
  }
  function side(loop, z0, z1, key, hole = false) {
    const m = metals[key];
    if (loop.round) {
      const { r, cx, cy, n } = loop.round;
      const start = Math.atan2(eye[1], eye[0]) + (hole ? Math.PI : 0) - Math.PI / 2;
      const steps = Math.max(7, Math.ceil(n / 2)),
        bottom = [],
        top = [];
      for (let i = 0; i <= steps; i++) {
        const a = start + (Math.PI * i) / steps;
        const x = cx + r * Math.cos(a),
          y = cy + r * Math.sin(a);
        bottom.push(project(x, y, z0));
        top.push(project(x, y, z1));
      }
      const [u, v] = project(cx, cy, z0),
        rr = r * SCALE;
      const brushed = ctx.createLinearGradient(u - rr, v, u + rr, v);
      brushed.addColorStop(0, m[0]);
      brushed.addColorStop(0.19, m[2]);
      brushed.addColorStop(0.28, m[1]);
      brushed.addColorStop(0.47, m[2]);
      brushed.addColorStop(0.75, m[0]);
      brushed.addColorStop(1, m[2]);
      ctx.fillStyle = brushed;
      ctx.fill(pathOf(bottom.concat(top.reverse())));
      return;
    }
    const buckets = Array.from({ length: 6 }, () => new Path2D());
    const area = loop.reduce((a, [x, y], i) => {
      const [u, v] = loop[(i + 1) % loop.length];
      return a + x * v - y * u;
    }, 0);
    const sign = (area > 0 ? 1 : -1) * (hole ? -1 : 1);
    const used = new Set();
    for (let i = 0; i < loop.length; i++) {
      const [x, y] = loop[i],
        [u, v] = loop[(i + 1) % loop.length];
      const dx = u - x,
        dy = v - y,
        len = Math.hypot(dx, dy);
      if (!len) continue;
      const nx = (dy * sign) / len,
        ny = (-dx * sign) / len;
      if (nx * eye[0] + ny * eye[1] < -0.02) continue;
      const light = Math.max(
        0,
        Math.min(
          1,
          0.3 + 0.3 * (-nx * 0.81 - ny * 0.58) + 0.25 * Math.max(0, nx * 0.42 - ny * 0.9) ** 9,
        ),
      );
      const bin = Math.min(5, Math.floor(light * 6)),
        p = buckets[bin];
      used.add(bin);
      const a = project(x, y, z0),
        b = project(u, v, z0),
        c = project(u, v, z1),
        d = project(x, y, z1);
      p.moveTo(...a);
      p.lineTo(...b);
      p.lineTo(...c);
      p.lineTo(...d);
      p.closePath();
    }
    const lo = parseInt(m[0].slice(1), 16),
      hi = parseInt(m[1].slice(1), 16);
    for (const bin of used) {
      const k = (bin + 0.5) / 6;
      const channel = (s) => Math.round(((lo >> s) & 255) * (1 - k) + ((hi >> s) & 255) * k);
      ctx.fillStyle = `rgb(${channel(16)},${channel(8)},${channel(0)})`;
      ctx.fill(buckets[bin]);
    }
  }
  function solid(loops, z0, z1, key, line = 0.48) {
    loops.forEach((loop, i) => side(loop, z0, z1, key, i > 0));
    face(loops, z1, key, line);
  }
  const circle = (r, x = 0, y = 0, cap = 96) => {
    // The projected chord deviates by less than a quarter of a device pixel.
    const n = Math.min(
      cap,
      Math.max(12, Math.ceil(Math.PI * Math.sqrt((r * SCALE * matrix.a) / 0.4))),
    );
    const loop = moved(regular(r, n), x, y);
    loop.round = { r, cx: x, cy: y, n };
    return loop;
  };
  const withHoles = (outline, holes, r) => [outline, ...holes.map(([x, y]) => circle(r, x, y, 20))];
  const rings = (ro, ri, x = 0, y = 0) => [circle(ro, x, y), circle(ri, x, y)];
  // Extract a true radial service section from each axial profile. Both cut
  // faces remain solid and have their own thickness, even in the Canvas path.
  const sectionStart = -86 * DEG,
    sectionEnd = -16 * DEG;
  function exposedArc(points) {
    const span = TAU - (sectionEnd - sectionStart);
    const sorted = points
      .map(([x, y]) => ({
        a: (Math.atan2(y, x) - sectionEnd + 2 * TAU) % TAU,
        r: Math.hypot(x, y),
      }))
      .sort((a, b) => a.a - b.a);
    function at(a) {
      const k = sorted.findIndex((p) => p.a >= a);
      const before = k <= 0 ? sorted.at(-1) : sorted[k - 1],
        after = k === -1 ? sorted[0] : sorted[k];
      let lo = before.a,
        hi = after.a;
      if (lo >= hi) {
        if (a < lo) lo -= TAU;
        else hi += TAU;
      }
      const r = before.r + ((after.r - before.r) * (a - lo)) / (hi - lo || 1);
      return [r * Math.cos(a + sectionEnd), r * Math.sin(a + sectionEnd)];
    }
    return [
      at(0),
      ...sorted
        .filter((p) => p.a > 0 && p.a < span)
        .map((p) => [p.r * Math.cos(p.a + sectionEnd), p.r * Math.sin(p.a + sectionEnd)]),
      at(span),
    ];
  }
  function split(outer, inner) {
    return [...exposedArc(outer), ...exposedArc(inner).reverse()];
  }
  function sectionRing(ro, ri) {
    return [split(circle(ro), circle(ri))];
  }
  const inCut = (x, y) => {
    const a = Math.atan2(y, x);
    return a > sectionStart && a < sectionEnd;
  };
  const intactCaseBolts = caseBolts.filter(([x, y]) => !inCut(x, y));
  cached('base', () => {
    solid(withHoles(foot, mountHoles, 1.48), -11.5, -9.1, 'dark', 1);
    solid(rings(33.0, 30.65), -9.95, -8.08, 'cast', 0.75);
    face([circle(30.8)], -7.4, 'oxide');
  });
  // A real windowed drum lands on the inner race. Each slot is a round-ended
  // milled opening. The uncropped ring, lips, and cuts register with the CAD.
  const slot = (x, y, len, r, ang) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 10;
      pts.push([len / 2 + r * Math.cos(a), r * Math.sin(a)]);
    }
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 10;
      pts.push([-len / 2 + r * Math.cos(a), r * Math.sin(a)]);
    }
    return rigid(pts, ang, x, y);
  };
  const windows = regular(15.9, 6, 18 * DEG + p.carrier).map(([x, y]) =>
    slot(x, y, 8, 2.75, Math.atan2(y, x)),
  );
  solid([circle(25.72), circle(4.3), ...windows], -7.1, -4.85, 'oxide', 0.55);
  solid(rings(25.81, 24.14), -4.84, -2.99, 'dark', 0.52);
  solid(rings(27.32, 25.79), -7.24, -2.91, 'steel', 0.59);
  solid(rings(28.92, 27.58), -6.63, -6.17, 'dark', 0.45);
  const b = p.carrier * 0.5 * (1 - 1.39 / 28.31);
  for (const [x, y] of regular(28.31, 40, b - 1.5 * DEG)) {
    if (!inCut(x, y)) continue;
    const [u, v] = project(x, y, -5.03),
      r = SCALE * 1.39;
    const g = ctx.createRadialGradient(u - r * 0.31, v - r * 0.43, 0, u, v, r);
    g.addColorStop(0, '#e0e4dc');
    g.addColorStop(0.14, '#c8cdc5');
    g.addColorStop(0.24, '#707977');
    g.addColorStop(0.49, '#383e3d');
    g.addColorStop(0.66, '#1c201f');
    g.addColorStop(0.82, '#707774');
    g.addColorStop(1, '#333b39');
    ctx.beginPath();
    ctx.arc(u, v, r, 0, TAU);
    ctx.fillStyle = g;
    ctx.fill();
  }
  for (const [x, y] of regular(28.31, 40, b + 3 * DEG)) {
    if (inCut(x, y)) {
      const a = Math.atan2(y, x);
      solid(
        [
          rigid(
            [
              [-0.48, -0.54],
              [0.48, -0.54],
              [0.48, 0.54],
              [-0.48, 0.54],
            ],
            a,
            x,
            y,
          ),
        ],
        -6.4,
        -4.87,
        'dark',
        0.34,
      );
    }
  }
  cached('housing', () => {
    solid(sectionRing(31.01, 29.32), -7.25, -2.89, 'steel', 0.65);
    solid(sectionRing(33.0, 31.28), -8.05, -0.62, 'cast', 0.62);
    for (const z of [-8, -6.7, -5.4, -4.1, -2.8]) {
      solid(sectionRing(33.47, 32.8), z, z + 0.36, 'oxide', 0.49);
    }
    solid(sectionRing(33.66, 31.36), -0.74, 5.15, 'cast', 0.66);
  });
  for (const [ix, iy] of pins) {
    const [px, py] = rotate(ix, iy, p.carrier),
      ang = Math.atan2(py, px);
    solid(
      [
        rigid(
          [
            [0, -3],
            [18, -2.7],
            [18, 2.7],
            [0, 3],
          ],
          ang,
        ),
      ],
      -3,
      -0.42,
      'dark',
    );
  }
  cached('ring', () => {
    const annulus = [
      split(circle(31.57), rigid(ring, (180 / 54) * DEG)),
      ...intactCaseBolts.map(([x, y]) => circle(1.42, x, y, 18)),
    ];
    solid(annulus, -0.2, 5.35, 'steel', 0.48);
    for (const [i, a] of [20, 50, 80, 110].entries()) {
      const inner = i === 0 || i === 3 ? 28.52 : 29.25,
        half = i === 0 || i === 3 ? 0.185 : 0.14;
      face(
        [
          rigid(
            [
              [inner, -half],
              [30.54, -half],
              [30.68, 0],
              [30.54, half],
              [inner, half],
            ],
            a * DEG,
          ),
        ],
        5.355,
        'oxide',
        0,
      );
    }
    for (const [x, y] of intactCaseBolts) {
      solid([circle(1.33, x, y, 22)], 4.88, 5.57, 'oxide');
      face([rigid(regular(0.76, 6), 0.32, x, y)], 5.58, 'oxide', 0.43);
    }
    solid(sectionRing(33.51, 31.57), 5.17, 5.96, 'dark', 0.65);
  });
  const visiblePins = pins
    .map(([x, y]) => rotate(x, y, p.carrier))
    .sort((a, b) => (a[0] - b[0]) * eye[0] + (a[1] - b[1]) * eye[1]);
  const gears = [
    ...visiblePins.map(([x, y]) => ({ x, y, angle: p.planet, planet: true })),
    { x: 0, y: 0, angle: p.sun, planet: false },
  ].sort((a, b) => (a.x - b.x) * eye[0] + (a.y - b.y) * eye[1]);
  for (const { x, y, angle, planet } of gears) {
    const holes = planet
      ? regular(5.15, 3, 17 * DEG)
          .map(([u, v]) => rotate(u, v, angle))
          .map(([u, v]) => [u + x, v + y])
      : [];
    const gear = [
      rigid(width < 400 ? simplifiedSpur : detailedSpur, angle, x, y),
      circle(planet ? 2.61 : 2.52, x, y, 36),
      ...holes.map(([u, v]) => circle(1.19, u, v, 16)),
    ];
    solid(gear, -0.03, 5.15, planet ? 'steel' : 'cut', 0.71);
    const relief = [
      circle(6.82, x, y, 70),
      circle(3.85, x, y, 44),
      ...holes.map(([u, v]) => circle(1.19, u, v, 18)),
    ];
    face(relief, 5.151, planet ? 'dark' : 'steel', 0.44);
    marks([circle(6.38, x, y, 68)], 5.16, '#a7afa2', 0.49);
    if (planet) {
      const [u, v] = rotate(7.32 * Math.cos(68 * DEG), 7.32 * Math.sin(68 * DEG), angle);
      face([circle(0.41, x + u, y + v, 12)], 5.17, 'oxide', 0.2);
    }
  }
  const inputFace = rigid(
    [
      [4.18, -0.48],
      [6.62, -0.55],
      [6.74, 0],
      [6.62, 0.55],
      [4.18, 0.48],
    ],
    p.sun + 88 * DEG,
  );
  face([inputFace], 5.17, 'brass', 0.42);
  for (const [x, y] of visiblePins) {
    const a = Math.atan2(y, x);
    const arm = rigid(
      [
        [3.4, -2.36],
        [15.2, -1.63],
        [18, -2.55],
        [18, 2.55],
        [15.2, 1.63],
        [3.4, 2.36],
      ],
      a,
    );
    const slot = rigid(
      [
        [7.6, -0.45],
        [13.9, -0.45],
        [14.18, 0],
        [13.9, 0.45],
        [7.6, 0.45],
        [7.34, 0],
      ],
      a,
    );
    solid([arm, slot], 6.72, 8.12, 'dark', 0.69);
    solid(rings(4.03, 2.24, x, y), 6.72, 8.12, 'dark', 0.65);
    solid(rings(3.43, 2.26, x, y), 8.12, 8.28, 'oxide', 0.45);
    solid(
      [circle(2.89, x, y, 45), rigid(regular(0.99, 6), a + 0.24, x, y)],
      8.18,
      8.7,
      'cut',
      0.73,
    );
  }
  const carrierTick = rigid(
    [
      [5.85, -1.97],
      [13.6, -1.36],
      [13.6, -0.6],
      [5.85, -0.8],
    ],
    20 * DEG + p.carrier,
  );
  face([carrierTick], 8.16, 'brass', 0.35);
  solid(rings(5.96, 4.25), 6.72, 8.12, 'dark', 0.66);
  solid(rings(3.88, 1.55), 7.9, 8.6, 'steel', 0.55);
  solid([circle(3.55), rigid(regular(1.55, 6), p.sun + 30 * DEG)], 8.6, 10.73, 'cut', 0.73);
  const index = rigid(
    [
      [1.53, -0.56],
      [2.86, -0.72],
      [3.26, 0],
      [2.86, 0.72],
      [1.53, 0.56],
    ],
    p.sun + 88 * DEG,
  );
  face([index], 10.77, 'brass', 0.46);
}
