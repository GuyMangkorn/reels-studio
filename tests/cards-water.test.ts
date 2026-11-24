// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {basiliskAnchors, basiliskRunAt, basiliskSvg, basiliskToMetres} from '../src/kit/cards/kit/animals';
import {FIN, cardAnchors, cardSvg} from '../src/kit/cards/kit/card';
import {castCardsAt, castSpecAt, shotTextures, validateCardsShot, type CardsCast, type CardsShot} from '../src/kit/cards/shot';
import {SPLASH_FRAMES, SPLASH_TEX, WATER_FX_TEXTURES, pondShapes, waterFxAt, type WaterStrike} from '../src/kit/cards/sets/water';
import type {StageCamera} from '../src/kit/cards/sets/types';

const CAM: StageCamera = {eye: [0, 1, 5], look: [0, 1, 0], focus: [0, 1, 0], fov: 30, fstop: 8};

test('fins replace the sneaker: the lab-run white shoe colour is absent under a worn fin, in every view and run phase (Film fixlist 6)', () => {
  const lab = (extra: object) => ({outfit: 'lab-run' as const, ...extra});
  assert.ok(cardSvg(lab({view: 'front'})).includes('#f4f2ec'), 'the sneaker is drawn without fins');
  for (const view of ['front', 'right', 'back'] as const) for (const phase of [undefined, 0, 1, 2, 3] as const) {
    const svg = cardSvg(lab({view, worn: 'fins', ...(phase === undefined ? {} : {gait: {kind: 'run' as const, phase}})}));
    assert.ok(!svg.includes('#f4f2ec'), `white sneaker under the fin in ${view} phase ${phase}`);
  }
});
test('fins: drawn in every view and run phase, absent fins leave the card byte-identical', () => {
  for (const view of ['front', 'right', 'left', 'back'] as const) for (const phase of [0, 1, 2, 3] as const) {
    const svg = cardSvg({view, worn: 'fins', gait: {kind: 'run', phase}});
    assert.ok(svg.includes(FIN), `fins missing in ${view} phase ${phase}`);
    assert.ok(!cardSvg({view, gait: {kind: 'run', phase}}).includes(FIN));
  }
  assert.equal(cardSvg({worn: 'backpack', view: 'right'}), cardSvg({worn: 'backpack', view: 'right'}));
  assert.equal(cardAnchors({worn: 'fins'}).worn, undefined);
});

test('feet anchors: planted soles on the shoe bottom, a lifted foot above it', () => {
  const planted = cardAnchors({view: 'right'}).feet;
  assert.equal(planted[0][1], planted[1][1]);
  const run = cardAnchors({view: 'right', gait: {kind: 'run', phase: 1}}).feet;
  assert.ok(run.every((p) => p[1] < planted[0][1]), 'run flight phase: both feet off the ground');
});

test('time-driven run cycle: phase by the clock at a fixed point, no lift, legs continue across a pose change', () => {
  const c: CardsCast = {key: 'g', line: 'market-hero', spec: {view: 'right', worn: 'fins'}, path: [{f: 0, pos: [0, 0, 0.4]}], cycle: {kind: 'run', phaseF: 3},
    changes: [{f: 75, spec: {pose: 'thumbs'}}]};
  const phases = Array.from({length: 12}, (_, f) => castSpecAt(c, f).gait!.phase);
  assert.deepEqual(phases, [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3]);
  const ys = new Set(Array.from({length: 150}, (_, f) => castCardsAt([c], f, CAM)[0].pos[1]));
  assert.deepEqual([...ys], [0], 'card y constant on every frame (no flight lift)');
  const heads = new Set(Array.from({length: 150}, (_, f) => cardAnchors(castSpecAt(c, f)).head.join(',')));
  assert.equal(heads.size, 1, 'head anchor constant across phases and the thumbs change');
  assert.equal(castSpecAt(c, 74).gait!.phase, 0); assert.equal(castSpecAt(c, 75).gait!.phase, 1); // floor(75 / 3) % 4: the legs do not restart
  assert.equal(castSpecAt(c, 75).pose, 'thumbs');
  assert.ok(shotTextures({id: 's', set: 'x', cast: [c], camera: CAM_KEYS}).length >= 8, 'every phase of both arm poses preloaded');
  assert.throws(() => validateCardsShot({id: 's', set: 'x', cast: [{...c, cycle: {kind: 'run', phaseF: 0}}], camera: CAM_KEYS}, 'p'), /phaseF/);
  assert.doesNotThrow(() => validateCardsShot({id: 's', set: 'x', cast: [c], camera: CAM_KEYS} satisfies CardsShot, 'p'));
});
const CAM_KEYS = [{f: 0, eye: [0, 1, 5], look: [0, 1, 0], fov: 30, fstop: 8}] as CardsShot['camera'];

