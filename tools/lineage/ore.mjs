// The Alunorte digestion train and the sectioned Albras reduction cell.
import {
  path,
  line,
  face,
  group,
  sequence,
  block,
  tank,
  disc,
  tube,
  circle,
  ladder,
  treads,
  frontPlane,
  section,
} from './drawing.mjs';

function digestionVessel(x, y, r, h) {
  let v = tank(x, y, 0, r + 1.2, 2, 'dark') + tank(x, y, 2, r, h, 'metal');
  for (const z of [5, h - 3]) v += tank(x, y, z, r + 0.7, 1.2, 'graphite');
  v += tank(x, y, h + 2, r * 0.45, 1.8) + tank(x, y, h + 3.8, 1, 1.8, 'dark');
  return v;
}

function vesselCap(x, y, z, r) {
  return (
    tank(x, y, z, r, 1.4, 'graphite') +
    tank(x, y, z + 1.4, r * 0.78, 1.1, 'metal') +
    tank(x, y, z + 2.5, r * 0.45, 1.1, 'metal')
  );
}

export function digestionTrain() {
  let r = block(-29, -14, -1, 59, 28, 2, 'ground');
  // A rear vertical flash vessel and paired, lower digesters carry different
  // heights, pressure collars and common slurry/steam pipes.
  for (const [x, z, h] of [
    [10, 8, 31],
    [23, 11, 32],
  ]) {
    r +=
      block(x - 2, -13, 1, 4, 7, z, 'dark') +
      tank(x, -10, z, 4.25, h, 'metal') +
      vesselCap(x, -10, z + h, 4.25);
    for (const off of [5, 17, 28]) r += tank(x, -10, z + off, 4.6, 0.8, 'graphite');
    r += tube(
      [
        [x, -9, z + h + 3.6],
        [x, -9, z + h + 6],
        [x + 4, -9, z + h + 6],
        [x + 4, -9, z + h + 2],
      ],
      1.3,
    );
  }
  r += tube(
    [
      [10, -12, 38],
      [10, -15, 42],
      [21, -15, 42],
      [23, -13, 38],
    ],
    2.5,
  );
  r += digestionVessel(-17, -1, 8, 23) + digestionVessel(4, -0.5, 8, 26);
  // An editorial section through one pressure vessel exposes liquor below
  // the head space. The later product hopper separately shows refined alumina.
  const vesselOutline = 'M-5.3 -24Q0 -26 5.3 -23.7V-5.8Q0 -4.3 -5.3 -5.9Z';
  const sectionalView =
    path(vesselOutline, 'vessel-cut') +
    path(
      'M-4.7 -16Q.6 -17.4 4.7 -15.8V-6.6Q0 -5.7 -4.7 -6.7Z',
      'slurry-volume',
      'data-live-path="slurry-level"',
    ) +
    path('M-4 -15.9q2 -.7 4.3 -.45m.8 .2l2.7 .42', 'slurry-crest', 'data-live-path="slurry-crest"') +
    group(
      path('M-3 -9l.85 -.4m1.7 -2.1l1.2 .5m1.15 1.7l.94 -.3m-4.55 1.6l1.3 -.25', 'suspended-mineral'),
      'data-motion="slurry-grains"',
    );
  r += group(
    `<clipPath id="ll-digester-inside"><rect data-vessel-slice="true" x="-6" y="-26" width="12" height="21"/></clipPath>` +
      group(sectionalView, 'clip-path="url(#ll-digester-inside)"'),
    `transform="${frontPlane(-17, 6.7, 0)}"`,
  );

  r += tube(
    [
      [-17, -0.5, 29],
      [-17, -0.5, 32],
      [4, -0.5, 32],
      [4, -0.5, 31],
    ],
    2.25,
  );
  r += block(-26, 6, 21.3, 37, 5, 0.8, 'graphite') + treads(-24, 6, 22.45, 33, 4, 2.3);
  for (const x of [-25, -14, -2, 10])
    r += line(
      [
        [x, 10.5, 22],
        [x, 10.5, 26.5],
      ],
      'detail',
    );
  r +=
    line(
      [
        [-25, 10.5, 26.5],
        [11, 10.5, 26.5],
      ],
      'detail',
    ) +
    line(
      [
        [-25, 10.5, 24.6],
        [11, 10.5, 24.6],
      ],
      'fine',
    );
  r += tube(
    [
      [-33, 7, 4],
      [-27, 7, 4],
      [-27, 7, 10],
      [-20, 7, 10],
      [-20, 3.4, 10],
    ],
    3.25,
  );
  r +=
    tube(
      [
        [-16, 9, 4],
        [-16, 11, 6],
        [11, 11, 6],
        [11, 3, 10],
      ],
      1.65,
    ) + ladder(-23, 10.7, 2.4, 20, 4.6);
  r += disc(
    19,
    9,
    5,
    3.7,
    'metal',
    circle(2.9, 'rim') +
      group(
        path('M-2 1.4L.6 -2.4M-1.9 -1.7L2.4 .3M.8 2.3L-1.4 -1.6', 'pump-spoke'),
        'data-motion="refiner"',
      ) +
      circle(0.6, 'ink'),
  );
  // A separate finished-product spout carries alumina beyond digestion.
  // The source relation identifies the two facilities at either end.
  r +=
    block(24, -1, 1, 11, 9, 2, 'graphite') +
    block(25, 0, 3, 1.2, 7, 10, 'metal') +
    block(32.8, 0, 3, 1.2, 7, 10, 'metal');
  r += tank(29, 2, 12, 4.4, 7, 'metal') + vesselCap(29, 2, 19.1, 4.4);
  r += face(
    [
      [25, 4, 12.5],
      [33.2, 4, 12.5],
      [30.5, 4, 8.2],
      [29, 4, 8.2],
    ],
    'guard',
  );
  r += group(
    sequence(5, (i) =>
      face(
        [
          [29 + (i % 2) * 1.8, 4, 7 - i * 0.8],
          [29.6 + (i % 2) * 1.8, 4, 7.5 - i * 0.8],
          [30.2 + (i % 2) * 1.8, 4, 7 - i * 0.8],
          [29.4 + (i % 2) * 1.8, 4, 6.7 - i * 0.8],
        ],
        'powder-pellet',
      ),
    ),
    'data-motion="powder"',
  );
  return r;
}

