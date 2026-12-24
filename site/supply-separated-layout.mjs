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
