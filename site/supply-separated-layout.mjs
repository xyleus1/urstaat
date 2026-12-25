// Keep shared producers and sites as single points between their parents.
// Only the presentation changes. The original layout is still the folded view.
export function buildSeparatedLayout(network, layout) {
  const positions = {};
  function place(id, x, y) {
    positions[id] = { x, y, z: layout.positions[id].z };
  }
  const order = ['motor-drive', 'body-frame', 'electronics', 'energy-storage'];
  const groups = [...network.groups].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const pitch = 108, gap = 42;
  const count = groups.reduce((total, group) => total + group.materialIds.length, 0);
  const span = (count - 1) * pitch + (groups.length - 1) * gap;
  let x = (layout.bounds.minX + layout.bounds.maxX - span) / 2;
  for (const group of groups) {
    place(group.id, x + (group.materialIds.length - 1) * pitch / 2, 510);
    for (const id of group.materialIds) {
      place(id, x, 330);
      x += pitch;
    }
    x += gap;
  }

  function tier(type, parents, rows) {
    const items = network.nodes.filter(node => node.type === type).map(node => {
      const ids = node[parents];
      const anchor = ids.reduce((sum, id) => sum + positions[id].x, 0) / ids.length;
      return { id: node.id, anchor };
    });
    items.sort((a, b) => a.anchor - b.anchor || a.id.localeCompare(b.id));

    // Sweep both ways so a crowded group spreads equally to either side.
    // Stagger successive points so neighbors on the same row stay 42 units apart.
    const step = 42 / rows.length;
    let left = -Infinity, right = Infinity;
    for (const item of items) {
      item.left = Math.max(item.anchor, left + step);
      left = item.left;
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      right = Math.min(item.anchor, right - step);
      place(item.id, (item.left + right) / 2, rows[i % rows.length]);
    }
  }
  tier('company', 'materialIds', [63, -21, 21, -63]);
  tier('location', 'companyIds', [-306, -354]);
  return positions;
}

// The fixed view uses CSS pixels. Leave room for the title and dock and lay
// out every point once per viewport, independently of the selected record.
export function fitSeparatedLayout(network, separated, { width, height, top, bottom }) {
  const positions = {};
  const put = (id, x, y) => { positions[id] = { x: x - width / 2, y: height / 2 - y, z: 0 }; };
  const available = bottom - top;
  const compact = width < 880 && available >= (width < 540 ? 210 : 260);
  if (!compact) {
    const points = Object.values(separated);
    const min = Math.min(...points.map(p => p.x)), max = Math.max(...points.map(p => p.x));
    const right = Math.min(150, width * .13);
    const left = Math.max(100, right); // Reserve space for the tier labels in landscape.
    const sx = (width - left - right) / (max - min);
    const sy = Math.min(Math.max(1, available - 20) / 864, sx * 1.25);
    const y = row => (top + bottom) / 2 + (78 - row) * sy;
    for (const [id, p] of Object.entries(separated)) {
      put(id, left + (p.x - min) * sx, y(p.y));
    }
    return {
      positions, compact, tierY: [330, 0, -330].map(y),
      scale: Math.min(.49 * sx, sy * .95), markerSize: Math.max(4, Math.min(9, sx * 11)),
    };
  }

  // A single line of 18 specimens is too small on a phone. Use two rows
  // within each family and pack the other tiers in their original x order.
  const groups = [...network.groups].sort((a, b) => separated[a.id].x - separated[b.id].x);
  const columns = groups.map(group => Math.max(2, Math.ceil(group.materialIds.length / 2)));
  const pitch = (width - 24) / columns.reduce((a, b) => a + b, 0);
  const size = Math.min(pitch * .88, available * .085, 52);
  const tierY = [top + 9, top + available * .42, top + available * .8];
  const labelY = top + Math.max(32, Math.min(52, available * .13));
  const materialY = (labelY + tierY[1]) / 2;
  let left = 12;
  groups.forEach((group, i) => {
    const center = left + columns[i] * pitch / 2;
    put(group.id, center, labelY);
    const cells = Math.ceil(group.materialIds.length / 2);
    group.materialIds.forEach((id, index) => {
      const row = index % 2;
      const count = row ? Math.floor(group.materialIds.length / 2) : cells;
      const x = center + (Math.floor(index / 2) - (count - 1) / 2) * pitch;
      put(id, x, materialY + (row - .5) * size * 1.18);
    });
    left += columns[i] * pitch;
  });
  function grid(type, start, end) {
    const items = network.nodes.filter(n => n.type === type).sort((a, b) =>
      separated[a.id].x - separated[b.id].x || a.id.localeCompare(b.id));
    const rows = Math.max(2, Math.round(Math.sqrt(items.length * (end - start) / (width - 24))));
    const cols = Math.ceil(items.length / rows);
    const dx = (width - 24) / cols;
    items.forEach(({ id }, i) => {
      const row = i % rows;
      put(id, 12 + (Math.floor(i / rows) + .5) * dx, start + row * (end - start) / (rows - 1));
    });
  }
  grid('company', tierY[1] + 26, tierY[2] - 26);
  grid('location', tierY[2] + 24, bottom);
  return { positions, compact, tierY, scale: size / 176, markerSize: Math.min(8, width / 64) };
}
