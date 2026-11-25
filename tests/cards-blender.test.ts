// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {shotSpec, texCover} from '../scripts/cards-blender/spec';
import {INTERROGATION} from '../src/kit/cards/sets/crime/interrogation';
import type {StageSet} from '../src/kit/cards/sets/types';
import type {CardsShot} from '../src/kit/cards/shot';
import {onBlender, type BlendSet} from '../src/scenes/cardsVideo';
import {validateTimeline} from '../src/scenes/timeline';

const size = {width: 1080, height: 1920, fps: 30};
const shot = (over: Partial<CardsShot> = {}): CardsShot => ({id: 'T-B', set: 'T', cast: [{key: 'a', line: 'office-man, stand, neutral', path: [{f: 0, pos: [1, 0, -2]}]}], camera: [{f: 0, eye: [0, 1.5, 4], look: [0, 1, 0], fov: 40, fstop: 8}], ...over});
const stage = (over: Partial<StageSet> = {}): StageSet => ({sky: '#ffffff', fog: {color: '#ffffff', near: 10, far: 20}, ambient: {sky: '#ffffff', ground: '#000000', intensity: 1}, lights: [], ground: {color: '#808080'},
  shapes: [{name: 'box', kind: 'box', pos: [1, 2, 3], size: [1, 1, 1], color: '#ff0000'}], ...over});
const set = (blend?: string, over?: Partial<StageSet>): BlendSet => ({id: 'T', priority: 'P2', states: ['day'], plan: {}, cameras: {}, still: {camera: 'x'}, build: () => stage(over), ...(blend ? {blend} : {})} as BlendSet);

test('spec maps the three.js world to Blender (x, -z, y) and is a pure function of the frame', () => {
  const s = shotSpec(shot(), set(), {...size, frames: [0, 5]});
  assert.deepEqual(s.frames[0].eye, [0, -4, 1.5]);
  assert.deepEqual(s.frames[0].cards[0].pos, [1, 2, 0]);
  const box = s.meshes.find((m) => m.idx.length === 36)!;
  const mean = [0, 1, 2].map((k) => box.pos.filter((_, i) => i % 3 === k).reduce((a, b) => a + b, 0) / (box.pos.length / 3));
  assert.deepEqual(mean, [1, -3, 2]);
  assert.equal(s.envs.length, 1);
  assert.equal(JSON.stringify(shotSpec(shot(), set(), {...size, frames: [5, 0]}).frames[0].cards), JSON.stringify(s.frames[1].cards));
});

test('a set modelled in Blender drops its ground and keeps StageSet shapes, sky, light and cards', () => {
  const s = shotSpec(shot(), set('assets/x.blend'), {...size, frames: [0]});
  assert.equal(s.blend, 'assets/x.blend');
  assert.equal(s.meshes.length, 1);
  assert.equal(s.frames[0].cards.length, 1);
});

test('what EEVEE does not draw stops with the shot named', () => {
  const rain = {t: 0, count: 1, min: [0, 0, 0], max: [1, 1, 1], speed: 1, length: 1, width: 1, wind: 0, color: '#fff', opacity: 1, bandAlpha: 1, seed: 1} as StageSet['rain'];
  assert.throws(() => shotSpec(shot(), set(undefined, {rain}), {...size, frames: [0]}), /T-B frame 0: not supported in EEVEE: rain/);
  assert.throws(() => shotSpec(shot({grade: [{f: 0, chroma: 2}]}), set(), {...size, frames: [0]}), /grade\.chroma/);
});

test('a kit reference set becomes lit meshes with texture sizes', () => {
  const s = shotSpec(shot({set: INTERROGATION.id, state: 'lit'}), INTERROGATION, {...size, frames: [0]});
  assert.ok(s.meshes.length > 10);
  for (const t of Object.values(s.textures)) if (t.src.startsWith('data:')) assert.ok(texCover(t.src).cw > 0 && t.cover[1] <= 1);
});

test('cardsVideo needs a cards shot and an mp4; onBlender sets it per shot', () => {
  const scene = {durationSec: 1, bg: 'none' as const, actors: [], subtitle: '', cards3d: shot()};
  const [on, off] = [onBlender([scene], 'ep'), onBlender([scene], 'ep', ['OTHER'])];
  assert.equal(on[0].cardsVideo, 'blender/ep/T-B.mp4');
  assert.equal(off[0].cardsVideo, undefined);
  validateTimeline(on, 30);
  assert.throws(() => validateTimeline([{...scene, cards3d: undefined, cardsVideo: 'a.mp4'}], 30), /cardsVideo/);
});
