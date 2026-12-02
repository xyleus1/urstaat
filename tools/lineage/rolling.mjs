// The four-high stand, stock reduction, shared web and finished coil.
import {
  project,
  formatNumber,
  pointString,
  path,
  line,
  face,
  group,
  sequence,
  block,
  disc,
  barrel,
  tube,
  circle,
  repeatCircle,
  section,
} from './drawing.mjs';
import { pathOf } from './iso.mjs';

const spindleCap = (r, name) => {
  let face = circle(formatNumber(r * 0.81), 'rim') + circle(formatNumber(r * 0.67), 'cap-face');
  const note = path(
    `M${formatNumber(-r * 0.52)} ${formatNumber(r * 0.23)}Q${formatNumber(-r * 0.15)} ${formatNumber(r * 0.1)} ${formatNumber(r * 0.54)} ${formatNumber(-r * 0.32)}`,
    'roll-scribe',
  );
  face += group(
    note +
      repeatCircle(r > 5 ? 5 : 3, r * 0.48, Math.max(0.35, r * 0.075), 'ink') +
      circle(formatNumber(r * 0.18), 'hub'),
    `data-motion="${name}"`,
  );
  return face;
};

function millFrame(y, back = false) {
  // One-piece cast-steel housing with a window for the chocks/rolls. The
  // outer face and web ribs are sectioned on the operator side only.
  const hoop = [
    [-17, 1],
    [-17, 54],
    [-13, 61],
    [10, 61],
    [16, 55],
    [16, 1],
    [8, 1],
    [8, 47],
    [-7, 47],
    [-7, 1],
  ];
  let f = section(hoop, y, back ? 'mill-back' : 'mill-frame', back ? 4.1 : 2.6, -0.9);
  f += block(-19, y - 1.4, 0, 14, 5, 2.5, 'graphite') + block(6, y - 1.4, 0, 12, 5, 2.5, 'graphite');
  if (!back) {
    f += block(-16, y, 8, 2.4, 2, 37, 'metal') + block(12.4, y, 8, 2.5, 2, 36, 'metal');
    f += line(
      [
        [-10, y + 0.3, 51],
        [7, y + 0.3, 51],
        [9, y + 0.3, 54],
        [-12, y + 0.3, 54],
        [-10, y + 0.3, 51],
      ],
      'chock-seam',
    );
    for (const x of [-12.5, 11.2])
      for (const z of [4.7, 18, 36, 56]) f += disc(x, y + 0.4, z, 0.85, 'ink');
  }
  return f;
}

export function rollingStand() {
  let m = block(-23, -20, -1, 48, 41, 3, 'ground') + millFrame(-16, true);
  for (const [z, r, name] of [
    [12, 7.8, 'bottom-backup'],
    [22.5, 3.7, 'bottom-roll'],
    [30.2, 3.7, 'top-roll'],
    [41, 7.8, 'top-backup'],
  ])
    m += barrel(0, -15, z, r, 30, { face: spindleCap(r, name) });
  m += millFrame(15) + block(-15, 10, 57.5, 28, 10, 2, 'metal');
  for (const x of [-10, 6]) {
    m +=
      block(x, 13, 58.8, 4.5, 6.5, 8, 'graphite') + block(x - 0.9, 12.5, 66.8, 6.4, 7.5, 1.7, 'metal');
    for (const z of [61, 63.6, 66])
      m += line(
        [
          [x, 19.5, z],
          [x + 4.5, 19.5, z],
        ],
        'fine',
      );
  }
  m +=
    tube(
      [
        [-19, 5, 2],
        [-19, 5, 41],
        [-17, 5, 46],
        [-13, 5, 49],
      ],
      2.6,
    ) + block(-22, 6, 2, 7, 8, 5.6, 'metal');
  return m;
}

export function stripBite() {
  const outline = [
    [-42, 24.6],
    [-9, 24.6],
    [-4.6, 25.3],
    [0, 26.13],
    [3.4, 26.13],
    [3.4, 26.47],
    [0, 26.47],
    [-4.6, 27.2],
    [-9, 29.2],
    [-42, 29.2],
  ];
  const upper = [
    [-42, -12, 29.2],
    [-9, -12, 29.2],
    [-4.6, -12, 27.2],
    [0, -12, 26.47],
    [0, 13, 26.47],
    [-4.6, 13, 27.2],
    [-9, 13, 29.2],
    [-42, 13, 29.2],
  ];
  let table = '';
  for (const x of [-35, -23, -12]) table += barrel(x, -13, 22.1, 2.25, 27, { face: circle(0.7, 'ink') });
  table +=
    block(-38, 13, 18, 32, 2.8, 3.2, 'graphite') +
    block(-37, 12, 3, 2.5, 3, 15, 'metal') +
    block(-13, 12, 3, 2.5, 3, 15, 'metal');
  table += face(upper, 'rolling-stock-top') + section(outline, 13, 'rolling-stock-face', 3, 0.45);
  // Infeed registration marks slide along a plane clipped to the actual
  // thick section. They disappear as the profile reaches the roll bite.
  const clipD = pathOf(
    upper.map((v) => project(...v)),
    true,
  );
  const stripes = sequence(8, (i) =>
    line(
      [
        [-62 + i * 8, -11, 29.4],
        [-62 + i * 8, 12, 29.4],
      ],
      'stock-mark',
    ),
  );
  table +=
    `<clipPath id="ll-infeed-clip"><path d="${clipD}"/></clipPath>` +
    group(
      group(stripes, 'data-motion="stock-scales"') +
        ['a', 'b']
          .map((id) =>
            path('M0 0H5.8M13 0H64M72 0H86', 'web-witness travel-ink', `data-live-path="infeed-${id}"`),
          )
          .join(''),
      'clip-path="url(#ll-infeed-clip)"',
    );
  return table;
}

