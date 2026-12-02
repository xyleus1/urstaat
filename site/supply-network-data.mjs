import { hierarchy, pack } from 'd3-hierarchy';
import ELK from 'elkjs/lib/elk.bundled.js';

export const FAMILY_COLORS = Object.freeze({
  'motor-drive': '#4CC9F0',
  'energy-storage': '#FF6B6B',
  electronics: '#E9C46A',
  'body-frame': '#B5838D',
});

// This identity correction changes presentation only. Original observation IDs
// remain in recordRefs and both company dossiers remain available.
export const COMPANY_ALIASES = Object.freeze({
  'co-74002a440d895473': 'co-436bcffefb8ebe99',
});

const STAGE_TYPES = ['family', 'material', 'company', 'location'];
const lexical = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const unique = values => [...new Set(values.filter(value => value !== undefined && value !== null))];
const canonicalCompany = id => COMPANY_ALIASES[id] ?? id;

export function materialCohorts(material) {
  return material.cohorts?.length
    ? material.cohorts
    : [{ ...material.cohort, companies: material.companies ?? [] }];
}

/** Build the auditable associations independently of the visual layout. */
export function networkRecords(atlas) {
  if (!Array.isArray(atlas.groups) || !Array.isArray(atlas.materials) || !Array.isArray(atlas.facilities)) {
    throw new TypeError('The production atlas must contain groups, materials, and facilities.');
  }
  const groups = atlas.groups.map(group => ({
    id: group.id, label: group.label,
    color: FAMILY_COLORS[group.id] ?? '#C7CDD0',
    materialIds: [...group.materialIds],
  }));
  const groupRank = new Map(groups.map((group, index) => [group.id, index]));
  const materialRank = new Map(atlas.materials.map((material, index) => [material.id, index]));
  const materialById = new Map(atlas.materials.map(material => [material.id, material]));
  const facilityById = new Map(atlas.facilities.map(facility => [facility.id, facility]));
  const nodes = new Map();
  const edges = new Map();

  const orderFamilies = ids => unique(ids).sort((a, b) => (groupRank.get(a) ?? 99) - (groupRank.get(b) ?? 99));
  const orderMaterials = ids => unique(ids).sort((a, b) => (materialRank.get(a) ?? 999) - (materialRank.get(b) ?? 999));
  const addEdge = (source, target, type, familyIds, sourceIds = []) => {
    const id = `${type}:${source}:${target}`;
    const existing = edges.get(id);
    if (existing) {
      existing.familyIds = orderFamilies([...existing.familyIds, ...familyIds]);
      existing.sourceIds = unique([...existing.sourceIds, ...sourceIds]).sort(lexical);
    } else {
      edges.set(id, { id, source, target, type, familyIds: orderFamilies(familyIds), sourceIds: unique(sourceIds).sort(lexical) });
    }
  };

  for (const group of groups) {
    nodes.set(group.id, {
      id: group.id, type: 'family', label: group.label, familyIds: [group.id],
      materialIds: [...group.materialIds], sourceIds: atlas.sources?.PAPER ? ['PAPER'] : [],
    });
  }

  for (const material of atlas.materials) {
    if (!groupRank.has(material.groupId)) throw new Error(`Unknown material family: ${material.groupId}`);
    const materialNode = {
      id: material.id, type: 'material', label: material.name,
      familyIds: [material.groupId], materialIds: [material.id], companyIds: [],
      description: material.roboticsRole ?? '',
      sourceIds: unique(material.sourceIds ?? []),
    };
    nodes.set(material.id, materialNode);
    addEdge(material.groupId, material.id, 'category-material', [material.groupId], atlas.sources?.PAPER ? ['PAPER'] : []);

    for (const cohort of materialCohorts(material)) {
      for (const company of cohort.companies ?? []) {
        const id = canonicalCompany(company.id);
        let node = nodes.get(id);
        if (!node) {
          node = {
            id, type: 'company', label: id === 'co-436bcffefb8ebe99' ? 'PLS Group' : company.name,
            familyIds: [], materialIds: [], aliasIds: [], aliasNames: [],
            detailUrls: [], locationIds: [], sourceIds: [], recordRefs: [],
          };
          nodes.set(id, node);
        }
        if (node.type !== 'company') throw new Error(`Entity ID collision: ${id}`);
        node.familyIds = orderFamilies([...node.familyIds, material.groupId]);
        node.materialIds = orderMaterials([...node.materialIds, material.id]);
        node.aliasIds = unique([...node.aliasIds, company.id]);
        node.aliasNames = unique([...node.aliasNames, company.name]);
        node.detailUrls = unique([...node.detailUrls, company.detailUrl]);
        node.locationIds = unique([...node.locationIds, ...(company.facilityIds ?? [])]);
        node.sourceIds = unique([...node.sourceIds, ...(company.sourceIds ?? [])]);
        const ref = { materialId: material.id, cohortId: cohort.id, companyId: company.id, year: cohort.year ?? company.year ?? null };
        if (!node.recordRefs.some(item => item.materialId === ref.materialId && item.cohortId === ref.cohortId && item.companyId === ref.companyId)) {
          node.recordRefs.push(ref);
        }
        materialNode.companyIds = unique([...materialNode.companyIds, id]);
        materialNode.sourceIds = unique([...materialNode.sourceIds, ...(cohort.sourceIds ?? []), ...(company.sourceIds ?? [])]);
        addEdge(material.id, id, 'material-company', [material.groupId], company.sourceIds ?? []);
      }
    }
  }

  // Locations retain their original coordinate precision and evidence. Both
  // sides of documented association records are combined, never quantities.
  for (const facility of atlas.facilities) {
    const companyIds = unique([
      ...(facility.companyIds ?? []).map(canonicalCompany),
      ...[...nodes.values()].filter(node => node.type === 'company' && node.locationIds.includes(facility.id)).map(node => node.id),
    ]);
    for (const id of companyIds) {
      const company = nodes.get(id);
      if (!company || company.type !== 'company') throw new Error(`Unknown location company: ${facility.id} / ${id}`);
      company.locationIds = unique([...company.locationIds, facility.id]);
    }
    const materialIds = orderMaterials(facility.materialIds ?? []);
    for (const materialId of materialIds) if (!materialById.has(materialId)) throw new Error(`Unknown location material: ${materialId}`);
    const familyIds = orderFamilies(materialIds.map(id => materialById.get(id).groupId));
    const node = {
      id: facility.id, type: 'location', label: facility.name,
      familyIds, materialIds, companyIds,
      sourceIds: unique([...(facility.sourceIds ?? []), ...(facility.materialSourceIds ?? [])]),
      description: facility.locationNote ?? '', country: facility.country ?? '',
      region: facility.region ?? '', precision: facility.precision ?? '',
      latitude: facility.latitude ?? null, longitude: facility.longitude ?? null,
    };
    if (nodes.has(node.id)) throw new Error(`Entity ID collision: ${node.id}`);
    nodes.set(node.id, node);
    for (const companyId of companyIds) {
      const company = nodes.get(companyId);
      const relationshipFamilies = familyIds.filter(id => company.familyIds.includes(id));
      addEdge(companyId, facility.id, 'company-location', relationshipFamilies.length ? relationshipFamilies : familyIds,
        [...(facility.sourceIds ?? []), ...(facility.materialSourceIds ?? [])]);
    }
  }

  for (const node of nodes.values()) {
    if (node.type === 'company') {
      for (const locationId of node.locationIds) if (!facilityById.has(locationId)) throw new Error(`Unknown location: ${locationId}`);
      node.description = `Recorded producer of ${node.materialIds.map(id => materialById.get(id).name.toLowerCase()).join(', ')}.`;
      node.aliasIds.sort(lexical); node.aliasNames.sort(lexical); node.detailUrls.sort(lexical); node.locationIds.sort(lexical);
    }
    node.sourceIds.sort(lexical);
  }
  return {
    version: 1, updated: atlas.updated ?? null, groups,
    nodes: [...nodes.values()], edges: [...edges.values()],
    aliases: { ...COMPANY_ALIASES },
  };
}

