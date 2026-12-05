import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {ell, washAt} from '../../kit/draw';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, paintFlipFlopFoot, paintMild} from '../cast62';
import {CAM_MALL_SIDE, MALL_MILD} from '../look';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeOut, mixV, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH01 (Boss W5.2 M1, 4 Dec 2026; EDU-EP62-BOARD-R3): frame 0, the red flip-flop slaps onto the dead step and the body
// pitches forward. [0, 33), label off. CAM-MALL-SIDE (TH-MALL-C) pushed in a little, ease-out local 0-32 (f 1550 -> 1600, x -2.30 -> -2.22).
// Mild = the LF-MALL r3 look frame (P39 side, near profile facing screen left): RIGHT (far) hand travels from (0.42, 0.90, -0.62) to the
// RIGHT rail top at z -0.58 by local 24 and grips (fist) to the end; LEFT (near) arm swung back at shoulder height (pulled in from the look frame's
// 1.28 x arm to 1.1 x, the kit hang's value in this metric: AN04); hero flip-flop + contact
// shadow under the RIGHT foot; the near LEFT handrail painted over her (`deferNearRail`).
export const FRAMES = 33;
const CAM_END: YCam = {...lens(-2.22, 1.45, -0.12, 91, -13, 1600, 1040), cx: 60};
export const camAt = (local: number): YCam => camLine(CAM_MALL_SIDE, CAM_END, local, 0, FRAMES - 1, easeOut);
const R0: V3 = MALL_MILD.rail, R1: V3 = railGrip(-0.58);

export const shot = (local: number): Pic62 => {
  const c = camAt(local), reach = seg(local, 0, 24), grip = local >= 24;
  const hand = mixV(R0, R1, reach);
  return {
    paper: MALL_PAL.paper, label: false, signs: signWords(c, ['rail', 'stand']),
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, deferNearRail: true});
      const {at, heel} = MALL_MILD, rp = camPoint(c, hand)!, g = camPoint(c, at)!, u = camUnit(c, at);
      const a = paintMild(p, c, {global: local, at, facing: [0, -1], pose: 'P39', face: 'surprised',
        fig: {rArm: {to: rp, exact: true, ...(grip ? {fist: mittenThumbSide('right', 'back')} : {open: mittenThumbSide('right', 'back')})},
          lArm: {to: [g[0] + 0.2 * u, g[1] - 1.2 * u], via: [g[0] + 0.0 * u, g[1] - 1.05 * u], exact: true, open: mittenThumbSide('left', 'back')}},
        bagSwing: 0.08});
      // contact shadow under the hero foot on the step (AN10), then the foot over the card's RIGHT shoe
      const hp = camPoint(c, [heel[0], 0, heel[2] - 0.14])!, uh = camUnit(c, heel);
      washAt(p, 62590, '#3b3226', 60, ell(hp[0], hp[1] + 0.01 * uh, 0.2 * uh, 0.045 * uh, 18), 0.2, 0.2);
      const f = paintFlipFlopFoot(p, c, heel, [0, -1], 62600);
      m.nearRail?.();
      return {mild: figLog(a, u), toe: f.toe?.map(Math.round), heel: f.heel?.map(Math.round), railTarget: rp.map(Math.round)};
    },
  };
};
