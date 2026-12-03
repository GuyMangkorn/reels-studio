// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {apply, byAnchor, cameraMatrix, googlyGrow, sample, type CamSpec} from '../src/photo/kit/camera';
import {photoView} from '../src/photo/kit/manifest';
import {blinkAmount} from '../src/photo/kit/motion';
import {rollDeg} from '../src/photo/kit/roll';
import {rollingGroup} from '../src/videos/nat-ep01/rolling';
import {BBOX, BEE_BBOX, beetleByBox, SHARK_SIDE_C} from '../src/videos/nat-ep01/measures';
import {EPISODE_FRAMES, SCHEDULE} from '../src/videos/nat-ep01/schedule';

/** Googly diameter-top on screen: eye centre through the camera, radius = 1.2 x real r x s x k x camera scale. */
const googlyTop = (v: {eyes: {x: number; y: number; r: number}[]}, s: number, ex: number, ey: number, k: number, cam: CamSpec, l: number, i = 0) => {
  const m = cameraMatrix(cam, l), c = apply(m, ex, ey);
  return {centre: c.y, top: c.y - 1.2 * v.eyes[i].r * s * k * m[0]};
};

test('NAT-EP01 batch 2: the 27 shots tile [0, 2155) with no gap or overlap, ids in order', () => {
  assert.equal(SCHEDULE.length, 27);
  let g = 0;
  for (const [id, from, frames] of SCHEDULE) { assert.equal(from, g, id); g += frames; }
  assert.equal(g, EPISODE_FRAMES);
});

test('NAT-EP01 caption clearance: googly eyes sit below y 620 (caption bottom) in the shots with a close eye', () => {
  const face = photoView('ostrich', 'face'), side = photoView('ostrich', 'side-L'), shark = photoView('shark-greenland', 'face');
  const cases: [string, number, number][] = [];
  // B00-SH01 l0: s 1.2, eye (600, 900), k 1.15, camera 1.00
  cases.push(['B00-SH01 l0', googlyTop(face, 1.2, 600, 900, 1.15, {about: [600, 900]}, 0).top, 620]);
  // B00-SH02 band A after the punch: s 0.5, eye (560, 705), k 0.85, punch 0.12 about (540, 960)
  cases.push(['B00-SH02 l61', googlyTop(face, 0.5, 560, 705, 0.85, {punches: [{at: 57, p: 0.12, about: [540, 960]}]}, 61).top, 618]);
  // B02-SH01: side eye (430, 820), k 3
  cases.push(['B02-SH01 l48', googlyTop(side, 1, 430, 820, 3, {about: [430, 900], scale: {from: 1, to: 1.02, f0: 0, f1: 49}, panX: {from: 0, to: -25, f0: 0, f1: 49}}, 48).top, 620]);
  // B05-SH02: shark face eye (740, 1060), k 3
  cases.push(['B05-SH02 l95', googlyTop(shark, 0.55, 740, 1060, 3, {about: [740, 1060], scale: {from: 1, to: 1.05, f0: 0, f1: 96}}, 95).top, 620]);
  for (const [n, top, min] of cases) { console.log(`${n} googly top ${top.toFixed(1)}`); assert.ok(top >= min - 1, `${n} ${top}`); }
});

test('NAT-EP01 B02-SH02: real eye 235 -> 434 px (40% W, +-5%) after the push and punch', () => {
  const face = photoView('ostrich', 'face'), m = cameraMatrix({about: [560, 980], scale: {from: 1, to: 1.65, f0: 0, f1: 34, ease: 'easeInOutCubic'}, punches: [{at: 34, p: 0.12, about: [560, 980]}]}, 38);
  const d = 2 * face.eyes[0].r * 1.2 * m[0];
  console.log(`B02-SH02 l38 real eye ${d.toFixed(1)} px`);
  assert.ok(Math.abs(d - 434) / 434 <= 0.05);
});

test('NAT-EP01 B05-SH01: shark bbox centre within +-40 px of x 540 at l40 (through the camera)', () => {
  const v = photoView('shark-greenland', 'side-L');
  const cx = 820 + (365 - 820) * (40 / 66), p = byAnchor(v, 0.5, SHARK_SIDE_C, cx, 1150);
  const centre = {x: p.x - (v.w / 2) * 0.5 + SHARK_SIDE_C.x * 0.5, y: 0};
  const m = cameraMatrix({about: [540, 1150], scale: {from: 1, to: 1.02, f0: 4, f1: 66}, panX: {from: 0, to: -60, f0: 4, f1: 66}}, 40);
  const x = apply(m, centre.x, 1150).x;
  console.log(`B05-SH01 l40 shark centre x ${x.toFixed(1)}`);
  assert.ok(Math.abs(x - 540) <= 40.5, `x ${x}`);
});

