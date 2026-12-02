/** Evidence records for the material world. No layout, imaging or browser code. */
export const WORLD_COMPANY_ALIASES = Object.freeze({
  'co-74002a440d895473': 'co-436bcffefb8ebe99',
});

const canonical = id => WORLD_COMPANY_ALIASES[id] ?? id;
const unique = values => [...new Set(values.filter(value => value !== null && value !== undefined && value !== ''))];
const number = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
const fraction = value => number(value) !== null && value >= 0 && value <= 1 ? value : null;
const clean = value => String(value ?? '').replace(/\s+/g, ' ').trim();
const cohortsOf = material => material.cohorts?.length
  ? material.cohorts : [{ ...material.cohort, companies: material.companies ?? [] }];

// This context is a national processing-stage statistic, not a company share.
// USGS MCS 2026, gallium, "Events, Trends, and Issues", printed p.83.
export const ADDITIONAL_MATERIAL_CONTEXT = Object.freeze({
  gallium: [{
    country: 'CN', share: 0.99, year: '2025',
    basis: 'World primary low-purity gallium production',
    approximate: true, amount: null, denominator: null, unit: 't',
    sourceIds: ['UGA26'],
    locator: 'USGS MCS 2026, gallium, printed p.83: China accounted for 99% of worldwide primary low-purity gallium production.',
  }],
});

export function selectMaterialAssets(atlas, audit) {
  const photos = (audit.assets ?? []).filter(asset => asset.type === 'specimen-photograph');
  return atlas.materials.map(material => {
    const images = photos.filter(asset => asset.material === material.name).map(asset => {
      if (!asset.sourceUrl || !asset.reviewOriginalPath || !asset.sha256 || !asset.physicalState) {
        throw new Error(`Incomplete specimen provenance: ${asset.id}`);
      }
      if (!['CC BY 3.0', 'CC BY-SA 3.0', 'Public domain'].includes(asset.license)) {
        throw new Error(`Unreviewed specimen license: ${asset.id}`);
      }
      return {
        id: asset.id, title: asset.title, creator: clean(asset.creator),
        credit: clean(asset.attribution), sourceUrl: asset.sourceUrl,
        downloadUrl: asset.downloadUrl, sourceCredit: asset.sourceCredit ?? null,
        license: asset.license, licenseUrl: asset.licenseUrl ?? null,
        physicalState: asset.physicalState, useLimit: asset.useLimit ?? '',
        reviewOriginalPath: asset.reviewOriginalPath, sha256: asset.sha256,
      };
    });
    if (!images.length) throw new Error(`Missing licensed specimen for ${material.id}`);
    return { id: material.id, name: material.name, images };
  });
}

function normalizeCohort(cohort) {
  const byCompany = new Map();
  for (const record of cohort.companies ?? []) {
    const id = canonical(record.id);
    const company = {
      id, name: id === 'co-436bcffefb8ebe99' ? 'PLS Group' : record.name,
      cohortId: cohort.id,
      aliasIds: unique([record.id, ...(record.aliasIds ?? [])]),
      share: fraction(record.share), amount: number(record.amount),
      unit: record.unit ?? cohort.unit ?? null,
      measure: record.measure ?? cohort.measure ?? 'not-reported',
      year: record.year ?? cohort.year ?? null,
      basis: record.basis ?? cohort.basis ?? '',
      facilityIds: unique(record.facilityIds ?? []),
      sourceIds: unique(record.sourceIds ?? []),
      qualification: record.qualification ?? '',
      detailUrls: unique([record.detailUrl, ...(record.detailUrls ?? [])]),
      siteShares: (record.siteShares ?? []).map(share => ({ ...share })),
    };
    const previous = byCompany.get(id);
    if (previous) {
      for (const field of ['share', 'amount', 'unit', 'measure', 'year', 'basis']) {
        if (previous[field] !== company[field]) {
          throw new Error(`Conflicting alias quantities in ${cohort.id}: ${id}, ${field}`);
        }
      }
      for (const field of ['aliasIds', 'facilityIds', 'sourceIds', 'detailUrls']) {
        previous[field] = unique([...previous[field], ...company[field]]);
      }
      // Identity aliases never become additional production.
    } else byCompany.set(id, company);
  }
  return {
    id: cohort.id, year: cohort.year ?? null, basis: cohort.basis ?? '',
    measure: cohort.measure ?? 'not-reported', unit: cohort.unit ?? null,
    denominator: number(cohort.denominator),
    denominatorSourceIds: unique(cohort.denominatorSourceIds ?? []),
    sourceIds: unique(cohort.sourceIds ?? []),
    shareBasis: cohort.shareBasis ?? 'not-quantified',
    coverage: number(cohort.coverage), companies: [...byCompany.values()],
  };
}

