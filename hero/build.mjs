import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const manifest = JSON.parse(await readFile('exports/actuator-startup-manifest.json', 'utf8'));
const originals = [{ filename: manifest.source.model, sha256: manifest.source.modelSha256 }, ...manifest.assets];
for (const { filename, sha256 } of originals) {
  const file = new URL('./exports/' + filename, import.meta.url);
  const actual = createHash('sha256').update(await readFile(file)).digest('hex');
  if (actual !== sha256) throw new Error('Regenerate the capture manifest for ' + filename);
}
await build({ entryPoints: ['renderer.js'], bundle: true, format: 'esm', minify: true, sourcemap: true, outfile: 'hero-renderer.js', target: ['chrome110', 'safari16'], legalComments: 'linked' });
