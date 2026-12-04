/**
 * A relationship atlas, not a material-balance or spending model.
 * Canonical production records are never converted into procurement quantities.
 * Presentation nodes are stage-scoped; entityId retains the research identity.
 */
const unique = values => [...new Set(values.filter(Boolean))];
const slug = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const REF = 'sankey-reference';
const PROCESS_SOURCES = {
  'process:doe-battery': { title: 'US Department of Energy · Grid Energy Storage Supply Chain Deep Dive Assessment', url: 'https://www.energy.gov/sites/default/files/2022-02/Energy%20Storage%20Supply%20Chain%20Report%20-%20final.pdf', locator: 'February 2022, section 1.1.1, printed p.17: lithium-ion cathode chemistry, graphite anodes and cell materials. NMC and LFP are alternative chemistries.' },
  'process:pnnl-battery': { title: 'Pacific Northwest National Laboratory · Lithium-ion battery', url: 'https://www.pnnl.gov/projects/esgc-cost-performance/lithium-ion-battery', locator: 'NMC and LFP cathodes with graphite anodes; chemistry-specific material requirements.' },
  'process:hydro-fabrication': { title: 'Hydro · Machining and fabrication', url: 'https://www.hydro.com/en/global/aluminium/products/extruded-profiles/services/machining-and-fabrication/', locator: 'Extruded profiles, CNC machining, forming and assembly of production-ready parts.' },
  'process:asml-fabrication': { title: 'ASML · 2025 Annual Report', url: 'https://www.sec.gov/Archives/edgar/data/937966/000162828026011377/asml-2025xannualxreportx.htm', locator: 'Printed p.13: deposition, resist coating, lithography, development, etching, implantation and removal. ASML supplies equipment, not wafers or chips.' },
};
export const SANKEY_STAGES = Object.freeze([
  'Producers', 'Materials', 'Processing', 'Intermediates', 'Components',
  'Assemblies',
].map((label, id) => ({ id, label })));

