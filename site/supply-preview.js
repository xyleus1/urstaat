import { escaped as e } from './supply-view-model.js';
import marks from '../supply-chain/assets/operators/marks.json' with { type: 'json' };
import { uses, stages } from './supply-uses.js';

// Tile indices in the teardown's local company marks (assets/identity/SOURCES.md).
const logoTiles = new Map([
  ['Hydro', 3], ['Protolabs', 8], ['MP Materials', 9], ['Boliden', 10],
  ['Elcowire', 11], ['Elektrisola', 12], ['maxon', 13], ['THK', 15],
  ['SKF', 16], ['Harmonic Drive', 17], ['Sony', 21], ['RLS', 22],
  ['MAB Robotics', 23], ['Basler', 31], ['Schaeffler', 32],
]);

// These inputs occur only in the flow diagram and have no specimen in the atlas.
const additionalInputs = {
  's1:dysprosium-terbium': ['Dy_chips.jpg', 'Dysprosium chips'],
  's1:iron-chromium-molybdenum': ['Chrom_1.jpg', 'Chromium'],
  's1:uhmwpe-polymers': ['LIROS_Dyneema_hollow.jpg', 'Dyneema polyethylene braid'],
  's1:phosphorus-fluorine': ['Phosphor_rot.jpg', 'Red phosphorus'],
  's1:silicon': ['A_piece_of_zone_refined_silicon.JPG', 'Zone-refined silicon'],
  's1:silicone-elastomers': ['Silicone_rubber_keypad_example_1.jpg', 'Silicone rubber keypad'],
  's1:engineering-polymers': ['ABS_Printed_Bell_on_Makerbot_ThingOMatic.jpg', 'ABS plastic bell'],
};

// A representative input for a process when no company mark or primary material is available.
const processInputs = {
  'Metallization / alloying': 'neodymium-praseodymium',
  'NdFeB magnets': 'neodymium-praseodymium',
  'Brushless motors': 'copper',
  'Coreless motors': 'copper',
  'In-house motor production': 'copper',
  'Precision reducers': 's1:iron-chromium-molybdenum',
  'Precision bearings': 's1:iron-chromium-molybdenum',
  'Ball / roller screws': 's1:iron-chromium-molybdenum',
  'Rotary actuators': 'copper',
  'Dexterous hands': 's1:uhmwpe-polymers',
  'Battery cells': 'lithium',
  'Power ICs': 'gallium',
  'Edge processors': 's1:silicon',
  'Cameras / depth sensors': 'germanium',
  'Encoders / IMUs': 's1:silicon',
  'Force / tactile sensors': 's1:silicone-elastomers',
  'Wafer fabrication / lithography': 's1:silicon',
  'Lithography equipment': 's1:silicon',
  'Machine tools': 's1:iron-chromium-molybdenum',
};

const operations = {
  'case:2:mp-materials:mag-alloy': 'The Fort Worth plant turns separated rare earths into an alloy for permanent motor magnets.',
  'case:3:mp-materials:magnet': 'The Fort Worth plant turns alloy powder into permanent magnets that drive motor rotors.',
  'case:2:elcowire:cu-rod': 'The Helsingborg plant makes copper rod that can be drawn into thin wire for motor windings.',
  'case:3:elektrisola:wire': 'Enamel insulates the copper wire made for motor coils, letting adjacent turns sit close together.',
  'case:4:maxon:motor': 'The Cheonan plant makes brushless motors. Current in the windings spins a magnetic rotor to move a joint.',
  'case:4:harmonic-drive:gear': 'Precision gears reduce motor speed and increase torque so a joint can hold a load.',
  'case:4:thk:bearing': 'Crossed rollers support loads in several directions while a robotic joint turns.',
  'case:4:thk:screw': 'The Kofu plant makes ball screws that turn motor rotation into the push or pull of a linear actuator.',
  'case:5:mab-robotics:actuator': 'These joint modules combine a motor, drive and position sensor to control the angle of a limb.',
  'case:5:schaeffler:linear': 'A motor turns a ball screw inside this actuator to extend or retract a linkage.',
  'case:3:sony:imager': 'The Nagasaki site makes image sensors. Their pixels turn incoming light into electrical signals for cameras.',
  'case:4:basler:camera': 'Basler integrates image sensors into cameras that help robots locate objects and guide movement.',
  'case:4:rls:encoder': 'A magnetic ring and sensor measure a joint’s angle, even as the robot powers on.',
  'case:4:protolabs:panel': 'Sheet metal is cut and bent into panels that protect electronics and provide mounting points.',
  'case:3:hydro:bar': 'The Cressona plant presses aluminum through a die to make bar stock for machined frame parts.',
  'case:4:1x:neo-motor': 'The Hayward line forms copper coils for the motors that move NEO’s joints.',
};

