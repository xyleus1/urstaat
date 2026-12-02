import { instance } from '@viz-js/viz';
import { nodes, edges } from '../../research/part-2/supply-data.js';
export const routeEdges = {
  offcuts: ['sort-offcuts', 'sorted-cast', 'cast-sheet'],
  ore: ['ore-refinery', 'refinery-smelter'],
};
export const gap = 'primary-cast';
export const stationKeys = [
  'bauxite',
  'alumina',
  'aluminium',
  'mixed-offcuts',
  'sorted-offcuts',
  'al-cast',
  'al-sheet',
];
const activeEdges = [...routeEdges.offcuts, ...routeEdges.ore, gap];
export const records = Object.fromEntries(activeEdges.map((id) => [id, edges[id]]));
export const stations = Object.fromEntries(stationKeys.map((id) => [id, nodes[id]]));
// DOT establishes shared ranks for the two histories. The last (open) edge
// constrains rank only. A representative relation never becomes a painted
// transfer or an animation path.
export async function arrange() {
  for (const [route, ids] of Object.entries(routeEdges)) {
    for (const [i, id] of ids.entries()) {
      const edge = records[id];
      if (!edge || !edge.sources?.length || edge.scope === 'representative')
        throw Error(`Untraceable ${route} evidence at ${id}`);
      if (i && records[ids[i - 1]].to !== edge.from)
        throw Error(`Disconnected ${route} evidence at ${id}`);
    }
  }
  if (records[gap].scope !== 'representative' || records[routeEdges.ore.at(-1)].to !== records[gap].from)
    throw Error('The ore branch must end at the annotated supplier gap');

  const viz = await instance();
  const ranks = [
    ['bauxite', 'mixed-offcuts'],
    ['alumina', 'sorted-offcuts'],
  ];
  const graph = `digraph { rankdir=LR; node[shape=point]; ${ranks.map((ids) => `{rank=same;${ids.map((s) => `"${s}"`).join(';')};}`).join('\n')}
${activeEdges.map((id) => `"${edges[id].from}" -> "${edges[id].to}" [minlen=1];`).join('\n')} }`;
  const objects = viz.renderJSON(graph).objects.filter((item) => item.pos);
  const rankXs = [...new Set(objects.map((item) => +item.pos.split(',')[0]))].sort((a, b) => a - b);
  // Spread dense industrial machinery, and spend additional space on the
  // rolled edge, where many very thin layers become legible at thumbnail size.
  const stops = [98, 248, 371, 479, 715];
  if (rankXs.length !== stops.length)
    throw Error('The editorial drawing requires five production ranks');
  return Object.fromEntries(
    objects.map((item) => [item.name, stops[rankXs.indexOf(+item.pos.split(',')[0])]]),
  );
}
