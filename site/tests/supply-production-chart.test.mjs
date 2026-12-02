import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getProductionChart } from '../supply-production-chart.mjs';

const world = JSON.parse(await readFile(new URL('../../supply-chain/data/world-materials.json', import.meta.url), 'utf8'));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`);

test('company charts rank global production percentages without renormalizing displayed companies', () => {
  const copper = getProductionChart(world, 'copper');
  assert.equal(copper.metric, 'share');
  assert.equal(copper.unit, '%');
  assert.equal(copper.rows.length, 10);
  assert.equal(copper.rows[0].name, 'BHP Group');
  close(copper.rows[0].value, 1493651 / 23000000 * 100);
  close(copper.rows.reduce((sum, row) => sum + row.value, 0), 39.32073043478261);
  assert.ok(copper.rows.every((row, index, all) => !index || all[index - 1].value >= row.value));
});

test('shares-only records retain reported percentages and canonical identity', () => {
  const copy = structuredClone(world);
  const lithium = copy.materials.find(material => material.id === 'lithium');
  const pls = lithium.cohorts[0].companies.find(company => company.id === 'co-436bcffefb8ebe99');
  lithium.cohorts[0].companies.push({ ...pls, id: 'co-74002a440d895473' });
  const chart = getProductionChart(copy, 'lithium');
  assert.equal(chart.rows.length, 5);
  assert.equal(chart.rows.filter(row => row.companyId === pls.id).length, 1);
  const row = chart.rows.find(row => row.companyId === pls.id);
  close(row.value, 7); assert.equal(row.amount, null); assert.equal(row.name, 'PLS Group');
  assert.equal(chart.rows[0].value, 17);
});

test('historical cohort requests never mix company years or substitute another year', () => {
  const historical = getProductionChart(world, 'indium', { year: '2024' });
  assert.equal(historical.rows.length, 1);
  assert.equal(historical.rows[0].name, 'Korea Zinc');
  close(historical.rows[0].value, 92 / 1090 * 100);
  const current = getProductionChart(world, 'indium', { year: '2025' });
  assert.equal(current.rows[0].name, 'Yunnan Tin Company');
  assert.equal(getProductionChart(world, 'indium', { year: '2023' }).rows.length, 0);
});

test('capacity, monthly minimums, gross alloys, and unresolved denominators never become production shares', () => {
  for (const id of ['carbon-fiber', 'magnesium-metal', 'tantalum', 'neodymium-praseodymium', 'germanium']) {
    const chart = getProductionChart(world, id);
    assert.equal(chart.metric, 'none', id);
    assert.equal(chart.rows.length, 0, id);
    assert.ok(chart.unavailable.length, id);
  }
  const quantified = world.materials.filter(material => getProductionChart(world, material.id).rows.length);
  assert.equal(quantified.length, 13);
});

test('arsenic uses the matching company annual output and global stage denominator, preserving qualification', () => {
  const chart = getProductionChart(world, 'arsenic');
  assert.equal(chart.source, 'observations');
  assert.equal(chart.year, '2024');
  assert.equal(chart.rows.length, 1);
  assert.equal(chart.rows[0].name, 'Umicore');
  assert.equal(chart.rows[0].value, 1.6);
  assert.equal(chart.rows[0].measure, 'estimate');
  assert.match(chart.rows[0].qualification, /Sole-plant attribution proxy/);
  assert.deepEqual(new Set(chart.sourceIds), new Set(['BEL24', 'USGS26']));
  assert.equal(getProductionChart(world, 'arsenic', { year: '2025' }).rows.length, 0);
  for (const change of [{ unit: 'kg' }, { stage: 'contained arsenic' }, { geography: 'US' }, { period: '2023' }]) {
    const copy = structuredClone(world);
    Object.assign(copy.denominators.find(record => record.id === 'Arsenic|2024|WORLD'), change);
    assert.equal(getProductionChart(copy, 'arsenic').rows.length, 0);
  }
});

test('missing, invalid and conflicting alias values are not rendered as zero or summed', () => {
  const copy = structuredClone(world);
  const lithium = copy.materials.find(material => material.id === 'lithium').cohorts[0];
  const pls = lithium.companies.find(company => company.id === 'co-436bcffefb8ebe99');
  lithium.companies.push({ ...pls, id: 'co-74002a440d895473', share: 0.9 });
  lithium.companies[0].share = null;
  lithium.companies[1].share = NaN;
  const chart = getProductionChart(copy, 'lithium');
  assert.equal(chart.rows.length, 2);
  assert.ok(!chart.rows.some(row => row.companyId === pls.id));
  assert.equal(chart.unavailable.find(row => row.companyId === pls.id).reason, 'conflicting-company-records');
  assert.equal(getProductionChart(world, 'does-not-exist'), null);
});