const inputGroups = {
  's1:dysprosium-terbium': ['s2:heavy-rare-earth-refining'],
  's1:iron-chromium-molybdenum': ['s2:steelmaking-heat-treatment', 's3:precision-gear-blanks', 's4:precision-reducers',
    's3:bearing-races-rollers', 's4:precision-bearings', 's5:wrist-assemblies', 's2:precision-grinding',
    's3:screw-shafts-nuts', 's4:ball-roller-screws', 's5:linear-actuators'],
  's1:uhmwpe-polymers': ['s2:fiber-drawing', 's3:tendons-cables', 's4:miniature-transmissions'],
  's1:phosphorus-fluorine': ['s2:electrolyte-lfp-synthesis', 's3:electrolytes-lfp-cathodes'],
  's1:silicon': ['s2:wafer-fabrication-lithography', 's3:logic-memory-dies', 's4:edge-processors',
    's5:onboard-compute', 's3:cmos-mems-dies', 's4:encoders-imus'],
  's1:silicone-elastomers': ['s2:molding-flexible-circuits', 's3:tactile-arrays'],
  's1:engineering-polymers': ['s2:injection-molding', 's3:polymer-housings', 's4:molded-parts'],
};
const stageInput = new Map(Object.entries(inputGroups).flatMap(([id, group]) => group.map(key => [key, id])));
const stageVerbs = { mine: 'mines', separation: 'separates', refining: 'refines', smelting: 'smelts', manufacturing: 'manufactures' };
const list = new Intl.ListFormat('en');

function inputId(node, material) {
  if (node.type === 'material') return node.entityId || node.id;
  return node.materialIds?.includes(material) ? material :
    node.materialIds?.[0] || stageInput.get(node.id) || processInputs[node.capability];
}

function describe(node, input, { atlas, flowData, nodes }) {
  if (node.type === 'material') return uses[input];
  if (stages[node.id]) return stages[node.id];
  if (operations[node.id]) return operations[node.id];
  if (node.candidate) {
    const stage = flowData.nodes.find(n => n.label === node.capability && stages[n.id]);
    if (node.capability === 'Machine tools') return 'An example of a machine tool maker. Its equipment can cut metal into precise joint and frame parts.';
    if (node.capability === 'Lithography equipment') return 'An example of a lithography equipment maker. Its machines print circuit patterns on silicon wafers.';
    return `Industry example for ${node.capability}. ${stages[stage?.id] || uses[input]}`;
  }
  const names = list.format(node.materialIds.map(id => nodes.get(id).label.toLowerCase().replace(' + ', ' and ')));
  if (node.type === 'location') {
    const site = atlas.facilities.find(item => item.id === node.id);
    const stage = site.materialStageTypes[input][0];
    const operator = nodes.get(node.companyIds[0]).label.split(', including')[0];
    const action = stageVerbs[stage] || 'produces';
    return `${operator} ${action} ${names} in ${site.region}. ${uses[input]}`;
  }
  return `Produces ${names}. ${uses[input]}`;
}

function artwork(node, input, { nodes, assets }) {
  // Sites use the associated producer's mark. A specimen is a truthful
  // fallback for operators with no verified artwork.
  const company = node.type === 'location' ? nodes.get(node.companyIds[0]) : node.type === 'company' ? node : null;
  if (company) {
    const tile = logoTiles.get(company.label);
    if (tile != null) {
      return `<span class="preview-logo"><img alt="${e(company.label)}" src="../research/part-2/assets/identity/companies.webp" style="left:-${tile * 100}%"></span>`;
    }
    const mark = marks[company.entityId === 'company:catl' ? 'co-d4067a13fd5e0884' : company.entityId || company.id];
    if (mark) {
      return `<img class="operator-logo${mark.dark ? ' dark' : ''}" src="assets/operators/${e(mark.file)}" alt="${e(mark.label)}">`;
    }
  }
  const specimen = assets.materials.find(item => item.id === input);
  const [file, alt] = additionalInputs[input] || [];
  const src = specimen ? specimen.images[0].cutoutThumbnailUrl : `assets/inputs/${file}`;
  return `<img class="preview-specimen" alt="${e(specimen?.name || alt)}" src="${e(src)}">`;
}

function content(node, state) {
  if (node.type !== 'sankey-link') {
    const input = inputId(node, state.material);
    return { image: artwork(node, input, state), copy: describe(node, input, state) };
  }
  const { source, target, type } = node.record;
  const from = state.flowData.nodes.find(item => item.id === source);
  const to = state.flowData.nodes.find(item => item.id === target);
  const input = type === 'producer' ? inputId(to, state.material) : inputId(from, state.material) || inputId(to, state.material);
  const image = artwork(from, input, state);
  if (type === 'verified' && ['Sony', 'RLS'].includes(from.label)) {
    const copy = from.label === 'Sony'
      ? 'Basler uses Sony’s IMX900 image sensor in its ace 2 camera to turn light into digital images.'
      : 'An RLS encoder measures joint angle inside a hollow-shaft MAB Robotics actuator.';
    return { image, copy };
  }
  const focus = from.type === 'company' && type !== 'producer' ? from : to;
  return { image, copy: describe(focus, inputId(focus, state.material), state) };
}

export function cardMarkup(node, state, pinned = false) {
  const { image, copy } = content(node, state);
  const close = pinned ? '<button type="button" class="entity-close" data-close-entity aria-label="Close details"><span data-icon="x"></span></button>' : '';
  return `${image}<div class="card-copy"><h2 id="entity-title">${e(node.label)}</h2><p>${e(copy)}</p></div>${close}`;
}
