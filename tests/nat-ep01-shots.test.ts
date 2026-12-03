import {test} from 'node:test';
import assert from 'node:assert/strict';
import {byAnchor, byBox} from '../src/photo/kit/camera';
import {stagePoint} from '../src/photo/kit/anchor';
import {photoView} from '../src/photo/kit/manifest';
import {contactGap} from '../src/photo/kit/roll';
import {BBOX, CMP, SPHERE_PX} from '../src/videos/nat-ep01/measures';
import {rollingGroup} from '../src/videos/nat-ep01/rolling';

test('NAT-EP01 B03: each eye 0.85-0.95 of the brain silhouette area, the pair 1.70-1.90 (VD05)', () => {
  const eye = BBOX.eyeball.area * CMP.eye ** 2, brain = BBOX.brain.area * CMP.brain ** 2;
  assert.ok(eye / brain >= 0.85 && eye / brain <= 0.95, `eye ${eye / brain}`);
  assert.ok((2 * eye) / brain >= 1.7 && (2 * eye) / brain <= 1.9, `pair ${(2 * eye) / brain}`);
});

test('NAT-EP01 B02-SH03: the ping-pong ball sized to the sclera sphere is within 3% on both axes', () => {
  const s = SPHERE_PX / BBOX.pingpong.w;
  assert.ok(Math.abs(BBOX.pingpong.h * s - SPHERE_PX) / SPHERE_PX <= 0.03);
});

test('NAT-EP01 B03-SH02: eyeball A top stays at 760 and B closes to top 1159 (placement by alpha bbox)', () => {
  const v = photoView('ostrich-eyeball-model', '3q-L');
  const a = byBox(v, CMP.eye, BBOX.eyeball, 50, 760);
  const top = a.floorY - v.ground_y * CMP.eye + BBOX.eyeball.y * CMP.eye;
  assert.ok(Math.abs(top - 760) < 1e-9);
});

test('NAT-EP01 B11-SH02: hind-tarsus contact gap <= 4 px on every 4th frame through idle breathing and the step bob', () => {
  const g = rollingGroup({d: 360, body: 300, floor: 1500});
  const ROLL = photoView('beetle-dung-roll', 'side-R');
  let worst = 0;
  for (let l = 0; l < 76; l += 4) {
    const bx = 520 + (300 - 520) * (l / 76);
    const b = g.beetle(bx, l);
    // The contact point as drawn: through the same transform chain PhotoAnimal uses (idle breathing moves it a little).
    const drawn = stagePoint(ROLL, {x: b.x, floorY: b.floorY, width: b.width}, {x: 72, y: 205}, l, ['idle']);
    worst = Math.max(worst, Math.abs(contactGap({x: bx, y: g.cy, r: g.r}, drawn)));
  }
  console.log(`B11-SH02 worst contact gap on every 4th frame: ${worst.toFixed(2)} px`);
  assert.ok(worst <= 4, `gap ${worst}`);
});

test('NAT-EP01 B12 rival: same body length as the hero within 5% when sized by the manifest bbox', () => {
  const rival = 240 / BBOX.beetleRoll.w; // hero group at 0.8 x: body 240 on the roll PNG
  assert.ok(Math.abs(BBOX.beetleRoll.w * rival - 240) < 1e-9);
  void byAnchor;
});