const PATHS = [
  ['motor-drive', 'neodymium-praseodymium', 'Metallization / alloying', 'NdFeB magnets', 'Brushless motors', 'Rotary actuators', ['rare-oxide', 'mag-alloy', 'magnet', 'motor', 'actuator']],
  ['motor-drive', 'copper', 'Copper refining / drawing', 'Magnet wire', 'Brushless motors', 'Rotary actuators', ['cu-cathode', 'cu-rod', 'wire', 'motor', 'actuator']],
  ['motor-drive', 'Dysprosium / terbium', 'Heavy rare-earth refining', 'NdFeB magnets', 'Brushless motors', 'Rotary actuators', ['magnet', 'motor']],
  ['motor-drive', 'Iron / chromium / molybdenum', 'Steelmaking / heat treatment', 'Precision gear blanks', 'Precision reducers', 'Rotary actuators', ['steel', 'gear', 'actuator']],
  ['motor-drive', 'Iron / chromium / molybdenum', 'Steelmaking / heat treatment', 'Bearing races / rollers', 'Precision bearings', 'Wrist assemblies', ['steel', 'race', 'rollers', 'bearing']],
  ['motor-drive', 'Iron / chromium / molybdenum', 'Precision grinding', 'Screw shafts / nuts', 'Ball / roller screws', 'Linear actuators', ['steel', 'screw', 'linear']],
  ['motor-drive', 'UHMWPE / polymers', 'Fiber drawing', 'Tendons / cables', 'Miniature transmissions', 'Dexterous hands', []],
  ['motor-drive', 'copper', 'Copper refining / drawing', 'Magnet wire', 'Coreless motors', 'Dexterous hands', ['wire', 'motor']],
  ...['lithium', 'cobalt', 'nickel', 'manganese'].map(id => ['energy-storage', id, 'Cathode precursor synthesis', 'Cathode active materials', 'Battery cells', 'Battery packs', []]),
  ['energy-storage', 'natural-graphite', 'Purification / spheronization', 'Anode active materials', 'Battery cells', 'Battery packs', []],
  ['energy-storage', 'Phosphorus / fluorine', 'Electrolyte / LFP synthesis', 'Electrolytes / LFP cathodes', 'Battery cells', 'Battery packs', []],
  ['electronics', 'silver', 'Refining / paste formulation', 'Conductive contacts', 'PCBs / harnesses', 'Power / control electronics', []],
  ['electronics', 'arsenic', 'Compound semiconductor growth', 'GaAs wafers', 'Optoelectronics', 'Vision assemblies', []],
  ['electronics', 'gallium', 'Compound semiconductor growth', 'GaN / GaAs wafers', 'Power ICs', 'Power / control electronics', []],
  ['electronics', 'germanium', 'Optical material processing', 'Optical elements', 'Cameras / depth sensors', 'Vision assemblies', ['glass', 'window', 'camera']],
  ['electronics', 'indium', 'Thin-film deposition', 'Transparent coatings', 'Cameras / depth sensors', 'Vision assemblies', []],
  ['electronics', 'platinum', 'Refining / film deposition', 'Sensing materials', 'Force / tactile sensors', 'Sensor assemblies', []],
  ['electronics', 'ruthenium', 'Refining / film deposition', 'Resistive films', 'PCBs / harnesses', 'Power / control electronics', []],
  ['electronics', 'tantalum', 'Powder processing', 'Capacitors', 'PCBs / harnesses', 'Power / control electronics', []],
  ['electronics', 'Silicon', 'Wafer fabrication / lithography', 'Logic / memory dies', 'Edge processors', 'Onboard compute', ['poly', 'ingot', 'wafer']],
  ['electronics', 'Silicon', 'Wafer fabrication / lithography', 'CMOS / MEMS dies', 'Cameras / depth sensors', 'Vision assemblies', ['wafer', 'imager', 'camera']],
  ['electronics', 'Silicon', 'Wafer fabrication / lithography', 'CMOS / MEMS dies', 'Encoders / IMUs', 'Sensor assemblies', ['wafer', 'readhead', 'encoder']],
  ['electronics', 'Silicone / elastomers', 'Molding / flexible circuits', 'Tactile arrays', 'Force / tactile sensors', 'Sensor assemblies', []],
  ['body-frame', 'aluminum', 'Alloying / extrusion', 'Billets / extrusions', 'CNC / formed parts', 'Body / frame', ['aluminium', 'bar', 'cap', 'panel']],
  ['body-frame', 'aluminum', 'Casting / rolling', 'Rolled aluminum sheet', 'CNC / formed parts', 'Body / frame', ['al-cast', 'al-sheet', 'al-blank', 'panel']],
  ['body-frame', 'magnesium-metal', 'Alloying / casting', 'Lightweight alloys', 'CNC / formed parts', 'Body / frame', ['panel']],
  ['body-frame', 'carbon-fiber', 'Prepreg / layup / cure', 'Composite laminates', 'Composite parts', 'Body / frame', []],
  ['body-frame', 'Engineering polymers', 'Injection molding', 'Polymer housings', 'Molded parts', 'Body / frame', []],
];

// These are industry examples from the supplied diagram. They are kept separate
// from the directly sourced Part 2 factory cases and are optional in the view.
const CANDIDATE_CAPABILITIES = [
  [2, 'Metallization / alloying', ['Solcoa', 'Less Common Metals']],
  [3, 'NdFeB magnets', ['JL MAG', 'Shin-Etsu', 'Noveon']],
  [4, 'Brushless motors', ['Atlas Motion', 'Kollmorgen', 'TQ']],
  [4, 'Coreless motors', ['maxon', 'FAULHABER']],
  [4, 'Precision reducers', ['Harmonic Drive', 'Nabtesco', 'Leaderdrive']],
  [4, 'Precision bearings', ['NSK', 'NTN', 'Schaeffler']],
  [4, 'Ball / roller screws', ['THK', 'Ewellix', 'SKF']],
  [5, 'Rotary actuators', ['CubeMars', 'ROBOTIS']],
  [5, 'Dexterous hands', ['Proception', 'Shadow Robot', 'Wonik']],
  [4, 'Battery cells', ['CATL', 'LG Energy Solution']],
  [4, 'Power ICs', ['Infineon', 'onsemi']],
  [4, 'Edge processors', ['NVIDIA', 'Qualcomm', 'Hailo']],
  [4, 'Cameras / depth sensors', ['RealSense', 'Orbbec', 'Sony']],
  [4, 'Encoders / IMUs', ['Renishaw', 'HEIDENHAIN', 'Bosch Sensortec']],
  [4, 'Force / tactile sensors', ['ATI', 'Bota Systems', 'GelSight', 'XELA', 'Contactile']],
  [2, 'Wafer fabrication / lithography', ['TSMC', 'Samsung']],
];

