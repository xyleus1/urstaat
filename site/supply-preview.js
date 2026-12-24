import { escaped as e, countryName } from './supply-view-model.js';

// Tile indices in the teardown's local company marks (assets/identity/SOURCES.md).
const logoTiles = new Map([
  ['Hydro', 3], ['Protolabs', 8], ['MP Materials', 9], ['Boliden', 10],
  ['Elcowire', 11], ['Elektrisola', 12], ['maxon', 13], ['THK', 15],
  ['SKF', 16], ['Harmonic Drive', 17], ['Sony', 21], ['RLS', 22],
  ['MAB Robotics', 23], ['Basler', 31], ['Schaeffler', 32],
]);

// These inputs occur only in the flow diagram and have no specimen in the atlas.
const additionalInputs = {
  's1:dysprosium-terbium': ['Dy_chips.jpg', 'Dysprosium chips', 'Help permanent magnets resist demagnetization at high temperatures.'],
  's1:iron-chromium-molybdenum': ['Chrom_1.jpg', 'Chromium', 'Used in steel alloys for gears, screws and bearings.'],
  's1:uhmwpe-polymers': ['LIROS_Dyneema_hollow.jpg', 'Dyneema polyethylene braid', 'Strong, lightweight fibers for tendons and cables.'],
  's1:phosphorus-fluorine': ['Phosphor_rot.jpg', 'Red phosphorus', 'Used in battery electrolytes and lithium iron phosphate cells.'],
  's1:silicon': ['A_piece_of_zone_refined_silicon.JPG', 'Zone-refined silicon', 'A semiconductor used in processors and sensor chips.'],
  's1:silicone-elastomers': ['Silicone_rubber_keypad_example_1.jpg', 'Silicone rubber keypad', 'Flexible materials for tactile sensor arrays.'],
  's1:engineering-polymers': ['ABS_Printed_Bell_on_Makerbot_ThingOMatic.jpg', 'ABS plastic bell', 'Molded into lightweight housings and other robot parts.'],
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

function inputId(node, material) {
  return material?.id || (node.type === 'material' ? node.id : processInputs[node.capability]);
}

export function usesInputPhoto(node, material) {
  return !logoTiles.has(node.label) && Boolean(additionalInputs[inputId(node, material)]);
}

const stageVerbs = {
  mine: 'Mines', separation: 'Separates', refining: 'Refines',
  smelting: 'Smelts', manufacturing: 'Manufactures',
};
const list = new Intl.ListFormat('en');

function description(node, atlas, material) {
  if (node.type === 'material') return material?.roboticsRole || additionalInputs[node.id]?.[2];
  if (node.capability) {
    if (node.candidate) return `Industry example for ${node.capability}.`;
    return node.location?.label ? `${node.capability} in ${node.location.label}.` : node.capability;
  }
  const materials = node.materialIds.map(id => atlas.materials.find(m => m.id === id)?.name.toLowerCase().replace(' + ', ' and ')).filter(Boolean);
  const names = list.format(materials);
  if (node.type === 'location') {
    const site = atlas.facilities.find(item => item.id === node.id);
    const stage = site?.materialStageTypes?.[material?.id]?.[0];
    const place = [node.region, countryName(node.country)].filter(Boolean).join(', ');
    return `${stageVerbs[stage] || 'Produces'} ${names} in ${place}.`;
  }
  return `Produces ${names}.`;
}

function artwork(node, input, assets) {
  const tile = node.type === 'company' ? logoTiles.get(node.label) : null;
  if (tile != null) {
    return `<span class="preview-logo"><img alt="" src="../research/part-2/assets/identity/companies.webp" style="left:-${tile*100}%"></span>`;
  }
  const specimen = assets.materials.find(item => item.id === input);
  if (specimen) {
    return `<img class="preview-specimen" alt="${e(specimen.name)}" src="${e(specimen.images[0].cutoutThumbnailUrl)}">`;
  }
  const extra = additionalInputs[input];
  return extra ? `<img class="preview-specimen" alt="${e(extra[1])}" src="assets/inputs/${e(extra[0])}">` : '';
}

export function previewMarkup(node, material, { atlas, assets }) {
  const image = artwork(node, inputId(node, material), assets);
  return `${image}<div><h2 id="entity-title">${e(node.label)}</h2><p>${e(description(node, atlas, material))}</p></div>`;
}
