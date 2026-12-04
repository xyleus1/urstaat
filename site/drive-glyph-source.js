// The four physical views of the 18/54-tooth reducer, shared with the original CAD film.
import { loadActuatorRenderer } from '../hero/load-renderer.js';

const TAU = Math.PI * 2;
const views = [
  { eye: [.44, -.62, .69], roll: -14, match: () => true },
  { eye: [.52, -.76, .39], roll: -20, match: (_, motion) => motion === 'sun' },
  { eye: [.28, -.40, .88], roll: -12, match: (name, motion) =>
      motion.startsWith('planet') || name.startsWith('input sun') },
  { eye: [.49, -.66, .58], roll: -17, match: name =>
      /outer bridge|hardened orbit pin|orbit pin socket|carrier thrust washer|carrier angular index/.test(name) },
];

function prepareView(master, spec, index, { Group, OrthographicCamera, Vector3 }) {
  const root = new Group(), groups = new Map();
  const eye = new Vector3(...spec.eye).normalize();
  const camera = new OrthographicCamera(-50, 50, 50, -50, .1, 450);
  camera.up.set(0, 0, 1).applyAxisAngle(eye, spec.roll * TAU / 360);
  camera.position.copy(eye).multiplyScalar(180);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  const right = new Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const up = new Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
  const pieces = [];
  master.traverse(obj => {
    if (!obj.isMesh) return;
    const { motion } = obj.userData;
    const name = obj.name.toLowerCase().replaceAll('_', ' ');
    if (name.includes('turning lines') || !spec.match(name, motion)) return;
    const piece = obj.clone();
    let pivot = groups.get(motion);
    if (!pivot) {
      const orbit = motion.startsWith('planet');
      pivot = { group: new Group(), x: orbit ? piece.position.x : 0, y: orbit ? piece.position.y : 0 };
      groups.set(motion, pivot);
      root.add(pivot.group);
    }
    piece.position.x -= pivot.x;
    piece.position.y -= pivot.y;
    pivot.group.add(piece);
    pieces.push(piece);
  });
  if (!pieces.length) throw Error('No geometry in transmission view ' + index);

  function pose(input) {
    const carrier = input / 4, c = Math.cos(carrier), s = Math.sin(carrier);
    for (const [motion, { group, x, y }] of groups) {
      if (motion === 'carrier') group.rotation.z = carrier;
      if (motion === 'sun') group.rotation.z = input;
      if (motion === 'cage') group.rotation.z = carrier * .5 * (1 - 1.39 / 28.31);
      if (motion.startsWith('planet')) {
        group.position.set(c * x - s * y, s * x + c * y, 0);
        group.rotation.z = -input / 2;
      }
    }
  }
  const pt = new Vector3();
  let left = Infinity, top = -Infinity, bottom = Infinity, farRight = -Infinity;
  // Fit the optical envelope over one full carrier turn, including the arms at their extremes.
  for (let j = 0; j < (index === 0 ? 1 : 20); j++) {
    pose(j / 20 * TAU * 4);
    root.updateMatrixWorld(true);
    for (const mesh of pieces) {
      const pos = mesh.geometry.getAttribute('position');
      for (let k = 0; k < pos.count; k += 3) {
        pt.fromBufferAttribute(pos, k).applyMatrix4(mesh.matrixWorld);
        const a = pt.dot(right), b = pt.dot(up);
        left = Math.min(left, a); farRight = Math.max(farRight, a);
        top = Math.max(top, b); bottom = Math.min(bottom, b);
      }
    }
  }
  const extent = Math.max(farRight-left,top-bottom) * .521;
  const cx = (left+farRight)/2, cy = (top+bottom)/2;
  Object.assign(camera, { left: cx-extent, right: cx+extent, top: cy+extent, bottom: cy-extent });
  camera.updateProjectionMatrix();
  pose(0);
  return {root, camera, eye, pose};
}

export function createDriveRigs(master, three) {
  return views.map((spec, index) => prepareView(master, spec, index, three));
}

