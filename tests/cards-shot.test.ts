// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {applyDrift, cameraAt, cardsShotAt, castSpecAt, driftAt, gradeAt, shotTextures, stageSets, validateCardsShot, validateCardsShotSet, type CardsShot} from '../src/kit/cards/shot';
import {INTERROGATION} from '../src/kit/cards/sets/crime/interrogation';
import type {CrimeSet} from '../src/kit/cards/sets/types';
import {collectEpisodes} from '../src/videos/registry';
import {validateTimeline} from '../src/scenes/timeline';
import {gradePxScale, vignetteAxes} from '../src/kit/cards/stage/scene';
import {rainCaptionBand} from '../src/kit/cards/sets/render';

// MGF-EP04 DEP01-DEP03, DEP06: the cards-in-3D scene type, the caption shade in both formats, 16:9 stage post.
const shot = (over: Partial<CardsShot> = {}): CardsShot => ({
  id: 'T-SHOT', set: INTERROGATION.id, state: 'lit',
  camera: [{f: 0, eye: [0, 1.5, 4], look: [0, 1, 0], fov: 30, fstop: 2.8}, {f: 30, eye: [0, 1.5, 3], ease: 'inOut'}],
  cast: [{key: 'a', line: 'office-man, stand, neutral', walk: true, path: [{f: 0, pos: [-1, 0, 0]}, {f: 20, pos: [1, 0, 0]}], changes: [{f: 25, line: 'office-man, point, worry'}]}],
  ...over,
});

test('camera keys carry fields forward, ease between keys and clamp outside them', () => {
  const s = shot();
  assert.deepEqual(cameraAt(s.camera, -5).eye, [0, 1.5, 4]);
  assert.deepEqual(cameraAt(s.camera, 30).eye, [0, 1.5, 3]);
  assert.deepEqual(cameraAt(s.camera, 99).eye, [0, 1.5, 3]);
  const mid = cameraAt(s.camera, 15);
  assert.equal(mid.eye[2], 3.5); // inOut is symmetric about the midpoint
  assert.deepEqual(mid.look, [0, 1, 0]);
  assert.deepEqual(mid.focus, [0, 1, 0]); // focus defaults to the first look
  assert.equal(mid.fov, 30);
});

test('a shot frame is a pure function of the frame: cards squared to the lens, walk phases by distance, changes at their frame', () => {
  const s = shot(), a = cardsShotAt(s, INTERROGATION, 10), b = cardsShotAt(s, INTERROGATION, 10);
  assert.deepEqual(a.cards, b.cards);
  const c = a.cards[0];
  assert.ok(Math.abs(c.yaw! - Math.atan2(a.camera.eye[0] - c.pos[0], a.camera.eye[2] - c.pos[2])) < 0.06); // lifted pos, same x/z
  assert.equal(castSpecAt(s.cast![0], 10).gait?.kind, 'walk');
  assert.equal(castSpecAt(s.cast![0], 22).gait, undefined); // stopped
  assert.equal(castSpecAt(s.cast![0], 25).pose, 'point');
  assert.equal(castSpecAt(s.cast![0], 24).pose, 'stand');
  assert.equal(a.prev?.eye[2] !== undefined, true);
  assert.equal(cardsShotAt(s, INTERROGATION, 0).prev, undefined);
  // Every look the shot takes is preloaded.
  const tex = new Set(shotTextures(s));
  for (let f = 0; f < 40; f++) for (const card of cardsShotAt(s, INTERROGATION, f).cards) assert.ok(tex.has(card.tex), `f${f} texture preloaded`);
});

test('grade keys interpolate per frame (DEP06 drain) and hold outside the keys', () => {
  const keys = [{f: 0, sat: 1, lift: [0, 0, 0] as [number, number, number], chroma: 2}, {f: 60, sat: 0.5, lift: [0.1, 0.1, 0.1] as [number, number, number], chroma: 0}];
  assert.equal(gradeAt(keys, 30)!.sat, 0.75);
  assert.deepEqual(gradeAt(keys, 30)!.lift, [0.05, 0.05, 0.05]);
  assert.equal(gradeAt(keys, 30)!.chroma, 1);
  assert.equal(gradeAt(keys, 90)!.sat, 0.5);
  assert.equal(gradeAt(undefined, 3), undefined);
  assert.equal(gradeAt([{f: 0, sat: 0.85}], 40)!.gain![0], 1); // unset fields take the identity
});

