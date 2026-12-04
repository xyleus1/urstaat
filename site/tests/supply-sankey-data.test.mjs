import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildSupplySankey, selectSupplySankey, validateSupplySankey } from '../supply-sankey-data.mjs';

const load = filename => readFile(new URL(filename, import.meta.url), 'utf8');
const world = JSON.parse(await load('../../supply-chain/data/world-materials.json'));
const atlas = JSON.parse(await load('../../supply-chain/data/atlas.json'));
const part2 = await import(`data:text/javascript;base64,${Buffer.from(await load('../../research/part-2/supply-data.js')).toString('base64')}`);
const data = buildSupplySankey({ world, atlas, part2 });

test('production Sankey preserves every canonical identity and facility without changing source data', () => {
  assert.equal(data.coverage.canonicalCompanies, 119);
  assert.equal(data.coverage.materials, 18);
  assert.equal(data.coverage.facilities, 42);
  assert.deepEqual(data.facilities, world.facilities);
  assert.deepEqual(data.aliases, world.aliases);
  const producerIds = data.nodes.filter(node => node.id.startsWith('producer:')).map(node => node.entityId).sort();
  assert.deepEqual(producerIds, world.companies.map(company => company.id).sort());
  assert.ok(!producerIds.includes('co-74002a440d895473'));
  for (const material of world.materials) {
    const expected = new Set(material.cohorts.flatMap(cohort => cohort.companies.map(company => world.aliases[company.id] ?? company.id)));
    const actual = new Set(data.links.filter(link => link.target === `material:${material.id}` && link.type === 'producer').map(link => link.source.replace('producer:', '')));
    assert.deepEqual(actual, expected, material.id);
  }
});

test('every relationship moves forward through the six production stages with explicit provenance and equal weight', () => {
  assert.equal(validateSupplySankey(data), true);
  assert.equal(data.stages.length, 6);
  assert.ok(data.nodes.every(node => node.stage <= 5 && !node.software));
  assert.ok(data.links.every(link => link.value === 1 && link.sourceIds.length > 0));
  assert.ok(!data.nodes.some(node => node.id.startsWith('oem:') || node.id.startsWith('customer:')));
  assert.ok(!data.links.some(link => link.type === 'deployment'));
});

test('unverified manufacturers are opt-in and filtering keeps endpoints and canonical materials intact', () => {
  const all = selectSupplySankey(data), candidates = selectSupplySankey(data, { includeCandidates: true });
  assert.ok(candidates.nodes.length > all.nodes.length);
  assert.ok(all.nodes.every(node => !node.candidate));
  assert.equal(all.nodes.filter(node => node.id.startsWith('producer:')).length, 119);
  assert.equal(all.nodes.filter(node => node.id.startsWith('material:')).length, 18);
  for (const group of data.groups) {
    const filtered = selectSupplySankey(data, { familyId: group.id });
    assert.ok(filtered.nodes.length > 0);
    assert.ok(filtered.nodes.every(node => node.familyIds.includes(group.id)));
    const ids = new Set(filtered.nodes.map(node => node.id));
    assert.ok(filtered.links.every(link => ids.has(link.source) && ids.has(link.target)));
  }
});

test('Part 2 commercial cases retain exact scope and the local registry unresolved vendors stay unresolved', () => {
  const sony = data.links.find(link => link.part2EdgeId === 'imager-camera');
  assert.equal(sony.type, 'verified');
  assert.match(sony.description, /IMX900/);
  assert.ok(sony.sourceIds.some(id => data.sources[id].url === 'https://docs.baslerweb.com/a2a2048-114mgc'));
  assert.ok(data.links.find(link => link.part2EdgeId === 'encoder-joint'));
  assert.equal(data.registryLinks.length, 4);
  assert.equal(data.registryLinks.find(record => record.id === 'neo-wire').supplier, null);
  assert.ok(!data.links.some(link => link.registryLinkId === 'arx-sponsor' || link.registryLinkId === 'neo-wire'));
  const neo = data.nodes.find(node => node.id === 'case:4:1x:neo-motor');
  assert.equal(neo.entityId, 'co-7cf631049bd2adec');
  assert.deepEqual(neo.sourceIds, ['ONEFACT']);
});

test('D3 receives independent records so layout cannot mutate canonical research data', () => {
  const selection = selectSupplySankey(data);
  selection.nodes[0].x0 = 100;
  selection.links[0].source = selection.nodes[0];
  assert.equal(data.nodes[0].x0, undefined);
  assert.equal(typeof data.links[0].source, 'string');
  const broken = structuredClone(data);
  broken.links[0].value = 2;
  assert.throws(() => validateSupplySankey(broken), /quantitative weight/);
});

test('named factory products do not inherit unsupported input alternatives from a broad capability', () => {
  const incoming = id => data.links.filter(link => link.target === id).map(link => data.nodes.find(node => node.id === link.source));
  const camera = incoming('case:4:basler:camera');
  assert.ok(camera.some(node => node.label === 'Sony'));
  assert.ok(!camera.some(node => ['Optical elements', 'Transparent coatings'].includes(node.label)));
  const panel = incoming('case:4:protolabs:panel');
  assert.deepEqual(panel.map(node => node.label), ['Rolled aluminum sheet']);
  const magnet = incoming('case:3:mp-materials:magnet');
  assert.ok(!magnet.some(node => node.label === 'Heavy rare-earth refining'));
});