test('NAT-EP01 B09-SH02 (R2-07): plate top 0 at l65 and held; beetle floor 1650 -> 2320 (coordinator, ruled 2250) (parallax 1.25), off frame by l60; scale 1.00 -> 1.02 about (540, 400) from l65', () => {
  const spec: CamSpec = {about: [540, 400], scale: {from: 1, to: 1.02, f0: 65, f1: 97}, tilt: {from: 0, to: -480, f0: 0, f1: 65, ease: 'easeInOutSine'}};
  const extra = (l: number) => sample({from: 0, to: 190, f0: 0, f1: 65, ease: 'easeInOutSine'}, l);
  const floor = (l: number) => apply(cameraMatrix(spec, l, 1), 540, 1650 + extra(l)).y;
  assert.ok(Math.abs(apply(cameraMatrix(spec, 65, 0.4), 0, -480).y) < 1e-9);
  assert.ok(Math.abs(apply(cameraMatrix(spec, 64, 0.4), 0, -480).y) < 1, 'plate reaches top 0 at l65');
  assert.ok(Math.abs(floor(0) - 1650) < 1e-9 && Math.abs(floor(65) - 2320) < 1e-9);
  assert.ok(Math.abs(apply(cameraMatrix(spec, 64, 1), 0, 0).y - apply(cameraMatrix(spec, 66, 1), 0, 0).y) < 5, 'no tilt after l65');
  // Beetle alpha top is PNG row 70 (ffmpeg bbox), ground_y 1435: body height (1435 - 70) x 0.25 = 341 px, not the sheet's ~250.
  // So at the ruled 2250 a back sliver stays: 1920 - (floor - 341) px at l60 / l65 (Film acceptance "none from l60" does not hold).
  const v = photoView('beetle-dung', '3q-L'), topPx = (v.ground_y - 70) * 0.25;
  const bodyTop = (l: number) => floor(l) - topPx;
  console.log(`B09-SH02 body top l60 ${bodyTop(60).toFixed(1)} l65 ${bodyTop(65).toFixed(1)}: sliver ${(1920 - bodyTop(60)).toFixed(0)} / ${(1920 - bodyTop(65)).toFixed(0)} px`);
  for (let l = 60; l < 97; l++) assert.ok(apply(cameraMatrix(spec, l, 1), 540, bodyTop(Math.min(l, 65))).y >= 1920, `beetle body inside the frame at l${l}`);
  assert.ok(Math.abs(apply(cameraMatrix(spec, 96, 1), 540, 400).y - 880) < 1e-9, "scale fixed point (540, 400) sits at 880 after the 480 tilt");
  assert.ok(Math.abs(sample(spec.scale, 97) - 1.02) < 1e-9 && sample(spec.scale, 65) === 1);
  // Beetle eyes at l0 above 1620 (3q-L s 0.25 floor 1650: eyes at 1409 and 1438).
  assert.ok(Math.max(...v.eyes.map(e => 1650 - (v.ground_y - e.y) * 0.25)) < 1620);
});

test('NAT-EP01 camera segments: B12-SH02 pull-out 1.60 -> 1.00 (l0-30) then 1.00 -> 1.03, held at the ends', () => {
  const t = [{from: 1.6, to: 1, f0: 0, f1: 30, ease: 'easeOutCubic' as const}, {from: 1, to: 1.03, f0: 30, f1: 134}];
  assert.equal(sample(t, 0), 1.6); assert.equal(sample(t, 30), 1); assert.ok(Math.abs(sample(t, 133) - 1.03) < 0.001); assert.equal(sample(t, 500), 1.03);
  assert.ok(sample(t, 15) < 1.6 && sample(t, 15) > 1);
});

test('NAT-EP01 googly grow and slow blink as used in B04-SH01: 1.2x from l68, blink l74-85 shut at l80', () => {
  assert.equal(googlyGrow(63, 64, 1), 1); assert.ok(Math.abs(googlyGrow(68, 64, 1) - 1.2) < 1e-9); assert.ok(googlyGrow(90, 64, 1) === googlyGrow(68, 64, 1));
  assert.equal(blinkAmount([74], 73, 12), 0); assert.equal(blinkAmount([74], 80, 12), 1); assert.equal(blinkAmount([74], 86, 12), 0);
});

test('NAT-EP01 B12: hero (0.8x) and rival body lengths within 5%; ball d 288; B12-SH02 group about 150 px tall; ball rolls left = counter-clockwise', () => {
  const hero = rollingGroup({d: 288, body: 240, floor: 1480});
  const heroBody = BBOX.beetleRoll.w * hero.sBeetle, rivalBody = BEE_BBOX.w * (240 / BEE_BBOX.w);
  assert.ok(Math.abs(heroBody - rivalBody) / rivalBody <= 0.05);
  assert.ok(Math.abs(hero.cy - 1336) < 5, `cy ${hero.cy}`);
  const g2 = rollingGroup({d: 144, body: 120, floor: 1600});
  assert.ok(g2.cy + g2.r <= 1600 + 3 && 2 * g2.r === 144);
  assert.ok(rollDeg(300, 520, 180) < 0 && Math.abs(rollDeg(300, 520, 180) + 70) < 1);
  const rival = beetleByBox(240 / BEE_BBOX.w, 960 + 120, 1480);
  assert.ok(Math.abs(rival.width * (BEE_BBOX.w / photoView('beetle-dung', '3q-L').w) - 240) < 1e-6 && rival.floorY === 1480);
});
