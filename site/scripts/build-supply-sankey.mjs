import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildSupplySankey } from '../supply-sankey-data.mjs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** No SQLite or Downloads dependency: the publication rebuilds from git. */
export async function writeSupplySankey({ root = projectRoot, output } = {}) {
  const [worldText, atlasText, part2Text, builderText] = await Promise.all([
    readFile(resolve(root, 'supply-chain/data/world-materials.json'), 'utf8'),
    readFile(resolve(root, 'supply-chain/data/atlas.json'), 'utf8'),
    readFile(resolve(root, 'research/part-2/supply-data.js'), 'utf8'),
    readFile(new URL('../supply-sankey-data.mjs', import.meta.url), 'utf8'),
  ]);
  // Part 2 is an independent static publication, outside site's module package.
  const part2 = await import(`data:text/javascript;base64,${Buffer.from(part2Text).toString('base64')}`);
  const data = buildSupplySankey({ world: JSON.parse(worldText), atlas: JSON.parse(atlasText), part2 });
  data.sourceVersion = createHash('sha256').update(worldText).update(atlasText).update(part2Text).update(builderText).digest('hex').slice(0, 12);
  const filename = output ?? resolve(root, 'supply-chain/data/sankey.json');
  const content = `${JSON.stringify(data)}\n`;
  await mkdir(dirname(filename), { recursive: true });
  let previous = null;
  try { previous = await readFile(filename, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (previous !== content) await writeFile(filename, content);
  return data;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const data = await writeSupplySankey();
  console.log(`Production Sankey: ${data.nodes.length} nodes, ${data.links.length} relationships; ${data.coverage.canonicalCompanies} canonical producers, ${data.coverage.materials} materials, ${data.coverage.facilities} facilities.`);
}
