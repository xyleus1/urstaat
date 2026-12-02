// Rehang the original engraved plates. The station interiors, sections,
// optical cuts, and mechanisms are the same paths used in the Derya proofs.
import { readFile, writeFile } from 'node:fs/promises';
import { optimize } from 'svgo';
import { sheetThroughStand } from './rolling.mjs';
import { project, pointString } from './drawing.mjs';

const directory = new URL('../../site/media/lineage/', import.meta.url);
const original = await readFile(new URL('study.svg', directory), 'utf8');
// Each triplet places an engraved station at its ground origin and sets
// its print scale. The wide sheets read across; the narrow ones fold down
// the page without rotating, splitting or mirroring a machine.
const sheets = [
  {
    suffix: '', size: [960, 520],
    mine: [166, 111, 1.90], refinery: [484, 169, 2.55], pot: [768, 226, 2.60],
    ingots: [909, 235, 1.26], sorter: [126, 344, 1.85], caster: [462, 412, 2.12],
    stand: [703, 467, 2.16], coil: [899, 483, 0.55],
  },
  {
    suffix: '-landscape', size: [880, 640],
    mine: [126, 109, 1.76], refinery: [408, 161, 2.16], pot: [678, 213, 2.24],
    ingots: [807, 221, 1.16], sorter: [127, 359, 1.80], caster: [435, 451, 2.04],
    stand: [657, 580, 2.27], coil: [820, 602, 0.53],
  },
  {
    suffix: '-square', size: [700, 760],
    mine: [123, 114, 1.66], refinery: [359, 161, 2.00], pot: [563, 219, 2.09],
    ingots: [662, 225, 0.99], sorter: [155, 367, 1.73], caster: [243, 560, 2.14],
    stand: [470, 691, 2.36], coil: [641, 710, 0.44],
    toCaster: 'C390 387 389 421 352 428C300 440 206 402 160 429C132 445 122 485',
    casterIn: [-45, -16],
  },
  {
    suffix: '-portrait', size: [420, 808],
    mine: [102, 79, 1.35], refinery: [302, 153, 1.73], pot: [161, 275, 1.78],
    ingots: [269, 281, 0.92], sorter: [105, 419, 1.49], caster: [109, 580, 1.70],
    stand: [266, 742, 1.77], coil: [384, 769, 0.32],
    toPot: 'C400 155 409 190 375 207C347 221 298 207 267 218C251 224 241 237',
    potIn: [30, -13],
    toCaster: 'C301 428 304 461 257 472C209 484 119 449 76 478C47 497 34 538',
    casterIn: [-43, -10],
  },
  {
    suffix: '-compact', size: [420, 688],
    mine: [100, 72, 1.31], refinery: [304, 131, 1.64], pot: [164, 234, 1.66],
    ingots: [267, 240, 0.88], sorter: [104, 352, 1.44], caster: [113, 495, 1.63],
    stand: [266, 626, 1.65], coil: [384, 651, 0.31],
    toPot: 'C400 134 406 166 377 181C344 198 305 174 272 188C252 197 244 203',
    potIn: [30, -13],
    toCaster: 'C295 359 302 387 264 399C209 418 126 384 79 407C55 421 37 455',
    casterIn: [-43, -10],
  },
  {
    suffix: '-panorama', size: [1260, 480],
    mine: [169, 97, 2.03], refinery: [548, 164, 2.52], pot: [953, 182, 2.56],
    ingots: [1100, 189, 1.28], sorter: [138, 309, 1.94], caster: [558, 365, 2.18],
    stand: [888, 423, 2.21], coil: [1191, 441, 0.51],
  },
];

