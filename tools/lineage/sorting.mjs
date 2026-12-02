// Laser identification, discharge and segregated stock at OSR.
import {
  project,
  pointString,
  path,
  line,
  face,
  group,
  sequence,
  block,
  disc,
  tube,
  circle,
  repeatCircle,
  treads,
} from './drawing.mjs';
import { pathOf } from './iso.mjs';

const bearingFace = (r) =>
  circle(r * 0.63, 'rim') +
  circle(r * 0.23, 'hub') +
  repeatCircle(5, r * 0.78, Math.max(0.24, r * 0.073), 'ink');

function punchedTrim(x, y, z, length, width, skew = 0, finish = 'cuttings') {
  const boundary = [
    [-0.5, -0.44],
    [-0.19, -0.5],
    [-0.1, -0.38],
    [0.18, -0.46],
    [0.39, -0.38],
    [0.51, -0.13],
    [0.45, 0.35],
    [0.18, 0.49],
    [-0.1, 0.31],
    [-0.29, 0.45],
    [-0.51, 0.36],
    [-0.35, 0.03],
  ];
  const aperture = [
    [-0.17, -0.16],
    [0.09, -0.2],
    [0.23, -0.06],
    [0.19, 0.12],
    [0.01, 0.19],
    [-0.19, 0.1],
    [-0.22, -0.02],
  ];
  const projectLoop = (loop) =>
    loop.map(([dx, dy]) => project(x + dx * length + dy * skew, y + dy * width, z));
  return path(
    pathOf(projectLoop(boundary), true) + pathOf(projectLoop(aperture), true),
    finish,
    'fill-rule="evenodd"',
  );
}

function scrapContainer(x, y, z, w, d, h, style = '') {
  let part = block(x, y, z, w, d, 2, 'graphite');
  // The rear and side plating stand behind the contents; the front wall
  // is sectioned to reveal the two sorted piles in a common receiving bin.
  part += face(
    [
      [x, y, z + 1],
      [x + w, y, z + 1],
      [x + w, y, z + h],
      [x, y, z + h],
    ],
    'bin-rear',
  );
  part += face(
    [
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ],
    'bin-side',
  );
  const pile = sequence(4, (i) =>
    punchedTrim(
      x + w * (0.25 + (i % 3) * 0.21),
      y + d * (0.27 + ((i * 3) % 5) * 0.12),
      z + 2.2 + i * 0.34,
      w * (0.43 + (i % 3) * 0.05),
      d * 0.31,
      i % 2 ? -2 : 2,
      i % 3 ? 'cuttings' : 'cuttings-light',
    ),
  );
  part += group(pile, style);
  const frontH = h * 0.53;
  part += face(
    [
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + frontH],
      [x + w - 4, y + d, z + frontH],
      [x + w - 6, y + d, z + 2.5],
      [x + 6, y + d, z + 2.5],
      [x + 4, y + d, z + frontH],
      [x, y + d, z + frontH],
    ],
    'bin-front',
  );
  for (const x0 of [x, x + w - 2]) part += block(x0, y + d, z, 1.6, 1.2, h, 'graphite');
  return part;
}

function gantry() {
  let g = block(-11, -14, 15, 5, 5, 23, 'graphite') + block(11, -14, 15, 5, 5, 23, 'graphite');
  g += block(-13, -15, 37, 31, 23, 5, 'metal') + block(-12, -14, 42, 29, 22, 1, 'bright');
  // Back cabinet is sliced away to show three rail-mounted optical heads.
  g += block(-10, -13, 32, 24, 3, 5, 'dark');
  for (const x of [-7, 1, 9])
    g += block(x, -10, 31, 4, 11, 3, 'metal') + block(x + 0.8, -5, 28.6, 2.4, 4, 2.4, 'dark');
  g += tube(
    [
      [-8, -10, 34],
      [-8, -10, 40],
      [-8, -15, 45],
      [12, -15, 45],
      [15, -12, 40],
    ],
    1.4,
  );
  for (let x = -9; x <= 14; x += 3)
    g += line(
      [
        [x, -8, 43.35],
        [x, 2, 43.35],
      ],
      'fine',
    );
  // Continuous cross-section across one removed aperture (the front posts).
  g += face(
    [
      [-13, 9, 15],
      [-13, 9, 42],
      [18, 9, 42],
      [18, 9, 15],
      [14, 9, 15],
      [14, 9, 35],
      [-9, 9, 35],
      [-9, 9, 15],
    ],
    'guard',
  );
  g += face(
    [
      [-13, 9.3, 35],
      [-13, 9.3, 41],
      [18, 9.3, 41],
      [18, 9.3, 38],
      [12, 9.3, 38],
      [11, 9.3, 35],
    ],
    'guard-lip',
  );
  g += sequence(6, (i) =>
    line(
      [
        [-11 + i * 5.3, 9.4, 40.6],
        [-9.3 + i * 5.3, 9.4, 38],
      ],
      'guard-hatch',
    ),
  );
  g +=
    line(
      [
        [-12, 9.2, 17],
        [-12, 9.2, 31],
      ],
      'detail',
    ) +
    line(
      [
        [16, 9.2, 17],
        [16, 9.2, 29],
      ],
      'detail',
    );
  return g;
}

