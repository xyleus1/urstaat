import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildNetwork } from '../supply-network-data.mjs';

export async function writeSupplyNetwork() {
  const publication = resolve(dirname(fileURLToPath(import.meta.url)), '../../supply-chain/data');
  const source = await readFile(resolve(publication, 'atlas.json'), 'utf8');
  const network = await buildNetwork(JSON.parse(source));
  network.sourceVersion = createHash('sha256').update(source).digest('hex').slice(0, 12);
  await writeFile(resolve(publication, 'network.json'), JSON.stringify(network) + '\n');
  return network;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const network = await writeSupplyNetwork();
  console.log(`Built supply network: ${network.nodes.length} nodes, ${network.edges.length} documented associations.`);
}
