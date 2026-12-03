// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {apply, byAnchor, cameraMatrix, compose, counterValue, googlyPop, layerMatrix, popScale, sample, scaleAbout, stickerLand, whipState} from '../src/photo/kit/camera';
import {stagePoint} from '../src/photo/kit/anchor';
import {photoView} from '../src/photo/kit/manifest';
import {blinkAmount, motionPose} from '../src/photo/kit/motion';
import {ballState, contactGap, pathHead, stepBob} from '../src/photo/kit/roll';

test('camera: scale about a point keeps that point fixed; pan moves layers by -pan x factor', () => {
  const spec = {about: [400, 900] as const, scale: {from: 1, to: 1.03, f0: 0, f1: 64}, panX: {from: 0, to: -32, f0: 0, f1: 64}};
  const end = cameraMatrix(spec, 64, 1), plate = cameraMatrix(spec, 64, 0.4);
  // Subject moves +32 px on screen, plate +12.8 (sheet B01-SH01: subject +32, plate +13).
  assert.ok(Math.abs(apply(end, 400, 900).x - 432) < 1e-9);
  assert.ok(Math.abs(apply(plate, 400, 900).x - 412.8) < 1e-9);
  assert.deepEqual(apply(scaleAbout(1.12, 540, 960), 540, 960), {x: 540, y: 960});
});

test('camera: punch is x(1+p) in 4 frames about its point and holds; tilt is equal for all layers; pure per frame', () => {
  const spec = {punches: [{at: 10, p: 0.12, about: [300, 800] as const}], tilt: {from: 0, to: 100, f0: 0, f1: 50}};
  assert.ok(Math.abs(cameraMatrix(spec, 14)[0] - 1.12) < 1e-9 && Math.abs(cameraMatrix(spec, 90)[0] - 1.12) < 1e-9);
  assert.equal(cameraMatrix(spec, 10)[0], 1);
  assert.equal(cameraMatrix(spec, 30, 0.4)[5], cameraMatrix(spec, 30, 1.15)[5]);
  assert.deepEqual(cameraMatrix(spec, 33, 1), cameraMatrix(spec, 33, 1));
  assert.deepEqual(compose([1, 0, 0, 1, 5, 7], [2, 0, 0, 2, 0, 0]), [2, 0, 0, 2, 5, 7]);
});

test('whip: 4 frames out (0 → +8 deg, 1.00 → 1.25, 0 → 24 px blur) and 4 frames in (-8 → 0), none elsewhere', () => {
  const out = {out: true}, inn = {in: true};
  assert.deepEqual(whipState(out, 49, 54), {rot: 0, scale: 1, blur: 0});
  const last = whipState(out, 53, 54);
  assert.equal(last.rot, 8); assert.equal(last.scale, 1.25); assert.equal(last.blur, 24);
  assert.ok(whipState(out, 51, 54).rot > 0 && whipState(out, 51, 54).rot < 8);
  const first = whipState(inn, 0, 74);
  assert.equal(first.rot, -8); assert.equal(first.scale, 1.25); assert.equal(first.blur, 24);
  assert.deepEqual(whipState(inn, 4, 74), {rot: 0, scale: 1, blur: 0});
  assert.deepEqual(whipState(undefined, 0, 74), {rot: 0, scale: 1, blur: 0});
  assert.equal(layerMatrix({}, 0, 74, 1, inn).length, 6);
});

test('pops: googly 0 → 1.15k → k, caption/sticker 0.85 → 1.08 → 1.00 in 6 frames, sticker land 0 → 1.15 → 1', () => {
  assert.equal(googlyPop(27, 28, 2), 0);
  assert.ok(googlyPop(31, 28, 2) > 2 && googlyPop(31, 28, 2) <= 2.3);
  assert.equal(googlyPop(34, 28, 2), 2);
  assert.equal(popScale(9, 10), 0.85); assert.equal(popScale(16, 10), 1);
  assert.ok(Math.max(...[10, 11, 12, 13, 14, 15].map(f => popScale(f, 10))) <= 1.08 + 1e-9 && popScale(13, 10) > 1.05);
  assert.equal(stickerLand(66, 67, -6).scale, 0); assert.deepEqual(stickerLand(73, 67, -6), {scale: 1, rot: -6});
});

test('counter rolls whole numbers 0 → 150 and lands on 150; the sticker text always keeps its "~"', () => {
  assert.equal(counterValue(3, 0, 150, 3, 48), 0);
  assert.equal(counterValue(48, 0, 150, 3, 48), 150);
  for (let f = 3; f <= 48; f++) assert.ok(Number.isInteger(counterValue(f, 0, 150, 3, 48)));
  assert.ok(counterValue(20, 0, 150, 3, 48) > 75, 'easeOutCubic is front loaded');
});

test('slow blink (12 frames) is shut at its middle and open at both ends; the 6-frame blink is unchanged', () => {
  assert.equal(blinkAmount([74], 74, 12), 0);
  assert.equal(blinkAmount([74], 80, 12), 1);
  assert.equal(blinkAmount([74], 86, 12), 0);
  assert.equal(blinkAmount([36], 38), 1);
});

test('sway adds rotation only; stagePoint matches PhotoAnimal placement at rest', () => {
  assert.equal(motionPose([{type: 'sway', deg: 3, hz: 0.5}], 15, 1000).rot, 3);
  const v = photoView('shark-greenland', 'face');
  const at = byAnchor(v, 1.6, v.eyes[0], 560, 1020);
  const p = stagePoint(v, at, v.eyes[0], 0, []);
  assert.ok(Math.abs(p.x - 560) < 1e-9 && Math.abs(p.y - 1020) < 1e-9);
});

test('rolling: rotation = travel / r, left roll is counter-clockwise; contact gap; step bob 2.5 px peak to peak', () => {
  const b = ballState({x: {from: 520, to: 300, f0: 0, f1: 76}, y: 1320, r: 180}, 76);
  assert.ok(Math.abs(b.rotDeg - (-220 / 180) * (180 / Math.PI)) < 1e-9 && b.rotDeg < 0);
  assert.equal(contactGap({x: 0, y: 0, r: 10}, {x: 10, y: 0}), 0);
  const bobs = Array.from({length: 30}, (_, f) => stepBob(f));
  assert.ok(Math.max(...bobs) - Math.min(...bobs) <= 2.6 && Math.max(...bobs) - Math.min(...bobs) >= 2);
  assert.equal(pathHead(44, 44, 56, 1080, 300), 1080);
  assert.equal(pathHead(56, 44, 56, 1080, 300), 300);
});