test('water fx: frame-pure, fixed texture set, rings fade, droplets stay above the surface', () => {
  const strikes: WaterStrike[] = [{f: 10, pos: [1, 0, 0], size: 1.6, drops: 20, seed: 3}, {f: 12, pos: [2, 0, 0], size: 0.3, hold: 1}];
  for (const t of [9, 10, 16, 22.5, 40, 80]) assert.deepEqual(waterFxAt(strikes, t, {eye: CAM.eye}), waterFxAt(strikes, t, {eye: CAM.eye}));
  assert.deepEqual(waterFxAt(strikes, 9, {eye: CAM.eye}), {shapes: [], cards: []});
  const tex = new Set(WATER_FX_TEXTURES);
  for (let t = 0; t < 120; t += 0.5) {
    const fx = waterFxAt(strikes, t, {eye: CAM.eye});
    for (const c of fx.cards) assert.ok(tex.has(c.tex) && c.shadow === false);
    for (const s of fx.shapes) {
      if (s.tex) assert.ok(tex.has(s.tex));
      if (s.name.startsWith('drop')) assert.ok(s.pos[1] > 0);
      if (s.name.startsWith('ring')) assert.ok((s.opacity ?? 1) > 0 && (s.opacity ?? 1) <= 0.85);
    }
  }
  assert.equal(SPLASH_TEX.length, SPLASH_FRAMES);
  assert.equal(waterFxAt(strikes, 10 + 3 * SPLASH_FRAMES, {eye: CAM.eye}).cards.length, 0, 'the big splash ends after six drawings');
  assert.equal(waterFxAt(strikes, 12 + 5, {eye: CAM.eye}).cards.filter((c) => c.key === 'splash-1').length, 1);
  assert.equal(waterFxAt(strikes, 12 + 6, {eye: CAM.eye}).cards.filter((c) => c.key === 'splash-1').length, 0, 'hold 1: six frames');
  const pond = pondShapes('p', {rx: 5, rz: 3, bankY: 0.12, water: '#3f8a86', ground: '#7fae4e', mud: '#6d5a3a'});
  assert.deepEqual(pond.map((s) => s.name), ['p-water', 'p-bank', 'p-lip']);
});

test('basilisk: four phases plus the front head, deterministic, planted foot never slides', () => {
  const svgs = new Set([0, 1, 2, 3].map((phase) => basiliskSvg({phase: phase as 0 | 1 | 2 | 3})));
  assert.equal(svgs.size, 4);
  assert.notEqual(basiliskSvg({head: 'front'}), basiliskSvg({}));
  assert.equal(basiliskSvg({phase: 2, view: 'left'}), basiliskSvg({phase: 2, view: 'left'}));
  for (const phase of [0, 2] as const) assert.equal(basiliskAnchors({phase}).feet.filter((f) => f.down).length, 1);
  for (const phase of [1, 3] as const) assert.equal(basiliskAnchors({phase}).feet.filter((f) => f.down).length, 0);
  for (const rate of [1, 0.25]) { // real speed and quarter speed: the world x of the planted sole is the same on every contact frame
    let worst = 0;
    for (let f = 0; f < 240; f++) {
      const a = basiliskRunAt(f * rate), b = basiliskRunAt((f + 1) * rate);
      if (a.phase % 2 || b.phase !== a.phase || b.contactStart !== a.contactStart) continue;
      const fa = basiliskAnchors({phase: a.phase}).feet.find((x) => x.down)!, fb = basiliskAnchors({phase: b.phase}).feet.find((x) => x.down)!;
      worst = Math.max(worst, Math.abs(a.dist + basiliskToMetres(fa.at)[0] - (b.dist + basiliskToMetres(fb.at)[0])));
    }
    assert.equal(worst, 0, `planted slide at rate ${rate}`);
  }
  const speed = basiliskRunAt(300).dist / 10; // 300 frames = 10 s
  assert.ok(Math.abs(speed - 1.4) < 0.01, `mean speed ${speed}`);
});

test('splash drawings stay inside the texture: every Bezier control and end x inside 10-390 of 400 (no clipped straight side, WIF-EP01 G3)', () => {
  for (let i = 0; i < SPLASH_FRAMES; i++) {
    const svg = decodeURIComponent(SPLASH_TEX[i].split(',')[1]);
    for (const d of svg.matchAll(/ d="([^"]+)"/g)) for (const c of d[1].matchAll(/C([-\d.]+) [-\d.]+ ([-\d.]+) [-\d.]+ ([-\d.]+) [-\d.]+/g)) {
      for (const x of c.slice(1).map(Number)) assert.ok(x >= 10 && x <= 390, `splash ${i}: x ${x}`);
    }
  }
});
