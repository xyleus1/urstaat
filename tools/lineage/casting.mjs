// Section through an illustrative furnace, launder and slab casting table.
import {
  path,
  line,
  face,
  group,
  sequence,
  block,
  tube,
  treads,
  frontPlane,
  section,
} from './drawing.mjs';

export function castingHouse() {
  const c = [];
  // A section looking across a charge furnace. The refractory arch and the
  // bath remain open on the viewer's side, so an incoming stream of sorted
  // sheet becomes liquid, then rectangular cast stock on the same plate.
  const rear = -14,
    front = 9;
  const profile = [
    [-33, 3],
    [10, 3],
    [10, 27],
    [8, 31],
    [-4, 31.5],
    [-17, 31.5],
    [-30, 31],
    [-33, 28],
  ];
  c.push(block(-36, -17, -1.5, 74, 35, 2, 'ground'));
  c.push(
    face(
      profile.map(([x, z]) => [x, rear, z]),
      'furnace-back',
    ),
  );
  for (const [i, j] of [
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
  ]) {
    const [x1, z1] = profile[i],
      [x2, z2] = profile[j];
    c.push(
      face(
        [
          [x1, rear, z1],
          [x2, rear, z2],
          [x2, front, z2],
          [x1, front, z1],
        ],
        i % 2 ? 'furnace-roof' : 'furnace-skin',
      ),
    );
  }
  c.push(
    block(-25, -16, 28, 15, 8, 6, 'graphite') +
      block(-24, -17, 34, 12, 6, 4, 'metal') +
      block(-29, -17, 36, 9, 6, 4, 'graphite') +
      block(-31, -18, 38, 5.1, 8, 7, 'metal'),
  );
  c.push(block(-33, -18.8, 44, 8.1, 9, 1.25, 'graphite'));
  for (const x of [-27, -17, -7, 3]) c.push(block(x, -12, 31.1, 1.4, 19, 1.45, 'graphite'));
  c.push(
    line(
      [
        [-30, -12, 35],
        [5, -12, 35],
        [5, -12, 31.4],
      ],
      'detail',
    ),
  );
  c.push(
    tube(
      [
        [-32, 4, 11],
        [-35, 4, 12],
        [-35, -10, 12],
        [-31, -10, 17],
      ],
      1.55,
    ),
  );
  // The hot-face lining and molten heel behind the sawn shell.
  const chamber = [
    [-29, 10],
    [5, 10],
    [6, 22],
    [3, 25],
    [-5, 26.5],
    [-17, 26.7],
    [-25, 25.7],
    [-29, 23],
  ];
  c.push(
    face(
      chamber.map(([x, z]) => [x, front - 0.35, z]),
      'furnace-void',
    ),
  );
  c.push(
    group(
      path('M-28 -10H5V-14H-28Z', 'hot-heel', 'data-live-path="bath-volume"') +
        path('M-27.8 -14H5', 'hot-level', 'data-live-path="bath-crest"'),
      `transform="${frontPlane(0, front - 0.15, 0)}"`,
    ),
  );
  c.push(
    face(
      [
        [-28, -1, 13.8],
        [4, -1, 13.8],
        [5, front - 0.18, 14],
        [-28, front - 0.18, 14],
      ],
      'hot-surface',
    ),
  );
  for (let k = 0; k < 5; k++)
    c.push(
      line(
        [
          [-25 + k * 5, front - 0.19, 14.35],
          [-22 + k * 5, front - 0.19, 14.35],
        ],
        'metal-glint',
      ),
    );
  const roof = [
    [-33, 27.8],
    [-30, 31],
    [-17, 31.5],
    [-4, 31.5],
    [8, 31],
    [10, 27],
    [6, 22],
    [3, 25],
    [-5, 26.5],
    [-17, 26.7],
    [-25, 25.7],
    [-29, 23],
  ];
  c.push(section(roof, front, 'firebrick', 1.45, 0.8));
  for (const [xx, lo] of [
    [-26, 25.5],
    [-19, 26.6],
    [-12, 26.7],
    [-5, 26.5],
    [2, 25.3],
    [7, 23],
  ])
    c.push(
      line(
        [
          [xx, front + 0.1, 31],
          [xx - 0.5, front + 0.1, lo],
        ],
        'brick-joint',
      ),
    );
  c.push(
    block(-34, front + 0.8, 4, 2.1, 1.6, 23, 'graphite') +
      block(7.6, front + 0.8, 4, 2.1, 1.6, 21.5, 'graphite'),
  );
  c.push(
    section(
      [
        [-33, 3],
        [10, 3],
        [10, 18],
        [6, 18],
        [5, 10],
        [-29, 10],
        [-29, 23],
        [-33, 27.8],
      ],
      front,
      'firebrick',
      1.7,
      -0.82,
    ),
  );
  c.push(
    section(
      [
        [-35, 2],
        [11, 2],
        [11, 5],
        [-35, 5],
      ],
      front + 0.7,
      'metal-section',
      1.9,
      0.78,
    ),
  );
  // Burner and sectioned charge port occupy the incoming side of the bath.
  c.push(
    tube(
      [
        [-33, 5, 18],
        [-36, 5, 18],
        [-37, -5, 18],
        [-32, -5, 18],
      ],
      2.1,
    ),
  );
  c.push(block(-33, 8.7, 15.7, 4.2, 2.5, 3.3, 'dark'));
  // The charging gate rises in its guides to expose the bath. This is a
  // real change in occlusion; the hearth and refractories stay fixed.
  c.push(block(-33, 10.8, 11, 1.55, 2, 18, 'graphite') + block(-20, 10.8, 11, 1.55, 2, 18, 'graphite'));
  c.push(
    group(
      block(-32, 11.6, 13, 12.4, 1.5, 11, 'metal') +
        sequence(4, (i) =>
          line(
            [
              [-31.1, 13.15, 15.2 + i * 2.1],
              [-20.6, 13.15, 15.2 + i * 2.1],
            ],
            'gate-slat',
          ),
        ),
      'data-motion="charge-door"',
    ),
  );
  c.push(block(-33.5, 10.3, 29, 15.5, 2.7, 2.1, 'graphite'));

  // The launder tips out of the furnace to a water-cooled rectangular mould.
  c.push(block(11, -6, 0, 23, 17, 1.8, 'graphite'));
  for (const x of [12, 31]) c.push(block(x, -4, 1, 2, 12, 11, 'graphite'));
  c.push(
    group(
      block(19, -1.5, 2, 8.5, 8.5, 8, 'bright') + treads(19, 7, 10.18, 8.4, 0.2, 2.2),
      'data-motion="slab"',
    ),
  );
  c.push(
    block(14, -5, 10, 18, 13, 2, 'metal') +
      block(17, -3.6, 12, 13, 10.2, 1, 'graphite') +
      block(19, -2, 13, 8.4, 6.8, 0.75, 'heat'),
  );
  c.push(
    face(
      [
        [7, 1, 17],
        [15, 1, 16],
        [21, 1, 12.9],
        [21, 4, 12.9],
        [15, 4, 16],
        [7, 4, 17],
      ],
      'hot-launder',
    ),
  );
  c.push(
    group(
      line(
        [
          [7, 2.8, 17.3],
          [15, 2.8, 16.3],
          [21, 2.8, 13.4],
        ],
        'melt-thread',
        'pathLength="1" data-melt-stream="true"',
      ) +
        line(
          [
            [15, 3.4, 15.9],
            [21, 3.4, 13.1],
          ],
          'metal-glint',
        ),
      'data-motion="pour"',
    ),
  );
  c.push(
    tube(
      [
        [30, -4, 12],
        [33, -4, 12],
        [34, -4, 10],
        [34, 9, 10],
        [28, 9, 10],
      ],
      1.55,
    ),
  );
  for (const x of [17, 21, 25, 29])
    c.push(
      line(
        [
          [x, 8.8, 9.6],
          [x - 0.4, 8.8, 6.2],
        ],
        'water-mark',
      ),
    );
  c.push(
    line(
      [
        [13, 10, 2],
        [31, 10, 2],
      ],
      'detail',
    ),
  );
  return c.join('');
}