// Only the local supplier registry contains these four records. No demand
// quantities are published by that registry. Unresolved and sponsorship rows
// remain research records instead of becoming fictitious purchasing ribbons.
const REGISTRY_LINKS = [
  { id: 'neo-motor', buyer: 'co-7cf631049bd2adec', supplier: 'co-7cf631049bd2adec', component: 'NEO motor', status: 'manufacturer confirmed', sourceIds: ['ONEFACT'], detail: 'Hayward line forms copper coils. Source discloses no upstream copper smelter or magnet supplier.' },
  { id: 'neo-wire', buyer: 'co-7cf631049bd2adec', supplier: null, component: 'Motor winding copper', status: 'supplier unresolved', sourceIds: ['ONEFACT'], detail: 'Factory confirms copper use; require wire supplier, mill and metal traceability.' },
  { id: 'arx-actuator', buyer: 'co-6b99c05fefce9517', supplier: null, component: 'Arm actuator / magnet', status: 'unverified interview lead', sourceIds: [], detail: 'Identify part revision and manufacturer before tracing to NdPr.' },
  { id: 'arx-sponsor', buyer: 'co-0080d9f22221202f', supplier: 'co-6b99c05fefce9517', component: 'robot hardware', status: 'hardware sponsor confirmed', sourceIds: ['WBCD'], detail: 'Competition identifies ARX as a robot hardware sponsor; upstream materials unspecified.' },
];

