import assert from 'node:assert/strict';
import {test} from 'node:test';
import {BONE, drawFigure} from '../src/painted/kit/cast';
import {CHECK_PHONE, checkPhoneAt} from '../src/painted/kit/check-phone';
import {dist3, dot3, norm3} from '../src/painted/kit/hand-place';
import {macroSkeleton} from '../src/painted/kit/hands';
import {recordingPainter} from '../src/painted/kit/paper-card';
import {PEOPLE} from '../src/painted/kit/people';
import {add3, scale3, sub3, type V3} from '../src/painted/kit/space';
import {camPoint, type YCam} from '../src/painted/kit/ycam';

const setups = [
  {side: 'right', cast: PEOPLE['man-parted'], tableHeight: 0.89, duration: 3.4, yaw: 0},
  {side: 'left', cast: PEOPLE['woman-tied'], tableHeight: 0.85, duration: 4, yaw: 0.28},
] as const;

test('both profile hands lift the phone, face the display toward the actor, and return it flat', () => {
  const {grip, read, lower, table} = CHECK_PHONE.beats;
  for (const {side, cast, tableHeight, duration, yaw} of setups) {
    const cam: YCam = {x: 0, y: 1.06, z: 1.6, f: 1500, hy: 960, yaw};
    const at: V3 = [0.02, 0.04, -0.025];
    let gripOffset: V3 | undefined;
    let previousWrist: V3 | undefined;
    let previousElbow: V3 | undefined;
    for (let frame = 0; frame <= 100; frame++) {
      const u = frame / 100, t = u * duration;
      const {fig, ground, unit, arms: [{hand, elbow}], contacts, props: [{frame: phone}]} =
        checkPhoneAt({cam, at, cast, side, tableHeight, duration, t});
      const arm = (side === 'right' ? fig.rArm : fig.lArm)!;
      const anchors = drawFigure(recordingPainter().p, cast, ground, unit, fig, t);
      assert.deepEqual(side === 'right' ? anchors.rHand : anchors.lHand, arm.to);
      assert.equal(fig.farArmUnder, true);
      assert.ok(Math.abs(dist3(contacts.shoulder, elbow) - BONE) < 1e-8);
      assert.ok(Math.abs(dist3(elbow, hand.wrist) - BONE) < 1e-8);
      if (previousWrist && previousElbow) {
        assert.ok(dist3(previousWrist, hand.wrist) < 0.05, `${side}: wrist jump at ${u}`);
        assert.ok(dist3(previousElbow, elbow) < 0.065, `${side}: elbow jump at ${u}`);
      }
      previousWrist = hand.wrist;
      previousElbow = elbow;
      const bottom = phone.o[1] - 0.036 * Math.abs(phone.x[1]) - 0.075 * Math.abs(phone.y[1]) - 0.004 * Math.abs(phone.z[1]);
      if (u <= grip || u >= table) {
        assert.ok(dist3(phone.o, contacts.table) < 1e-8);
        assert.ok(Math.abs(bottom - at[1] - tableHeight) < 1e-8);
      } else assert.ok(bottom >= at[1] + tableHeight - 1e-8);
      const sk = macroSkeleton(hand);
      for (const {joints} of Object.values(sk.fingers)) {
        for (const joint of joints) {
          const inset = dot3(sub3(joint, contacts.tableEdge), contacts.tableInward);
          assert.ok(inset <= 0.003 || joint[1] >= contacts.tableEdge[1] - 0.003, `${side}: finger joint enters the tabletop at ${u}`);
        }
      }
      const forearm = norm3(sub3(hand.wrist, elbow));
      assert.ok(dot3(forearm, sk.forward) >= Math.cos(70 * Math.PI / 180), `${side}: wrist bend at ${u}`);
      if (u >= grip && u <= table) {
        const fromPalm = sub3(phone.o, sk.palmCentre);
        const offset: V3 = [dot3(fromPalm, sk.forward), dot3(fromPalm, sk.normal), dot3(fromPalm, sk.toThumb)];
        gripOffset ??= offset;
        assert.ok(dist3(offset, gripOffset) < 1e-8, `${side}: phone slips in the grip at ${u}`);
      }
      if (u >= read && u <= lower) {
        assert.ok(dot3(norm3(phone.z), norm3(sub3(contacts.eye, phone.o))) > 0.8);
        const halfWidth = scale3(phone.x, 0.036);
        const a = camPoint(cam, add3(phone.o, halfWidth))!, b = camPoint(cam, sub3(phone.o, halfWidth))!;
        assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) >= 35, `${side}: the handset reads edge-on`);
      }
      if (frame === 0 || frame === 100) {
        const [wx, wy] = arm.to, [ex, ey] = arm.via!;
        assert.ok(wy > ey && Math.abs(wx - ex) / (wy - ey) < Math.tan(Math.PI / 15));
      }
    }
  }
});