export function reductionPot() {
  const c = [];
  const front = 9.6,
    outer = [
      [-26, 9],
      [-23, 0],
      [20, 0],
      [24, 9],
      [23, 13],
      [-26, 13],
    ];
  const cathode = [
    [-24, 10],
    [-21.5, 2],
    [18.5, 2],
    [22, 10],
    [18, 10],
    [16.5, 5],
    [-19, 5],
    [-20, 10],
  ];
  c.push(block(-28, -12, -2, 55, 25, 2, 'ground'), block(-25, -10, 0, 48, 18, 9, 'dark'));
  // The side of one pot is removed. At the base liquid metal sits below
  // the electrolyte, surrounded by the conducting carbon cathode lining.
  c.push(section(outer, front, 'shell-section', 2.4, 0.8));
  c.push(section(cathode, front + 0.2, 'cathode', 1.55, -0.86));
  c.push(
    group(
      path('M-19 -5H16.4L18 -7.1H-19.6Z', 'liquid-metal', 'data-live-path="pot-pad"'),
      `transform="${frontPlane(0, front + 0.4, 0)}"`,
    ),
  );
  c.push(
    face(
      [
        [-19.6, front + 0.4, 7.1],
        [18, front + 0.4, 7.1],
        [19, front + 0.4, 10.6],
        [-20.5, front + 0.4, 10.6],
      ],
      'bath',
    ),
  );
  c.push(
    face(
      [
        [-20, -5, 10.6],
        [18, -5, 10.6],
        [19, front + 0.4, 10.6],
        [-20.5, front + 0.4, 10.6],
      ],
      'bath-surface',
    ),
  );
  for (const x of [-22, 19]) c.push(block(x, -8, 9.4, 3.2, 4.6, 24, 'graphite'));
  // Wedge-shaped service hood is pulled back from one cell, exposing
  // the forked steel yokes between the aluminium anode rods and carbon.
  c.push(
    face(
      [
        [-25, -11, 16],
        [-21, -8, 22],
        [20, -8, 22],
        [24, -11, 16],
      ],
      'guard',
    ),
  );
  c.push(block(-26, -8.7, 33, 51, 7, 2.2, 'metal'), block(-25, -2, 32.3, 48, 2.8, 1.6, 'busbar'));
  c.push(
    group(
      sequence(3, (i) => {
        const x = -18 + i * 13;
        return (
          block(x, -3.6, 10.2, 9.2, 8.5, 5, 'char') +
          block(x + 2.1, -0.7, 15.2, 1.5, 1.8, 2.8, 'graphite') +
          block(x + 6, -0.7, 15.2, 1.5, 1.8, 2.8, 'graphite') +
          block(x + 2.2, -1, 17.7, 5.1, 2.3, 1.2, 'metal') +
          block(x + 4, -1.2, 18.9, 1.6, 2.5, 12.8, 'metal') +
          block(x + 3.5, -1.7, 29.8, 2.6, 3.6, 1.5, 'busbar')
        );
      }),
      'data-motion="anode"',
    ),
  );
  for (const x of [-14, -1, 12]) c.push(block(x - 1, -1.8, 27.7, 2.8, 3.6, 5.2, 'busbar'));
  // Collector-bar ends and flexible parallel return straps close the cell.
  for (const x of [-19, -9, 1, 11]) {
    c.push(block(x, 9.6, 2.4, 3.2, 3.4, 1.2, 'graphite'));
    c.push(
      tube(
        [
          [x + 1.5, 13, 3],
          [x + 1.5, 14.6, 2],
          [x + 1.5, 14.6, 0.1],
        ],
        1.35,
      ),
    );
  }
  c.push(block(-23, 14.3, -0.6, 42, 2, 1.2, 'busbar'));
  // Powder feed hopper is deliberately a different silhouette from the
  // upstream pressure digesters; its narrow spout leads into the bath.
  c.push(block(21, -11, 12, 1.8, 2, 12, 'graphite'));
  c.push(
    face(
      [
        [19, -10, 28],
        [28, -10, 28],
        [24, -10, 21],
        [22, -10, 21],
      ],
      'guard-lip',
    ),
  );
  c.push(
    face(
      [
        [19, -10, 28],
        [22, -14, 28],
        [30, -14, 28],
        [28, -10, 28],
      ],
      'guard',
    ),
  );
  c.push(
    tube(
      [
        [23, -10, 22],
        [23, -10, 16],
        [15, -4, 13],
      ],
      1.8,
    ),
  );
  return c.join('');
}

export function primaryIngots() {
  const ingot = (x, y, z) => {
    const low = [
      [-4, -2],
      [4, -2],
      [4, 2],
      [-4, 2],
    ].map(([u, v]) => [x + u, y + v, z]);
    const high = [
      [-5.8, -2.8],
      [5.8, -2.8],
      [5.8, 2.8],
      [-5.8, 2.8],
    ].map(([u, v]) => [x + u, y + v, z + 2.8]);
    let shape = face(high, 'ingot-cap');
    for (const [i, j] of [
      [1, 2],
      [2, 3],
    ])
      shape += face([high[i], high[j], low[j], low[i]], 'ingot-side');
    return (
      shape +
      line(
        [
          [x - 3.7, y - 0.6, z + 2.9],
          [x + 2.2, y - 0.6, z + 2.9],
        ],
        'metal-glint',
      )
    );
  };
  return ingot(-1.3, -2, 0) + ingot(-1.3, 3, 0) + group(ingot(-1.5, 0.5, 2.9), 'data-motion="ingot"');
}
