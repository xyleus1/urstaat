import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { optimize } from 'svgo';
import { optics } from './optics.mjs';
import { arrange, routeEdges, gap, records, stations } from './layout.mjs';
import { paragominasSection } from './geology.mjs';
import { sortingLine, sortedBins } from './sorting.mjs';
import { digestionTrain, reductionPot, primaryIngots } from './ore.mjs';
import { castingHouse } from './casting.mjs';
import { rollingStand, stripBite, coiledStock, sheetThroughStand } from './rolling.mjs';
import { path, place, group, printEscape } from './drawing.mjs';
const file = (name) => fileURLToPath(new URL(name, import.meta.url));
const ink = (await readFile(file('./ink.css'), 'utf8')).trimStart() + optics;
const stationX = await arrange();
const title = (id) => `<title>${printEscape(stations[id].label ?? stations[id].name ?? id)}</title>`;
const station = (id, art, xx, yy, sc, lane) =>
  place(title(id) + art, xx, yy, sc, `machine ${lane} lane`, `data-node="${id}"`);
function edge(id, d, lane, end = '') {
  const e = records[id];
  return group(
    `<title>${printEscape(e.detail)}</title>` +
      path(d, 'edge-outer', `data-track="${id}"`) +
      path(d, 'edge-inner') +
      end,
    `class="lane ${lane}" data-edge="${id}" data-from="${e.from}" data-to="${e.to}" data-scope="${e.scope}"`,
  );
}
function label(text, xx, yy, cls = '', align = 'start') {
  return `<text class="${cls}" x="${xx}" y="${yy}" text-anchor="${align}">${printEscape(text)}</text>`;
}
function note(text, xx, yy, cls, lane = 'shared', align = 'start') {
  return group(label(text, xx, yy, cls, align), `class="lane ${lane}"`);
}
function shadow(x, y, w, d, cls = '') {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${d}" class="land-shadow ${cls}"/>`;
}
const store = [];
store.push(`<svg class="ll-plate" data-route="offcuts" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" width="900" height="450" viewBox="0 0 900 450" role="img" aria-labelledby="ll-title ll-desc">
<title id="ll-title">Two histories of rolled aluminium</title><desc id="ll-desc">Mixed alloy offcuts are identified by laser and sent by OSR to Constellium for remelting. A second route follows Brazilian bauxite through Alunorte and Albras. An open gap marks the unknown primary metal supplier for the French mill. Machines are illustrations of production processes.</desc>
<metadata>${printEscape(JSON.stringify({ stations, edges: records, animated: routeEdges, gap }))}</metadata>
<defs><pattern id="ll-shadow" patternUnits="userSpaceOnUse" width="5" height="4" patternTransform="rotate(14)"><path d="M0 2H5" fill="none" stroke="#787566" stroke-width=".55" opacity=".58"/></pattern></defs><style>${ink}</style><rect width="900" height="450" fill="#ede9df"/>`);
const oreY = 158,
  scrapY = 310,
  castY = 327,
  rollerY = 337,
  coilY = 363,
  rollerX = stationX['al-cast'] + 72,
  rollerScale = 1.38,
  coilScale = 1.62;
const smelterX = stationX.aluminium + 28;
// Physical termini stay separated even when all machinery is visible.
store.push(edge('ore-refinery', `M${stationX.bauxite + 60} ${oreY}C172 165 190 153 207 155`, 'ore'));
store.push(
  edge('refinery-smelter', `M${stationX.alumina + 54} ${oreY - 1}C316 162 332 152 350 157`, 'ore'),
);
store.push(
  group(
    `<title>${printEscape(records[gap].detail)}</title>` +
      path('M436 157c13 0 24 3 38 4m-1 -7l-1 14M491 204l-9 8m5 -2c1 20 -21 37 -36 44l-14 8', 'end'),
    `class="ore lane" data-edge="${gap}" data-from="aluminium" data-to="al-cast" data-scope="representative"`,
  ),
);
store.push(edge('sort-offcuts', 'M34 270l112 18q15 1 26 10l31 12', 'offcuts'));
store.push(edge('sorted-cast', 'M259 309c32 4 51 1 71 -4s42 -13 70 -17', 'offcuts'));
store.push(edge('cast-sheet', `M${stationX['al-cast'] + 14} 324c20 -2 35 -10 55 -18`, 'shared'));
store.push(
  shadow(stationX.bauxite + 6, oreY + 1, 45, 7, 'ore lane'),
  shadow(stationX.alumina + 5, oreY + 4, 39, 6, 'ore lane'),
  shadow(smelterX + 6, oreY + 3, 43, 6, 'ore lane'),
);
store.push(
  station('bauxite', paragominasSection(), stationX.bauxite, oreY, 1.1, 'ore'),
  station('alumina', digestionTrain(), stationX.alumina, oreY, 1.28, 'ore'),
  station('aluminium', reductionPot(), smelterX, oreY, 1.28, 'ore'),
);
store.push(place(primaryIngots(), 458, 161, 0.88, 'ore lane', 'data-product="primary-metal"'));
store.push(
  shadow(stationX['mixed-offcuts'] + 14, scrapY + 7, 82, 11, 'offcuts lane'),
  shadow(stationX['al-cast'] - 4, castY + 4, 51, 10),
  shadow(rollerX + 2, rollerY + 4, 44, 10),
  shadow(stationX['al-sheet'] + 14, coilY - 2, 99, 12),
);
store.push(
  station('mixed-offcuts', sortingLine(), stationX['mixed-offcuts'] + 15, scrapY, 1.58, 'offcuts'),
);
store.push(
  station('sorted-offcuts', sortedBins(), stationX['sorted-offcuts'] - 20, scrapY + 6, 1.55, 'offcuts'),
);
// Moving pieces are behind the optical gantry on the belt, then pass in
// front of the bin backs during flight. Both layers refer to the same foil.
const inFlight = ['drop', 'eject']
  .map((id) =>
    group(
      `<use href="#ll-cut-${id}" fill="${id === 'drop' ? '#c9976b' : '#ced1ba'}" stroke="#5d594a" stroke-width=".7"/>`,
      `data-motion="air-${id}" class="transient"`,
    ),
  )
  .join('');