/** Layout is diagrammatic: only equal-space entity records become renderable
 * nodes. D3 containment circles and ELK stage scaffolding remain build-only. */
export async function layoutNetwork(manifest, { radius = 12, padding = 5, stageSpacing = 150 } = {}) {
  const familyOrder = new Map(manifest.groups.map((group, index) => [group.id, index]));
  const layouts = STAGE_TYPES.map(type => {
    const stageNodes = manifest.nodes.filter(node => node.type === type);
    const buckets = new Map();
    for (const node of stageNodes) {
      const bucket = node.familyIds.length === 1 ? node.familyIds[0] : 'multi-family';
      if (!buckets.has(bucket)) buckets.set(bucket, []);
      buckets.get(bucket).push(node);
    }
    const children = [...buckets].sort(([a], [b]) => (familyOrder.get(a) ?? 99) - (familyOrder.get(b) ?? 99))
      .map(([id, children]) => ({ id, children: children.sort((a, b) => lexical(a.label, b.label) || lexical(a.id, b.id)) }));
    const root = hierarchy({ id: `layout-${type}`, children });
    root.sum(node => node.children ? 0 : 1);
    pack().radius(() => radius).padding(padding)(root);
    // pack with explicit radii does not normalize the geometry. Its root center
    // is at .5,.5; shift leaves into an envelope with an explicit inset.
    const inset = 28;
    const diameter = Math.ceil(root.r * 2 + inset * 2);
    const leaves = root.leaves().map(leaf => ({ id: leaf.data.id, x: leaf.x - root.x + root.r + inset, y: leaf.y - root.y + root.r + inset }));
    return { id: type, width: diameter, height: diameter, leaves };
  });
  const elk = new ELK();
  const arrangement = await elk.layout({
    id: 'network-layout',
    layoutOptions: {
      'elk.algorithm': 'layered', 'elk.direction': 'RIGHT', 'elk.randomSeed': '41',
      'elk.spacing.nodeNode': String(stageSpacing),
      'elk.layered.spacing.nodeNodeBetweenLayers': String(stageSpacing),
      'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      'elk.padding': '[top=0,left=0,bottom=0,right=0]',
    },
    children: layouts.map(({ id, width, height }) => ({ id, width, height })),
    edges: layouts.slice(1).map((stage, index) => ({ id: `layout-${index}`, sources: [layouts[index].id], targets: [stage.id] })),
  });
  const stages = arrangement.children.map(stage => ({ id: stage.id, x: stage.x, y: stage.y, width: stage.width, height: stage.height }));
  const positions = new Map();
  for (const stage of stages) {
    for (const leaf of layouts.find(layout => layout.id === stage.id).leaves) {
      positions.set(leaf.id, { x: Number((stage.x + leaf.x).toFixed(4)), y: Number((stage.y + leaf.y).toFixed(4)) });
    }
  }
  return {
    ...manifest,
    nodes: manifest.nodes.map(node => ({ ...node, ...positions.get(node.id) })),
    stages,
    bounds: { width: arrangement.width, height: arrangement.height },
  };
}

export async function buildNetwork(atlas, options = {}) {
  return layoutNetwork(networkRecords(atlas), options);
}
