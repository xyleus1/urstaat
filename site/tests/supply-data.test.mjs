import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, mkdtemp, rm, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const site = fileURLToPath(new URL('../', import.meta.url));
const data = path.join(site, '../supply-chain/data');
const atlas = JSON.parse(await readFile(path.join(data, 'atlas.json'), 'utf8'));
const material = (id) => atlas.materials.find((m) => m.id === id);
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} differs from ${expected}`);

test('all 18 source materials appear exactly once under the paper taxonomy', () => {
  assert.equal(atlas.materials.length, 18);
  assert.equal(new Set(atlas.materials.map((m) => m.id)).size, 18);
  assert.equal(atlas.defaultMaterialId, 'gallium');
  const groups = Object.fromEntries(atlas.groups.map((g) => [g.id, g.materialIds]));
  assert.deepEqual(groups['motor-drive'], ['neodymium-praseodymium', 'copper']);
  assert.deepEqual(groups['energy-storage'], ['lithium', 'cobalt', 'nickel', 'manganese', 'natural-graphite']);
  assert.equal(groups.electronics.length, 8);
  assert.deepEqual(groups['body-frame'], ['aluminum', 'magnesium-metal', 'carbon-fiber']);
  for (const m of atlas.materials) {
    assert.ok(m.sourceIds.includes('PAPER'));
    assert.ok(groups[m.groupId].includes(m.id));
    assert.ok(m.roboticsRole && m.note);
  }
});

test('gallium uses actual 2024 site output, not capacity or partial 2025 output', () => {
  const ga = material('gallium');
  assert.equal(ga.cohorts.length, 1);
  assert.equal(ga.cohort.year, '2024');
  assert.equal(ga.cohort.denominator, 848);
  assert.equal(ga.cohort.measure, 'actual');
  assert.equal(ga.companies.length, 3);
  const expected = { 'Youying Gallium': 95.32, 'Xingan Gallium': 75.13, 'Jinxin Rare Materials': 57.53 };
  for (const company of ga.companies) {
    close(company.amount, expected[company.name]);
    close(company.share, company.amount / 848);
    assert.equal(company.siteShares.length, 1);
    close(company.siteShares[0].share, company.share);
    close(company.siteShares[0].amount, company.amount);
    assert.equal(company.parentGroupId, 'sanmenxia-aluminum');
  }
  close(ga.cohort.coverage, 227.98 / 848);
  assert.equal(atlas.parentGroups[0].name, 'Sanmenxia Aluminum');
  assert.ok(!ga.companies.some((c) => /Sanmenxia|Chalco|East Hope|Fangyuan/.test(c.name)));
});

test('China gallium context shares the selected cohort year and world denominator', () => {
  const ga = material('gallium');
  const china = ga.context.find((c) => c.country === 'CN');
  assert.equal(china.year, ga.cohort.year);
  assert.equal(china.amount, 839);
  assert.equal(china.denominator, ga.cohort.denominator);
  close(china.share, 839 / 848);
  assert.ok(china.sourceIds.includes('UGA26'));
});

test('IEA rare-earth context keeps its broader four-element basket explicit', () => {
  const ndpr = material('neodymium-praseodymium');
  const context = ndpr.context[0];
  close(context.share, .91);
  assert.match(context.basis, /Nd, Pr, Dy and Tb/);
  assert.match(context.scopeNote, /broader/);
  assert.ok(ndpr.companies.every((c) => c.share === null));
});

test('attributable copper and cobalt shares have coherent common denominators', () => {
  const cu = material('copper');
  assert.equal(cu.companies.length, 10);
  assert.equal(cu.cohort.denominator, 23000000);
  assert.equal(cu.cohort.year, '2025');
  const co = material('cobalt');
  assert.equal(co.companies.length, 5);
  assert.equal(co.cohort.denominator, 302000);
  assert.equal(co.cohort.year, '2024');
  close(co.companies.reduce((sum, c) => sum + c.amount, 0), 173000);
  close(co.cohort.coverage, 173000 / 302000);
  for (const m of [cu, co]) {
    for (const c of m.companies) {
      close(c.share, c.amount / m.cohort.denominator);
      assert.equal(c.siteShares.length, 0, 'Global company totals cannot become factory output');
    }
  }
});

test('capacity, incomplete observations and unknown shares remain distinct', () => {
  const carbon = material('carbon-fiber');
  assert.equal(carbon.cohort.shareBasis, 'capacity');
  assert.equal(carbon.cohort.denominator, 326080);
  assert.equal(carbon.cohort.unit, 't/year');
  assert.equal(carbon.companies.length, 10);
  assert.equal(carbon.companies.filter((c) => /Toray|Zoltek/.test(c.name)).length, 1);
  for (const company of carbon.companies) close(company.share, company.amount / 326080);
  for (const id of ['neodymium-praseodymium', 'arsenic', 'germanium', 'tantalum', 'magnesium-metal']) {
    const m = material(id);
    assert.equal(m.cohort.shareBasis, 'not-quantified');
    assert.equal(m.cohort.coverage, null);
    for (const c of m.companies) {
      assert.equal(c.share, null);
      assert.equal(c.amount, null);
      assert.equal(c.siteShares.length, 0);
    }
  }
});

test('year alternatives do not mix annual company cohorts', () => {
  const silver = material('silver');
  assert.deepEqual(silver.cohorts.map((c) => c.year), ['2024', '2025']);
  assert.deepEqual(silver.cohorts.map((c) => c.companies.length), [20, 20]);
  const indium = material('indium');
  assert.deepEqual(indium.cohorts.map((c) => c.year), ['2024', '2025']);
  assert.deepEqual(indium.cohorts.map((c) => c.companies.length), [1, 1]);
  assert.equal(indium.cohorts[0].companies[0].name, 'Korea Zinc');
  assert.equal(indium.cohorts[1].companies[0].name, 'Yunnan Tin Company');
  assert.equal(material('manganese').companies.length, 1, 'All-ore and high-grade shares must not be added');
});

test('production locations match the selected material instead of every site the company owns', () => {
  const rioAluminum = material('aluminum').companies.find((c) => c.name === 'Rio Tinto');
  const rioCopper = material('copper').companies.find((c) => c.name === 'Rio Tinto');
  assert.ok(!rioAluminum.facilityIds.includes('bingham'), 'A copper mine is not an aluminum smelter');
  assert.ok(rioCopper.facilityIds.includes('bingham'));
  const korea = material('indium').cohorts.find((c) => c.year === '2024').companies.find((c) => c.name === 'Korea Zinc');
  assert.ok(korea.facilityIds.includes('onsan'));
  const comilog = material('manganese').companies.find((c) => c.name === 'Comilog (Moanda)');
  assert.ok(comilog.facilityIds.includes('moanda'), 'The explicit site-specific Comilog comparison must resolve to Moanda');
  assert.equal(comilog.siteShares.length, 0, 'Location identity does not authorize a new site allocation');
  const byId = new Map(atlas.facilities.map((f) => [f.id, f]));
  const escondida = byId.get('escondida-copper-chile');
  assert.ok(escondida, 'The sourced global operations supplement should be merged');
  assert.equal(escondida.asOf, '2025-06-30');
  assert.match(escondida.locationNote, /57.5%/);
  assert.match(escondida.coordinateBasis, /deposit point/);
  for (const m of atlas.materials) for (const cohort of m.cohorts) for (const company of cohort.companies) {
    for (const id of company.facilityIds) {
      const facility = byId.get(id);
      assert.ok(facility.materialIds.includes(m.id), `${id} is not documented for ${m.id}`);
      assert.ok(facility.companyIds.includes(company.id), `${id} does not belong to the displayed entity`);
      assert.ok(facility.materialSourceIds.length);
      assert.ok(facility.materialStageTypes[m.id].length);
      if (m.id === 'nickel') {
        assert.ok(facility.materialStageTypes[m.id].some((s) => ['refining', 'smelting'].includes(s)), 'Primary finished nickel includes NPI smelting but not mine-only output');
      }
      if (m.id === 'platinum') {
        assert.ok(facility.materialStageTypes[m.id].includes('refining'), 'Refined platinum views need refining facilities');
      }
    }
  }
});

test('all references, shares and geographic coordinates are valid', () => {
  const sites = new Set(atlas.facilities.map((f) => f.id));
  assert.equal(sites.size, atlas.facilities.length);
  for (const m of atlas.materials) {
    for (const cohort of m.cohorts) {
      assert.equal(new Set(cohort.companies.map((c) => c.id)).size, cohort.companies.length);
      assert.ok(cohort.coverage === null || (cohort.coverage >= 0 && cohort.coverage <= 1));
      for (const company of cohort.companies) {
        assert.equal(company.year, cohort.year);
        assert.ok(company.share === null || (Number.isFinite(company.share) && company.share >= 0 && company.share <= 1));
        assert.ok(company.sourceIds.length > 0);
        for (const sid of company.sourceIds) assert.ok(atlas.sources[sid], sid);
        for (const fid of company.facilityIds) assert.ok(sites.has(fid), fid);
        for (const allocation of company.siteShares) {
          assert.ok(company.facilityIds.includes(allocation.facilityId));
          close(allocation.share, allocation.amount / cohort.denominator);
        }
      }
    }
  }
  for (const f of atlas.facilities) {
    assert.equal(f.latitude === null, f.longitude === null);
    if (f.latitude !== null) {
      assert.ok(f.latitude >= -90 && f.latitude <= 90);
      assert.ok(f.longitude >= -180 && f.longitude <= 180);
      assert.ok(f.precision && f.sourceIds.length);
    }
    for (const sid of f.sourceIds) assert.ok(atlas.sources[sid], sid);
  }
  for (const source of Object.values(atlas.sources)) assert.match(source.url, /^https?:\/\//);
});

test('lazy company files match the catalog and do not publish private tables', async () => {
  const companyIds = new Set(atlas.materials.flatMap((m) => m.cohorts.flatMap((c) => c.companies.map((company) => company.id))));
  const files = (await readdir(path.join(data, 'companies'))).filter((f) => f.endsWith('.json'));
  assert.equal(files.length, companyIds.size);
  for (const id of companyIds) {
    const text = await readFile(path.join(data, 'companies', `${id}.json`), 'utf8');
    const company = JSON.parse(text);
    assert.equal(company.id, id);
    assert.ok(company.materials.length);
    assert.doesNotMatch(text, /named_lead|research_item|raw_row|native_latitude|AppData|@usederya|commodity specialist|interview lead/i);
    for (const observation of company.observations) {
      assert.ok(['actual', 'capacity', 'estimate', 'floor', 'inventory', 'sales'].includes(observation.measure));
      for (const sid of observation.sourceIds) assert.ok(company.sources[sid]);
    }
    if (company.parentGroup) assert.equal(company.parentGroup.id, 'sanmenxia-aluminum');
  }
  assert.equal(atlas.relationships, undefined, 'No unsupported buyer routes should be published');
});

test('exporter is deterministic and leaves the original database unchanged', async (t) => {
  const database = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData/Local'), 'Urstaat/materials/production.sqlite3');
  try { await access(database); } catch { return t.skip('Private warehouse is intentionally absent in public CI'); }
  const temporary = await mkdtemp(path.join(os.tmpdir(), 'supply-export-'));
  const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
  const before = sha(await readFile(database));
  try {
    execFileSync('python', [path.join(site, 'scripts/build-supply-data.py'), '--database', database, '--output', temporary], { encoding: 'utf8' });
    assert.equal(sha(await readFile(database)), before);
    assert.deepEqual(JSON.parse(await readFile(path.join(temporary, 'atlas.json'), 'utf8')), atlas);
    const sample = material('gallium').companies[0].id;
    assert.equal(await readFile(path.join(temporary, 'companies', `${sample}.json`), 'utf8'), await readFile(path.join(data, 'companies', `${sample}.json`), 'utf8'));
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});