const at = (node, [x, y, scale]) => ({
  ...node,
  attributes: { ...node.attributes, transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})` },
});
const element = (name, attributes, children = []) => ({ type: 'element', name, attributes, children });
const text = (value) => ({ type: 'text', value });
const has = (node, key, value) =>
  node.attributes?.[key] === value || (node.children || []).some(child => has(child, key, value));

// A route begins and ends at a port in each station's drawing coordinates.
// A folded branch gets a separately drawn curve, while its terminal ports
// and travelling specimen always coincide with the same mechanism.
const port = ([x, y, scale], [u, v]) => [x + scale * u, y + scale * v];
function connection(start, end, bend) {
  const dx = end[0] - start[0];
  const controls = bend || `C${pointString([start[0] + dx * 0.46, start[1]])} ${pointString([end[0] - dx * 0.46, end[1]])}`;
  return `M${pointString(start)}${controls} ${pointString(end)}`;
}

function printPlate(sheet) {
  const { mine, refinery, pot, ingots, sorter, caster, stand, coil, size } = sheet;
  // The optical head, airborne trim and receiving bins share the original
  // calibrated local space at every print scale.
  const bins = [...port(sorter, [115 / 1.58, 6 / 1.58]), 1.55 * sorter[2] / 1.58];
  const cap = port(ingots, [24, 2]);
  const incomingSlab = port(stand, project(-42, 0, 28.5));
  let web;
  const ribbon = sheetThroughStand(stand[0], stand[1], coil[0], coil[1], stand[2], coil[2]);
  optimize(`<svg>${ribbon}</svg>`, { plugins: [{
    name: 'read-web',
    fn(root) { web = root.children[0].children[0]; },
  }] });

  function compose(root) {
    const svg = root.children.find(node => node.name === 'svg');
    const source = svg.children;
    function layer(label, test) {
      const matches = source.filter(test);
      if (matches.length !== 1) throw Error(`Expected one master layer for ${label}, got ${matches.length}`);
      return matches[0];
    }
    const named = (key, value) => layer(value, node => node.attributes?.[key] === value);
    const station = (name, position) => at(named('data-node', name), position);
    function track(name, d) {
      const edge = named('data-edge', name);
      return { ...edge, children: edge.children.map(child => child.name === 'path'
        ? { ...child, attributes: { ...child.attributes, d } } : child) };
    }
    function shadow(station, dx, dy, width, depth, lane) {
      const [cx, cy] = port(station, [dx, dy]);
      return element('ellipse', {
        cx, cy, rx: width * station[2], ry: depth * station[2], class: `land-shadow ${lane} lane`,
      });
    }
    const style = layer('original print inks', node => node.name === 'style');
    style.children.push(text(`
.ll-plate{background:transparent}
.ll-plate[data-route=offcuts] .ore,.ll-plate[data-route=ore] .offcuts{opacity:.82}
`));
    Object.assign(svg.attributes, {
      width: String(size[0]), height: String(size[1]), viewBox: `0 0 ${size.join(' ')}`, preserveAspectRatio: 'xMidYMid meet',
      class: 'll-plate landing-engraving',
    });
    svg.children = [
      ...source.filter(node => ['title', 'desc', 'metadata', 'defs'].includes(node.name)), style,
      // Primary ingots end at the open cap. There is no line between the
      // Brazilian route and the European furnace in the recovered-metal row.
      track('ore-refinery', connection(port(mine, [59, 1]), port(refinery, [-36, -5]))),
      track('refinery-smelter', connection(port(refinery, [36, -1]), port(pot, sheet.potIn || [-34, -3]), sheet.toPot)),
      track('primary-cast', connection(port(pot, [36, 1]), cap) + 'm1 -7l-2 14'),
      track('sort-offcuts', connection(port(sorter, [-38, -20]), port(bins, [-7, 0]))),
      track('sorted-cast', connection(port(bins, [34, 0]), port(caster, sheet.casterIn || [-43, -9]), sheet.toCaster)),
      track('cast-sheet', connection(port(caster, [44, -6]), incomingSlab)),
      shadow(mine, 0, 4, 55, 6, 'ore'), shadow(refinery, 1, 3, 34, 5, 'ore'),
      shadow(pot, 3, 3, 37, 5, 'ore'), shadow(sorter, 3, 7, 57, 8, 'offcuts'),
      shadow(bins, 0, 4, 36, 5, 'offcuts'), shadow(caster, 1, 4, 45, 7, 'shared'),
      shadow(stand, 0, 4, 37, 7, 'shared'), shadow(coil, 15, 3, 60, 9, 'shared'),
      station('bauxite', mine), station('alumina', refinery), station('aluminium', pot),
      at(named('data-product', 'primary-metal'), ingots),
      station('mixed-offcuts', sorter), station('sorted-offcuts', bins),
      at(layer('airborne trim', node => has(node, 'data-motion', 'air-drop')), sorter),
      station('al-cast', caster),
      element('g', { class: 'shared lane' }, [web]),
      at(layer('infeed bite', node => has(node, 'data-motion', 'stock-scales')), stand),
      at(named('data-machine', 'four-high-stand'), stand),
      station('al-sheet', coil), named('data-motion', 'signal'),
    ];
  }
  return optimize(original, { plugins: [{ name: 'compose-landing-engraving', fn: compose }] }).data;
}

for (const sheet of sheets) {
  const landing = printPlate(sheet);
  const basename = `landing-engraving${sheet.suffix}.svg`;
  await writeFile(new URL(basename, directory), landing);
  console.log(`${basename} · ${sheet.size.join(' × ')} · ${(Buffer.byteLength(landing) / 1024).toFixed(1)} KiB`);
}
