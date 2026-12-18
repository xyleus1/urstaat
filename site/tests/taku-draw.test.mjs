import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { batchTakuMeshes, createBuildBudget } from '../../hero/taku-draw.js';

test('yielding while preparing meshes preserves vertices, UVs, picking tags and draw order', async () => {
  const geometry = new THREE.PlaneGeometry(2, 2, 90, 90);
  const material = new THREE.MeshBasicMaterial();
  const left = new THREE.Mesh(geometry, material);
  const right = new THREE.Mesh(geometry, material);
  right.position.x = 3;
  right.scale.x = -1;
  const root = new THREE.Group().add(left, right);
  const tags = new Map([[left, { code: 2 }], [right, { code: 5 }]]);
  const uninterrupted = await batchTakuMeshes(THREE, root, tags, { due: () => false });
  let pauses = 0;
  const chunked = await batchTakuMeshes(THREE, root, tags, {
    due: () => true,
    async pause() { pauses++; },
  });
  try {
    assert.ok(pauses > 2, 'A large mesh can yield more than once');
    const expected = uninterrupted.group.children[0].geometry;
    const actual = chunked.group.children[0].geometry;
    assert.equal(actual.index.count, geometry.index.count * 2);
    assert.deepEqual(actual.index.array, expected.index.array);
    for (const key of ['position', 'normal', 'uv', 'partTag'])
      assert.deepEqual(actual.attributes[key].array, expected.attributes[key].array);
    assert.deepEqual(new Set(actual.attributes.partTag.array), new Set([2, 5]));
  } finally {
    uninterrupted.dispose();
    chunked.dispose();
    geometry.dispose();
    material.dispose();
  }
});

test('leaving an interrupted WebGL build stops work at the next yield', async () => {
  const controller = new AbortController();
  const budget = createBuildBudget(controller.signal);
  const pause = budget.pause();
  controller.abort();
  await assert.rejects(pause, { name: 'AbortError' });
});