store.push(place(inFlight, stationX['mixed-offcuts'] + 15, scrapY, 1.58, 'offcuts lane'));

store.push(station('al-cast', castingHouse(), stationX['al-cast'] - 27, castY, 1.47, 'shared'));
store.push(
  group(
    sheetThroughStand(rollerX, rollerY, stationX['al-sheet'], coilY, rollerScale, coilScale),
    'class="shared lane"',
  ),
);
store.push(place(stripBite(), rollerX, rollerY, rollerScale, 'shared lane'));
store.push(
  place(rollingStand(), rollerX, rollerY, rollerScale, 'shared lane', 'data-machine="four-high-stand"'),
);
store.push(station('al-sheet', coiledStock(), stationX['al-sheet'], coilY, coilScale, 'shared'));
const desktop = [];
desktop.push(
  note('Paragominas', stationX.bauxite, 84, 'location', 'ore', 'middle'),
  note('Alunorte', stationX.alumina, 61, 'location', 'ore', 'middle'),
  note('Albras', smelterX, 85, 'location', 'ore', 'middle'),
);
desktop.push(
  note('Supplier unconfirmed', 465, 126, 'gap-note', 'ore'),
  group(path('M485 132l-5 46', 'leader'), 'class="lane ore"'),
);
desktop.push(
  note('OSR', 44, 369, 'location', 'offcuts'),
  note('Laser sorting', 44, 387, 'tag', 'offcuts'),
  note('Sorted offcuts', 233, 350, 'alloy-name', 'offcuts', 'middle'),
  note('5xxx / 6xxx', 233, 368, 'tag alloy-series', 'offcuts', 'middle'),
);
desktop.push(
  note('Neuf-Brisach', 469, 376, 'location', 'shared', 'middle'),
  note('Casting & rolling', 469, 394, 'tag', 'shared', 'middle'),
  note('Rolled sheet', 749, 408, 'location', 'shared', 'middle'),
);
store.push(group(desktop.join(''), 'class="full-word"'));
const compact = [];
compact.push(
  group(
    label('OSR', 42, 380, 'location') + label('Neuf-Brisach', 414, 380, 'location', 'middle'),
    'class="offcuts only-word"',
  ),
);
compact.push(
  group(
    label('Paragominas', 27, 72, 'location') +
      label('Alunorte', 246, 67, 'location', 'middle') +
      label('Albras', 398, 85, 'location', 'middle') +
      label('Supplier unconfirmed', 455, 225, 'gap-note', 'end') +
      path('M462 213l19 -31', 'leader'),
    'class="ore only-word"',
  ),
);
compact.push(label('Rolled sheet', 781, 415, 'location', 'middle'));
store.push(group(compact.join(''), 'class="small-word"'));
const transit =
  group(
    path(
      'M-8 -1L-5 -3.1L-.8 -2.5L1 -3.5L6 -2L8 .9L4 2.8L1.2 2L-2.4 3.2L-7.1 1.5ZM-2.4 -.6L.6 -1L2.6 .1L.6 1.3L-2.2 .6Z',
      'transit-trim',
      'fill-rule="evenodd"',
    ),
    'class="sample-trim"',
  ) +
  group(path('M-7 0Q-3 -.75 1 0T7 0M-4 -1.7l3 .1m2 3.2l3 -.1', 'slurry-slug'), 'class="sample-slurry"') +
  group(
    path(
      'M-6 0l1.6 -1.3 1.3 1.6 -1.4 1.1ZM-2 -.7L0 -2l1.4 1.1 -1.5 1.3ZM1.9 .8L4 -.6 6.0 .5l-1.8 1.3Z',
      'alumina-grains',
    ),
    'class="sample-powder"',
  );
store.push(group(transit, 'data-motion="signal" class="sample" aria-hidden="true"') + '</svg>');
// Limit the optimizer to compatible drawing rewrites. The engraved ink,
// original source metadata, route classes and independently animated parts
// all survive export, including controls absent from the default route.
const svg = optimize(store.join('\n'), {
  plugins: [
    'removeComments',
    { name: 'convertPathData', params: { floatPrecision: 2, applyTransforms: false } },
    'mergePaths',
    { name: 'minifyStyles', params: { usage: false } },
  ],
}).data;
await writeFile(file('../../site/media/lineage/study.svg'), svg, 'utf8');
console.log(`Wrote ${(Buffer.byteLength(svg) / 1024).toFixed(1)} KiB of independent SVG geometry`);