export function sortingLine() {
  let s = '';
  // The intake buffer holds genuine punched shapes at a larger visible scale.
  for (const x0 of [-39, 27])
    s += block(x0, -11, 0, 3.5, 24, 14, 'metal') + block(x0 - 1, -11, 0, 6, 24, 1.5, 'dark');
  s += line(
    [
      [-37, 10, 3],
      [27, 10, 11],
      [-37, 10, 11],
      [27, 10, 3],
    ],
    'detail',
  );
  s += block(-47, -11, 12, 83, 24, 3, 'graphite') + block(-47, -10, 15, 82, 22, 2.6, 'dark');
  s += treads(-45, -9, 17.65, 79, 20, 3.8);
  for (const x of [-44, -31, -18, -5, 8, 21, 32]) s += disc(x, 13, 14.2, 2.1, 'shell', bearingFace(2.1));
  s += face(
    [
      [-49, -12, 16],
      [-40, -12, 24],
      [-20, -12, 18],
      [-18, -12, 16],
    ],
    'guard',
  );
  s += punchedTrim(-45, 4, 18, 10, 8, -1) + punchedTrim(25, -4, 18, 11, 7, 1, 'cuttings-light');
  const remnants = [
    { id: 'drop', x: -22, y: 3.5, l: 16, w: 12.2, skew: 1.8, finish: 'trim-near' },
    { id: 'eject', x: -39, y: -3.5, l: 16.5, w: 8.7, skew: -3, finish: 'trim-far' },
  ];
  for (const item of remnants) {
    const center = project(item.x, item.y, 18.4);
    s += group(
      group(
        punchedTrim(item.x, item.y, 18.4, item.l, item.w, item.skew, item.finish),
        `id="ll-cut-${item.id}"`,
      ),
      `data-motion="${item.id}" data-center="${pointString(center)}"`,
    );
  }
  const lens = project(2, -2, 28.8),
    strike = project(2, -2, 18.35);
  s += group(
    path(pathOf([lens, strike]), 'laser-core', 'data-beam-path="true"') +
      path(
        pathOf([lens, [strike[0] - 0.8, strike[1]], [strike[0] + 0.8, strike[1]]], true),
        'laser',
        'data-beam-cone="true"',
      ),
    `data-motion="laser" data-lens="${pointString(lens)}"`,
  );
  s += group(
    path('M-2.1 0H2.1M0 -1.4V1.4', 'strike') + circle(0.68, 'point-hot'),
    'data-motion="strike" class="transient"',
  );
  s += gantry();
  // A compressor manifold spans the ejector head. One fraction falls into
  // the close bin; a pulse of air pushes the other past the split chute.
  s += tube(
    [
      [23, -11, 11],
      [32, -11, 11],
      [32, 10, 11],
    ],
    2.6,
  );
  for (const yy of [-7, -3, 1, 5, 9])
    s += tube(
      [
        [32, yy, 11],
        [34, yy, 13],
      ],
      1,
    );
  s += group(
    sequence(4, (i) =>
      line(
        [
          [34, -7 + i * 4, 13],
          [39 + (i % 2), -7 + i * 4, 13.4],
        ],
        'jet',
      ),
    ),
    'data-motion="jet"',
  );
  const lip = project(33, 0, 17);
  s += group(
    face(
      [
        [33, -10, 17],
        [41, -10, 10],
        [41, 11, 10],
        [33, 11, 17],
      ],
      'bright',
    ) + treads(34, -9, 15.6, 4, 17, 1.7),
    `data-motion="gate" data-pivot="${pointString(lip)}"`,
  );
  s += block(-12, 13, 6, 13, 3, 7, 'metal') + block(-10, 16, 10.2, 4, 0.6, 1.5, 'dark');
  s += sequence(5, (i) =>
    line(
      [
        [-6 + i * 1.4, 16.1, 6.8],
        [-6 + i * 1.4, 16.1, 9],
      ],
      'hair',
    ),
  );
  return s;
}

export function sortedBins() {
  let b =
    scrapContainer(-25, -15, 0, 23, 21, 10, 'data-motion="close-bin"') +
    scrapContainer(1, -15, 0, 25, 21, 10, 'data-motion="far-bin"');
  // A dividing fence keeps alloys segregated before shipment to the mill.
  b +=
    line(
      [
        [-2, -14, 11],
        [-2, 6, 11],
      ],
      'line',
    ) +
    tube(
      [
        [-26, -14, 8],
        [-26, -14, 14],
        [28, -14, 14],
        [28, -14, 8],
      ],
      1,
    );
  return b;
}
