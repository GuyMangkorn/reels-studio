import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
  charBasis,
  kneelLegs3D,
  localToWorld,
  paintSandwich,
  reachWorldArm,
  seatedLegs3D,
  shoulderWorld,
  solveArmIK3D,
  splitSides,
  stepLegs3D,
} from '../src/painted/kit/interact-3d';
import {PEOPLE} from '../src/painted/kit/people';
import {armBones} from '../src/painted/kit/cast';
import {orbitYCam} from '../src/painted/kit/ycam';

const DEG = Math.PI / 180;
const near = (a: number, b: number, eps = 1e-4) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);

test('charBasis and localToWorld map anatomical right/up/forward for any facing', () => {
  const bZ = charBasis([0, 1]);
  assert.deepEqual(bZ.fwd, [0, 0, 1]);
  assert.deepEqual(bZ.right, [-1, 0, 0]);
  const pt = localToWorld([1, 0.5, 2], [0, 1], [0.2, 0.1, 0.4]);
  near(pt[0], 0.8);
  near(pt[1], 0.6);
  near(pt[2], 2.4);

  const bX = charBasis([1, 0]);
  near(bX.fwd[0], 1);
  near(bX.fwd[2], 0);
  near(bX.right[0], 0);
  near(bX.right[2], 1);
});

test('splitSides orders far side before near side based on camera position', () => {
  const cLeft = orbitYCam([0, 0.6, 0], 2.5, 45 * DEG, 1.2, 900, 900); // cam at +x, +z (character's left)
  const s1 = splitSides(cLeft, [0, 0, 0], [0, 1], 'armR', 'armL');
  assert.equal(s1.near, 'armL');
  assert.equal(s1.far, 'armR');

  const cRight = orbitYCam([0, 0.6, 0], 2.5, -45 * DEG, 1.2, 900, 900); // cam at -x, +z (character's right)
  const s2 = splitSides(cRight, [0, 0, 0], [0, 1], 'armR', 'armL');
  assert.equal(s2.near, 'armR');
  assert.equal(s2.far, 'armL');
});

test('paintSandwich calls back -> actor -> front in strict order', () => {
  const order: string[] = [];
  const c = orbitYCam([0, 0.6, 0], 2.5, 45 * DEG, 1.2, 900, 900);
  paintSandwich({} as never, c, {
    back: () => order.push('back'),
    actor: () => order.push('actor'),
    front: () => order.push('front'),
  });
  assert.deepEqual(order, ['back', 'actor', 'front']);
});

test('seatedLegs3D places knees forward along facing and feet on floorY', () => {
  const res = seatedLegs3D([0, 0.52, 0], [0, 1], {seatDepth: 0.42, floorY: 0});
  assert.equal(res.legs.length, 2);
  near((res.kneeR[2] + res.kneeL[2]) / 2, 0.42);
  assert.ok(res.kneeR[2] > res.kneeL[2]); // default stagger keeps side-view legs distinct
  assert.equal(res.legs[0].seatShadow, true);
  near(res.footR[1], 0.06);
  assert.ok(res.lap[2] > 0.15 && res.lap[2] < 0.35);

  const tucked = seatedLegs3D([0, 0.52, 0], [0, 1], {stance: 'tuck'});
  assert.ok(Math.abs(tucked.kneeR[0]) < Math.abs(res.kneeR[0]));
});

test('stepLegs3D and kneelLegs3D produce valid 3D leg chains', () => {
  const step = stepLegs3D([0, 0, 0], [0, 1], {stepSide: 'r', stepHeight: 0.35});
  near(step[0].ankle[1], 0.41);
  near(step[1].ankle[1], 0.06);

  const kneel = kneelLegs3D([0, 0, 0], [0, 1], {downKnee: 'r'});
  assert.equal(kneel[0].kneeShadow, true);
  assert.equal(kneel[1].shadow, true);
});

test('solveArmIK3D clamps unreachable targets to the cast arm and reachWorldArm sets exact: true', () => {
  const jay = PEOPLE['man-crop'];
  const c = orbitYCam([0, 0.8, 0], 2.6, 40 * DEG, 1.25, 900, 900);
  const sh = shoulderWorld(jay, [0, 0, 0], [0, 1], 'r');
  const [l1, l2] = armBones(jay);
  const ik = solveArmIK3D(sh, [sh[0], sh[1], sh[2] + 2.0], [0, -1, 0], [l1, l2]);
  const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  assert.ok(d(ik.wrist, sh) <= l1 + l2 + 1e-6);
  // a bent reach keeps both bones: upper arm l1, forearm l2
  const bent = solveArmIK3D(sh, [sh[0], sh[1] - 0.2, sh[2] + 0.2], [0, -1, 0], [l1, l2]);
  assert.ok(Math.abs(d(bent.elbow, sh) - l1) < 1e-6 && Math.abs(d(bent.wrist, bent.elbow) - l2) < 1e-6);

  const reached = reachWorldArm(jay, c, [0, 0, 0], [0, 1], 'r', {to: [-0.15, 0.85, 0.38]});
  assert.ok(reached !== null);
  expectExact(reached!);
});

const expectExact = (r: {arm: {exact?: boolean; over?: boolean}}) => {
  assert.equal(r.arm.exact, true);
  assert.equal(r.arm.over, true);
};

test('shoulderWorld shifts forward and down with forwardLean', () => {
  const jay = PEOPLE['man-crop'];
  const upright = shoulderWorld(jay, [0, 0, 0], [0, 1], 'r', {sit: 1}, 0);
  const leaned = shoulderWorld(jay, [0, 0, 0], [0, 1], 'r', {sit: 1}, 0.5);
  assert.ok(leaned[2] > upright[2] + 0.15);
  assert.ok(leaned[1] < upright[1]);
});
