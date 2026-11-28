import assert from 'node:assert/strict';
import {test} from 'node:test';
import {BONE, drawFigure} from '../src/painted/kit/cast';
import {dist3, dot3, mid3, norm3} from '../src/painted/kit/hand-place';
import type {Frame3} from '../src/painted/kit/hand-props';
import {macroSkeleton} from '../src/painted/kit/hands';
import {recordingPainter} from '../src/painted/kit/paper-card';
import {PASS_PHONE, passPhoneAt} from '../src/painted/kit/pass-phone';
import {PEOPLE} from '../src/painted/kit/people';
import {sub3, type V3} from '../src/painted/kit/space';
import type {YCam} from '../src/painted/kit/ycam';

// Distance to the 72 × 150 × 8 mm box used by the handset mesh.
const phoneClearance = (p: V3, phone: Frame3) => {
  const d = sub3(p, phone.o);
  return Math.hypot(
    Math.max(0, Math.abs(dot3(d, phone.x)) - 0.036),
    Math.max(0, Math.abs(dot3(d, phone.y)) - 0.075),
    Math.max(0, Math.abs(dot3(d, phone.z)) - 0.004),
  );
};

test('the receiver contacts the same phone before the giver lets go, in both directions', () => {
  const {meet, receive, transfer, releaseStart, release} = PASS_PHONE.beats;
  assert.ok(receive < transfer && transfer < releaseStart && releaseStart < release);
  for (const direction of ['right', 'left'] as const) {
    const right = direction === 'right';
    const giver = PEOPLE[right ? 'man-parted' : 'woman-tied'];
    const receiver = PEOPLE[right ? 'woman-tied' : 'man-parted'];
    const cam: YCam = {x: 0, y: 1.04, z: 1.48, f: 1020, yaw: right ? 0 : 0.22, hy: 960};
    const duration = right ? 3.2 : 4;
    const opts = {cam, at: [0.02, 0.04, -0.025] as V3, direction, giver, receiver, duration};
    let meeting: V3 | undefined;
    let previous: {phone: V3; wrists: [V3, V3]} | undefined;
    let owner: 'giver' | 'receiver' = 'giver';
    let transfers = 0;
    for (let frame = 0; frame <= 200; frame++) {
      const u = frame / 200, t = duration * u;
      const shot = passPhoneAt({...opts, t});
      assert.equal(shot.props.length, 1);
      const phone = shot.props[0].frame.o;
      const wrists: [V3, V3] = [shot.giver.arm.hand.wrist, shot.receiver.arm.hand.wrist];
      if (previous) {
        assert.ok(dist3(previous.phone, phone) < 0.02);
        for (let k = 0; k < 2; k++) assert.ok(dist3(previous.wrists[k], wrists[k]) < 0.045);
      }
      previous = {phone, wrists};
      if (u >= meet && u <= release) {
        meeting ??= phone;
        assert.ok(dist3(phone, meeting) < 1e-8);
      }
      if (shot.owner !== owner) {
        transfers++;
        assert.ok(u >= receive && u <= releaseStart);
        owner = shot.owner;
      }
      assert.ok(dist3(wrists[0], wrists[1]) > 0.16);
      for (const who of ['giver', 'receiver'] as const) {
        const {fig, ground, unit, shoulder, arm: {hand, elbow}} = shot[who];
        const anchors = drawFigure(recordingPainter().p, opts[who], ground, unit, fig, t);
        const rigArm = (fig.view === 'right' ? fig.rArm : fig.lArm)!;
        assert.deepEqual(fig.view === 'right' ? anchors.rHand : anchors.lHand, rigArm.to);
        assert.ok(Math.abs(dist3(shoulder, elbow) - BONE) < 1e-8);
        assert.ok(Math.abs(dist3(elbow, hand.wrist) - BONE) < 1e-8);
        const sk = macroSkeleton(hand), body = shot.props[0].frame;
        for (const [finger, {joints, radii}] of Object.entries(sk.fingers)) {
          for (let k = 0; k < 3; k++) for (let step = 0; step <= 10; step++) {
            const blend = step / 10;
            const p = mid3(joints[k], joints[k + 1], blend);
            const radius = 1.04 * (radii[k] + (radii[k + 1] - radii[k]) * blend);
            const gap = phoneClearance(p, body) - radius;
            assert.ok(gap >= 0, `${direction} ${who}: ${finger} enters phone by ${(-1000 * gap).toFixed(1)} mm at ${u}`);
          }
        }
        if (who === 'giver' ? u <= releaseStart : u >= receive) {
          const thumb = sk.fingers.thumb.joints[3], index = sk.fingers.index.joints[3];
          assert.ok(dot3(sub3(thumb, body.o), body.z) * dot3(sub3(index, body.o), body.z) < 0);
          for (const id of ['thumb', 'index'] as const) {
            const finger = sk.fingers[id];
            const gap = phoneClearance(finger.joints[3], body) - finger.radii[3] * 1.04;
            assert.ok(gap >= 0 && gap < 0.002, `${direction} ${who}: ${id} loses short-edge contact at ${u}`);
          }
        }
        const forearm = norm3(sub3(hand.wrist, elbow));
        assert.ok(dot3(forearm, sk.forward) >= Math.cos(70 * Math.PI / 180), `${direction} ${who}: wrist bend at ${u}`);
      }
    }
    assert.equal(transfers, 1);
    assert.equal(owner, 'receiver');
  }
});
