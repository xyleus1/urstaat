/** Comparable company shares for the material record's production chart. */
const productionMeasures = new Set(['actual', 'reported', 'estimate']);
const number = value => typeof value === 'number' && Number.isFinite(value) ? value : null;
const fraction = value => number(value) !== null && value >= 0 && value <= 1 ? value : null;
const unique = values => [...new Set(values.filter(Boolean))];
const clean = value => String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
const sameYear = (left, right) => String(left ?? '') === String(right ?? '');

/**
 * value is percentage points (0–100); share remains a fraction (0–1).
 * A missing share never becomes zero, capacity, or a share of the listed producers.
 * Source quantities and qualifications stay attached even when the UI is compact.
 */
export function getProductionChart(world, materialId, { year = null, cohortId = null } = {}) {
  const material = world?.materials?.find(record => record.id === materialId);
  if (!material) return null;
  const canonical = id => world.aliases?.[id] ?? id;
  const names = new Map((world.companies ?? []).map(company => [canonical(company.id), company.name]));
  const cohorts = material.cohorts ?? [];
  const candidates = cohorts.filter(cohort => (!cohortId || cohort.id === cohortId)
    && (year === null || sameYear(cohort.year, year) || cohort.year === null));
  const cohort = candidates.find(record => record.id === material.defaultCohortId) ?? candidates[0] ?? null;
  const companyRecords = cohort?.companies ?? cohorts.flatMap(record => record.companies ?? []);
  const companies = new Map(companyRecords.map(company => [canonical(company.id), {
    companyId: canonical(company.id), name: names.get(canonical(company.id)) ?? company.name,
  }]));
  const result = {
    materialId, cohortId: cohort?.id ?? null, year: year ?? cohort?.year ?? null,
    period: year ?? cohort?.year ?? null, basis: cohort?.basis ?? '',
    measure: cohort?.measure ?? 'not-reported', shareBasis: 'production',
    metric: 'none', unit: '%', productionUnit: cohort?.unit ?? null,
    denominator: null, rows: [], unavailable: [], sourceIds: [], source: 'cohort',
  };
  const rows = new Map(), conflicts = new Set();
  function addRow(company, data) {
    const companyId = canonical(company.id ?? company.companyId);
    const row = { companyId, name: names.get(companyId) ?? company.name,
      ...data, value: data.share * 100, sourceIds: unique(data.sourceIds ?? []) };
    const previous = rows.get(companyId);
    if (previous && (previous.share !== row.share || previous.amount !== row.amount)) {
      conflicts.add(companyId); rows.delete(companyId); return;
    }
    if (conflicts.has(companyId)) return;
    if (previous) previous.sourceIds = unique([...previous.sourceIds, ...row.sourceIds]);
    else rows.set(companyId, row);
  }
  if (cohort?.shareBasis === 'production' && productionMeasures.has(cohort.measure)) {
    for (const company of cohort.companies ?? []) {
      if ((company.cohortId ?? cohort.id) !== cohort.id
        || !sameYear(company.year ?? cohort.year, cohort.year)
        || (company.unit ?? cohort.unit) !== cohort.unit
        || (company.measure ?? cohort.measure) !== cohort.measure) continue;
      const amount = number(company.amount);
      const denominator = number(cohort.denominator);
      const share = fraction(company.share) ?? (amount !== null && amount >= 0 && denominator > 0
        ? fraction(amount / denominator) : null);
      if (share === null) continue;
      addRow(company, {
        amount, share, year: cohort.year, period: cohort.year, unit: cohort.unit,
        measure: company.measure ?? cohort.measure, basis: company.basis ?? cohort.basis,
        qualification: company.qualification ?? '',
        denominator, sourceIds: [...(company.sourceIds ?? []), ...(cohort.denominatorSourceIds ?? [])],
      });
    }
    result.denominator = number(cohort.denominator);
    result.sourceIds.push(...(cohort.sourceIds ?? []), ...(cohort.denominatorSourceIds ?? []));
  }

  // Only company-level annual output can fill a missing cohort share. Facility gross
  // output is not automatically attributable company output, and no stages are blended.
  if (!rows.size && !cohortId) {
    const valid = (world.observations ?? []).flatMap(observation => {
      if (observation.materialId !== materialId || observation.facilityId
        || !companies.has(canonical(observation.companyId))
        || !/^\d{4}$/.test(String(observation.period))
        || !productionMeasures.has(observation.measure)
        || number(observation.amount) === null || observation.amount < 0
        || (year !== null && !sameYear(observation.period, year))
        || (year === null && cohort?.year && !sameYear(observation.period, cohort.year))) return [];
      const denominators = (world.denominators ?? []).filter(denominator =>
        denominator.materialId === materialId && denominator.geography === 'WORLD'
        && sameYear(denominator.period, observation.period)
        && denominator.unit === observation.unit && clean(denominator.stage) === clean(observation.stage)
        && number(denominator.amount) !== null && denominator.amount > 0
        && !/unresolved|capacity/i.test(denominator.status ?? ''));
      // Conflicting totals need research resolution, not an arbitrary denominator.
      if (!denominators.length || new Set(denominators.map(record => record.amount)).size !== 1) return [];
      const denominator = denominators[0], share = fraction(observation.amount / denominator.amount);
      return share === null ? [] : [{ observation, denominator, share }];
    }).sort((a, b) => String(b.observation.period).localeCompare(String(a.observation.period)));
    const selected = valid[0];
    if (selected) {
      const { observation, denominator } = selected;
      Object.assign(result, { cohortId: `observations:${materialId}:${observation.period}:${observation.measure}`,
        year: observation.period, period: observation.period, basis: observation.stage,
        measure: observation.measure, productionUnit: observation.unit,
        denominator: denominator.amount, source: 'observations' });
      for (const item of valid.filter(item => item.denominator.id === denominator.id
        && item.observation.measure === observation.measure)) {
        const record = item.observation;
        addRow({ companyId: record.companyId }, {
          amount: record.amount, share: item.share, year: record.period, period: record.period,
          unit: record.unit, measure: record.measure, basis: record.stage,
          qualification: record.method ?? '', denominator: item.denominator.amount,
          sourceIds: [...(record.sourceIds ?? []), ...(item.denominator.sourceIds ?? [])],
        });
      }
    }
  }
  result.rows = [...rows.values()].sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  result.metric = result.rows.length ? 'share' : 'none';
  result.unavailable = [...companies.values()].filter(company => !rows.has(company.companyId)).map(company => ({
    ...company, reason: conflicts.has(company.companyId) ? 'conflicting-company-records'
      : cohort?.shareBasis === 'capacity' ? 'production-share-not-reported'
        : 'comparable-global-production-share-not-reported',
  }));
  result.sourceIds = unique([...result.sourceIds, ...result.rows.flatMap(row => row.sourceIds)]);
  return result;
}
