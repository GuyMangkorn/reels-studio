// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {boundsOf} from '../src/kit/cards/sets/props/bounds';
import {generate, loadProps} from '../src/kit/cards/sets/props/build-map';
import orangeA from '../src/kit/cards/sets/props/fruits/oranges/orange-a';
import {prop} from '../src/kit/cards/sets/props/prop';

test('the props map and registry match the folders, at any depth', async () => {
  for (const [f, text] of Object.entries(await generate())) assert.equal(fs.readFileSync(`src/kit/cards/sets/props/${f}`, 'utf8'), text, `${f} is stale: npx tsx src/kit/cards/sets/props/build-map.ts --write`);
});

test('every prop touches its floor or hook at its origin, with unique part names and tags', async () => {
  for (const d of await loadProps()) {
    const b = boundsOf(d), shapes = d.build(d.params);
    const base = d.mount === 'hang' ? b.max.y : b.min.y;
    assert.ok(Math.abs(base) < 0.006, `${d.id} ${d.mount ?? 'floor'} contact at y ${base}`);
    assert.ok(Math.abs(b.min.x + b.max.x) < 0.02, `${d.id} is not centred on x`);
    assert.equal(new Set(shapes.map((s) => s.name)).size, shapes.length, `${d.id} repeats a part name`);
    assert.ok(d.note && d.tags.length >= 1 && d.tags.length <= 6, d.id);
    assert.deepEqual(d.build(d.params), shapes, `${d.id} is not pure`);
    for (const s of shapes) assert.ok(s.size.every((v) => v > 0), `${d.id} ${s.name} size`);
  }
});

test('prop() places, names and overrides, and refuses an unknown parameter', () => {
  const s = prop(orangeA, {name: 'fruit', at: [1, 0.74, 2], r: 0.06, flat: 1});
  assert.equal(s[0].name, 'fruit-skin');
  assert.deepEqual(s[0].pos, [1, 0.8, 2]);
  assert.throws(() => prop(orangeA, {name: 'x', at: [0, 0, 0], radius: 1} as never), /no parameter radius; it has r,/);
});
