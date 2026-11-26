import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {SHIP_CARD, shipSvg} from '../src/kit/cards/sets/ships';
import {EP46_SETS, EP46_HOME, EP46_SEA, HANGAR_CRATE, NEWS_BOX_ALPHA, cushionHeight, plankShapes, shipShape} from '../src/videos/ep46-sets/sets';
import {stageSets, validateCardsShotSet} from '../src/kit/cards/shot';
import ep46sets from '../src/videos/ep46-sets';
import ep46, {SHOT_ROWS} from '../src/videos/edu-ep46';
import {baseAnimalAt} from '../src/kit/cards/shot';
import {EP46_ENGINE} from '../src/videos/ep46-sets/sets';

// EDU-EP46 B46-01..05, B46-08 (26 Nov 2026): the real sets, their directives and the Bismarck silhouette.
test('every set has its .blend, unique id, a build for each state and no text', () => {
  const ids = new Set(EP46_SETS.map((s) => s.id));
  assert.equal(ids.size, EP46_SETS.length);
  for (const s of EP46_SETS) {
    assert.ok(existsSync(s.blend), s.blend);
    for (const st of s.states) { const b = s.build(st, 0); assert.ok(b.sky && b.ambient); assert.ok(b.shapes.every((x) => x.name)); }
  }
});
test('plank marks: default marks-3; hide/opt-in/@frame directives', () => {
  const n = (f: number, hide?: string[], p = 'scratch') => plankShapes(f, {hide}).filter((x) => x.name.startsWith(p)).length;
  assert.equal(n(0), 9);
  assert.equal(n(0, ['scratch-3']), 6);
  assert.equal(n(5, ['scratch-3@6']), 6); assert.equal(n(6, ['scratch-3@6']), 9);
  assert.equal(n(0, ['scratch-2', 'scratch-3', '+scratch-b']), 6);
  assert.equal(n(3, ['+qmark@4'], 'qmark'), 0); assert.equal(n(4, ['+qmark@4'], 'qmark'), 1);
  assert.equal(plankShapes(0, {hide: ['ripple']}).some((x) => x.name.startsWith('ripple')), false);
});
test('plank rocks, frame-pure', () => {
  const y = (f: number) => plankShapes(f).find((x) => x.name === 'plank')!.pos[1];
  assert.notEqual(y(0), y(20)); assert.equal(y(7), y(7));
});
test('sea: ship directive stands one card and sinks over the given frames', () => {
  const ship = (f: number) => EP46_SEA.build('dusk', f, {hide: ['ship:cossack:-50', 'sink@10+36']}).shapes.find((x) => x.name === 'ship')!;
  assert.equal(ship(0).pos[1], shipShape('cossack', -50, 0).pos[1]);
  assert.ok(ship(46).pos[1] < ship(0).pos[1] - 3 && ship(46).rot![2] > 0.2);
});
test('cushion squash 0.25 -> 0.12 m over 12 frames from squash@F', () => {
  assert.equal(cushionHeight(5), 0.25);
  assert.equal(cushionHeight(0, {hide: ['squash@10']}), 0.25);
  assert.ok(Math.abs(cushionHeight(22, {hide: ['squash@10']}) - 0.12) < 1e-9);
  const top = (f: number) => { const c = EP46_HOME.build('evening', f, {hide: ['squash@10']}).shapes.find((x) => x.name === 'cushion')!; return c.pos[1] + c.size[1] / 2; };
  assert.ok(top(30) < top(0) - 0.12);
});
test('Bismarck reads as a warship: four big twin-gun turrets, no text', () => {
  const svg = shipSvg('bismarck');
  assert.equal((svg.match(/<text/g) ?? []).length, 0);
  assert.ok(SHIP_CARD.bismarck.size[0] === 20);
  assert.ok((svg.match(/<path/g) ?? []).length >= 20);
});
test('hangar crate numbers match the K-PAT hold and the newspaper box is a visible EC02 box', () => {
  assert.ok(HANGAR_CRATE.top > 0.47 && HANGAR_CRATE.top < 0.49 && HANGAR_CRATE.chestTop === 0.27);
  assert.ok(NEWS_BOX_ALPHA > 0.4 && NEWS_BOX_ALPHA < 0.9);
});
test('EP46-SETS shots validate against the registered sets', () => {
  const v = ep46sets.videos.find((x) => x.id === 'EP46-SETS')!;
  for (const [i, s] of v.timeline.entries()) if (s.cards3d) validateCardsShotSet(s.cards3d, stageSets(ep46sets.sets ?? []), `timeline[${i}]`);
});

test('D46-W5-01 R2: tally at x 0.35 / 0.27 / 0.19, z 0.04 (toward the cat, newest under the swipe paw)', () => {
  const xs = plankShapes(0).filter((x) => x.name.startsWith('scratch-')).map((x) => x.pos[0]);
  assert.ok(xs.every((x) => x > 0.16 && x < 0.38));
  assert.ok(plankShapes(0).filter((x) => x.name.startsWith('scratch-')).every((x) => Math.abs(x.pos[2] - 0.04) < 0.01));
  const n = (f: number, hide: string[]) => new Set(plankShapes(f, {hide}).filter((x) => x.name.startsWith('scratch-')).map((x) => x.name.slice(0, 9))).size;
  assert.equal(n(0, ['scratch-1', 'scratch-3@57']), 1); assert.equal(n(57, ['scratch-1', 'scratch-3@57']), 2);
  assert.equal(plankShapes(0, {hide: ['+hull-edge']}).filter((x) => x.name === 'hull-edge').length, 1);
  assert.equal(plankShapes(0, {hide: ['+qmark-big']}).filter((x) => x.name === 'qmark-big').length, 1);
});
test('alarm@F swaps the light from frame F (sea, engine)', () => {
  assert.notEqual(EP46_SEA.build('dusk', 22, {hide: ['alarm@23']}).sun!.color, EP46_SEA.build('dusk', 23, {hide: ['alarm@23']}).sun!.color);
  assert.notEqual(EP46_ENGINE.build('warm', 94, {hide: ['alarm@95']}).lights[0].color, EP46_ENGINE.build('warm', 95, {hide: ['alarm@95']}).lights[0].color);
});
test('animal acts: swipe phase and path (EP46)', () => {
  const a = {key: 'c', kind: 'cat' as const, from: [0, 0, 0] as [number, number, number], stop: 0, rest: 'swipe' as const, restView: 'right' as const, acts: [{f: 5, phase: 2}], path: [{f: 0, pos: [0, 0, 0] as [number, number, number]}, {f: 10, pos: [0, 1, 0] as [number, number, number]}]};
  assert.equal(baseAnimalAt(a, 6).spec.phase, 2); assert.equal(baseAnimalAt(a, 4).spec.phase, undefined); assert.equal(baseAnimalAt(a, 10).pos[1], 1);
});
test('EDU-EP46-SHORT: 24 runtime shots tile 1770 frames and validate', () => {
  let t = 0; for (const r of SHOT_ROWS) { assert.equal(r.f0, t); t = r.f1; } assert.equal(t, 1770);
  const v = ep46.videos[0];
  assert.equal(Math.round(v.timeline.reduce((n, x) => n + x.durationSec, 0) * 30), 1770);
  for (const [i, s] of v.timeline.entries()) validateCardsShotSet(s.cards3d!, stageSets(ep46.sets ?? []), `timeline[${i}]`);
});
