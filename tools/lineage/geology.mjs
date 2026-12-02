import { pathOf } from './iso.mjs';
import {
  project,
  pointString,
  path,
  line,
  face,
  group,
  block,
  barrel,
  tube,
  disc,
  circle,
} from './drawing.mjs';

// Hydro's Paragominas process sections show a shallow bauxite horizon below
// topsoil and overburden. The cut exposes that horizon at the advancing face.
const surface = [
  [-49, 23.1],
  [-43, 24.5],
  [-29, 24.2],
  [-25, 23.3],
  [-23, 19.0],
  [-18, 18.4],
  [-11, 18.8],
  [-8, 17.9],
  [-6, 13.8],
  [1, 13.5],
  [4, 12.6],
  [6, 9.2],
  [12, 8.7],
  [24, 8.9],
  [28, 7.3],
  [31, 4.3],
  [45, 4.0],
];
const nearY = 13;
const farY = -15;
const tilted = (x, z, i) => [
  x + Math.sin(i * 1.3) * 2.4,
  farY + Math.sin(i * 0.78) * 1.3,
  z + Math.sin(i) * 0.4,
];
const bed = (x, k) => 4.1 + 1.5 * k + Math.sin(x * 0.087 + k * 0.22) * 0.62 + Math.cos(x * 0.21) * 0.24;