export function sheetThroughStand(standX, standY, coilX, coilY, standScale, coilScale) {
  const point = (arr, x, y, s) => {
    const [u, v] = project(...arr);
    return [x + u * s, y + v * s];
  };
  const nipFront = point([0, 13, 26.3], standX, standY, standScale);
  const nipBack = point([0, -13, 26.3], standX, standY, standScale);
  // Incoming web wraps tangentially over the lower-left sector. The two
  // control points adjacent to the drum lie on its projected tangent line.
  const alpha = -1.95,
    radius = 53,
    cz = 55;
  const at = [radius * Math.cos(alpha), 0, cz + radius * Math.sin(alpha)];
  const coilFront = point(at, coilX, coilY, coilScale),
    coilBack = point([at[0], -61, at[2]], coilX, coilY, coilScale);
  const tangent = project(-Math.sin(alpha), 0, Math.cos(alpha));
  const bezier = (st, en) => [
    st,
    [st[0] + 54, st[1] + 7],
    [en[0] - tangent[0] * 35, en[1] - tangent[1] * 35],
    en,
  ];
  const fr = bezier(nipFront, coilFront),
    bk = bezier(nipBack, coilBack);
  const curve = (points, move = 'M') =>
    `${move}${pointString(points[0])}C${points.slice(1).map(pointString).join(' ')}`;
  let art = path(
    curve(fr) + 'L' + pointString(bk[3]) + 'C' + [bk[2], bk[1], bk[0]].map(pointString).join(' ') + 'Z',
    'sheet-strip',
    'data-live-path="web-face"',
  );
  for (let k = 1; k < 12; k++) {
    const t = k / 12;
    const pts = fr.map(([a, b], i) => [a + (bk[i][0] - a) * t, b + (bk[i][1] - b) * t]);
    art += path(
      curve(pts),
      k === 2 || k === 8 ? 'sheet-striation heavy-striation' : 'sheet-striation',
      `data-live-path="web-grain" data-width-at="${formatNumber(t)}"`,
    );
  }
  art += path(curve(fr) + ' ' + curve(bk), 'strip-edge', 'data-live-path="web-edge"');
  art += group(
    ['a', 'b']
      .map((key) =>
        path('M0 0H5.8M13 0H64M72 0H86', 'web-witness travel-ink', `data-live-path="ribbon-${key}"`),
      )
      .join(''),
    'class="ribbon-surface"',
  );
  const cameraStep = Math.hypot(...project(1, 0, 0));
  const data = {
    front: fr,
    back: bk,
    basis: [project(1, 0, 0), project(0, 1, 0), project(0, 0, 1)],
    rollRadius: 3.7 * cameraStep * standScale,
    backingRadius: 7.8 * cameraStep * standScale,
    coilRadius: radius * cameraStep * coilScale,
    bodyRadius: radius,
    bodyDepth: 61,
    bodyZ: cz,
    contact: alpha,
  };
  return group(art, `data-web='${JSON.stringify(data)}'`);
}

function spiral(start, end, turns, cls, offset = 0) {
  // Cubic segments follow the tangent of a true spiral. Straight sampled
  // polylines make the rim visibly polygonal at reading distance.
  const omega = turns * 2 * Math.PI;
  const radius = (t) => start + (end - start) * t + Math.sin((offset + omega * t) * 2 + t * 8) * 0.13;
  const point = (t) => {
    const r = radius(t),
      ang = offset + omega * t;
    return [r * Math.cos(ang), r * Math.sin(ang)];
  };
  const velocity = (t) => {
    const ang = offset + omega * t,
      r = radius(t),
      dr = end - start + Math.cos(ang * 2 + t * 8) * 0.13 * (2 * omega + 8);
    return [
      dr * Math.cos(ang) - r * omega * Math.sin(ang),
      dr * Math.sin(ang) + r * omega * Math.cos(ang),
    ];
  };
  const count = turns * 6,
    dt = 1 / count;
  let d = 'M' + pointString(point(0));
  for (let i = 0; i < count; i++) {
    const t0 = i * dt,
      t1 = (i + 1) * dt,
      p0 = point(t0),
      p1 = point(t1),
      v0 = velocity(t0),
      v1 = velocity(t1);
    d +=
      'C' +
      [p0.map((v, k) => v + (v0[k] * dt) / 3), p1.map((v, k) => v - (v1[k] * dt) / 3), p1]
        .map(pointString)
        .join(' ');
  }
  return path(d, cls);
}

