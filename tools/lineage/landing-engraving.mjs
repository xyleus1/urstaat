// Rehang the original engraved plates. The station interiors, sections,
// optical cuts, and mechanisms are the same paths used in the Derya proofs.
import { readFile, writeFile } from 'node:fs/promises';
import { optimize } from 'svgo';
import { sheetThroughStand } from './rolling.mjs';

const directory = new URL('../../site/media/lineage/', import.meta.url);
const original = await readFile(new URL('study.svg', directory), 'utf8');
const stand = [653, 407, 1.50];
const coil = [850, 428, 0.95];
const sorter = [98, 346, 1.42];
// Keep the original sorter / bin relationship. Both punched samples are
// measured in sorter coordinates from the optical head to their catch bins.
const bins = [
  sorter[0] + 115 * sorter[2] / 1.58,
  sorter[1] + 6 * sorter[2] / 1.58,
  1.55 * sorter[2] / 1.58,
];

const at = (node, [x, y, scale]) => ({
  ...node,
  attributes: { ...node.attributes, transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(4)})` },
});
const element = (name, attributes, children = []) => ({ type: 'element', name, attributes, children });
const text = (value) => ({ type: 'text', value });
const has = (node, key, value) =>
  node.attributes?.[key] === value || (node.children || []).some(child => has(child, key, value));

// The new mill and drum sizes require a new physical tangent. The original
// mill master generates the web, the twelve engraved grain lines and the
// shared feed-distance information used by the rolling animation.
let web;
const sheet = sheetThroughStand(stand[0], stand[1], coil[0], coil[1], stand[2], coil[2]);
optimize(`<svg>${sheet}</svg>`, { plugins: [{
  name: 'read-web',
  fn(root) { web = root.children[0].children[0]; },
}] });

const landing = optimize(original, { plugins: [{
  name: 'compose-landing-engraving',
  fn(root) {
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
    const shadow = (cx, cy, rx, ry, lane) => element('ellipse', {
      cx, cy, rx, ry, class: `land-shadow ${lane} lane`,
    });
    const style = layer('original print inks', node => node.name === 'style');
    style.children.push(text(`
.ll-plate{background:transparent}
.ll-plate[data-route=offcuts] .ore,.ll-plate[data-route=ore] .offcuts{opacity:.82}
`));
    Object.assign(svg.attributes, {
      width: '960', height: '510', viewBox: '0 0 960 510', preserveAspectRatio: 'xMaxYMid meet',
      class: 'll-plate landing-engraving',
    });
    svg.children = [
      ...source.filter(node => ['title', 'desc', 'metadata', 'defs'].includes(node.name)), style,
      // Primary ingots end at the open cap. There is no line between the
      // Brazilian route and the European furnace in the recovered-metal row.
      track('ore-refinery', 'M250 162C276 160 302 169 339 170'),
      track('refinery-smelter', 'M453 178C485 175 528 195 565 195'),
      track('primary-cast', 'M688 202C708 202 727 208 752 208M753 201l-2 14'),
      track('sort-offcuts', 'M36 319L144 333Q155 335 171 347L195 352'),
      track('sorted-cast', 'M248 350C281 355 324 352 357 362'),
      track('cast-sheet', 'M488 378C520 381 566 379 595 370'),
      shadow(173, 167, 79, 9, 'ore'), shadow(399, 184, 60, 9, 'ore'),
      shadow(631, 207, 67, 9, 'ore'), shadow(102, 356, 81, 11, 'offcuts'),
      shadow(201, 356, 50, 7, 'offcuts'), shadow(426, 392, 73, 11, 'shared'),
      shadow(652, 413, 55, 10, 'shared'), shadow(864, 431, 57, 8, 'shared'),
      station('bauxite', [173, 161, 1.43]),
      station('alumina', [397, 179, 1.77]),
      station('aluminium', [626, 201, 1.8]),
      at(named('data-product', 'primary-metal'), [721, 207, 1.18]),
      station('mixed-offcuts', sorter), station('sorted-offcuts', bins),
      at(layer('airborne trim', node => has(node, 'data-motion', 'air-drop')), sorter),
      station('al-cast', [425, 387, 1.61]),
      element('g', { class: 'shared lane' }, [web]),
      at(layer('infeed bite', node => has(node, 'data-motion', 'stock-scales')), stand),
      at(named('data-machine', 'four-high-stand'), stand),
      station('al-sheet', coil), named('data-motion', 'signal'),
    ];
  },
}] }).data;
await writeFile(new URL('landing-engraving.svg', directory), landing);
console.log(`Landing engraving · ${(Buffer.byteLength(landing) / 1024).toFixed(1)} KiB`);
