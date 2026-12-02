import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { shareRadius, normalizeMapSites, overlapGroups, baseMapMarkup, createMapProjection, DESKTOP_SHARE_RADIUS, MOBILE_SHARE_RADIUS } from '../supply-map.js';
import { staticProducerMarkup, initialMapMarkup } from '../build-supply.mjs';

test('production is encoded by circle area on a fixed world-share scale', () => {
  assert.equal(shareRadius(0), 0);
  assert.equal(shareRadius(1), DESKTOP_SHARE_RADIUS);
  assert.equal(shareRadius(.1), 28);
  assert.equal(shareRadius(.1, MOBILE_SHARE_RADIUS), 18);
  assert.equal(shareRadius(0.4) / shareRadius(0.1), 2);
  assert.equal(shareRadius(null), null);
  assert.equal(shareRadius(undefined), null);
  assert.equal(shareRadius(''), null);
  assert.equal(shareRadius(false), null);
  assert.equal(shareRadius(-0.1), null);
  assert.equal(shareRadius(1.1), null);
  const beforeFilter = shareRadius(0.16);
  normalizeMapSites([{ id: 'small', share: .16, latitude: 20, longitude: 20 }]);
  assert.equal(shareRadius(.16), beforeFilter, 'filtering cannot rebase the scale');
});

test('missing or invalid coordinates never turn into fictitious zero-degree sites', () => {
  const input = [
    { id: 'missing-lat', latitude: null, longitude: 20 },
    { id: 'missing-lon', latitude: 20, longitude: '' },
    { id: 'invalid-lat', latitude: 91, longitude: 20 },
    { id: 'invalid-lon', latitude: 20, longitude: -181 },
    { id: 'valid-zero', latitude: 0, longitude: 0, share: null },
    { id: 'china', latitude: '35.5', longitude: '110.2', share: 0.2, companyId: 7 },
    { id: 'china', latitude: 35, longitude: 110, share: 0.2 },
  ];
  const normalized = normalizeMapSites(input);
  assert.deepEqual(normalized.map(site => site.id), ['valid-zero', 'china']);
  assert.equal(normalized[0].share, null);
  assert.equal(normalized[1].companyId, '7');
  assert.equal(normalized[1].latitude, 35.5);
});

test('every member of a transitive overlap opens one consistent cluster', () => {
  const groups = overlapGroups([
    { id: 'a', x: 0, y: 0, radius: 12 },
    { id: 'b', x: 20, y: 0, radius: 12 },
    { id: 'c', x: 40, y: 0, radius: 12 },
    { id: 'd', x: 200, y: 100, radius: 5 },
  ]);
  assert.deepEqual(groups.map(group => group.map(point => point.id)), [['a', 'b', 'c'], ['d']]);
});

test('local geography contains China and is prerenderable without browser JavaScript', async () => {
  const world = JSON.parse(await readFile(new URL('../../supply-chain/data/world.json', import.meta.url), 'utf8'));
  assert.ok(world.features.length > 170);
  assert.ok(world.features.some(feature => feature.properties.iso2 === 'CN'));
  const markup = baseMapMarkup(world);
  assert.match(markup, /data-country="CN"/);
  assert.equal((markup.match(/<path /g) ?? []).length, world.features.length);
  assert.doesNotMatch(markup, /NaN|undefined/);
  const projection = createMapProjection(1200, 620);
  const china = projection([110, 35]);
  const usa = projection([-100, 40]);
  assert.ok(china[0] > usa[0]);
});

test('static evidence list preserves unknown values and escapes publisher names', () => {
  const markup = staticProducerMarkup({ defaultMaterialId: 'gallium', materials: [{ id: 'gallium', companies: [
    { id: 'unknown', name: 'No reported quantity', share: null },
    { id: 'producer', name: 'Metal & alloy <research>', share: .112 },
  ] }] });
  assert.ok(markup.indexOf('producer"') < markup.indexOf('unknown"'));
  assert.match(markup, /11\.2%/);
  assert.match(markup, /Metal &amp; alloy &lt;research&gt;/);
  assert.match(markup, /producer-value">—/);
});

test('first paint never repeats a global company quantity on its plants', () => {
  const atlas = {
    defaultMaterialId: 'copper', materials: [{ id: 'copper', companies: [
      { id: 'portfolio', name: 'Global producer', share: .5, facilityIds: ['a', 'b'] },
      { id: 'measured', name: 'Measured plant', share: .1, facilityIds: ['c'], siteShares: [{ facilityId: 'c', share: .1 }] },
    ] }], facilities: [
      { id: 'a', name: 'Plant A', latitude: 20, longitude: 30 },
      { id: 'b', name: 'Plant B', latitude: 22, longitude: 32 },
      { id: 'c', name: 'Plant C', latitude: 40, longitude: 50 },
    ],
  };
  const markup = initialMapMarkup({ features: [] }, atlas, 960, 600);
  assert.equal((markup.match(/r="4\.2"/g) ?? []).length, 2);
  assert.equal((markup.match(/r="28"/g) ?? []).length, 1);
});