function rockSection() {
  const outer = surface.concat([
    [46, -1.2],
    [35, -2.6],
    [22, -2.1],
    [10, -2.9],
    [-8, -2.2],
    [-26, -3],
    [-42, -1.9],
    [-49, 0.2],
  ]);
  const front = (points) =>
    pathOf(
      points.map(([x, z]) => project(x, nearY, z)),
      true,
    );
  const xs = Array.from({ length: 25 }, (_, i) => -51 + i * 4.2);
  const rock = [path(front(outer), 'mine-earth')];
  const vein = xs.map((x) => [x, bed(x, 2)]).concat(xs.toReversed().map((x) => [x, bed(x, 0)]));
  let interior = path(front(vein), 'ore-seam');
  for (let k = 0; k < 6; k++) {
    const points = xs.map((x) => [x, nearY, bed(x, k) + (k > 2 ? k * 0.82 : 0)]);
    interior += line(points, k === 1 ? 'ore-grain' : 'earth-seam');
  }
  for (let i = 0; i < 59; i++) {
    const x = -48 + ((i * 37) % 94),
      z = bed(x, 0.24 + ((i * 3) % 17) * 0.089);
    interior += line(
      [
        [x, nearY, z],
        [x + 0.65 + (i % 4) * 0.18, nearY, z + 0.34 - (i % 3) * 0.17],
      ],
      'ore-fleck',
    );
  }
  for (let i = 0; i < 45; i++) {
    const x = -48 + ((i * 29) % 94),
      z = 11 + ((i * 11) % 19) * 0.57;
    interior += line(
      [
        [x, nearY, z],
        [x + 0.75, nearY, z + 0.18],
      ],
      'earth-dry',
    );
  }
  rock.push(
    `<clipPath id="ll-mine-cut"><path d="${front(outer)}"/></clipPath>`,
    group(interior, 'clip-path="url(#ll-mine-cut)"'),
  );
  // Each top has its own edge and subtle working marks. The deposit stays
  // continuous under the benches, then ends where the ore has been removed.
  for (let i = 0; i < surface.length - 1; i++) {
    const [xa, za] = surface[i],
      [xb, zb] = surface[i + 1];
    const rearA = tilted(xa, za, i),
      rearB = tilted(xb, zb, i + 1);
    const nearA = [xa, nearY, za],
      nearB = [xb, nearY, zb];
    rock.push(
      face(
        [rearA, rearB, nearB, nearA],
        zb < za - 2.5 ? 'bench-wall' : za < 10 ? 'worked-ore' : 'bench-top',
      ),
    );
    if (xb - xa > 4.5)
      for (let j = 0; j < 3; j++) {
        const u = (j + 1) / 4;
        const a = nearA.map((v, k) => v + (rearA[k] - v) * u),
          b = nearB.map((v, k) => v + (rearB[k] - v) * u);
        rock.push(
          line(
            [a.map((v, k) => v + (b[k] - v) * 0.16), b.map((v, k) => v + (a[k] - v) * 0.12)],
            'mine-raking',
          ),
        );
      }
  }
  return rock.join('');
}
function excavator() {
  let body = block(6, -5, 9, 16, 5, 1.25, 'graphite') + block(5, -4, 10.1, 17, 5, 2.3, 'dark');
  for (const x of [7, 10.8, 14.6, 18.4, 20.5])
    body += disc(x, 1.3, 11.3, 1.05, 'hub', circle(0.65, 'rim'));
  body += block(8, -5, 12.4, 13, 6.2, 2.4, 'graphite') + block(15, -5, 14.8, 6, 6.2, 4.5, 'metal');
  body += face(
    [
      [8, 1.25, 14.7],
      [14, 1.25, 14.7],
      [13.5, 1.25, 21.5],
      [9.3, 1.25, 21.3],
    ],
    'cab',
  );
  body += face(
    [
      [9, 1.36, 16.8],
      [12.9, 1.36, 16.8],
      [12.6, 1.36, 20.4],
      [9.8, 1.36, 20.4],
    ],
    'cab-glass',
  );
  const boom =
    face(
      [
        [9, -0.1, 15.8],
        [2, -0.1, 28.1],
        [-3, -0.1, 30.7],
        [-12, -0.1, 24.2],
        [-16, -0.1, 17.5],
        [-13.7, -0.1, 17.8],
        [-10.5, -0.1, 23.1],
        [-3.1, -0.1, 27.6],
        [0.4, -0.1, 26.4],
        [6.4, -0.1, 15.8],
      ],
      'excavator',
    ) +
    tube(
      [
        [8, 1, 15.5],
        [1.8, 1, 24.9],
        [-2, 1, 28.3],
      ],
      0.85,
    ) +
    line(
      [
        [-2.5, 0.8, 28.8],
        [-9, 0.8, 23.5],
        [-14.2, 0.8, 18.1],
      ],
      'detail',
    );
  const tip = face(
    [
      [-15.4, -0.15, 18.5],
      [-18.2, -0.15, 17.4],
      [-19.3, -0.15, 13.7],
      [-16.6, -0.15, 14.1],
      [-13, -0.15, 16.5],
      [-13.9, -0.15, 17.8],
    ],
    'bucket-metal',
  );
  return (
    body +
    group(
      boom +
        group(tip, `data-motion="bucket-tip" data-pivot="${pointString(project(-14.5, -0.1, 17.9))}"`),
      `data-motion="bucket" data-pivot="${pointString(project(8, 0, 16))}"`,
    )
  );
}
function minePump() {
  let plant =
    block(33, -3, 4.3, 13, 8.8, 1.4, 'graphite') +
    block(34.8, -2, 5.4, 1.4, 6, 6.6, 'metal') +
    block(43, -2, 5.4, 1.4, 6, 6.6, 'metal');
  plant += group(
    face(
      [
        [36, -0.5, 14],
        [38, -0.5, 15.1],
        [39.8, -0.5, 13.8],
        [38, -0.5, 13],
      ],
      'ore-chip',
    ) +
      face(
        [
          [40, -1, 15.6],
          [42, -1, 16.9],
          [43.5, -1, 14.8],
          [41.4, -1, 14],
        ],
        'ore-chip',
      ),
    'data-motion="ore-chip"',
  );
  plant +=
    face(
      [
        [33, -2, 13.5],
        [44.8, -2, 13.5],
        [42, -2, 8.8],
        [37, -2, 8.8],
      ],
      'guard-lip',
    ) +
    face(
      [
        [44.8, -2, 13.5],
        [48, -7, 13.5],
        [45.5, -7, 8.8],
        [42, -2, 8.8],
      ],
      'guard',
    );
  return (
    plant +
    barrel(46, -3.5, 7, 2, 4.5, { face: circle(0.8, 'rim') }) +
    tube(
      [
        [45.5, -0.4, 6],
        [48, -0.4, 6],
        [51, 0.4, 5.4],
      ],
      1.75,
    )
  );
}
export function paragominasSection() {
  return rockSection() + excavator() + minePump();
}
