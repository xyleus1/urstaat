import { hierarchy, pack } from 'd3-hierarchy';

/**
 * Deterministic scene composition using the existing D3 hierarchy/pack library.
 * Coordinates describe the reading surface, never geography or production.
 * Each canonical company has exactly one position, including shared producers.
 * Can be evaluated by the build pipeline and supplied as network.worldLayout.
 */
export function buildMaterialWorldLayout(network) {
  const records = new Map(network.nodes.map(node => [node.id, node]));
  const adjacency = new Map(network.nodes.map(node => [node.id, []]));
  for (const edge of network.edges) {
    adjacency.get(edge.source)?.push(edge.target);
    adjacency.get(edge.target)?.push(edge.source);
  }
  const root = hierarchy({ children: network.groups.map(group => ({
    id: group.id,
    children: group.materialIds.filter(id => records.get(id)?.type === 'material').map(id => ({ id, value: 1 })),
  })) }).sum(d => d.value || 0);
  pack().size([1300, 1300]).padding(52)(root);
  const positions = {};
  for (const leaf of root.leaves()) {
    positions[leaf.data.id] = {
      x: round((leaf.x - 650) * 2.12),
      y: round(-(leaf.y - 650) * 0.94),
      z: 80,
      width: leaf.data.id === 'carbon-fiber' ? 195 : 176,
      height: leaf.data.id === 'carbon-fiber' ? 120 : 176,
    };
  }

  // A company connected to several materials sits between those specimens.
  // Single-material producers receive a compact D3-packed neighborhood around
  // their specimen. Packing changes no identity or evidence relationship.
  const perMaterial = new Map();
  const shared = [];
  for (const company of network.nodes.filter(node => node.type === 'company')) {
    const materialIds = adjacency.get(company.id).filter(id => records.get(id)?.type === 'material');
    if (materialIds.length === 1) {
      const group = perMaterial.get(materialIds[0]) || [];
      group.push(company);
      perMaterial.set(materialIds[0], group);
    } else shared.push({ company, materialIds });
  }
  for (const [id, companies] of perMaterial) {
    const anchor = positions[id];
    if (!anchor) continue;
    const local = hierarchy({ children: companies.sort((a, b) => a.id.localeCompare(b.id)).map(node => ({ id: node.id, value: 1 })) }).sum(d => d.value || 0);
    const span = Math.max(66, Math.min(145, 30 + Math.sqrt(companies.length) * 27));
    pack().size([span, span]).padding(13)(local);
    const angle = Math.atan2(anchor.y, anchor.x);
    // Place the dense producer structure on the outward shoulder of the image.
    const shiftX = Math.cos(angle) * 100;
    const shiftY = Math.sin(angle) * 91 - 14;
    for (const leaf of local.leaves()) {
      positions[leaf.data.id] = {
        x: round(anchor.x + shiftX + (leaf.x - span / 2) * 1.35),
        y: round(anchor.y + shiftY + (leaf.y - span / 2) * 1.04), z: -12,
      };
    }
  }
  shared.sort((a, b) => a.company.id.localeCompare(b.company.id));
  for (const { company, materialIds } of shared) {
    const parents = materialIds.map(id => positions[id]).filter(Boolean);
    const seed = hash(company.id);
    positions[company.id] = {
      x: round(mean(parents, 'x') + ((seed % 83) - 41)),
      y: round(mean(parents, 'y') + (((seed >>> 8) % 71) - 35)), z: -12,
    };
  }
  const perCompany = new Map();
  for (const location of network.nodes.filter(node => node.type === 'location')) {
    const companyIds = adjacency.get(location.id).filter(id => records.get(id)?.type === 'company');
    const companyId = companyIds[0];
    const peers = perCompany.get(companyId) || [];
    peers.push(location.id);
    perCompany.set(companyId, peers);
  }
  for (const [companyId, locationIds] of perCompany) {
    const anchor = positions[companyId] || { x: 0, y: 0 };
    locationIds.sort().forEach((id, i) => {
      const seed = hash(id);
      const sign = anchor.x < 0 ? -1 : 1;
      positions[id] = { x: round(anchor.x + sign * (34 + i * 19)), y: round(anchor.y - 52 - (seed % 26) - i * 11), z: -98 };
    });
  }
  for (const group of network.groups) {
    const members = group.materialIds.map(id => positions[id]).filter(Boolean);
    positions[group.id] = { x: round(mean(members, 'x')), y: round(Math.max(...members.map(p => p.y)) + 154), z: 70 };
  }
  for (const node of network.nodes) {
    if (!positions[node.id]) positions[node.id] = { x: 0, y: 0, z: 0 };
  }
  const visible = Object.entries(positions).filter(([id]) => records.get(id)?.type !== 'family').map(([, p]) => p);
  return {
    version: 1,
    coordinateMeaning: 'Compositional coordinates; not production, capacity, distance or geography.',
    positions,
    bounds: {
      minX: Math.min(...visible.map(p => p.x - (p.width || 8) / 2)) - 45,
      maxX: Math.max(...visible.map(p => p.x + (p.width || 8) / 2)) + 45,
      minY: Math.min(...visible.map(p => p.y - (p.height || 8) / 2)) - 45,
      maxY: Math.max(...visible.map(p => p.y + (p.height || 8) / 2)) + 130,
    },
  };
}

const round = value => Math.round(value * 1000) / 1000;
const mean = (items, key) => items.length ? items.reduce((sum, item) => sum + item[key], 0) / items.length : 0;
export function hash(text) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return value >>> 0;
}
