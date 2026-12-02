import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';
import {
  buildWorldEvidence, materialHeadlineContext, producerVisualShare,
  selectMaterialAssets, WORLD_COMPANY_ALIASES,
} from '../supply-world-data.mjs';
import { COMPANY_ALIASES } from '../supply-network-data.mjs';
import { readResearchSnapshot } from '../scripts/build-supply-world.mjs';
import { CUTOUT_CREDIT, transparencyStats } from '../scripts/import-supply-cutouts.mjs';

const project = fileURLToPath(new URL('../../', import.meta.url));
const publication = resolve(project, 'supply-chain');
const json = async path => JSON.parse(await readFile(path, 'utf8'));
const atlas = await json(resolve(publication, 'data/atlas.json'));
const network = await json(resolve(publication, 'data/network.json'));
const world = await json(resolve(publication, 'data/world-materials.json'));
const assets = await json(resolve(publication, 'assets/materials/manifest.json'));
const material = id => world.materials.find(record => record.id === id);
const digest = buffer => createHash('sha256').update(buffer).digest('hex');
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-12, `${actual} != ${expected}`);

test('world enriches the existing 18 materials and canonical entities without adding graph geometry', () => {
  assert.deepEqual(world.materials.map(record => record.id), atlas.materials.map(record => record.id));
  assert.equal(world.materials.length, 18);
  assert.equal(network.nodes.length, 183);
  assert.equal(network.edges.length, 200);
  assert.deepEqual(new Set(world.companies.map(record => record.id)), new Set(network.nodes.filter(node => node.type === 'company').map(node => node.id)));
  assert.deepEqual(new Set(world.facilities.map(record => record.id)), new Set(network.nodes.filter(node => node.type === 'location').map(node => node.id)));
  for (const facility of world.facilities) {
    const source = atlas.facilities.find(record => record.id === facility.id);
    for (const field of ['latitude', 'longitude', 'precision', 'coordinateBasis', 'locationNote']) {
      assert.equal(facility[field], source[field], `${facility.id}: ${field}`);
    }
  }
});

test('PLS identity is canonical across lithium and tantalum with no duplicated production', () => {
  assert.deepEqual(WORLD_COMPANY_ALIASES, COMPANY_ALIASES);
  const pls = world.companies.filter(company => company.id === 'co-436bcffefb8ebe99');
  assert.equal(pls.length, 1);
  assert.deepEqual(new Set(pls[0].materialIds), new Set(['lithium', 'tantalum']));
  assert.ok(pls[0].aliasIds.includes('co-74002a440d895473'));
  assert.ok(!world.companies.some(company => company.id === 'co-74002a440d895473'));
  close(producerVisualShare(material('lithium'), 'co-74002a440d895473').share, 0.07);
  assert.equal(producerVisualShare(material('tantalum'), 'co-74002a440d895473').share, null);
  const copy = structuredClone(atlas);
  const li = copy.materials.find(record => record.id === 'lithium');
  const original = li.cohorts[0].companies.find(company => company.id === pls[0].id);
  li.cohorts[0].companies.push({ ...original, id: 'co-74002a440d895473' });
  const rebuilt = buildWorldEvidence(copy, world);
  assert.equal(rebuilt.materials.find(record => record.id === 'lithium').cohorts[0].companies.length, li.cohorts[0].companies.length - 1);
});

test('producer area is proportional to shares only within a matching production cohort', () => {
  const cu = material('copper');
  const freeport = producerVisualShare(cu, 'co-68250e371b5901db');
  const bhp = producerVisualShare(cu, 'co-28fef91b0bb0d190');
  close(freeport.share, 1079929 / 23000000);
  close(freeport.relativeArea / bhp.relativeArea, freeport.share / bhp.share);
  close(freeport.relativeRadius ** 2, freeport.relativeArea);
  assert.equal(freeport.measure, 'estimate');
  assert.equal(freeport.year, '2025');
  assert.equal(freeport.unit, 't');
  const mismatched = structuredClone(cu);
  mismatched.cohorts[0].companies.find(company => company.id === freeport.companyId).unit = 't/year';
  assert.equal(producerVisualShare(mismatched, freeport.companyId).share, null);
  assert.equal(producerVisualShare(cu, freeport.companyId, 'missing-cohort'), null);
  const zero = structuredClone(cu);
  zero.cohorts[0].companies.find(company => company.id === freeport.companyId).share = 0;
  assert.equal(producerVisualShare(zero, freeport.companyId).share, 0);
  assert.equal(producerVisualShare(zero, freeport.companyId).relativeArea, 0);
});