/** An area scale only within the exact selected material/cohort. Missing stays null. */
export function producerVisualShare(material, companyId, cohortId) {
  const cohorts = cohortsOf(material);
  const cohort = cohorts.find(item => item.id === (cohortId ?? material.defaultCohortId ?? material.cohort?.id))
    ?? (cohortId ? null : cohorts[0]);
  if (!cohort) return null;
  const company = (cohort.companies ?? []).find(item => canonical(item.id) === canonical(companyId));
  if (!company) return null;
  const comparable = item => cohort.shareBasis !== 'not-quantified'
    && fraction(item.share) !== null
    && (item.cohortId ?? cohort.id) === cohort.id
    && (item.year ?? null) === (cohort.year ?? null)
    && (item.unit ?? null) === (cohort.unit ?? null)
    && item.measure === cohort.measure;
  const share = comparable(company) ? company.share : null;
  const largest = Math.max(0, ...(cohort.companies ?? []).filter(comparable).map(item => item.share));
  return {
    companyId: canonical(company.id), materialId: material.id, cohortId: cohort.id,
    share, relativeArea: share !== null && largest > 0 ? share / largest : null,
    relativeRadius: share !== null && largest > 0 ? Math.sqrt(share / largest) : null,
    amount: number(company.amount), unit: company.unit ?? null,
    year: company.year ?? null, measure: company.measure, basis: company.basis,
    cohortBasis: cohort.basis,
    shareBasis: cohort.shareBasis,
    sourceIds: unique([...(company.sourceIds ?? []), ...(cohort.denominatorSourceIds ?? [])]),
  };
}

/** Select a dated national context independently of company-production cohorts. */
export function materialHeadlineContext(material, { year, country = 'CN' } = {}) {
  const context = (material.context ?? []).filter(item => item.country === country
    && fraction(item.share) !== null && (year === undefined || item.year === year))
    .sort((a, b) => String(b.year ?? '').localeCompare(String(a.year ?? '')))[0];
  if (!context) return null;
  return {
    kind: 'country-concentration', country: context.country,
    value: context.share,
    display: `${context.approximate ? '~' : ''}${Math.round(context.share * 100)}%`,
    year: context.year ?? null, basis: context.basis,
    amount: number(context.amount), denominator: number(context.denominator),
    unit: context.unit ?? null, approximate: Boolean(context.approximate),
    sourceIds: unique(context.sourceIds ?? []),
    locator: context.locator ?? '', scopeNote: context.scopeNote ?? '',
  };
}

/**
 * snapshot accepts either read-only SQLite rows or a previous published manifest.
 * Quantities are not aggregated across observations, stages, materials or years.
 */
