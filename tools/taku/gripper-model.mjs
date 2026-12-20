// DynaClaw exploded study. All parts share a 1:2 drawing scale so the long
// fingers and both ends of the exploded stack fit the cutaway shadow volume.
import { fileURLToPath } from 'node:url';
import * as T from '../../hero/node_modules/three/build/three.module.js';
import { NodeIO } from '../../hero/node_modules/@gltf-transform/core/dist/index.js';
import { ALL_EXTENSIONS } from '../../hero/node_modules/@gltf-transform/extensions/dist/index.js';
import { MeshoptDecoder } from '../../hero/node_modules/meshoptimizer/index.js';

const tau = 2 * Math.PI;
const sides = [-1, 1];
const xJaw = 17.5;

// Select whole solids that reach the mounting slide at the foot of each
// finger. A material split in the GLB leaves the back and its soft insert
// open along their shared seam. They are drawn separately below.
function isolateMount(geometry) {
  const positions = geometry.getAttribute('position');
  const indices = geometry.index.array;
  const roots = new Map();
  const ids = Array.from({ length: positions.count }, (_, i) => {
    // Weld positions across vertex-normal splits for the component search.
    const key = new T.Vector3().fromBufferAttribute(positions, i).toArray().join(',');
    if (!roots.has(key)) roots.set(key, i);
    return roots.get(key);
  });
  const root = (i) => {
    while (ids[i] !== i) i = ids[i];
    return i;
  };
  for (let i = 0; i < indices.length; i += 3) {
    const first = root(indices[i]);
    ids[root(indices[i + 1])] = first;
    ids[root(indices[i + 2])] = first;
  }
  const mounts = new Set();
  for (let i = 0; i < positions.count; i++) {
    if (positions.getZ(i) < -21) mounts.add(root(i));
  }
  const faces = indices.filter((i) => mounts.has(root(i)));
  if (!faces.length || faces.length === indices.length) throw Error('Could not separate the DynaClaw mount');
  geometry.setIndex(new T.BufferAttribute(faces, 1));
}

// Register the source geometry to the roll link, independent of the arm
// pose. The local jaw travel becomes X and the approach axis becomes Z.
async function exterior({ add }, { shell, machined }) {
  await MeshoptDecoder.ready;
  const path = fileURLToPath(new URL('../../research/part-2/assets/taku-desktop.glb', import.meta.url));
  const doc = await new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder })
    .read(path);
  const links = doc.getRoot().listNodes();
  const nodes = new Map(links.map((node) => [node.getName(), node]));
  const wrist = new T.Matrix4().fromArray(nodes.get('left_wrist_roll_link').getWorldMatrix()).invert();
  const frame = new T.Matrix4()
    .set(0, 0, 500, 0, -500, 0, 0, -14.26, 0, -500, 0, 0, 0, 0, 0, 1)
    .multiply(wrist);

  function surface(name, group, finish, center) {
    const source = nodes.get('left_' + name);
    if (!source) throw Error('Missing DynaClaw surface ' + name);
    source.traverse((node) => {
      if (!node.getMesh()) return;
      const matrix = frame.clone().multiply(new T.Matrix4().fromArray(node.getWorldMatrix()));
      for (const primitive of node.getMesh().listPrimitives()) {
        const geometry = new T.BufferGeometry();
        for (const key of ['POSITION', 'NORMAL']) {
          const input = primitive.getAttribute(key);
          const output = new T.BufferAttribute(new Float32Array(3 * input.getCount()), 3);
          for (let i = 0; i < input.getCount(); i++) output.setXYZ(i, ...input.getElement(i, []));
          geometry.setAttribute(key.toLowerCase(), output);
        }
        geometry.setIndex(new T.BufferAttribute(primitive.getIndices().getArray(), 1));
        geometry.applyMatrix4(matrix).translate(0, 0, -center);
        if (group === 4) isolateMount(geometry);
        add(group, finish, geometry);
      }
    });
  }
  surface('wrist_roll_link_surface_2', 0, shell, 51);
  surface('wrist_roll_link_surface_3', 0, shell, 51);
  surface('gripper_front_link_surface_2', 4, machined, 95);
  surface('gripper_rear_link_surface_2', 4, machined, 95);
}

