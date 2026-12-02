import { build } from 'esbuild';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptEncoder } from 'meshoptimizer/encoder';
import { MeshoptSimplifier } from 'meshoptimizer/simplifier';
import { gzipSync } from 'node:zlib';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const hero = fileURLToPath(new URL('.', import.meta.url));
const root = path.dirname(hero);
if (process.argv.includes('--geometry')) {
  const target = path.join(root, 'site/media/transmission/');
  await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
  const io = new NodeIO()
    .registerExtensions([KHRMeshQuantization, EXTMeshoptCompression])
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
  const doc = await io.readBinary(
    await readFile(path.join(root, '.qa/transmission/reducer.raw.glb')),
  );
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const primitive of mesh.listPrimitives()) {
      const accessor = primitive.getIndices();
      const original = new Uint32Array(accessor.getArray());
      let indices = original;
      if (original.length > 360) {
        const p = primitive.getAttribute('POSITION').getArray();
        const n = primitive.getAttribute('NORMAL').getArray();
        const c = primitive.getAttribute('COLOR_0').getArray();
        const positions = Float32Array.from(p, (x) => x * 0.002);
        const features = new Float32Array((p.length / 3) * 4);
        for (let i = 0; i < p.length / 3; i++) {
          features[i * 4] = n[i * 3] / 127;
          features[i * 4 + 1] = n[i * 3 + 1] / 127;
          features[i * 4 + 2] = n[i * 3 + 2] / 127;
          features[i * 4 + 3] = c[i * 4] / 255;
        }
        // Bound the largest screen-space displacement well below a pixel at
        // the study's largest practical size. Preserve each hard CAD edge.
        const [reduced] = MeshoptSimplifier.simplifyWithAttributes(
          original,
          positions,
          3,
          features,
          4,
          [0.25, 0.25, 0.25, 0.18],
          null,
          3 * Math.floor((original.length * 0.5) / 3),
          0.035,
          ['ErrorAbsolute', 'PreserveFolds'],
        );
        indices = reduced;
      }
      const [remap, count] = MeshoptEncoder.reorderMesh(indices, true, true);
      accessor.setArray(new Uint16Array(indices));
      for (const attribute of primitive.listAttributes()) {
        const old = attribute.getArray();
        const size = attribute.getElementSize();
        const current = new old.constructor(count * size);
        remap.forEach((to, from) => {
          if (to < count) current.set(old.subarray(from * size, from * size + size), to * size);
        });
        attribute.setArray(current);
      }
    }
  }
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({
    method: EXTMeshoptCompression.EncoderMethod.QUANTIZE,
  });
  const packed = await io.writeBinary(doc);
  await writeFile(path.join(target, 'reducer.glb.gz'), gzipSync(packed, { level: 9 }));
  console.log(packed.length, 'bytes of meshopt-compressed CAD');
}

if (!process.argv.includes('--geometry-only')) {
  const options = {
    absWorkingDir: root,
    nodePaths: [path.join(hero, 'node_modules')],
    bundle: true,
    format: 'esm',
    minify: true,
    target: ['chrome110', 'safari16'],
    legalComments: 'inline',
  };
  await build({
    ...options,
    entryPoints: ['tools/transmission/view.js'],
    outfile: 'hero/transmission.js',
    external: ['./transmission-studio.js'],
  });
  await build({
    ...options,
    entryPoints: ['tools/transmission/worker.js'],
    outfile: 'hero/transmission-worker.js',
    external: ['./transmission-studio.js'],
  });
  await build({
    ...options,
    entryPoints: ['tools/transmission/studio.js'],
    outfile: 'hero/transmission-studio.js',
    banner: {
      js: '/*! Three.js, MIT. See ./assets/LICENSE-Three.txt. Meshoptimizer, MIT. See ./assets/LICENSE-Meshoptimizer.txt. */',
    },
  });
}