export function coiledStock() {
  const r = 53,
    bore = 14.7,
    z = 55,
    d = 61;
  let front = group(spiral(bore + 0.6, r - 0.5, 18, 'turns'), 'class="normal-wind"');
  front += group(spiral(bore + 1, r - 1, 7, 'turns-mobile'), 'class="optical-wind"');
  // Broken arcs of reflected light and offset winding lips leave uninked
  // metal on the front face, unlike evenly printed concentric rings.
  for (const [rr, origin, extent] of [
    [17, 0.9, 1.85],
    [22, -2.35, 1.01],
    [29, 0.25, 1.45],
    [36, -0.55, 1.25],
    [44, 1.66, 1.6],
    [49, -1.45, 1.2],
    [52, -0.3, 0.8],
  ]) {
    const points = Array.from({ length: 18 }, (_, i) => [
      rr * Math.cos(origin + (i * extent) / 17),
      rr * Math.sin(origin + (i * extent) / 17),
    ]);
    front += path(pathOf(points), 'scuffed-turn');
  }
  // Interrupted edge scuffs belong to individual windings. They rotate
  // with the material; reflections on the bore and mill housing stay put.
  let scuffs = '';
  for (let i = 0; i < 12; i++) {
    const rr = 34.3 + i * 1.48,
      angle = 0.84 + Math.sin(i * 2.23) * 0.046,
      span = 0.16 + (i % 3) * 0.025;
    const arc = Array.from({ length: 6 }, (_, j) => [
      rr * Math.cos(angle + (j * span) / 5),
      rr * Math.sin(angle + (j * span) / 5),
    ]);
    scuffs += path(pathOf(arc), 'edge-scuff');
  }
  for (let i = 0; i < 6; i++) {
    const rr = 19 + i * 1.7,
      a = -2.2 + i * 0.017;
    scuffs += path(
      pathOf([
        [rr * Math.cos(a), rr * Math.sin(a)],
        [rr * Math.cos(a + 0.105), rr * Math.sin(a + 0.105)],
      ]),
      'edge-nick',
    );
  }
  scuffs += path('M-16.2 48.7Q-13.5 50.5 -8.4 50.6L-8 51.9Q-11.8 51.8 -16.2 50.6Z', 'winding-lip');
  front = group(front + scuffs, 'data-motion="winding"');
  front += circle(bore + 0.6, 'lip') + circle(bore - 0.3, 'deep-eye');
  front += path(
    'M-13 3.2C-13.8 -5.9 -7.8 -13.2 .6 -13.7C7.4 -14 11.7 -8.4 13.1 -5.4C6.4 -10.8 -.2 -10.9 -4 -7.9L-10.2 -1.4Z',
    'eye-wall',
  );
  front += path('M8.9 10.1L12.5 6.1M10.5 5l2.4 -3.1M-12.1 -1.2l4.5 -4.7M-12.8 .7l5.6 -5.3', 'eye-etch');
  front += path('M-10 -4A11.1 11.1 0 0 1 7 -8.4Q-2 -9.7 -9.3 -.9Z', 'inner-lip');
  front += path('M4 10.5A11.3 11.3 0 0 0 11 .9M7.4 7.5Q10.2 5.4 10.8 2', 'eye-etch');
  // Narrow pitched scratches on the eye wall terminate at its blind depth.
  front += group(path('M-6 -7.5l3 -2.1m-5 5.4l4.6 -3.7m-4.3 5l5.5 -4.5', 'eye-scratch'), '');
  front += ['a', 'b']
    .map((key) =>
      path(
        'M52.8 0A52.8 52.8 0 0 0 52.75 -2.38',
        'rim-witness travel-ink',
        `data-live-path="rim-${key}"`,
      ),
    )
    .join('');
  const back = barrel(0, -d, z, r, d, { finish: 'coil' });
  // Engrave longitudinal toolmarks directly onto the visible outer shell.
  // These lie on the same evaluated cylindrical surface as the barrel.
  const cameraAz = (66 * Math.PI) / 180,
    cameraEl = (22 * Math.PI) / 180;
  const start = Math.atan2(Math.sin(cameraEl), Math.cos(cameraAz) * Math.cos(cameraEl)) - Math.PI / 2;
  let shell = '';
  for (let i = 0; i < 43; i++) {
    const a = start + 0.04 + i * 0.0712;
    const xx = r * Math.cos(a),
      zz = z + r * Math.sin(a);
    const depth = -d + (i % 4) * 0.3,
      endY = -(i % 7) * 1.9;
    shell += line(
      [
        [xx, depth, zz],
        [xx, endY, zz],
      ],
      i % 8 === 1 ? 'shell-cut' : i % 3 ? 'shell-grain' : 'shell-lustre',
    );
  }
  // The native face sits over all these strokes to preserve the cut edge.
  const runningMarks = ['a', 'b']
    .map((key) =>
      path('M0 0H5.8M13 0H64M72 0H86', 'shell-witness travel-ink', `data-live-path="drum-${key}"`),
    )
    .join('');
  return back + shell + runningMarks + disc(0, 0, z, r, 'coil-face', front);
}