test('cards3d validation: structure, key order, cast looks, registered set and state', () => {
  assert.doesNotThrow(() => validateCardsShot(shot(), 's'));
  assert.throws(() => validateCardsShot(shot({camera: [{f: 0, eye: [0, 1, 1], look: [0, 1, 0], fov: 30}]}), 's'), /first key needs/);
  assert.throws(() => validateCardsShot(shot({camera: [{f: 5, eye: [0, 1, 1], look: [0, 1, 0], fov: 30, fstop: 2}, {f: 5}]}), 's'), /must increase/);
  assert.throws(() => validateCardsShot(shot({cast: [{key: 'a', line: 'nobody', path: [{f: 0, pos: [0, 0, 0]}]}]}), 's'), /unknown person/);
  assert.throws(() => validateCardsShot(shot({cast: [{key: 'a', line: 'office-man, write, neutral, right', path: [{f: 0, pos: [0, 0, 0]}]}]}), 's'), /cast\[0\]/);
  const sets = stageSets();
  assert.doesNotThrow(() => validateCardsShotSet(shot(), sets, 's'));
  assert.throws(() => validateCardsShotSet(shot({set: 'SET-NOPE'}), sets, 's'), /unknown set/);
  assert.throws(() => validateCardsShotSet(shot({state: 'dark'}), sets, 's'), /not a state/);
  const twin = {...INTERROGATION} as CrimeSet;
  assert.throws(() => stageSets([twin]), /registered twice/);
  assert.throws(() => validateTimeline([{durationSec: 1, bg: 'none', actors: [], subtitle: '', cards3d: {id: 'x'}}]), /cards3d\.set/);
});

test('collectEpisodes resolves cards3d sets from the crime sets and episode sets', () => {
  const video = (set: string) => ({id: `V-${set}`, format: 'long' as const, timeline: [{durationSec: 1, bg: 'none' as const, actors: [], subtitle: '', cards3d: shot({set, state: undefined})}]});
  const own: CrimeSet = {...INTERROGATION, id: 'SET-TEST-OWN'};
  assert.doesNotThrow(() => collectEpisodes([{episode: 'e', sets: [own], videos: [video(INTERROGATION.id), video('SET-TEST-OWN')]}]));
  assert.throws(() => collectEpisodes([{episode: 'e', videos: [video('SET-TEST-OWN')]}]), /unknown set/);
});

test('16:9 stage post: grade px scale by the short side, vignette and rain band follow the frame (portrait unchanged)', () => {
  assert.equal(gradePxScale(1080, 1920), 1920 / 1920); // the original height / 1920
  assert.equal(gradePxScale(540, 960), 960 / 1920);
  assert.equal(gradePxScale(1920, 1080), 1);
  assert.deepEqual(vignetteAxes(1080, 1920), [1, 0.75]);
  assert.deepEqual(vignetteAxes(1920, 1080), [0.75, 1]);
  assert.deepEqual(rainCaptionBand(1080, 1920), [0.35, 0.552]);
  const [lo, hi] = rainCaptionBand(1920, 1080);
  assert.equal(lo, 0);
  assert.ok(Math.abs(hi * 1080 - (1080 - 860)) < 1e-9);
});

// DEP11 seeded handheld drift (MGF-EP04 VD13).
test('drift is a pure, bounded function of the frame and keeps the eye and the look distance', () => {
  const d = {seed: 7, yaw: 0.6, pitch: 0.4, hz: 0.3};
  const frames = Array.from({length: 301}, (_, f) => f);
  const a = frames.map((f) => driftAt(d, f)), b = [...frames].reverse().map((f) => driftAt(d, f)).reverse();
  assert.deepEqual(a, b, 'same angles in any seek order');
  assert.ok(a.every(([y, p]) => Math.abs(y) <= 0.6 + 1e-9 && Math.abs(p) <= 0.4 + 1e-9), 'within the amplitude');
  assert.ok(Math.max(...a.map(([y]) => Math.abs(y))) > 0.3, 'moves');
  assert.notDeepEqual(driftAt({...d, seed: 8}, 40), driftAt(d, 40), 'seed changes the path');
  const cam = cameraAt(shot().camera, 12), out = applyDrift(cam, d, 12);
  assert.deepEqual(out.eye, cam.eye);
  const dist = (c: typeof cam) => Math.hypot(c.look[0] - c.eye[0], c.look[1] - c.eye[1], c.look[2] - c.eye[2]);
  assert.ok(Math.abs(dist(out) - dist(cam)) < 1e-9);
  assert.equal(applyDrift(cam, undefined, 12), cam);
  const f = cardsShotAt(shot({drift: d}), INTERROGATION, 12);
  assert.deepEqual(f.camera.look, out.look);
  assert.throws(() => validateCardsShot(shot({drift: {seed: 1, yaw: -1}}), 's'), /drift.yaw/);
  assert.throws(() => validateCardsShot({...shot(), drift: {yaw: 1}}, 's'), /drift/);
  validateCardsShot(shot({drift: d}), 's');
});