// Size the physical views in CSS pixels before allocating the 2× drawing surface.
// The narrow spindle needs a larger viewport than the broad planetary train.
function composition(width, height) {
  const phone = width <= 700;
  const body = phone ? Math.min(.72 * width, height) : Math.min(.49 * width, 1.16 * height);
  // The assembly extends 21% past the left trim. On phones the detail views
  // descend diagonally so consecutive silhouettes have room to rotate.
  const placements = phone
    ? [[.29 * body, .55, body],
       [.573 * width, .261, Math.min(.425 * width, .47 * height)],
       [.775 * width, .62, Math.min(.302 * width, .34 * height)],
       [.872 * width, .87, Math.min(.25 * width, .28 * height)]]
    : [[.29 * body, .50, body],
       [.50 * width, .505, Math.min(.295 * width, .80 * height)],
       [.71 * width, .44, Math.min(.19 * width, .52 * height)],
       [.89 * width, .399, Math.min(.141 * width, .385 * height)]];
  return placements.map(([centerX, centerY, size]) => ({
    x: centerX - size / 2, y: height * (1 - centerY) - size / 2, size,
  }));
}

async function loadModelData(signal) {
  const url = new URL('./media/transmission/reducer.glb.gz', import.meta.url);
  const response = await fetch(url, { signal });
  if (!response.ok) throw Error('The transmission CAD could not be loaded.');
  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return buffer;
  if (typeof DecompressionStream === 'function') {
    const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).arrayBuffer();
  }
  const { gunzipSync } = await import('../research/part-2/taku-inflate.min.js');
  const decoded = gunzipSync(bytes);
  return decoded.buffer.slice(decoded.byteOffset, decoded.byteOffset + decoded.byteLength);
}

export async function createDriveGlyphSource(stage, { signal } = {}) {
  const [three, data] = await Promise.all([loadActuatorRenderer(), loadModelData(signal)]);
  signal?.throwIfAborted();
  const loader = new three.GLTFLoader().setMeshoptDecoder(three.MeshoptDecoder);
  const { scene: model } = await loader.parseAsync(data, '');
  signal?.throwIfAborted();

  const rigs = createDriveRigs(model, three);
  const geometries = new Set(), materials = new Set();
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    geometries.add(mesh.geometry);
    for (const material of [mesh.material].flat()) materials.add(material);
  });
  for (const material of materials) {
    material.roughness = .62;
    material.metalness = .12;
  }
  const { renderer, scene } = three.createActuatorStudio();
  renderer.setPixelRatio(2);
  renderer.autoClear = false;
  for (const { root, camera } of rigs) {
    // Move the authored camera rotation onto the part, so the hero's key,
    // fill and rim stay in the same positions relative to the viewer.
    root.quaternion.copy(camera.quaternion).invert();
    camera.quaternion.identity();
    camera.position.set(0, 0, 180);
    camera.updateMatrixWorld(true);
    root.visible = false;
    scene.add(root);
  }

  let windows = [], width = 0, height = 0, disposed = false;
  function resize(cssWidth, cssHeight) {
    const w = Math.max(1, Math.round(cssWidth)), h = Math.max(1, Math.round(cssHeight));
    if (disposed || (w === width && h === height)) return;
    width = w; height = h;
    renderer.setSize(w, h, false);
    windows = composition(w, h);
  }
  function draw(seconds) {
    if (disposed) return;
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    const angle = (seconds % 32) * TAU / 8;
    for (let i = 0; i < rigs.length; i++) {
      const { root, camera, pose } = rigs[i], { x, y, size } = windows[i];
      pose(angle);
      renderer.setViewport(x, y, size, size);
      renderer.setScissor(x, y, size, size);
      renderer.clearDepth();
      root.visible = true;
      renderer.render(scene, camera);
      root.visible = false;
    }
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    signal?.removeEventListener('abort', dispose);
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  const bounds = stage.getBoundingClientRect();
  resize(bounds.width, bounds.height);
  signal?.addEventListener('abort', dispose, { once: true });
  return { canvas: renderer.domElement, resize, draw, dispose };
}
