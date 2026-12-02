// Bake the landing projection from the editable transmission's four physical views.
import { DepthTexture, Group, Matrix4, MeshDepthMaterial, OrthographicCamera, Scene,
  ShaderMaterial, Vector3, WebGLRenderer, WebGLRenderTarget } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { MeshoptDecoder } from 'meshoptimizer/decoder';

const TAU = Math.PI * 2;
const fieldSize = 384;
const detailSize = 128;
const positions = [[0, 0, fieldSize], [fieldSize, 0, detailSize],
  [fieldSize, detailSize, detailSize], [fieldSize, detailSize * 2, detailSize]];

// Broad studio reflectors and the CAD's baked contact shadows produce continuous
// values even across very small tooth flanks. Keep the camera grain fixed through the turn.
const vertexShader = `
  attribute vec4 color;
  varying vec3 normalWorld;
  varying vec3 surface;
  varying float occlusion;
  void main() {
    vec4 p = modelMatrix * vec4(position, 1.);
    normalWorld = normalize(mat3(modelMatrix) * normal);
    surface = p.xyz;
    occlusion = color.r;
    gl_Position = projectionMatrix * viewMatrix * p;
  }`;
const fragmentShader = `
  precision highp float;
  uniform float reflectance;
  uniform vec3 eye;
  uniform sampler2D shadowDepth;
  uniform mat4 shadowProjection;
  varying vec3 normalWorld;
  varying vec3 surface;
  varying float occlusion;
  float lightBox(vec3 r, vec3 direction, vec3 across, float width, float height) {
    vec3 d = normalize(direction);
    vec3 x = normalize(across - dot(across, d) * d);
    vec3 y = cross(d, x);
    float facing = dot(r, d);
    vec2 p = vec2(dot(r, x) / width, dot(r, y) / height);
    return smoothstep(.14, .62, facing) * exp(-2.25 * dot(p, p));
  }
  void main() {
    vec3 n = normalize(normalWorld);
    vec3 r = reflect(-eye, n);
    vec3 toLight = normalize(vec3(-46., -64., 95.) - surface * .72);
    float key = max(0., dot(n, toLight));
    float sky = .5 + .5 * n.z;
    float sheen = lightBox(r, vec3(-.36, .42, .86) - surface * .004,
      vec3(.68, .68, 0.), .40, .92);
    float rimBox = lightBox(r, vec3(.78, -.49, .36) - surface * .003,
      vec3(.23, .64, .72), .25, .93);
    float velvet = pow(1. - max(dot(n, eye), 0.), 2.5);
    vec4 lightSpace = shadowProjection * vec4(surface,1.);
    vec3 shadowPoint = lightSpace.xyz / lightSpace.w * .5 + .5;
    float rawLight = 0.;
    float bias = .00044 + .00072 * (1.-key);
    for (int i=0; i<16; ++i) {
      float theta = float(i) * 2.399963;
      vec2 sampleOffset = vec2(cos(theta),sin(theta)) * sqrt((float(i)+.5)/16.) * .0148;
      rawLight += step(shadowPoint.z-bias,texture2D(shadowDepth,shadowPoint.xy+sampleOffset).r)/16.;
    }
    float shadow = smoothstep(.08,.96,rawLight);
    float silk = .5+.5*sin(dot(surface,vec3(.034,-.026,.043))+.53);
    float l = (.046 + reflectance * (.076 + (.32+.115*silk)*key*shadow + .095 * sky)
      + reflectance * (.53 * sheen + .42 * rimBox + .115 * velvet) * mix(.60,1.,shadow))
      * mix(.38, 1., occlusion * occlusion);
    l = pow(clamp(l, 0., 1.), .82);
    float dust = fract(sin(dot(floor(gl_FragCoord.xy), vec2(27.31, 63.13))) * 17423.23);
    l += (dust - .5) * .021;
    gl_FragColor = vec4(l * vec3(.953, .977, 1.), 1.);
  }`;

