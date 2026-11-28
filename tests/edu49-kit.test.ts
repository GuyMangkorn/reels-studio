import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PEOPLE} from '../src/painted/kit/people';
import {PLATES} from '../src/painted/kit/plates';
import * as K from '../src/painted/kit/motions-edu49';
import {midShot, turnedBody} from '../src/painted/edu49/hands49';
import {FRIEND, KONG} from '../src/painted/edu49/cast49';
import * as POINT from '../src/painted/edu49/shots/B02-SH02';
import * as SKID from '../src/painted/edu49/shots/B03-SH02';
import * as BUSH from '../src/painted/edu49/shots/B05-SH02';
import {edu49Shots} from '../src/painted/shots/edu49';

// EDU-EP49 kit intake (KIT-P01, W8.4, 28 Nov 2026): no new person, outfit or animal; the three new actions (motions-edu49.ts) match the
// delivered episode code frame by frame, and the sets are plates. The episode files stay unchanged.

test('EDU-EP49 intake: the cast is two kit people used unchanged', () => {
  assert.equal(KONG, PEOPLE['man-spiky']);
  assert.equal(FRIEND, PEOPLE['man-parted']);
});

test('EDU-EP49 intake: point-ahead-quarter matches B02-SH02', () => {
  for (let f = 0; f < 86; f++) {
    const c = POINT.camAt(f);
    assert.deepEqual(K.turnedBody(c, KONG, POINT.KONG_AT, POINT.DEG), turnedBody(c, KONG, POINT.KONG_AT, POINT.DEG), `body f${f}`);
    const d = K.pointAheadDir(c.yaw, K.turnedBody(c, KONG, POINT.KONG_AT, POINT.DEG));
    const kit = midShot(c, KONG, POINT.KONG_AT, POINT.DEG, K.pointAheadHand(f, d), K.POINT_HANG_L, 5000, 'smug');
    assert.deepEqual(kit.cell.placed, POINT.handsAt(f).cell.placed, `hands f${f}`);
  }
});

test('EDU-EP49 intake: skid-stop matches B03-SH02', () => {
  for (let f = 0; f < 60; f++) assert.equal(K.skidStopBack(f, SKID.SKID), SKID.skidAt(f), `f${f}`);
  assert.deepEqual(K.skidStopBody(0, 1), {crouch: 0.5, lean: -0.2});
  assert.deepEqual(K.skidStopBody(18, 1, {crouch: 0.1, lean: 0.05}), {crouch: 0.1, lean: 0.05});
});

test('EDU-EP49 intake: part-bushes matches B05-SH02', () => {
  for (let f = 0; f < 104; f++) for (const side of ['right', 'left'] as const) assert.deepEqual(K.partBushesHand(f, side), BUSH.handAt(f, side), `${side} f${f}`);
});

test('EDU-EP49 intake: the six sets are plates of registered shots', () => {
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-49-'));
  assert.equal(mine.length, 6);
  for (const p of mine) assert.ok(edu49Shots.some((s) => s.id === p.shot), p.id);
});
