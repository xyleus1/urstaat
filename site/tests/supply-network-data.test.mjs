import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { buildNetwork, networkRecords, materialCohorts } from '../supply-network-data.mjs';

const atlas = JSON.parse(await readFile(new URL('../../supply-chain/data/atlas.json', import.meta.url), 'utf8'));
const manifest = await buildNetwork(atlas);
const byId = new Map(manifest.nodes.map(node => [node.id, node]));

test('network contains only the existing research entities and category anchors', () => {
  assert.equal(byId.size, manifest.nodes.length);
  for (const [type, count] of Object.entries({ family: 4, material: 18, company: 119, location: 42 })) {
    assert.equal(manifest.nodes.filter(node => node.type === type).length, count, type);
  }
  assert.equal(manifest.edges.length, 200);
  assert.equal(new Set(manifest.edges.map(edge => edge.id)).size, 200);
});

test('PLS aliases share one visual company without merging the source records', () => {
  const node = byId.get('co-436bcffefb8ebe99');
  assert.equal(node.label, 'PLS Group');
  assert.equal(manifest.aliases['co-74002a440d895473'], node.id);
  assert.ok(!byId.has('co-74002a440d895473'));
  assert.deepEqual(node.materialIds, ['lithium', 'tantalum']);
  assert.equal(node.aliasIds.length, 2);
  assert.equal(node.detailUrls.length, 2);
  assert.equal(new Set(node.recordRefs.map(ref => ref.companyId)).size, 2);
});

test('historical-only producers and precise observation references survive the overview', () => {
  const korea = manifest.nodes.find(node => node.label === 'Korea Zinc');
  assert.ok(korea);
  assert.ok(korea.recordRefs.some(ref => ref.materialId === 'indium' && String(ref.year) === '2024'));
  for (const company of manifest.nodes.filter(node => node.type === 'company')) {
    for (const ref of company.recordRefs) {
      const material = atlas.materials.find(item => item.id === ref.materialId);
      const cohort = materialCohorts(material).find(item => item.id === ref.cohortId);
      assert.ok(cohort.companies.some(item => item.id === ref.companyId), `${company.id}: original record exists`);
    }
  }
});

test('each edge is a supported taxonomy or documented association', () => {
  const types = { 'category-material': ['family', 'material'], 'material-company': ['material', 'company'], 'company-location': ['company', 'location'] };
  const counts = {};
  for (const edge of manifest.edges) {
    assert.ok(types[edge.type]);
    assert.deepEqual([byId.get(edge.source)?.type, byId.get(edge.target)?.type], types[edge.type]);
    assert.ok(edge.sourceIds.length, `${edge.id}: no evidence`);
    for (const sourceId of edge.sourceIds) assert.ok(atlas.sources[sourceId], `${edge.id}: unknown source ${sourceId}`);
    if (edge.type === 'material-company') assert.ok(byId.get(edge.target).recordRefs.some(ref => ref.materialId === edge.source));
    if (edge.type === 'company-location') assert.ok(byId.get(edge.source).locationIds.includes(edge.target));
    counts[edge.type] = (counts[edge.type] ?? 0) + 1;
  }
  assert.deepEqual(counts, { 'category-material': 18, 'material-company': 137, 'company-location': 45 });
});

test('network layout retains location precision and does not allocate company quantities', () => {
  for (const location of manifest.nodes.filter(node => node.type === 'location')) {
    const source = atlas.facilities.find(facility => facility.id === location.id);
    assert.equal(location.latitude, source.latitude);
    assert.equal(location.longitude, source.longitude);
    assert.equal(location.precision, source.precision);
  }
  for (const node of manifest.nodes) {
    assert.ok(!('amount' in node)); assert.ok(!('share' in node)); assert.ok(!('capacity' in node));
    assert.ok(Number.isFinite(node.x) && Number.isFinite(node.y));
    assert.ok(node.x >= 0 && node.x <= manifest.bounds.width);
    assert.ok(node.y >= 0 && node.y <= manifest.bounds.height);
  }
});

test('islands occupy multiple rows and columns; layout scaffolding is not research data', () => {
  assert.deepEqual(manifest.stages.map(stage => stage.id), ['family', 'material', 'company', 'location']);
  const companyStage = manifest.stages.find(stage => stage.id === 'company');
  const materialStage = manifest.stages.find(stage => stage.id === 'material');
  assert.ok(companyStage.width > materialStage.width * 1.3);
  const companies = manifest.nodes.filter(node => node.type === 'company');
  assert.ok(new Set(companies.map(node => node.x)).size > 20);
  assert.ok(new Set(companies.map(node => node.y)).size > 20);
  assert.ok(!manifest.nodes.some(node => node.id.startsWith('layout-')));
  assert.ok(!manifest.edges.some(edge => edge.id.startsWith('layout-')));
  for (let i = 1; i < manifest.stages.length; i++) {
    assert.ok(manifest.stages[i].x > manifest.stages[i - 1].x + manifest.stages[i - 1].width);
  }
});

test('the same research produces byte-identical positions without mutating input', async () => {
  const original = JSON.stringify(atlas);
  assert.deepEqual(await buildNetwork(atlas), manifest);
  assert.equal(JSON.stringify(atlas), original);
  assert.deepEqual(networkRecords(atlas).edges, manifest.edges);
});
