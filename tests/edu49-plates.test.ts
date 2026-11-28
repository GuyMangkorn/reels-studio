import assert from 'node:assert/strict';
import test from 'node:test';
import {CAPS49} from '../src/painted/edu49/captions';
import {rangeOf, SHOTS49, type Shot49} from '../src/painted/edu49/shot49';
import {camAt as camB02, KONG_AT as atB02} from '../src/painted/edu49/shots/B02-SH04';
import {loopPt, bendAt} from '../src/painted/edu49/shots/B04-SH03';
import {camAt as camB05, KONG_AT as atB05} from '../src/painted/edu49/shots/B05-SH04';
import {camAt as camB0302, kongAt as atB0302, skidAt} from '../src/painted/edu49/shots/B03-SH02';
import {edu49Shots} from '../src/painted/shots/edu49';
import {camPoint} from '../src/painted/kit/ycam';

test('EDU49 shot map: 17 contiguous shots on [0, 1673)', () => {
  assert.equal(SHOTS49.length, 17);
  SHOTS49.forEach(([, start, end], i) => {
    assert.equal(start, i ? SHOTS49[i - 1][2] : 0);
    assert.ok(end > start);
  });
  assert.equal(SHOTS49[16][2], 1673);
});

test('EDU49 plates serve shots of the map, once each, in order', () => {
  const ids = edu49Shots.map((s) => s.serves[0]);
  assert.equal(new Set(ids).size, ids.length);
  const order = SHOTS49.map(([id]) => id as string);
  assert.deepEqual(ids, order.filter((id) => ids.includes(id)));
  for (const s of edu49Shots) assert.equal(s.id, `EDU49-${s.serves[0]}`);
});

test('EDU49 caption cards do not overlap and stay inside the cut', () => {
  CAPS49.forEach(([a, b], i) => {
    assert.ok(a < b && b <= 1673);
    if (i) assert.ok(a >= CAPS49[i - 1][1]);
  });
});

test('EDU49 Kong keeps the 480 px lead height in his easy shots', () => {
  for (const [shot, camAt, at] of [['B02-SH04', camB02, atB02], ['B05-SH04', camB05, atB05]] as const) {
    for (let f = 0; f < rangeOf(shot as Shot49).n; f++) {
      const c = camAt(f);
      const head = camPoint(c, [at[0], 1.72, at[2]])!, feet = camPoint(c, [at[0], 0, at[2]])!;
      assert.ok(Math.min(1920, feet[1]) - head[1] >= 480, `${shot} f${f}`);
    }
  }
});

test('EDU49 B03-SH02 (fix R1 F-07): Kong >= 640 px on every frame and the skid travels >= 0.4 m over f0-12', () => {
  for (let f = 0; f < rangeOf('B03-SH02').n; f++) {
    const c = camB0302(f), at = atB0302(f);
    const head = camPoint(c, [at[0], 1.72, at[2]])!, feet = camPoint(c, [at[0], 0, at[2]])!;
    assert.ok(Math.min(1920, feet[1]) - head[1] >= 640, `B03-SH02 f${f}`);
  }
  assert.ok(skidAt(0) - skidAt(12) >= 0.4);
});

test('EDU49 B04-SH03 drift path closes into a loop by the line end', () => {
  const [a, b] = [loopPt(0), loopPt(bendAt(115))];
  assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) < 1);
});
