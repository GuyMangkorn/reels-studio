import assert from 'node:assert/strict';
import {test} from 'node:test';
import {BONE, drawFigure} from '../src/painted/kit/cast';
import {DRINK_GLASS, drinkGlassAt} from '../src/painted/kit/drink-glass';
import {EXPRESSIONS} from '../src/painted/kit/expressions';
import {dist3, LANDMARKS} from '../src/painted/kit/hand-place';
import {macroSkeleton} from '../src/painted/kit/hands';
import {recordingPainter} from '../src/painted/kit/paper-card';
import {PEOPLE} from '../src/painted/kit/people';
import {camPoint, type YCam} from '../src/painted/kit/ycam';

const cases = [
  {side: 'right', cast: PEOPLE['man-parted'], tableHeight: 0.88, duration: 3, yaw: 0},
  {side: 'left', cast: PEOPLE['woman-tied'], tableHeight: 0.84, duration: 4, yaw: 0.28},
] as const;

test('the drinking cycle keeps both arm segments, and locks glass to grip, mouth and tabletop at the intended times', () => {
  const {grip, mouth, lower, table} = DRINK_GLASS.beats;
  for (const {yaw, duration, tableHeight, cast, side} of cases) {
    const cam: YCam = {x: 0, y: 1.06, z: 1.6, f: 1500, hy: 960, yaw};
    const at = [0.02, 0.04, -0.025] as [number, number, number];
    let previous: [number, number, number] | undefined;
    for (let frame = 0; frame <= 100; frame++) {
      const u = frame / 100;
      const {fig, ground, unit, arms: [{hand, elbow}], contacts, props: [{frame: glass}]} =
        drinkGlassAt({cam, at, cast, side, tableHeight, duration, t: u * duration});
      const arm = side === 'right' ? fig.rArm : fig.lArm;
      assert.deepEqual(arm?.to, camPoint(cam, hand.wrist));
      assert.deepEqual(arm?.via, camPoint(cam, elbow));
      const [sx, sy] = camPoint(cam, contacts.shoulder)!;
      const anchors = drawFigure(recordingPainter().p, cast, ground, unit, {...fig, face: EXPRESSIONS.neutral}, u * duration);
      const [qx, qy] = side === 'right' ? anchors.rShoulder! : anchors.lShoulder!;
      assert.ok(Math.hypot(sx - qx, sy - qy) < 1e-8);
      assert.deepEqual(side === 'right' ? anchors.rHand : anchors.lHand, arm?.to);
      assert.ok(Math.abs(dist3(contacts.shoulder, elbow) - BONE) < 1e-8);
      assert.ok(Math.abs(dist3(elbow, hand.wrist) - BONE) < 1e-8);
      if (previous) assert.ok(dist3(previous, hand.wrist) < 0.045, `${side}: wrist jump at ${u}`);
      previous = hand.wrist;
      if (u <= grip || u >= table) assert.ok(dist3(contacts.bottom, contacts.table) < 1e-8);
      else assert.ok(contacts.bottom[1] > contacts.table[1]);
      if (u >= grip && u <= table) assert.ok(dist3(LANDMARKS.grip(macroSkeleton(hand), 0.033), glass.o) < 1e-8);
      if (u >= mouth && u <= lower) assert.ok(dist3(contacts.rim, contacts.mouth) < 1e-8);
      if (frame === 0 || frame === 100) {
        const [wx, wy] = arm!.to, [ex, ey] = arm!.via!;
        assert.ok(wy > ey && Math.abs(wx - ex) / (wy - ey) < Math.tan(Math.PI / 15), `${side}: resting forearm must hang within 12 degrees of vertical`);
        assert.ok((wx - ex) * (side === 'right' ? 1 : -1) > 0, `${side}: resting elbow must trail the wrist`);
      }
    }
  }
});