test('capacity, unavailable shares and historical cohorts remain distinct', () => {
  const fiber = material('carbon-fiber');
  const company = fiber.cohorts[0].companies[0];
  const capacity = producerVisualShare(fiber, company.id);
  assert.equal(capacity.shareBasis, 'capacity');
  assert.equal(capacity.measure, 'capacity');
  assert.equal(capacity.unit, 't/year');
  const ndpr = material('neodymium-praseodymium');
  assert.ok(ndpr.cohorts[0].companies.every(company => producerVisualShare(ndpr, company.id).share === null));
  const koreaZinc = producerVisualShare(material('indium'), 'co-1839650d72706cf5', 'indium-2024-production');
  close(koreaZinc.share, 92 / 1090);
  assert.equal(koreaZinc.year, '2024');
  assert.equal(producerVisualShare(material('indium'), 'co-1839650d72706cf5', 'indium-2025-production'), null);
});

test('national processing-stage lenses do not overwrite company cohort years', () => {
  const ga = material('gallium');
  assert.equal(ga.headline.display, '~99%');
  assert.equal(ga.headline.year, '2025');
  assert.match(ga.headline.basis, /primary low-purity gallium/);
  assert.deepEqual(ga.headline.sourceIds, ['UGA26']);
  assert.equal(ga.cohorts[0].year, '2024');
  close(materialHeadlineContext(ga, { year: '2024' }).value, 839 / 848);
  assert.equal(materialHeadlineContext(ga, { year: '2023' }), null);
  const mg = material('magnesium-metal');
  close(mg.headline.value, 950000 / 1100000);
  assert.equal(mg.headline.display, '~86%');
  assert.equal(mg.headline.year, '2025');
  assert.ok(mg.cohorts[0].companies.every(company => company.share === null));
  assert.match(material('neodymium-praseodymium').headline.scopeNote, /broader/);
});

test('Copper → Freeport → Morenci exposes dated 72% ownership, not a material shipment', () => {
  const journey = world.journeys.find(record => record.id === 'copper-freeport-morenci');
  assert.deepEqual([journey.materialId, journey.companyId, journey.facilityId], ['copper', 'co-68250e371b5901db', 'morenci']);
  close(journey.ownershipFraction, 0.72);
  assert.equal(journey.starts, '2024-01-01');
  assert.equal(journey.ends, '2025-12-31');
  assert.deepEqual(journey.sourceIds, ['FCUS']);
  assert.equal(journey.relationship, 'producer-and-facility-ownership');
  const ownership = world.ownership.find(record => record.id === journey.ownershipId);
  assert.equal(ownership.role, 'owner');
  const mine = world.observations.find(record => record.id === 'morenci2025');
  assert.equal(mine.measure, 'estimate');
  assert.match(mine.method, /Gross physical estimate.*dividing net output by .72/);
  const producer = producerVisualShare(material('copper'), journey.companyId);
  assert.notEqual(producer.amount, mine.amount);
  assert.equal(world.allocations.filter(record => record.observationId === mine.id).length, 0);
  assert.ok(!('buyers' in world));
});

test('source observations retain measurement type, original period, units and evidence', () => {
  assert.equal(world.observations.length, 93);
  assert.equal(new Set(world.observations.map(record => record.id)).size, 93);
  assert.deepEqual(new Set(world.observations.map(record => record.measure)), new Set(['actual', 'capacity', 'estimate', 'floor', 'inventory', 'sales']));
  for (const observation of world.observations) {
    assert.ok(Number.isFinite(observation.amount) && observation.amount >= 0);
    assert.ok(observation.unit && observation.period && observation.stage && observation.locator);
    assert.ok(observation.sourceIds.length);
    for (const id of observation.sourceIds) assert.ok(world.sources[id], id);
  }
  const partial = world.observations.filter(record => record.period === '2025-01/08');
  assert.equal(partial.length, 3);
  assert.ok(partial.every(record => !record.fullCalendarYear && record.year === null));
  assert.ok(world.observations.filter(record => record.measure === 'capacity').every(record => record.unit === 't/year'));
  for (const allocation of world.allocations) {
    assert.ok(world.observations.some(record => record.id === allocation.observationId));
    assert.ok(world.denominators.some(record => record.id === allocation.denominatorId));
  }
});