const reflectance = {
  'cast iron': .30, 'black oxide': .17, 'blued steel': .43, 'ground steel': .71,
  'cut steel': .84, 'turned titanium': .68, 'bearing steel': .72, 'spring steel': .46,
  seal: .14, 'race cage': .39, 'phosphated steel': .34, 'polished ball': .92, 'brass witness': .87,
};
const views = [
  { eye: [.44, -.62, .69], roll: -14, match: () => true },
  { eye: [.52, -.76, .39], roll: -20, match: (_, motion) => motion === 'sun' },
  { eye: [.28, -.40, .88], roll: -12, match: (name, motion) =>
      motion.startsWith('planet') || name.startsWith('input sun') },
  { eye: [.49, -.66, .58], roll: -17, match: name =>
      /outer bridge|hardened orbit pin|orbit pin socket|carrier thrust washer|carrier angular index/.test(name) },
];

function prepareView(master, spec, index, shadowMap, shadowCamera) {
  const scene = new Scene(), groups = new Map(), materials = new Map();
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
    const { motion, finish } = obj.userData;
    const name = obj.name.toLowerCase().replaceAll('_', ' ');
    if (name.includes('turning lines') || !spec.match(name, motion)) return;
    const piece = obj.clone();
    let pivot = groups.get(motion);
    if (!pivot) {
      const orbit = motion.startsWith('planet');
      pivot = { group: new Group(), x: orbit ? piece.position.x : 0, y: orbit ? piece.position.y : 0 };
      groups.set(motion, pivot);
      scene.add(pivot.group);
    }
    piece.position.x -= pivot.x;
    piece.position.y -= pivot.y;
    if (!materials.has(finish)) materials.set(finish, new ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { reflectance: { value: reflectance[finish] ?? .6 },
        eye: { value: eye }, shadowDepth: {value: shadowMap.depthTexture},
        shadowProjection: {value:new Matrix4().multiplyMatrices(shadowCamera.projectionMatrix,shadowCamera.matrixWorldInverse)} },
    }));
    piece.material = materials.get(finish);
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
    scene.updateMatrixWorld(true);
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
  return {scene,camera,pose};
}

export async function createFieldStudio(canvas) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const response = await fetch('/site/media/transmission/reducer.glb.gz');
  if (!response.ok) throw Error('Could not load transmission');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const decoded = bytes[0] === 31 ? gunzipSync(bytes) : bytes;
  const gltf = await loader.parseAsync(decoded.buffer.slice(decoded.byteOffset,decoded.byteOffset+decoded.byteLength), '');
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(fieldSize + detailSize, fieldSize, false);
  renderer.setClearColor(0, 0);
  renderer.autoClear = false;
  const shadowMap=new WebGLRenderTarget(512,512);
  shadowMap.depthTexture=new DepthTexture(512,512);
  const shadowCamera=new OrthographicCamera(-46,46,46,-46,40,200);
  shadowCamera.position.set(-46,-64,95);
  shadowCamera.lookAt(0,0,0);
  shadowCamera.updateMatrixWorld(true);
  const depth=new MeshDepthMaterial();
  const studios = views.map((spec, i) => prepareView(gltf.scene, spec, i, shadowMap,shadowCamera));
  return function draw(t) {
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    for (const [i, view] of studios.entries()) {
      const [x, y, w] = positions[i];
      view.pose(t * 4 * TAU);
      renderer.setRenderTarget(shadowMap);
      renderer.setScissorTest(false);
      renderer.clear();
      view.scene.overrideMaterial=depth;
      renderer.render(view.scene,shadowCamera);
      view.scene.overrideMaterial=null;
      renderer.setRenderTarget(null);
      renderer.setScissorTest(true);
      renderer.setViewport(x, fieldSize-y-w, w, w);
      renderer.setScissor(x, fieldSize-y-w, w, w);
      renderer.render(view.scene, view.camera);
    }
  };
}