export function buildWorldEvidence(atlas, snapshot = {}) {
  const materials = atlas.materials.map(material => {
    const cohorts = cohortsOf(material).map(normalizeCohort);
    const contexts = [...(material.context ?? []), ...(ADDITIONAL_MATERIAL_CONTEXT[material.id] ?? [])];
    const context = [...new Map(contexts.map(item => [
      `${item.country}|${item.year}|${item.basis}`, { ...item, sourceIds: unique(item.sourceIds ?? []) },
    ])).values()];
    const result = {
      id: material.id, name: material.name, symbol: material.symbol,
      familyId: material.groupId, roboticsRole: material.roboticsRole,
      note: material.note, defaultCohortId: material.cohort?.id ?? cohorts[0]?.id,
      sourceIds: unique(material.sourceIds ?? []), cohorts, context,
    };
    result.headline = materialHeadlineContext(result);
    return result;
  });
  const materialIds = new Set(materials.map(material => material.id));
  const byMaterialName = new Map(materials.map(material => [material.name, material.id]));
  const companiesById = new Map();
  for (const material of materials) for (const cohort of material.cohorts) for (const company of cohort.companies) {
    if (!companiesById.has(company.id)) companiesById.set(company.id, {
      id: company.id, name: company.name, aliasIds: [], materialIds: [],
      detailUrls: [], observationIds: [], ownershipIds: [], recordRefs: [],
    });
    const entry = companiesById.get(company.id);
    entry.aliasIds = unique([...entry.aliasIds, ...company.aliasIds]);
    entry.materialIds = unique([...entry.materialIds, material.id]);
    entry.detailUrls = unique([...entry.detailUrls, ...company.detailUrls]);
    entry.recordRefs.push({ materialId: material.id, cohortId: cohort.id, year: cohort.year });
  }
  const mappedFacilityIds = new Set(atlas.facilities.map(facility => facility.id));
  const rawFacilities = new Map((snapshot.facilities ?? snapshot.facility ?? []).map(facility => [facility.id, facility]));
  const rawCompanies = new Map((snapshot.companies ?? snapshot.company ?? []).map(company => [company.id, company]));
  const regionByObservation = new Map((snapshot.observation_region ?? []).map(record => [record.observation, record.country]));
  const observations = (snapshot.observations ?? snapshot.observation ?? []).map(record => {
    const materialId = record.materialId ?? byMaterialName.get(record.material);
    if (!materialIds.has(materialId)) return null;
    const companyId = canonical(record.companyId ?? record.company ?? null);
    const facilityId = record.facilityId ?? record.site ?? null;
    const period = record.period ?? record.year ?? null;
    const year = /^\d{4}$/.test(String(period)) ? String(period) : null;
    return {
      id: record.id, materialId, companyId, facilityId,
      facilityName: rawFacilities.get(facilityId)?.name ?? record.facilityName ?? null,
      companyInNetwork: companiesById.has(companyId), facilityInNetwork: mappedFacilityIds.has(facilityId),
      stage: record.stage, measure: record.measure ?? record.kind,
      period, year, fullCalendarYear: year !== null,
      amount: number(record.amount), unit: record.unit,
      country: regionByObservation.get(record.id) ?? record.country ?? null,
      sourceIds: unique(record.sourceIds ?? [record.source]), locator: record.locator ?? '',
      method: record.method ?? '', supersedes: record.supersedes ?? null,
    };
  }).filter(Boolean);
  if (new Set(observations.map(record => record.id)).size !== observations.length) {
    throw new Error('Duplicate source observation IDs');
  }
  const observationIds = new Set(observations.map(record => record.id));
  const ownership = (snapshot.ownership ?? []).map(record => {
    const companyId = canonical(record.companyId ?? record.company);
    const facilityId = record.facilityId ?? record.site;
    const starts = record.starts ?? null;
    return {
      id: record.id ?? `ownership:${facilityId}:${companyId}:${record.role}:${starts}`,
      facilityId, companyId, role: record.role, starts, ends: record.ends ?? null,
      facilityName: record.facilityName ?? rawFacilities.get(facilityId)?.name ?? atlas.facilities.find(facility => facility.id === facilityId)?.name ?? null,
      companyName: record.companyName ?? rawCompanies.get(record.company ?? companyId)?.name ?? companiesById.get(companyId)?.name ?? null,
      fraction: fraction(record.fraction),
      sourceIds: unique(record.sourceIds ?? [record.evidence]),
      facilityInNetwork: mappedFacilityIds.has(facilityId), companyInNetwork: companiesById.has(companyId),
    };
  });
  const facilities = atlas.facilities.map(facility => ({
    ...facility, companyIds: unique(facility.companyIds.map(canonical)),
    observationIds: observations.filter(record => record.facilityId === facility.id).map(record => record.id),
    ownershipIds: ownership.filter(record => record.facilityId === facility.id).map(record => record.id),
  }));
  for (const company of companiesById.values()) {
    company.observationIds = observations.filter(record => record.companyId === company.id).map(record => record.id);
    company.ownershipIds = ownership.filter(record => record.companyId === company.id).map(record => record.id);
  }
  const denominators = (snapshot.denominators ?? snapshot.denominator ?? []).map(record => ({
    id: record.id, materialId: record.materialId ?? byMaterialName.get(record.material),
    stage: record.stage, period: record.period, geography: record.geography,
    unit: record.unit, amount: number(record.amount), status: record.status,
    sourceIds: unique(record.sourceIds ?? [record.source]), locator: record.locator ?? '',
  })).filter(record => materialIds.has(record.materialId));
  const denominatorIds = new Set(denominators.map(record => record.id));
  const allocations = (snapshot.allocations ?? snapshot.allocation ?? []).map(record => ({
    observationId: record.observationId ?? record.observation,
    denominatorId: record.denominatorId ?? record.denominator,
    companyId: canonical(record.companyId ?? record.company), fraction: fraction(record.fraction),
    sourceIds: unique(record.sourceIds ?? [record.evidence]),
  })).filter(record => observationIds.has(record.observationId) && denominatorIds.has(record.denominatorId));
  const databaseSources = Array.isArray(snapshot.source)
    ? Object.fromEntries(snapshot.source.map(({ id, ...source }) => [id, source]))
    : snapshot.sources ?? {};
  const sources = { ...databaseSources, ...atlas.sources };
  const morenci = ownership.find(record => record.facilityId === 'morenci'
    && record.companyId === 'co-68250e371b5901db' && record.role === 'owner');
  const journeys = morenci ? [{
    id: 'copper-freeport-morenci', materialId: 'copper', companyId: morenci.companyId,
    facilityId: morenci.facilityId, ownershipId: morenci.id,
    ownershipFraction: morenci.fraction, starts: morenci.starts, ends: morenci.ends,
    sourceIds: [...morenci.sourceIds], relationship: 'producer-and-facility-ownership',
  }] : [];
  return {
    version: 1, updated: atlas.updated, aliases: { ...WORLD_COMPANY_ALIASES },
    materials, companies: [...companiesById.values()], facilities,
    observations, ownership, denominators, allocations, journeys, sources,
  };
}
