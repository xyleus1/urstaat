// Render the initial production pose through the same depth buffer used on the
// site. Pillow encodes the transparent print masters without a display driver.
import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { unpackFactoryMesh, rasterFactory } from '../../site/factory-field.js';

const media = new URL('../../site/media/lineage/', import.meta.url);
const bytes = gunzipSync(await readFile(new URL('factory-mesh.gz', media)));
const mesh = unpackFactoryMesh(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
);
const encode = [
  'import sys',
  'from PIL import Image',
  "img = Image.frombytes('RGBA', (int(sys.argv[1]), int(sys.argv[2])), sys.stdin.buffer.read())",
  "img.save(sys.stdout.buffer, format='WEBP', quality=92, method=6, exact=True)",
].join('\n');
for (const [w, compact, name] of [
  [860, false, 'factory-field'],
  [435, true, 'factory-field-small'],
]) {
  const h = Math.round(w / (compact ? 1.4 : 2.25)),
    image = { data: new Uint8ClampedArray(w * h * 4) };
  rasterFactory(mesh, w, h, compact, image)(0);
  const webp = execFileSync(process.env.PYTHON || 'python', ['-c', encode, String(w), String(h)], {
    input: image.data,
  });
  await writeFile(new URL(name + '.webp', media), webp);
  console.log(name, w + ' × ' + h, webp.length + ' bytes');
}
