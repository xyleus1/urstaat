import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { cardMarkup } from '../supply-preview.js';

const base = new URL('../../supply-chain/', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, base)));
const network = read('data/network.json');
const nodes = new Map(network.nodes.map(node => [node.id, node]));
const flowData = read('data/sankey.json');
const state = {
  nodes, flowData,
  atlas: read('data/atlas.json'),
  assets: read('assets/materials/manifest.json'),
};

function check(node) {
  const markup = cardMarkup(node, state, true);
  const image = markup.match(/src="([^"]+)"/)?.[1];
  assert.equal(markup.match(/<img /g)?.length, 1, node.label);
  assert.ok(image && existsSync(new URL(image, base)), node.label);
  assert.match(markup, /<h2 id="entity-title">[^<]+<\/h2><p>[^<]{12,265}<\/p>/, node.label);
  assert.doesNotMatch(markup, /undefined|<a |<ul|<table|<svg|<canvas|<section|production-chart|% ownership/i, node.label);
  assert.equal(markup.match(/<button /g)?.length, 1, node.label);
  assert.equal(cardMarkup(node, state), markup.replace(/<button .+<\/button>$/, ''), node.label);
  return image;
}

test('each network record, diagram node and connection has one illustrated card', () => {
  for (const node of network.nodes) if (node.type !== 'family') check(node);
  for (const node of flowData.nodes) check(node);
  for (const record of flowData.links) check({ type: 'sankey-link', label: record.id, record });
});

test('factory cards use their own logo and locations use the associated producer’s artwork', () => {
  for (const node of flowData.nodes.filter(item => item.id.startsWith('case:'))) {
    assert.match(check(node), /operators\/|identity\/companies/, node.label);
  }
  for (const site of network.nodes.filter(item => item.type === 'location')) {
    const producer = nodes.get(site.companyIds[0]);
    const logo = check(producer);
    if (logo.includes('operators/') || logo.includes('identity/')) assert.equal(check(site), logo);
    else assert.match(check(site), /materials\/cutouts\//);
  }
});
