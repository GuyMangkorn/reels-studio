// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CONDITIONS, PHOTO_ANIMALS, PHOTO_PLATES, SENSITIVITY, STAGES, eyeCentroid, photoView} from '../src/photo/kit/manifest';
import {blinkAmount, motionPose, pupilOffset, type MotionSpec} from '../src/photo/kit/motion';

test('photo kit manifest: every anchor lies inside its PNG', () => {
  for (const [id, a] of Object.entries(PHOTO_ANIMALS)) for (const [view, v] of Object.entries(a.views)) {
    const allowsNoEyes = a.labels.tags.some(tag => tag === 'anatomical-model' || tag === 'prop');
    assert.ok(v && (v.eyes.length > 0 || allowsNoEyes), `${id} ${view} has eyes or is a prop or anatomical model`);
    for (const e of v!.eyes) assert.ok(e.x - e.r >= 0 && e.x + e.r <= v!.w && e.y - e.r >= 0 && e.y + e.r <= v!.h && e.r > 0, `${id} ${view} eye`);
    if (v!.mouth) assert.ok(v!.mouth.x > 0 && v!.mouth.x < v!.w && v!.mouth.y > 0 && v!.mouth.y < v!.h, `${id} ${view} mouth`);
    assert.ok(v!.ground_y > 0 && v!.ground_y <= v!.h, `${id} ${view} ground`);
  }
});

test('photo kit: unknown id or view throws instead of guessing anchors', () => {
  assert.throws(() => photoView('crab-red', 'top'), /no view "top"/);
  assert.throws(() => photoView('nope', 'front'), /unknown animal/);
  assert.deepEqual(eyeCentroid(photoView('crab-red', 'front')), {x: 1066, y: 276});
});

test('blink: about 6 frames, shut in the middle, open outside', () => {
  assert.equal(blinkAmount([36], 35), 0);
  assert.equal(blinkAmount([36], 38), 1);
  assert.equal(blinkAmount([36], 39), 1);
  assert.equal(blinkAmount([36], 42), 0);
  assert.ok(blinkAmount([36], 37) > 0 && blinkAmount([36], 37) < 1);
});

test('look is clamped to the unit circle', () => {
  const o = pupilOffset({x: 1, y: 1});
  assert.ok(Math.abs(Math.hypot(o.x, o.y) - 1) < 1e-9);
  assert.deepEqual(pupilOffset({x: 0.2, y: -0.3}), {x: 0.2, y: -0.3});
});

test('motions are pure functions of the frame and keep the ground when idle', () => {
  const m: MotionSpec[] = ['idle', {type: 'push-in', from: 0, until: 75, to: 1.15}, {type: 'hop', at: [10]}, 'shake'];
  assert.deepEqual(motionPose(m, 47, 1000), motionPose(m, 47, 1000));
  assert.equal(motionPose(['idle'], 40, 1000).dy, 0);
  assert.equal(motionPose([{type: 'push-in', from: 0, until: 75, to: 1.15}], 0, 1000).zoom, 1);
  assert.ok(Math.abs(motionPose([{type: 'push-in', from: 0, until: 75, to: 1.15}], 75, 1000).zoom - 1.15) < 1e-9);
  const hop = motionPose([{type: 'hop', at: [10], frames: 16, height: 100}], 18, 1000);
  assert.ok(hop.lift > 90 && hop.dy < 0);
  assert.equal(motionPose([{type: 'hop', at: [10]}], 40, 1000).lift, 0);
});

test('photo kit labels: every animal and plate is labelled, variants point at a base', () => {
  for (const [id, a] of Object.entries(PHOTO_ANIMALS)) {
    const l = a.labels;
    assert.ok(l, `${id} has labels`);
    assert.ok(l.species.en && l.species.th && l.species.sci, `${id} species names`);
    assert.ok((STAGES as readonly string[]).includes(l.stage), `${id} stage ${l.stage}`);
    assert.ok((CONDITIONS as readonly string[]).includes(l.condition), `${id} condition ${l.condition}`);
    assert.ok((SENSITIVITY as readonly string[]).includes(l.sensitivity), `${id} sensitivity ${l.sensitivity}`);
    if (l.condition === 'decomposing') assert.equal(l.sensitivity, 'strong', `${id} decomposing is strong`);
    if (l.condition !== 'healthy' || l.stage !== 'adult') assert.ok(l.baseId && PHOTO_ANIMALS[l.baseId], `${id} variant needs a known baseId`);
    assert.ok(l.tags.length > 0 && l.source.order, `${id} tags and source`);
  }
  for (const [id, p] of Object.entries(PHOTO_PLATES)) {
    assert.ok(p.description.en && p.description.th && p.habitat && p.tags.length > 0, `${id} plate labels`);
    assert.ok((SENSITIVITY as readonly string[]).includes(p.sensitivity), `${id} plate sensitivity`);
  }
});
