import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { activeCohort, buildMapSites, coverageFor, safeURL, quantity } from '../supply-view-model.js';
const atlas=JSON.parse(await readFile(new URL('../../supply-chain/data/atlas.json',import.meta.url),'utf8'));
test('Gallium site shares match the three plant records without an extra parent marker',()=>{
 const material=atlas.materials.find(item=>item.id==='gallium');
 const cohort=activeCohort(material);
 const sites=buildMapSites(atlas,cohort);
 assert.equal(sites.length,3);
 assert.ok(Math.abs(sites.reduce((sum,site)=>sum+site.share,0)-227.98/848)<1e-12);
 assert.ok(sites.every(site=>site.companyId!=='sanmenxia-aluminum'));
});
test('A company-wide share is never copied to a plant without a site observation',()=>{
 const material=atlas.materials.find(item=>item.id==='copper');
 const cohort=activeCohort(material);
 for(const site of buildMapSites(atlas,cohort)){
  const company=cohort.companies.find(item=>item.id===site.companyId);
  const direct=company.siteShares.find(item=>item.facilityId===site.id);
  assert.equal(site.share,direct?.share??null);
 }
});
test('Shared facilities remain one geographical site, with all eligible companies',()=>{
 const fixture={facilities:[{id:'plant',latitude:1,longitude:2}]};
 const cohort={companies:[{id:'a',name:'A',facilityIds:['plant'],siteShares:[{facilityId:'plant',share:.1}]},{id:'b',name:'B',facilityIds:['plant'],siteShares:[]}]};
 const sites=buildMapSites(fixture,cohort,'b');
 assert.equal(sites.length,1);assert.deepEqual(sites[0].companyIds,['a','b']);
 assert.equal(sites[0].companyId,'b');assert.equal(sites[0].share,null);
});
test('Different indium years keep their separate companies and measurements',()=>{
 const material=atlas.materials.find(item=>item.id==='indium');
 const old=activeCohort(material,'2024'),recent=activeCohort(material,'2025');
 assert.notEqual(old.companies[0].id,recent.companies[0].id);
 assert.ok(old.companies.every(company=>String(company.year)==='2024'));
 assert.ok(recent.companies.every(company=>String(company.year)==='2025'));
});
test('Missing amounts and shares are not represented as zero',()=>{
 assert.equal(coverageFor({companies:[{share:null}]}),null);
 assert.equal(quantity(null,'t'),'Not reported');
 assert.equal(quantity(0,'t'),'0 t');
});
test('Evidence URL rendering rejects executable and local URLs',()=>{
 assert.equal(safeURL('javascript:alert(1)'),null);
 assert.equal(safeURL('file:///private'),null);
 assert.equal(safeURL('https://example.com/report.pdf'),'https://example.com/report.pdf');
});