// Loft radiused sections along the taper. The profile coordinates are
// [station, near face, far face] in the wrist frame. For a diagonal web
// the station runs across the pad and its two faces are measured along Z.
function loft(profile, radius, across = false) {
  const positions = [],
    indices = [];
  const halfWidth = (z) => 3 + 7 * T.MathUtils.clamp((10 - z) / 18, 0, 1) ** 2;
  const ring = 16;
  for (const [station, near, far] of profile) {
    const r = Math.min(radius, (far - near) * 0.46);
    const offset = positions.length / 3;
    for (let corner = 0; corner < 4; corner++) {
      const cy = corner < 2 ? 1 : -1;
      const center = corner === 1 || corner === 2 ? near + r : far - r;
      for (let j = 0; j < 4; j++) {
        const a = ((corner + j / 3) * Math.PI) / 2;
        const v = center + r * Math.cos(a);
        const x = across ? station : v;
        const z = across ? -v : station;
        const y = cy * (halfWidth(z) - r) + r * Math.sin(a);
        positions.push(x, y, z);
      }
    }
    if (!offset) continue;
    for (let i = 0; i < ring; i++) {
      const a = offset + i,
        b = offset + ((i + 1) % ring);
      indices.push(a - ring, b - ring, b, a - ring, b, a);
    }
  }
  // Duplicate the end rings to leave sharp shoulders on the cut faces.
  for (const side of sides) {
    const start = side < 0 ? 0 : (profile.length - 1) * ring;
    const f = positions.length / 3;
    positions.push(...positions.slice(3 * start, 3 * (start + ring)));
    for (let i = 1; i < ring - 1; i++) {
      if (side < 0) indices.push(f, f + i + 1, f + i);
      else indices.push(f, f + i, f + i + 1);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function socketHead({ circ, extrusion }, radius) {
  const cap = circ(0, 0, radius, T.Shape);
  const hex = new T.Path();
  const r = radius * 0.56;
  hex.moveTo(r, 0);
  for (let i = 1; i < 6; i++) {
    const a = (i * tau) / 6;
    hex.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  hex.closePath();
  cap.holes.push(hex);
  return extrusion(cap, 0.65, 0.08, 6);
}

// Width, reach, contact angle and web pitch follow the front and rear
// gripper surfaces of the desktop GLB. Each half is a rotation of the other.
function fingers(tools, { steel, machined, black, contactPad }) {
  const { add, extrusion, roundPath, circ, lathe } = tools;
  for (const side of sides) {
    const angle = side < 0 ? Math.PI : 0;
    const finger = (finish, geometry) => add(4, finish, geometry.rotateZ(angle));
    const pad = (geometry) => add(5, contactPad, geometry.translate(0, 0, -3.65).rotateZ(angle));
    const inner = (z) => Math.min(22.5, 19.1 - 0.55 * z);
    const spine = [
      [-19, 22.5, 25.65],
      [-18.6, 22.5, 25.95],
      [-9, 22.5, 25.95],
      [-8.5, 22.5, 26.5],
      [-8, 22.5, 27],
      [-7, 22.5, 26.75],
    ];
    for (let z = -6; z <= 10; z++) spine.push([z, inner(z), 23 - 0.57 * z]);
    spine.push(
      [16, inner(16), 13.85],
      [21, inner(21), 11],
      [25, 7.25, 8.75],
      [27.8, 6.05, 7.1],
      [28.6, 6.1, 6.65],
      [28.8, 6.2, 6.35],
    );
    finger(steel, loft(spine, 0.48));
    const seat = roundPath(14.8, 19.4, 1.4);
    for (const y of [-7.5, 7.5]) {
      seat.holes.push(circ(-2.4, y, 1.15));
      finger(
        black,
        lathe(
          [
            [0.9, -19],
            [1, -19],
            [1, -17.5],
            [1.42, -17.5],
            [1.42, -17.28],
            [0.9, -17.28],
            [0.9, -19],
          ],
          18,
        ).translate(16.25, y, 0),
      );
    }
    finger(steel, extrusion(seat, 1.15, 0.19, 8).translate(18.65, 0, -18.25));
    finger(
      machined,
      new T.CylinderGeometry(1.7, 1.7, 1.65, 20).rotateX(Math.PI / 2).translate(16.25, 0, -16.68),
    );
    finger(black, socketHead(tools, 1.64).translate(16.25, 0, -15.46));
    for (const y of [-3.75, 3.75]) {
      for (const z of [-15.5, -10.5]) {
        finger(
          black,
          socketHead(tools, 1.12)
            .rotateY(Math.PI / 2)
            .translate(27.74, y, z),
        );
        finger(
          machined,
          new T.CylinderGeometry(0.75, 0.75, 1.65, 14).rotateZ(Math.PI / 2).translate(26.65, y, z),
        );
      }
    }
    // A thin contact skin follows the tapered back through ten inclined
    // ribs. The skin curls into the end of its support near the fingertip.
    const backing = [],
      skin = [];
    const contact = (z) => 8.95 - 0.118 * z;
    for (let z = -17; z <= 10; z++) {
      backing.push([z, inner(z) - 1.08, inner(z)]);
      skin.push([z, contact(z), contact(z) + 1]);
    }
    pad(loft(skin, 0.24));
    pad(loft(backing, 0.24));
    for (let i = 0; i < 10; i++) {
      const a = -16.4 + i * 2.85,
        b = -16.5 + i * 2.21;
      const profile = [];
      for (let j = 0; j <= 4; j++) {
        const z = T.MathUtils.lerp(a, b, j / 4);
        const x = T.MathUtils.lerp(contact(a) + 0.8, inner(b) - 0.8, j / 4);
        profile.push([x, -z - 0.41, -z + 0.41]);
      }
      pad(loft(profile, 0.18, true));
    }
    pad(
      loft(
        [
          [10, contact(10), inner(10)],
          [11, 8.15, inner(11)],
          [13, 8.65, inner(13)],
          [15, 8, inner(15)],
          [17, 7.3, inner(17)],
          [21, 6.9, inner(21)],
          [25.5, 6.45, 7.05],
          [26.15, 6.4, 6.7],
        ],
        0.24,
      ),
    );
  }
}

// The internal transmission is an illustrative mechanism. The rotor shaft,
// pinion and opposing racks share one axis and the same reference pitch.
const teeth = 16,
  moduleSize = 0.8,
  pressure = Math.PI / 9;
const pitchRadius = (teeth * moduleSize) / 2;
const shaft = 2.1;

function pinionProfile() {
  const root = pitchRadius - 1.25 * moduleSize,
    tip = pitchRadius + moduleSize;
  const base = pitchRadius * Math.cos(pressure);
  const involute = (t) => Math.tan(t) - t;
  const section = tau / teeth;
  const points = [];
  for (let i = 0; i < teeth; i++) {
    const center = i * section;
    const polar = (r, a) => points.push(new T.Vector2(r * Math.cos(center + a), r * Math.sin(center + a)));
    const width = section / 4 + involute(pressure);
    polar(root, -section / 2);
    polar(root, -width - 0.022);
    for (const sign of sides) {
      for (let j = 0; j <= 5; j++) {
        const r = base + ((tip - base) * (sign < 0 ? j : 5 - j)) / 5;
        polar(r, sign * (width - involute(Math.acos(base / r))));
      }
    }
    polar(root, width + 0.022);
  }
  return new T.Shape(points);
}

function rackProfile() {
  const pitch = Math.PI * moduleSize;
  const tip = pitchRadius - moduleSize,
    root = pitchRadius + moduleSize * 1.25;
  const flank = (y) => pitch / 4 + (y - pitchRadius) * Math.tan(pressure) - 0.11;
  const rack = new T.Shape();
  rack.moveTo(-7 * pitch, root);
  for (let i = -7; i < 6; i++) {
    const x = (i + 0.5) * pitch;
    rack.lineTo(x - flank(root), root);
    rack.lineTo(x - flank(tip), tip);
    rack.lineTo(x + flank(tip), tip);
    rack.lineTo(x + flank(root), root);
  }
  rack.lineTo(6 * pitch, root);
  rack.lineTo(16.5, 6.25);
  rack.lineTo(23.8, 6.25);
  rack.lineTo(25, 7.45);
  rack.lineTo(25, 12.25);
  rack.lineTo(23.8, 13.45);
  rack.lineTo(11.4, 13.45);
  rack.lineTo(10, 12.05);
  rack.lineTo(-7 * pitch + 0.8, 12.05);
  rack.lineTo(-7 * pitch, 11.25);
  rack.closePath();
  return rack;
}

function drive(tools, { steel, black, machined, alloy, copper }) {
  const { add, lathe, tube } = tools;
  // Stepped back iron, turned end bell and the shaft's front bearing.
  add(
    1,
    alloy,
    lathe([
      [3, -7.5],
      [14.8, -7.5],
      [16.3, -6.1],
      [16.3, 4.8],
      [15.9, 5.2],
      [14.5, 5.2],
      [14.5, -5.5],
      [3, -5.5],
      [3, -7.5],
    ]),
  );
  add(
    1,
    machined,
    lathe([
      [15.9, 3.9],
      [16.5, 3.9],
      [16.5, 4.7],
      [16.15, 5.1],
      [15.9, 5.1],
    ]),
  );
  add(
    1,
    black,
    lathe([
      [shaft, -6],
      [7.2, -6],
      [7.55, -5.65],
      [7.55, 4.9],
      [7.1, 5.35],
      [shaft, 5.35],
      [shaft, -6],
    ]),
  );
  add(
    1,
    steel,
    lathe([
      [shaft, 5.25],
      [5.2, 5.25],
      [4.8, 5.65],
      [3, 5.65],
      [2.8, 6.15],
      [shaft, 6.15],
      [shaft, 5.25],
    ]),
  );
  add(
    1,
    machined,
    lathe([
      [0, -7.6],
      [shaft, -7.6],
      [shaft, 9.7],
      [shaft - 0.35, 10.05],
      [0, 10.05],
    ]),
  );
  add(
    1,
    steel,
    lathe(
      [
        [shaft, -7.75],
        [3.65, -7.75],
        [4, -7.5],
        [shaft, -7.5],
        [shaft, -7.75],
      ],
      36,
    ),
  );
  for (const x of sides) {
    for (const y of sides) add(1, black, socketHead(tools, 1.22).translate(8.6 * x, 8.6 * y, -7.87));
  }
  // Each tapered winding follows a tooth on a laminated stator. The conductor
  // makes seven full turns from the rotor clearance out to the yoke.
  const steps = 7 * 20;
  const corner = (v) => Math.sign(v) * Math.abs(v) ** 0.35;
  for (let i = 0; i < 12; i++) {
    const angle = (i * tau) / 12;
    const tooth = new T.BoxGeometry(6.5, 2.4, 8).translate(11.3, 0, 0).rotateZ(angle);
    add(1, alloy, tooth);
    add(1, steel, new T.BoxGeometry(0.54, 3.95, 9.0).translate(8.04, 0, 0).rotateZ(angle));
    const turns = [];
    for (let j = 0; j <= steps; j++) {
      const r = 8.72 + (j * 5.28) / steps;
      const a = (j * tau) / 20;
      turns.push(new T.Vector3(r, r * 0.21 * corner(Math.cos(a)), 4.9 * corner(Math.sin(a))));
    }
    add(1, copper, tube(turns, 0.34, steps, 5).rotateZ(angle));
  }
}

function transmission({ add, extrusion, circ, lathe }, { steel, alloy, machined, black }) {
  const gear = pinionProfile();
  gear.holes.push(circ(0, 0, shaft + 0.11));
  add(2, steel, extrusion(gear, 5.6, 0.035, 12));
  add(
    2,
    machined,
    lathe(
      [
        [shaft + 0.1, 2.8],
        [3.9, 2.8],
        [3.9, 3.6],
        [3.55, 3.95],
        [shaft + 0.28, 3.95],
        [shaft + 0.1, 3.78],
        [shaft + 0.1, 2.8],
      ],
      32,
    ),
  );
  for (const side of sides) {
    const rack = rackProfile();
    const angle = side === 1 ? 0 : Math.PI;
    for (const x of [xJaw - 3.1, xJaw + 3.1]) {
      rack.holes.push(circ(x, 10, 1.15));
      add(
        2,
        black,
        lathe(
          [
            [1.1, 2.52],
            [1.9, 2.52],
            [1.84, 2.8],
            [1.1, 2.8],
            [1.1, 2.52],
          ],
          18,
        )
          .translate(x, 10, 0)
          .rotateZ(angle),
      );
    }
    add(2, machined, extrusion(rack, 5, 0.045, 9).rotateZ(angle));
    add(2, alloy, new T.BoxGeometry(25, 0.58, 0.32).translate(-3.25, 10.65, 2.47).rotateZ(angle));
  }
}

function guides(tools, { machined, steel, brass, alloy, black, gasket }) {
  const { add, extrusion, roundPath, circ, lathe } = tools;
  const railRadius = 1.8,
    railY = 10;
  const sleeve = (r, bore, length) => {
    const z = length / 2;
    return lathe(
      [
        [bore, -z],
        [r - 0.15, -z],
        [r, 0.15 - z],
        [r, z - 0.15],
        [r - 0.15, z],
        [bore, z],
        [bore, -z],
      ],
      24,
    ).rotateY(Math.PI / 2);
  };
  const socket = (x, y) => add(3, black, socketHead(tools, 1.58).translate(x, y, 4.79));
  for (const side of sides) {
    const x = xJaw * side;
    add(
      3,
      steel,
      new T.CylinderGeometry(railRadius, railRadius, 79.6, 28)
        .rotateZ(Math.PI / 2)
        .translate(0, side * railY, 0),
    );
    // Build the end supports and jaw slides around the two horizontal bores.
    for (const fixed of [false, true]) {
      const center = fixed ? 36.6 * side : x;
      const width = fixed ? 6.4 : 13.2;
      const crossSection = roundPath(8.6, fixed ? 32 : 29, 1.3);
      for (const y of [-railY, railY]) {
        crossSection.holes.push(circ(0, y, fixed ? 2.02 : 2.94));
        if (fixed) continue;
        add(3, brass, sleeve(2.72, 1.9, width + 1.45).translate(center, y, 0));
        for (const sign of sides) {
          add(3, gasket, sleeve(3.24, 2.72, 0.52).translate(center + (sign * (width + 0.73)) / 2, y, 0));
        }
      }
      const body = extrusion(crossSection, width, 0.19, 9)
        .rotateY(Math.PI / 2)
        .translate(center, 0, 0);
      add(3, fixed ? alloy : machined, body);
      if (fixed) {
        for (const y of [-railY, railY]) socket(center, y);
      } else {
        const seat = roundPath(14.2, 15.2, 1.4);
        for (const dx of [-3.1, 3.1]) {
          for (const y of [-4, 4]) {
            seat.holes.push(circ(dx, y, 1.34));
            add(
              3,
              black,
              sleeve(1.2, 0.86, 1.34)
                .rotateY(-Math.PI / 2)
                .translate(x + dx, y, 5.25),
            );
          }
          socket(center + dx, side * railY);
        }
        add(3, alloy, extrusion(seat, 1.35, 0.11, 7).translate(x, 0, 5.25));
      }
    }
  }
}

// At the precision of the packed file some faces on the jaw mounts and
// along the motor shaft axis collapse to points or lines.
function cullCollapsed(geometry, precision) {
  if (!geometry.index) return;
  const positions = geometry.getAttribute('position');
  const ids = geometry.index.array;
  const faces = [];
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  const read = (v, i) => v.fromBufferAttribute(positions, ids[i]).multiplyScalar(precision).round();
  for (let i = 0; i < ids.length; i += 3) {
    read(a, i);
    read(b, i + 1);
    read(c, i + 2);
    if (b.sub(a).cross(c.sub(a)).lengthSq()) faces.push(ids[i], ids[i + 1], ids[i + 2]);
  }
  geometry.setIndex(faces);
}

export async function buildGripper({ add, precision, ...tools }, finishes) {
  tools.add = (group, material, geometry) => {
    cullCollapsed(geometry, precision);
    add(group, material, geometry);
  };
  await exterior(tools, finishes);
  drive(tools, finishes);
  transmission(tools, finishes);
  guides(tools, finishes);
  fingers(tools, finishes);
}
