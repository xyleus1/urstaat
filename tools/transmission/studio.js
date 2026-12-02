import {
  ACESFilmicToneMapping,
  Color,
  CubeUVReflectionMapping,
  DataTexture,
  DataUtils,
  DirectionalLight,
  Group,
  HalfFloatType,
  HemisphereLight,
  InstancedMesh,
  LinearFilter,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  RGBAFormat,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { CY, CX, DEG, HEIGHT, SCALE, eye, up } from './plate.js';

const PROBE = new URL('../site/media/transmission/studio.probe.gz', import.meta.url);
const MODEL = new URL('../site/media/transmission/reducer.glb.gz', import.meta.url);
const STUDIO_WIDTH = 640;
const paints = {
  'cast iron': ['#666c6c', 0.77, 0.53],
  'black oxide': ['#303231', 0.73, 0.48],
  'blued steel': ['#697173', 0.91, 0.365],
  'ground steel': ['#d1d5d0', 0.92, 0.31],
  'cut steel': ['#d7d7cd', 0.91, 0.24],
  'turned titanium': ['#adb6b7', 0.9, 0.32],
  'bearing steel': ['#e1e0d6', 0.94, 0.22],
  'spring steel': ['#6d7476', 0.9, 0.29],
  seal: ['#242625', 0.17, 0.79],
  'race cage': ['#616965', 0.76, 0.43],
  'phosphated steel': ['#494d4b', 0.78, 0.5],
  'polished ball': ['#d2d5d3', 0.97, 0.115],
  'brass witness': ['#eabe55', 0.77, 0.31],
};

async function fetchBytes(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw Error('Transmission asset unavailable');
  const bytes = new Uint8Array(await response.arrayBuffer());
  return bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes;
}
function studioProbe(bytes) {
  const header = new DataView(bytes.buffer, bytes.byteOffset, 4);
  const width = header.getUint16(0, true),
    height = header.getUint16(2, true);
  if (width !== 336 || height !== 256 || bytes.length !== width * height * 4 + 4)
    throw Error('Invalid studio probe');
  const pixels = bytes.subarray(4),
    linear = new Uint16Array(pixels.length);
  const half = new Uint16Array(65026);
  for (let i = 0; i < half.length; i++) half[i] = DataUtils.toHalfFloat(i * (8 / 65025));
  for (let y = 0; y < height; y++) {
    const row = y * width * 4;
    for (let x = 4; x < width * 4; x++)
      pixels[row + x] = (pixels[row + x] + pixels[row + x - 4]) & 255;
  }
  for (let i = 0; i < pixels.length; i += 4) {
    const m = pixels[i + 3];
    linear[i] = half[pixels[i] * m];
    linear[i + 1] = half[pixels[i + 1] * m];
    linear[i + 2] = half[pixels[i + 2] * m];
    linear[i + 3] = 0x3c00;
  }
  const texture = new DataTexture(linear, width, height, RGBAFormat, HalfFloatType);
  texture.mapping = CubeUVReflectionMapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return texture;
}
function finishMaterial(name) {
  const [color, metalness, roughness] = paints[name] ?? paints['ground steel'];
  const material = new MeshStandardMaterial({
    color: new Color(color),
    metalness,
    roughness,
    vertexColors: true,
    envMapIntensity: 1.08,
  });
  const dark = ['cast iron', 'black oxide', 'seal', 'phosphated steel', 'race cage'].includes(name);
  const polish = name === 'polished ball',
    brass = name === 'brass witness';
  const reflectance = dark ? 0.12 : polish ? 0.89 : name === 'blued steel' ? 0.28 : 0.67;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.turnedFinish = {
      value: new Vector3(reflectance, dark ? 0.025 : 0.053, brass ? 0.8 : 0.2),
    };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vTurnedPosition; varying vec3 vStudioPosition; varying vec2 vRadialWorld;',
      )
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvTurnedPosition=position * 0.002; mat4 partMatrix=modelMatrix;\n#ifdef USE_INSTANCING\npartMatrix=partMatrix*instanceMatrix;\n#endif\nvStudioPosition=(partMatrix*vec4(position,1.0)).xyz; vRadialWorld=(partMatrix*vec4(position.xy,0.,0.)).xy;',
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `
        #include <common>
        uniform vec3 turnedFinish;
        varying vec3 vTurnedPosition;
        varying vec3 vStudioPosition; varying vec2 vRadialWorld;
        float reflector(vec3 p, vec3 r, vec3 origin, vec3 u, vec3 v, vec2 sizes, float softEdge){
          vec3 n=normalize(cross(u,v));
          float incidence=dot(r,n);
          if (abs(incidence)<0.08) return 0.0;
          float dist=dot(origin-p,n)/incidence;
          if(dist<0.0)return 0.0;
          vec3 d=p+r*dist-origin;
          vec2 edge=abs(vec2(dot(d,u),dot(d,v)))-sizes;
          return 1.0-smoothstep(-softEdge,softEdge,max(edge.x,edge.y));
        }
        float toolWave(float coordinate){
          return sin(6.2831853*coordinate)*(1.0-smoothstep(.24,.82,fwidth(coordinate)));
        }`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        float stockRadius=length(vTurnedPosition.xy);
        float lathe=toolWave(stockRadius*1.95+vTurnedPosition.z*2.9);
        roughnessFactor=clamp(roughnessFactor+lathe*turnedFinish.y,0.065,1.0);
        `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
        vec3 metalN=normalize(inverseTransformDirection(normal,viewMatrix));
        vec3 viewRay=normalize(inverseTransformDirection(vec3(0.,0.,1.),viewMatrix));
        vec3 reflected=reflect(-viewRay,metalN);
        vec3 studioP=vStudioPosition;
        // Planar reflector parallax is essential at this scale. A distant map
        // alone gives the same flat grey value to every coaxial machined face.
        float silk=reflector(studioP,reflected,vec3(-48.,58.,62.),
          vec3(.944,.330,0.),vec3(-.330,.944,0.),vec2(17.0,45.0),9.0);
        float strip=reflector(studioP,reflected,vec3(-2.,39.,59.),
          vec3(.979,.202,0.),vec3(-.202,.979,0.),vec2(3.2,45.),4.0);
        float rimStrip=reflector(studioP,reflected,vec3(0.,-71.,15.),
          vec3(1.,0.,0.),vec3(0.,0.,1.),vec2(45.,4.0),4.5);
        vec2 rp=vTurnedPosition.xy;
        float t=atan(rp.y,rp.x);
        float fan=.26+.74*pow(abs(cos(atan(vRadialWorld.y,vRadialWorld.x)+.48)),3.4);
        float brushed=toolWave(stockRadius*1.39+.13*sin(t*2.0));
        float normalFace=abs(metalN.z);
        float grainCoord=dot(vTurnedPosition,vec3(7.3,4.7,2.1));
        float fineGrain=toolWave(grainCoord)*.5;
        float albedo=clamp(.90+normalFace*(.037*brushed+.013*fineGrain),.73,1.06);
        float localOcclusion=mix(.72,1.0,smoothstep(-6.0,5.0,studioP.z));
        float room=turnedFinish.x*(.045+1.45*silk+1.07*strip+.98*rimStrip);
        vec3 reflectedPaint=mix(vec3(.92,.96,1.0),diffuseColor.rgb,turnedFinish.z);
        float field=.29+.18*(1.0-normalFace);
        outgoingLight=(outgoingLight*field+reflectedPaint*room*(.45+.55*fan))*albedo*localOcclusion;
        float frontCut=0.0;
        if(length(studioP.xy)>28.7 && studioP.z> -8.17){
          vec2 n1=vec2(.997564,.069756),n2=vec2(.275637,.961262);
          vec2 r1=vec2(.069756,-.997564),r2=vec2(.961262,-.275637);
          float faceA=smoothstep(.9992,.99997,abs(dot(metalN.xy,n1)))*step(0.,dot(studioP.xy,r1))*(1.-smoothstep(.014,.095,abs(dot(studioP.xy,n1))));
          float faceB=smoothstep(.9992,.99997,abs(dot(metalN.xy,n2)))*step(0.,dot(studioP.xy,r2))*(1.-smoothstep(.014,.095,abs(dot(studioP.xy,n2))));
          frontCut=clamp(faceA+faceB,0.,1.);
        }
        float sectionTool=toolWave(studioP.z*.89+length(studioP.xy)*.71);
        outgoingLight=mix(outgoingLight,vec3(.275,.289,.278)*(.94+.18*sectionTool),frontCut*.81);
        #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
        outgoingLight*=mix(.20,1.0,pow(vColor.r,1.55));
        #endif
        #include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => 'transmission-finish-v3';
  return material;
}

export async function createStudio(stage, onLoss, signal, candidate) {
  performance.mark('transmission:studio-start');
  const { canvas, gl, options } = candidate;
  const renderer = new WebGLRenderer({ ...options, canvas, context: gl });
  performance.mark('transmission:context');
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  let environment, root;
  const scene = new Scene(),
    materials = new Map(),
    motionGroups = new Map();
  const instanced = [];
  const camera = new OrthographicCamera(
    -CX / SCALE,
    (STUDIO_WIDTH - CX) / SCALE,
    CY / SCALE,
    -(HEIGHT - CY) / SCALE,
    0.1,
    400,
  );
  camera.position.set(...eye).multiplyScalar(165);
  camera.up.set(...up);
  camera.lookAt(0, 0, 0);
  const key = new DirectionalLight(0xfff6e9, 1.9);
  key.position.set(-39, -56, 86);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -43,
    right: 43,
    top: 43,
    bottom: -43,
    near: 40,
    far: 190,
  });
  key.shadow.normalBias = 0.055;
  key.shadow.bias = -0.00008;
  key.shadow.radius = 1.25;
  const fill = new DirectionalLight(0xe8edee, 0.73);
  fill.position.set(-10, 67, 59);
  const rim = new DirectionalLight(0xfff3dd, 1.05);
  rim.position.set(67, 3, 30);
  scene.add(key, fill, rim, new HemisphereLight(0xf7f8ee, 0x333232, 0.27));
  let disposed = false,
    lastPhase = null;
  function onContextLost(event) {
    event.preventDefault();
    onLoss();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    canvas.removeEventListener('webglcontextlost', onContextLost);
    const geometry = new Set();
    root?.traverse((node) => {
      if (node.geometry) geometry.add(node.geometry);
    });
    for (const g of geometry) g.dispose();
    for (const object of instanced) object.dispose();
    for (const material of materials.values()) material.dispose();
    key.shadow.map?.dispose();
    environment?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove?.();
  }
  function draw(degrees) {
    if (disposed || degrees === lastPhase) return;
    lastPhase = degrees;
    const a = degrees * DEG,
      c = Math.cos(a / 4),
      s = Math.sin(a / 4);
    for (const [motion, { group, x, y }] of motionGroups) {
      if (motion === 'carrier') group.rotation.z = a / 4;
      else if (motion === 'sun') group.rotation.z = a;
      else if (motion === 'cage') group.rotation.z = a * 0.25 * 0.5 * (1 - 1.39 / 28.31);
      else if (motion.startsWith('planet-')) {
        group.position.set(c * x - s * y, s * x + c * y, 0);
        group.rotation.z = -a / 2;
      }
    }
    renderer.render(scene, camera);
  }
  function resize(width, height) {
    // Keep one backing resolution for every pose. At card size a retina phone
    // gets the extra tooth-edge samples without allocating a desktop-sized buffer.
    const ratio = Math.min(
      candidate.pixelRatio ?? globalThis.devicePixelRatio ?? 1,
      2.5,
      Math.sqrt(500000 / Math.max(1, width * 0.64 * height)),
    );
    const w = Math.max(1, Math.round(width * 0.64 * ratio)),
      h = Math.max(1, Math.round(height * ratio));
    if (canvas.width === w && canvas.height === h) return;
    renderer.setSize(w, h, false);
    lastPhase = null;
  }
  try {
    const [decoded, lightBytes] = await Promise.all([
      fetchBytes(MODEL, signal),
      fetchBytes(PROBE, signal),
    ]);
    performance.mark('transmission:download');
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.parseAsync(
      decoded.buffer.slice(decoded.byteOffset, decoded.byteOffset + decoded.byteLength),
      '',
    );
    performance.mark('transmission:decode');
    root = gltf.scene.children[0];
    root.scale.setScalar(1);
    const importedMaterials = new Set(),
      pieces = [];
    root.traverse((object) => {
      if (object.isMesh) pieces.push(object);
    });
    const castings = new Map();
    for (const object of pieces) {
      const { finish, motion } = object.userData;
      importedMaterials.add(object.material);
      if (!materials.has(finish)) materials.set(finish, finishMaterial(finish));
      object.material = materials.get(finish);
      object.castShadow = !/floor|punch|index|turning|quadrant|recess|retaining.wire/i.test(
        object.name,
      );
      object.receiveShadow = true;
      let pivot = motionGroups.get(motion);
      if (!pivot) {
        const group = new Group();
        group.name = motion;
        const orbiting = motion?.startsWith('planet-');
        const x = orbiting ? object.position.x : 0,
          y = orbiting ? object.position.y : 0;
        group.position.set(x, y, 0);
        root.add(group);
        pivot = { group, x, y };
        motionGroups.set(motion, pivot);
      }
      object.position.x -= pivot.x;
      object.position.y -= pivot.y;
      pivot.group.add(object);
      const key = motion + object.geometry.uuid + finish;
      if (!castings.has(key)) castings.set(key, []);
      castings.get(key).push(object);
    }
    for (const repeated of castings.values()) {
      if (repeated.length < 3) continue;
      const master = repeated[0],
        parent = master.parent;
      const instances = new InstancedMesh(master.geometry, master.material, repeated.length);
      instances.name = master.name;
      instances.castShadow = master.castShadow;
      instances.receiveShadow = true;
      repeated.forEach((piece, i) => {
        piece.updateMatrix();
        instances.setMatrixAt(i, piece.matrix);
        parent.remove(piece);
      });
      instances.computeBoundingSphere();
      instances.instanceMatrix.needsUpdate = true;
      parent.add(instances);
      instanced.push(instances);
    }
    for (const mat of importedMaterials) mat.dispose();
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    performance.mark('transmission:assembly');
    environment = studioProbe(lightBytes);
    renderer.initTexture(environment);
    performance.mark('transmission:probe');
    scene.environment = environment;
    scene.add(root);
    const box = stage.getBoundingClientRect();
    resize(box.width, box.height);
    draw(0);
    performance.mark('transmission:first-draw');
    canvas.addEventListener('webglcontextlost', onContextLost);
    stage.append(canvas);
    return { draw, resize, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