test('hide drops set shapes by name or prefix for one shot (L08 2005 redress)', () => {
  const all = cardsShotAt(shot(), INTERROGATION, 0).set.shapes.map((x) => x.name);
  assert.ok(all.includes('ashtray'));
  const out = cardsShotAt(shot({hide: ['ashtray']}), INTERROGATION, 0).set.shapes.map((x) => x.name);
  assert.ok(!out.includes('ashtray') && out.includes('cup'));
  assert.equal(out.length, all.filter((n) => n !== 'ashtray' && !n.startsWith('ashtray-')).length);
  assert.throws(() => validateCardsShot({...shot(), hide: [3]}, 's'), /hide/);
});

test('DEP10 step: the picture holds each recorded frame (10 fps in 30), seek-safe; timecode clock and validation', async () => {
  const {steppedFrame, timecodeAt} = await import('../src/kit/cards/shot');
  assert.deepEqual([0, 1, 2, 3, 4, 5, 29, 30, 31].map((f) => steppedFrame(f, 10)), [0, 0, 0, 3, 3, 3, 27, 30, 30]);
  assert.equal(steppedFrame(7, undefined), 7);
  assert.equal(steppedFrame(7, 30), 7);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((f) => steppedFrame(f, 12)), [0, 0, 0, 2, 2, 5]); // 12 fps: recorded at 0, 2.5, 5
  const moving = shot({step: 10, camera: [{f: 0, eye: [0, 1.5, 5], look: [0, 1, 0], fov: 38, fstop: 2.8}, {f: 30, eye: [1, 1.5, 4]}]});
  const at = (f: number) => JSON.stringify(cardsShotAt(moving, INTERROGATION, f).camera);
  assert.equal(at(4), at(3)); assert.equal(at(5), at(3)); assert.notEqual(at(6), at(3));
  // seek parity: any run order gives the same frame
  const fwd = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(at), rev = [8, 7, 6, 5, 4, 3, 2, 1, 0].map(at).reverse();
  assert.deepEqual(fwd, rev);
  const plain = shot({camera: moving.camera});
  assert.notEqual(JSON.stringify(cardsShotAt(plain, INTERROGATION, 4).camera), at(4), 'without step the camera moves every frame');
  assert.equal(timecodeAt({start: '15:42:07'}, 0), '15:42:07');
  assert.equal(timecodeAt({start: '15:42:07'}, 29), '15:42:07');
  assert.equal(timecodeAt({start: '15:42:07'}, 30), '15:42:08');
  assert.equal(timecodeAt({start: '23:59:59'}, 60), '00:00:01');
  assert.throws(() => timecodeAt({start: '3pm'}, 0), /HH:MM:SS/);
  validateCardsShot(shot({step: 10, layers: {timecode: {start: '15:42:07', label: 'CAM 04', date: '01-2005'}}}), 's');
  assert.throws(() => validateCardsShot(shot({step: 0}), 's'), /step/);
  assert.throws(() => validateCardsShot({...shot(), layers: {timecode: {start: '25:00'}}}, 's'), /timecode/);
  assert.throws(() => validateCardsShot({...shot(), layers: {timecode: {start: '10:00:00', label: 4}}}, 's'), /label/);
});

test('clockIn (VD50): a replay draws the source clock f + clockIn, so its frames equal the source frames', () => {
  const src = shot(), rep = shot({clockIn: 10});
  for (const f of [0, 5, 19, 40]) assert.deepEqual(cardsShotAt(rep, INTERROGATION as CrimeSet, f), cardsShotAt(src, INTERROGATION as CrimeSet, f + 10), `f${f}`);
  assert.doesNotThrow(() => validateCardsShot(shot({clockIn: 0}), 's'));
  for (const bad of [-1, 1.5]) assert.throws(() => validateCardsShot(shot({clockIn: bad}), 's'), /clockIn/);
});