test('ownership counterparts outside the network retain their documented company and facility names', () => {
  const moanda = world.ownership.find(record => record.facilityId === 'moanda');
  assert.equal(moanda.companyName, 'Eramet');
  assert.equal(moanda.facilityName, 'Moanda');
  assert.equal(moanda.companyInNetwork, false);
  assert.equal(moanda.facilityInNetwork, true);
  close(moanda.fraction, 0.6371);
  assert.deepEqual(moanda.sourceIds, ['ERURD']);
  assert.ok(!network.nodes.some(node => node.id === moanda.companyId));
  for (const ownership of world.ownership) assert.ok(ownership.companyName && ownership.facilityName, ownership.id);
});

test('published evidence replays without a local SQLite database', () => {
  const replay = buildWorldEvidence(atlas, world);
  for (const field of ['materials', 'companies', 'facilities', 'observations', 'ownership', 'denominators', 'allocations', 'journeys', 'sources']) {
    assert.deepEqual(replay[field], world[field], field);
  }
});

test('all 19 licensed specimen originals and proportional WebP derivatives are present and credited', async () => {
  assert.equal(assets.materials.length, 18);
  assert.equal(assets.credits.length, 19);
  assert.equal(assets.materials.find(record => record.id === 'neodymium-praseodymium').images.length, 2);
  for (const material of assets.materials) for (const image of material.images) {
    const original = await readFile(resolve(publication, image.originalUrl));
    const derivative = await readFile(resolve(publication, image.url));
    const thumbnail = await sharp(resolve(publication, image.thumbnailUrl)).metadata();
    const metadata = await sharp(derivative).metadata();
    assert.equal(digest(original), image.sha256, `${image.id}: unchanged original`);
    assert.equal(digest(derivative), image.derivativeSha256);
    assert.equal(metadata.format, 'webp');
    assert.equal(metadata.width, image.width);
    assert.equal(metadata.height, image.height);
    assert.ok(metadata.width <= image.originalWidth && metadata.height <= image.originalHeight);
    assert.ok(metadata.width <= 1024 && metadata.height <= 1024);
    assert.ok(thumbnail.width <= 384 && thumbnail.height <= 384);
    assert.ok(Math.abs(image.width / image.height - image.originalWidth / image.originalHeight) < 0.01);
    assert.ok(image.credit && image.sourceUrl && image.physicalState && image.license);
    if (image.license !== 'Public domain') assert.ok(image.licenseUrl);
    assert.ok(assets.credits.some(credit => credit.id === image.id && credit.license === image.license));
  }
  const graphite = assets.materials.find(record => record.id === 'natural-graphite').images[0];
  assert.equal(graphite.license, 'CC BY-SA 3.0', 'ShareAlike license follows the image derivatives');
});

test('a missing or unlicensed material photograph is rejected', () => {
  assert.throws(() => selectMaterialAssets(atlas, { assets: [] }), /Missing licensed specimen/);
});

