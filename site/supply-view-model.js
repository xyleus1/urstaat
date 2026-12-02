export const COUNTRY_NAMES = new Intl.DisplayNames(['en'], { type: 'region' });
export const countryName = code => { try { return COUNTRY_NAMES.of(code) || code; } catch { return code || ''; } };
export const hasNumber = value => typeof value === 'number' && Number.isFinite(value);
export const percentage = (value, digits = 1) => hasNumber(value) ? `${(value * 100).toLocaleString('en-US', { maximumFractionDigits: digits })}%` : '—';
export function quantity(value, unit = '', precise = false) {
  if (!hasNumber(value)) return 'Not reported';
  const number = value.toLocaleString('en-US', { maximumFractionDigits: precise ? 4 : value >= 100 ? 0 : value >= 10 ? 1 : 2 });
  return `${number}${unit ? ` ${unit}` : ''}`;
}
export function activeCohort(material, year) {
  const candidates = material.cohorts || [];
  const cohort = candidates.find(item => String(item.year) === String(year)) || candidates.find(item => item.id === material.cohort.id) || material.cohort;
  return { ...cohort, companies: cohort.companies || material.companies };
}
export function buildMapSites(atlas, cohort, selectedCompanyId = null) {
  const facilities = new Map(atlas.facilities.map(facility => [facility.id, facility]));
  const result = new Map();
  for (const company of cohort.companies) {
    for (const facilityId of company.facilityIds || []) {
      const facility = facilities.get(facilityId);
      if (!facility || !hasNumber(facility.latitude) || !hasNumber(facility.longitude)) continue;
      const siteShare = (company.siteShares || []).find(item => item.facilityId === facilityId);
      const existing = result.get(facilityId);
      if (existing) {
        existing.companyIds.push(company.id);
        existing.share = null;
        existing.label = facility.name;
        if (company.id === selectedCompanyId) existing.companyId = company.id;
      } else {
        result.set(facilityId, { ...facility, companyId: company.id, companyIds: [company.id], label: company.name, share: siteShare?.share ?? null });
      }
    }
  }
  return [...result.values()];
}
export function coverageFor(cohort) {
  const shares = cohort.companies.map(company => company.share).filter(hasNumber);
  if (!shares.length) return null;
  return shares.reduce((total, share) => total + share, 0);
}
export function summaryFor(atlas, materialId, companyId, year) {
  const material = atlas.materials.find(item => item.id === materialId);
  return material ? activeCohort(material, year).companies.find(company => company.id === companyId) : null;
}
export const safeURL = value => { try { const url = new URL(value); return /^(https?:)$/.test(url.protocol) ? url.href : null; } catch { return null; } };
export function escaped(value = '') {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
