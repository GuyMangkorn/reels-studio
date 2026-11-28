import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CHAM_VARIANTS} from '../src/painted/survival/beast-chameleon';
import * as K from '../src/painted/survival/chameleon-kit';
import * as E from '../src/painted/edu50/poses';
import {KHIAO_HIDE} from '../src/painted/edu50/shots-hard';
import {PLATES} from '../src/painted/kit/plates';
import {edu50Shots} from '../src/painted/shots/edu50';

// EDU-EP50 kit intake (KIT-P01, W8.4, 28 Nov 2026): the chameleon's pose, wash, walk and eye copies (chameleon-kit.ts) give what the delivered episode
// code gives, and the sets are plates.

test('EDU-EP50 intake: pose presets, bark colour, blend, wash and eye swing equal the episode', () => {
  const eps = {rest: E.REST, display: E.DISPLAY, court: E.COURT, slump: E.SLUMP, flat: E.FLAT};
  assert.deepEqual(K.CHAM_POSES, eps);
  assert.deepEqual(K.CHAM_BARK, KHIAO_HIDE);
  for (const u of [0, 0.3, 0.7, 1]) {
    assert.deepEqual(K.chamBlend(K.CHAM_POSES.slump, K.CHAM_POSES.flat, u), E.blendPose(E.SLUMP, E.FLAT, u));
    assert.deepEqual(K.chamWash('rest', 'flush', u), E.wash('rest', 'flush', u));
    for (const side of ['L', 'R'] as const) assert.deepEqual(K.chamSwingEye(CHAM_VARIANTS.KHIAO, side, {yaw: 0.85, pitch: 0.05}, [0.2, 0.1, -0.2], u), E.swingEye(E.KHIAO, side, {yaw: 0.85, pitch: 0.05}, [0.2, 0.1, -0.2], u));
  }
});

test('EDU-EP50 intake: the branch walk equals the episode at every frame', () => {
  const walks = [
    {v: 'TO', w: {c0: -0.20, D: 0.362, bounds: [0, 12, 26, 40, 55, 70, 86], half: true}},
    {v: 'FEMALE', w: {c0: -0.42, D: 0.265, bounds: [0, 8, 17, 25, 33, 42, 50], half: true}},
    {v: 'TO', w: {c0: 0.30, D: 0.16, bounds: [0, 10, 19]}},
  ] as const;
  for (const {v, w} of walks) {
    const walk = {...w, bounds: [...w.bounds]};
    for (let f = 0; f <= walk.bounds.at(-1)!; f++) assert.deepEqual(K.chamWalk(CHAM_VARIANTS[v], walk, f), E.walkAt(CHAM_VARIANTS[v], walk, f), `${v} ${f}`);
  }
});

test('EDU-EP50 intake: the branch sets and the skin diagram are plates on registered episode shots', () => {
  const plates = PLATES.filter((p) => p.id.startsWith('PL-EDU-50-'));
  assert.deepEqual(plates.map((p) => p.id), ['PL-EDU-50-BRANCH', 'PL-EDU-50-BRANCH-CLOSE', 'PL-EDU-50-STANDOFF', 'PL-EDU-50-BARK-HIDE', 'PL-EDU-50-INSERT-SKIN']);
  for (const p of plates) {
    assert.ok(edu50Shots.some((s) => s.id === p.shot), `${p.id}: ${p.shot}`);
    assert.ok(p.palette.length >= 3, `${p.id}: palette`);
  }
});
