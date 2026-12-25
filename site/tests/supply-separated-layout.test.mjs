import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { buildMaterialWorldLayout } from '../supply-world-layout.mjs';
import { buildSeparatedLayout, fitSeparatedLayout } from '../supply-separated-layout.mjs';

const network = JSON.parse(await readFile(new URL('../../supply-chain/data/network.json', import.meta.url)));
const layout = buildMaterialWorldLayout(network);
const separated = buildSeparatedLayout(network, layout);
const nodes = type => network.nodes.filter(n => n.type === type);

test('separation preserves each canonical record and leaves the folded layout intact', () => {
  assert.deepEqual(layout, buildMaterialWorldLayout(network));
  assert.deepEqual(Object.keys(separated).sort(), Object.keys(layout.positions).sort());
  assert.deepEqual(separated, buildSeparatedLayout({ ...network, nodes: [...network.nodes].reverse() }, layout));
  for (const [id, point] of Object.entries(separated)) {
    assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y), id);
    assert.equal(point.z, layout.positions[id].z);
  }
});

test('fixed layers fit between the title and controls with distinct targets in portrait and landscape', () => {
  for (const [width, height, top, bottom] of [
    [320, 427, 63, 289], [320, 515, 63, 377], [390, 791, 63, 653], [568, 267, 51, 185],
    [768, 965, 67, 827], [844, 330, 51, 248], [1366, 790, 67, 700], [1920, 1020, 67, 930],
  ]) {
    const viewport = { width, height, top, bottom };
    const fit = fitSeparatedLayout(network, separated, viewport);
    assert.deepEqual(Object.keys(fit.positions).sort(), Object.keys(separated).sort());
    assert.deepEqual(fitSeparatedLayout(network, separated, viewport), fit);
    assert.ok(fit.scale > 0 && fit.markerSize > 0);
    let previous = top;
    for (const type of ['family', 'material', 'company', 'location']) {
      const points = nodes(type).map(n => fit.positions[n.id]);
      for (const [i, p] of points.entries()) {
        assert.ok(Math.abs(p.x) < width / 2 && p.z === 0);
        assert.ok(height / 2 - p.y > previous && height / 2 - p.y <= bottom, type);
        for (const q of points.slice(i + 1)) {
          const size = type === 'material' ? fit.scale * 176 : fit.markerSize;
          assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= size, type + ' targets overlap at ' + width);
        }
      }
      previous = Math.max(...points.map(p => height / 2 - p.y));
    }
  }
});

test('separated specimens, producers and sites occupy distinct pickable tiers', () => {
  const tiers = ['family', 'material', 'company', 'location'];
  let previous = Infinity;
  for (const type of tiers) {
    const points = nodes(type).map(node => separated[node.id]).sort((a, b) => a.x - b.x);
    assert.ok(Math.max(...points.map(p => p.y)) < previous - 120, type);
    previous = Math.min(...points.map(p => p.y));
    for (const [index, a] of points.entries()) {
      for (const b of points.slice(index + 1)) {
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= (type === 'material' ? 100 : 40), type);
      }
    }
  }
  for (const [type, key] of [['company', 'materialIds'], ['location', 'companyIds']]) {
    for (const node of nodes(type)) {
      const parents = node[key].map(id => separated[id].x);
      const center = parents.reduce((a, b) => a + b, 0) / parents.length;
      assert.ok(Math.abs(separated[node.id].x - center) < 100, node.id);
    }
  }
});