test('Adobe cutouts retain original resolution, photographer/license and transparent alpha losslessly', async () => {
  for (const image of assets.materials.flatMap(material => material.images)) {
    assert.match(image.cutoutUrl, /^assets\/materials\/cutouts\/[a-z0-9-]+\.webp$/);
    const webp = await readFile(resolve(publication, image.cutoutUrl));
    const metadata = await sharp(webp).metadata();
    assert.equal(digest(webp), image.cutoutSha256, image.id);
    assert.equal(webp.length, image.cutoutBytes);
    assert.equal(metadata.width, image.originalWidth);
    assert.equal(metadata.height, image.originalHeight);
    assert.equal(metadata.width, image.cutoutWidth);
    assert.equal(metadata.height, image.cutoutHeight);
    assert.equal(image.cutoutCredit, CUTOUT_CREDIT);
    assert.equal(image.cutoutLicense, image.license);
    assert.equal(image.cutoutHasAlpha, true);
    const alpha = await transparencyStats(webp);
    assert.deepEqual(alpha, image.cutoutTransparency);
    assert.equal(alpha.alphaMin, 0);
    assert.equal(alpha.alphaMax, 255);
    assert.ok(alpha.transparentPixels > 0 && alpha.opaquePixels > 0);
    assert.equal(alpha.totalPixels, metadata.width * metadata.height);
    assert.equal(alpha.transparentPixels + alpha.opaquePixels + alpha.partialPixels, alpha.totalPixels);
    const credit = assets.credits.find(credit => credit.id === image.id);
    assert.equal(credit.creator, image.creator);
    assert.equal(credit.sourceUrl, image.sourceUrl);
    assert.equal(credit.license, image.license);
    assert.equal(credit.cutoutCredit, CUTOUT_CREDIT);
    const privateSource = resolve(project, '.qa/reference-expansion/adobe-cutout-pngs', `${image.id}.png`);
    if (await access(privateSource).then(() => true, () => false)) {
      const png = await readFile(privateSource);
      assert.equal(digest(png), image.cutoutSourceSha256);
      const pngAlpha = await sharp(png).extractChannel('alpha').raw().toBuffer();
      const webpAlpha = await sharp(webp).extractChannel('alpha').raw().toBuffer();
      assert.ok(pngAlpha.equals(webpAlpha), `${image.id}: every original alpha pixel preserved`);
    }
  }
});

test('Adobe previews stay separate from full specimens and publish no transient download credentials', async () => {
  let previewBytes = 0;
  let fullBytes = 0;
  for (const image of assets.materials.flatMap(material => material.images)) {
    assert.match(image.cutoutThumbnailUrl, /^assets\/materials\/cutouts\/[a-z0-9-]+-preview\.webp$/);
    assert.notEqual(image.cutoutThumbnailUrl, image.cutoutUrl);
    const buffer = await readFile(resolve(publication, image.cutoutThumbnailUrl));
    const metadata = await sharp(buffer).metadata();
    assert.equal(digest(buffer), image.cutoutThumbnailSha256);
    assert.equal(buffer.length, image.cutoutThumbnailBytes);
    assert.equal(metadata.width, image.cutoutThumbnailWidth);
    assert.equal(metadata.height, image.cutoutThumbnailHeight);
    assert.ok(metadata.width <= 512);
    assert.ok(Math.abs(metadata.width / metadata.height - image.cutoutWidth / image.cutoutHeight) < 0.01);
    assert.ok(metadata.width <= image.cutoutWidth && metadata.height <= image.cutoutHeight);
    assert.deepEqual(await transparencyStats(buffer), image.cutoutThumbnailTransparency);
    const privateSource = resolve(project, '.qa/reference-expansion/adobe-cutout-preview-pngs', `${image.id}.png`);
    if (await access(privateSource).then(() => true, () => false)) {
      const png = await readFile(privateSource);
      assert.equal(digest(png), image.cutoutThumbnailSourceSha256);
      const pngAlpha = await sharp(png).extractChannel('alpha').raw().toBuffer();
      const webpAlpha = await sharp(buffer).extractChannel('alpha').raw().toBuffer();
      assert.ok(pngAlpha.equals(webpAlpha), `${image.id}: every Adobe preview alpha pixel preserved`);
    }
    previewBytes += buffer.length;
    fullBytes += image.cutoutBytes;
  }
  assert.ok(previewBytes < fullBytes);
  const publishedMetadata = JSON.stringify(assets) + await readFile(resolve(publication, 'assets/materials/ATTRIBUTION.txt'), 'utf8');
  assert.doesNotMatch(publishedMetadata, /photoshop-api\.adobe\.io|urn:aaid:ps:|requestId|outputUrl|\.qa\//i);
});

test('research snapshot reads leave the SQLite source unchanged', async t => {
  const path = resolve(process.env.LOCALAPPDATA ?? resolve(project, '../AppData/Local'), 'Urstaat/materials/production.sqlite3');
  if (!(await access(path).then(() => true, () => false))) return t.skip('Local research database is not available; portable manifest checks cover CI.');
  const before = digest(await readFile(path));
  const snapshot = await readResearchSnapshot(path);
  assert.equal(digest(await readFile(path)), before);
  assert.equal(snapshot.observation.length, world.observations.length);
  close(snapshot.ownership.find(record => record.site === 'morenci').fraction, 0.72);
});