/** Rebuild solely from committed, inspectable inputs. */
export function buildSupplySankey({ world, atlas, part2 = { nodes: {}, edges: {} } }) {
  if (!world?.companies || !atlas?.materials) throw new Error('The material atlas is required');
  const nodes = new Map();
  const links = new Map();
  const sources = { ...world.sources, ...PROCESS_SOURCES, [REF]: { title: 'Robotics Sankey — supplied reference', url: null, locator: 'robotics_sankey.html, supplied by the authors; industrial pathways and company candidates, not procurement evidence.' } };
  const canonical = id => world.aliases?.[id] ?? id;
  const canonicalCompanies = new Map(world.companies.map(company => [company.id, company]));
  const canonicalNames = new Map(world.companies.map(company => [slug(company.name), company.id]));
  const companyNameAliases = {
    'mp-materials': 'MP Materials', 'hydro': 'Norsk Hydro', 'solcoa': 'Solcoa', 'boliden': 'Boliden',
    '1x': 'co-7cf631049bd2adec', 'arx': 'co-6b99c05fefce9517',
  };
  function entityFor(name) {
    const key = slug(name);
    const alias = companyNameAliases[key];
    return canonicalNames.get(key) ?? (alias?.startsWith('co-') ? alias : canonicalNames.get(slug(alias ?? ''))) ?? `company:${key}`;
  }
  const groupByMaterial = new Map(atlas.materials.map(material => [material.id, material.groupId]));
  const materialById = new Map(atlas.materials.map(material => [material.id, material]));
  const addSource = record => {
    const existing = Object.entries(sources).find(([, item]) => item.url && item.url === record.url);
    if (existing) return existing[0];
    const id = `part2:${slug(record.title)}`;
    sources[id] = { ...record, locator: 'Part 2 supply atlas, linked source' };
    return id;
  };
  const partSources = ids => unique(ids.flatMap(id => (part2.nodes[id]?.sources ?? []).map(addSource)));
  const addNode = node => {
    const previous = nodes.get(node.id);
    const merged = { type: 'process', entityId: null, familyIds: [], materialIds: [], sourceIds: [], facilityIds: [], aliases: [], software: false, candidate: false, description: '', ...previous, ...node };
    for (const field of ['familyIds', 'materialIds', 'sourceIds', 'facilityIds', 'aliases']) merged[field] = unique([...(previous?.[field] ?? []), ...(node[field] ?? [])]);
    merged.searchText = unique([merged.label, merged.description, ...merged.aliases]).join(' ');
    nodes.set(node.id, merged);
    return node.id;
  };
  const addLink = (source, target, type, options = {}) => {
    if (!nodes.has(source) || !nodes.has(target)) throw new Error(`Missing endpoint: ${source} → ${target}`);
    const a = nodes.get(source), b = nodes.get(target);
    if (a.stage >= b.stage) throw new Error(`Sankey links must advance: ${source} → ${target}`);
    const id = `${type}:${source}:${target}`;
    const previous = links.get(id);
    const link = { id, source, target, value: 1, type, familyIds: unique([...a.familyIds, ...b.familyIds]), sourceIds: [], description: '', software: a.software || b.software, candidate: a.candidate || b.candidate, ...options };
    link.familyIds = unique([...(previous?.familyIds ?? []), ...link.familyIds]);
    link.sourceIds = unique([...(previous?.sourceIds ?? []), ...link.sourceIds]);
    links.set(id, link);
    return id;
  };
  const stageNode = (label, stage, familyId, options = {}) => addNode({ id: `s${stage}:${slug(label)}`, label, stage, familyIds: [familyId], ...options });

  // Upstream identities and every attached facility are inherited unchanged.
  for (const company of world.companies) {
    const records = world.materials.flatMap(material => material.cohorts.flatMap(cohort => cohort.companies.filter(row => canonical(row.id) === company.id)));
    addNode({ id: `producer:${company.id}`, label: company.name, stage: 0, type: 'company', entityId: company.id,
      familyIds: unique(company.materialIds.map(id => groupByMaterial.get(id))), materialIds: company.materialIds,
      sourceIds: unique(records.flatMap(record => record.sourceIds ?? [])),
      facilityIds: world.facilities.filter(facility => facility.companyIds.map(canonical).includes(company.id)).map(facility => facility.id),
      aliases: unique([...(company.aliasIds ?? []), ...records.map(record => record.name)]),
      description: 'Material producer in the Urstaat production registry. Output and capacity are recorded separately in the material atlas.',
      detailUrls: company.detailUrls ?? [], recordRefs: company.recordRefs ?? [],
    });
  }
  for (const material of atlas.materials) {
    addNode({ id: `material:${material.id}`, label: material.name, stage: 1, type: 'material', entityId: material.id, familyIds: [material.groupId], materialIds: [material.id], sourceIds: world.materials.find(item => item.id === material.id)?.sourceIds ?? [], description: material.roboticsRole });
    const cohorts = world.materials.find(item => item.id === material.id).cohorts;
    const companyIds = unique(cohorts.flatMap(cohort => cohort.companies.map(company => canonical(company.id))));
    for (const companyId of companyIds) {
      if (!canonicalCompanies.has(companyId)) throw new Error(`Noncanonical company ${companyId}`);
      const records = cohorts.flatMap(cohort => cohort.companies.filter(company => canonical(company.id) === companyId).map(company => ({ ...company, cohortId: cohort.id })));
      addLink(`producer:${companyId}`, `material:${material.id}`, 'producer', { familyIds: [material.groupId], materialIds: [material.id], sourceIds: unique(records.flatMap(record => record.sourceIds ?? [])), description: `Listed producer of ${material.name.toLowerCase()}. This is a production association; downstream sales are not implied.`, recordRefs: records.map(record => ({ cohortId: record.cohortId, year: record.year, measure: record.measure, unit: record.unit })) });
    }
  }

  // Manufacturing routes are process dependencies. A common input does not
  // identify the vendor of a specific component or the BOM of a specific OEM.
  for (const [familyId, input, ...rest] of PATHS) {
    const labels = rest.slice(0, 4), partIds = rest[4];
    const material = materialById.get(input);
    const sourceIds = unique([REF, ...partSources(partIds),
      ...(familyId === 'energy-storage' ? ['process:doe-battery', 'process:pnnl-battery'] : []),
      ...(input === 'aluminum' ? ['process:hydro-fabrication'] : []),
      ...(input === 'Silicon' ? ['process:asml-fabrication'] : []),
    ]);
    let previous = material ? `material:${input}` : stageNode(input, 1, familyId, { type: 'material', sourceIds, description: 'Additional industrial input from the authors’ supply-chain reference; not covered by a production cohort in this release.' });
    for (let index = 0; index < labels.length; index++) {
      const stage = index + 2;
      const current = stageNode(labels[index], stage, familyId, { type: stage === 5 ? 'assembly' : stage === 4 ? 'component' : 'process', materialIds: material ? [input] : [], sourceIds, description: 'Industrial process or component class. Connections show technical dependencies, not purchases between the named material producers and robot manufacturers.' });
      addLink(previous, current, 'process', { familyIds: [familyId], sourceIds, description: `${nodes.get(previous).label} → ${labels[index]}. ${familyId === 'energy-storage' ? 'NMC and LFP represent alternative cell chemistries; a cell does not require every material shown.' : 'Representative manufacturing pathway; formulations and architecture vary by product.'}` });
      previous = current;
    }
  }
  // Named, source-backed factory examples expose the Part 2 research directly.
  // The relationship scope on each route is retained; these are not asserted
  // to be Dyna Taku suppliers.
  const FACTORY_CASES = [
    ['mag-alloy', 2, 'MP Materials', 'motor-drive', 'Metallization / alloying'],
    ['magnet', 3, 'MP Materials', 'motor-drive', 'NdFeB magnets'],
    ['cu-rod', 2, 'Elcowire', 'motor-drive', 'Copper refining / drawing'],
    ['wire', 3, 'Elektrisola', 'motor-drive', 'Magnet wire'],
    ['motor', 4, 'maxon', 'motor-drive', 'Brushless motors'],
    ['gear', 4, 'Harmonic Drive', 'motor-drive', 'Precision reducers'],
    ['bearing', 4, 'THK', 'motor-drive', 'Precision bearings'],
    ['screw', 4, 'THK', 'motor-drive', 'Ball / roller screws'],
    ['actuator', 5, 'MAB Robotics', 'motor-drive', 'Rotary actuators'],
    ['linear', 5, 'Schaeffler', 'motor-drive', 'Linear actuators'],
    ['imager', 3, 'Sony', 'electronics', 'CMOS / MEMS dies'],
    ['camera', 4, 'Basler', 'electronics', 'Cameras / depth sensors'],
    ['encoder', 4, 'RLS', 'electronics', 'Encoders / IMUs'],
    ['panel', 4, 'Protolabs', 'body-frame', 'CNC / formed parts'],
    ['bar', 3, 'Hydro', 'body-frame', 'Billets / extrusions'],
  ];
  const caseNodeIds = new Map();
  // A named product does not inherit every material alternative in its broad
  // category. Keep only input classes supported by the specific factory case.
  const caseInputClasses = {
    magnet: ['Metallization / alloying'],
    camera: ['CMOS / MEMS dies'],
    panel: ['Rolled aluminum sheet'],
  };
  for (const [partId, stage, name, familyId, capability] of FACTORY_CASES) {
    const part = part2.nodes[partId];
    if (!part) continue;
    const sourceIds = partSources([partId]);
    const id = addNode({ id: `case:${stage}:${slug(name)}:${partId}`, label: name, stage, type: 'company', entityId: entityFor(name), familyIds: [familyId], sourceIds, aliases: [capability, part.label, part.site, part.place], capability, part2Id: partId, description: part.detail, location: { label: part.place, latitude: part.lat, longitude: part.lon }, part2Url: '../research/part-2/' });
    caseNodeIds.set(partId, id);
    const genericId = `s${stage}:${slug(capability)}`;
    // Company products occupy the same stage as their generic product class.
    // Incoming/outgoing class dependencies remain explicitly representative.
    const dependencies = [...links.values()].filter(link => link.source === genericId || link.target === genericId);
    for (const link of dependencies) {
      if (link.target === genericId && caseInputClasses[partId]) {
        const input = nodes.get(link.source);
        if (!caseInputClasses[partId].includes(input.capability ?? input.label)) continue;
      }
      const source = link.source === genericId ? id : link.source;
      const target = link.target === genericId ? id : link.target;
      if (nodes.get(source).stage >= nodes.get(target).stage) continue;
      addLink(source, target, link.type === 'architecture' ? 'architecture' : 'process', { familyIds: [familyId], sourceIds: unique([...sourceIds, ...link.sourceIds]), description: `${part.label}: ${part.detail} Adjacent industrial examples establish process compatibility, not a vendor relationship.`, representative: true });
    }
  }
  for (const edge of Object.values(part2.edges)) {
    if (edge.scope !== 'verified-relationship') continue;
    const from = caseNodeIds.get(edge.from), to = caseNodeIds.get(edge.to);
    if (!from || !to || nodes.get(from).stage >= nodes.get(to).stage) continue;
    // A verified case replaces the generic process ribbon between those two
    // presentation nodes; it must not appear as a second parallel transaction.
    for (const [id, link] of links) if (link.source === from && link.target === to) links.delete(id);
    addLink(from, to, 'verified', { sourceIds: edge.sources.map(addSource), description: edge.detail, part2EdgeId: edge.id, relationshipStatus: 'documented relationship' });
  }

  // NEO is the one in-house manufacturing link documented in the local registry.
  const neoMotor = addNode({ id: 'case:4:1x:neo-motor', label: '1X · NEO motor', stage: 4, type: 'company', entityId: 'co-7cf631049bd2adec', familyIds: ['motor-drive'], sourceIds: ['ONEFACT'], capability: 'In-house motor production', description: REGISTRY_LINKS[0].detail });
  addLink('material:copper', neoMotor, 'process', { sourceIds: ['ONEFACT'], familyIds: ['motor-drive'], description: 'NEO factory documents copper winding. The copper supplier is unresolved.' });


  for (const [stage, capability, companies] of CANDIDATE_CAPABILITIES) {
    const genericId = `s${stage}:${slug(capability)}`, generic = nodes.get(genericId);
    if (!generic) continue;
    for (const name of companies) {
      const entityId = entityFor(name);
      if ([...nodes.values()].some(node => node.type === 'company' && node.entityId === entityId && node.stage === stage && !node.candidate)) continue;
      const id = addNode({ id: `candidate:${stage}:${slug(name)}:${slug(capability)}`, label: name, stage, type: 'company', entityId, familyIds: generic.familyIds, sourceIds: [REF], aliases: [capability], capability, candidate: true, software: generic.software, description: `${capability} industry example in the supplied reference. A supplier relationship to any adjacent company has not been established.` });
      for (const link of [...links.values()].filter(link => !link.candidate && (link.source === genericId || link.target === genericId))) {
        addLink(link.source === genericId ? id : link.source, link.target === genericId ? id : link.target, 'candidate', { sourceIds: [REF], familyIds: generic.familyIds, candidate: true, software: generic.software, description: 'Candidate industry capability from the reference, not a documented purchasing relationship.' });
      }
    }
  }
  // Equipment suppliers are not silently represented as parts manufacturers.
  for (const [name, target, stage, familyId, role] of [
    ['ASML', 'Wafer fabrication / lithography', 0, 'electronics', 'Lithography equipment'],
    ['DMG Mori', 'CNC / formed parts', 2, 'body-frame', 'Machine tools'],
    ['Mazak', 'CNC / formed parts', 2, 'body-frame', 'Machine tools'],
    ['Haas', 'CNC / formed parts', 2, 'body-frame', 'Machine tools'],
  ]) {
    const targetNode = [...nodes.values()].find(node => node.label === target && node.type !== 'company');
    const id = addNode({ id: `candidate:equipment:${slug(name)}`, label: name, stage, type: 'company', entityId: entityFor(name), familyIds: [familyId], sourceIds: [REF], capability: role, candidate: true, description: `${role} supplier from the reference; this connection denotes manufacturing equipment, not delivery of robot parts.` });
    addLink(id, targetNode.id, 'candidate', { sourceIds: [REF], familyIds: [familyId], candidate: true, description: `${role} enables this process. Specific equipment purchases are not established.` });
  }

  const result = {
    version: 1, updated: '2026-12-03', stages: SANKEY_STAGES,
    groups: [...atlas.groups.map(group => ({ ...group, color: ({ 'motor-drive': '#4CC9F0', 'energy-storage': '#FF6B6B', electronics: '#E9C46A', 'body-frame': '#B5838D' })[group.id] }))],
    nodes: [...nodes.values()], links: [...links.values()], sources,
    facilities: world.facilities, aliases: world.aliases, companies: world.companies,
    registryLinks: REGISTRY_LINKS,
    provenance: { reference: 'robotics_sankey.html', upstream: 'supply-chain/data/world-materials.json', upstreamVersion: world.sourceVersion, part2: 'research/part-2/supply-data.js', localRegistry: 'AppData/Local/Urstaat/materials/production.sqlite3', registryReadOn: '2026-12-03', demandCoverage: 'The local supplier registry contains four supply_link records and no buyer-demand quantities. This release is limited to production; OEM and customer demand are not shown.', weightMeaning: 'One relationship per ribbon. Widths do not measure tonnes, money, market share or procurement volume.' },
    coverage: { canonicalCompanies: world.companies.length, materials: atlas.materials.length, facilities: world.facilities.length, productionAssociations: [...links.values()].filter(link => link.type === 'producer').length, documentedRelationships: [...links.values()].filter(link => ['verified', 'deployment'].includes(link.type)).length, candidateCompanies: [...nodes.values()].filter(node => node.candidate).length },
  };
  validateSupplySankey(result);
  return result;
}

export function selectSupplySankey(data, { familyId = 'all', includeSoftware = false, includeCandidates = false } = {}) {
  const eligible = node => (includeSoftware || !node.software) && (includeCandidates || !node.candidate) && (familyId === 'all' || node.familyIds.includes(familyId));
  const nodeIds = new Set(data.nodes.filter(eligible).map(node => node.id));
  const links = data.links.filter(link => nodeIds.has(link.source) && nodeIds.has(link.target) && (includeSoftware || !link.software) && (includeCandidates || !link.candidate) && (familyId === 'all' || link.familyIds.includes(familyId)));
  const connected = new Set(links.flatMap(link => [link.source, link.target]));
  return { nodes: data.nodes.filter(node => connected.has(node.id)).map(node => ({ ...node })), links: links.map(link => ({ ...link })) };
}

export function validateSupplySankey(data) {
  const byId = new Map(data.nodes.map(node => [node.id, node]));
  if (byId.size !== data.nodes.length) throw new Error('Duplicate Sankey node');
  if (new Set(data.links.map(link => link.id)).size !== data.links.length) throw new Error('Duplicate Sankey link');
  for (const node of data.nodes) {
    if (!Number.isInteger(node.stage) || node.stage < 0 || node.stage > 5) throw new Error(`Invalid stage ${node.id}`);
    for (const sourceId of node.sourceIds) if (!data.sources[sourceId]) throw new Error(`Missing source ${sourceId}`);
  }
  for (const link of data.links) {
    if (!byId.has(link.source) || !byId.has(link.target)) throw new Error(`Missing endpoint ${link.id}`);
    if (byId.get(link.source).stage >= byId.get(link.target).stage) throw new Error(`Backward link ${link.id}`);
    if (link.value !== 1) throw new Error(`Invented quantitative weight ${link.id}`);
    if (!link.sourceIds.length) throw new Error(`Missing provenance ${link.id}`);
    for (const sourceId of link.sourceIds) if (!data.sources[sourceId]) throw new Error(`Missing source ${sourceId}`);
    if (link.candidate && ['verified', 'deployment'].includes(link.type)) throw new Error(`Candidate promoted to verified ${link.id}`);
  }
  return true;
}
