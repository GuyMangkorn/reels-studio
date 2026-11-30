import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK, bankLanyard, lens} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BAG_FLOOR, PORCH_PAL_GLINT, facingDeg, frameOf, paintBagAt} from '../set-porch';
import {camLine, headT, mix, seg, type Pic55} from '../shots55';
import {NEAR, arcAt, paintFigureRing, paintLookOut} from '../street55';

// EDU-EP55-SHORT B04-SH03 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): "บางคน ได้ยินเสียงน้ำไหลก็ปวด", [1082, 1175), 93 f. CAM-OTS-STREET over
// Bank's shoulder toward the street, ease in-out local 0..92. Bank stepped back to BANK-STEP (0.30, 0, 0.95), body facing (-0.6, 0, 0.8)
// toward the street (back three-quarter), knock-knees bouncing (`Knock.back`), the wrong key's ring in his RIGHT fist at 1.0 m, LEFT arm
// hangs. Head leads over his LEFT shoulder local 30..38 and the body follows 36..45 to near profile toward screen left, toward the hose
// (`facingAt`, F14), held; turns back toward the door local 81..92 on planted feet. Lanyard only when he faces within 70 deg of the lens. Across the street the UNCLE waters his pots (`street55.ts`): the arc flickers every 4 f.
// Head seed S + 4 (rig head, seed + 1: no blink in this shot).
// Fix 2 (viewer check draft r1): the uncle 12.5 m across the street was a few pixels; the hose man is now the next-door NEIGHBOUR (`NEAR`,
// `street55.ts`) about 3 m from the lens, screen left, 1/4 frame tall, with a bright arc into the pots. Lens CAM0/1 moved right of Bank and
// level so Bank stands screen right (head clear of the neighbour) and the neighbour above the caption band. Bank at BANK_STEP (0.45, 0, 1.0).
// The body turns once (local 36..41, quicker) to near profile glaring screen left at him and HOLDS to the cut (the turn back 81..92 is gone:
// it read as a flat card). `sideShade` 0.1 (kit opt-in) keeps the white shirt's turned side from reading as a grey vest panel.
export const FRAMES = 93;
const G0 = 1082, S = 57300;
const BOUNCE = peeBounce();
const CAM0 = lens(0.70, 1.36, 0.02, 180, 0, 1000, 640), CAM1 = lens(0.68, 1.36, 0.08, 179, 0, 1020, 640);
export const camAt = (local: number): YCam => camLine(CAM0, CAM1, local, 0, FRAMES - 1);
export const BANK_STEP: V3 = [0.45, 0, 1.0];
/** World facing (deg from -z toward +x). -143 = back three-quarter toward the street. Fix pass 1 (F14: the head turn alone read as the same
 *  back of head): the body turns on its planted feet over local 36..45 to 120, near profile toward screen left (ear, cheek and nose tip show
 *  on the left of the head), holds, and turns back toward the door (-40) over local 81..92, the short way through screen left. */
export const facingAt = (local: number) => mix(200, 110, seg(local, 36, 41));
/** Bearing from BANK_STEP to the lens, same convention: the lanyard card on his chest shows when he faces within 70 deg of it. */
const TO_LENS = 19;
const fromLens = (deg: number) => Math.abs(((deg - TO_LENS + 540) % 360) - 180);

export const shot = (local: number): Pic55 => {
  const c = camAt(local), b = BOUNCE((G0 + local) / 30, {} as never).body!, facing = facingDeg(facingAt(local)), {right, fwd} = frameOf(facing);
  const look = seg(local, 30, 36) * (1 - seg(local, 38, 42));
  const fist: V3 = add3(BANK_STEP, add3(add3(scale3(right, 0.16), scale3(fwd, 0.1)), [0, 1.0, 0]));
  const rTo = camPoint(c, fist, 0.05);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    log: {facing: +facingAt(local).toFixed(1), bankFeet: camPoint(c, BANK_STEP, 0.05), bankTop: camPoint(c, [BANK_STEP[0], 1.72, BANK_STEP[2]], 0.05), arcTop: camPoint(c, arcAt(0.42, NEAR), 0.05), neighbourTop: camPoint(c, [NEAR.at[0], 1.45, NEAR.at[2]], 0.05), neighbourFeet: camPoint(c, NEAR.at, 0.05), fist: rTo},
    paint: (p: Painter) => {
      paintLookOut(p, {cam: c, pal: PORCH_PAL_GLINT, neighbour: local});
      paintBagAt(p, c, BAG_FLOOR, -1.35, S + 850);
      // the ring is behind his body when the fist is farther from the lens than he is: paint it first, so it never lands on his back
      const ringAt: V3 = add3(fist, [0, -0.03, 0]), behind = Math.hypot(fist[0] - c.x, fist[2] - c.z) > Math.hypot(BANK_STEP[0] - c.x, BANK_STEP[2] - c.z);
      if (behind) paintFigureRing(p, c, ringAt, local, S + 600, 0.6);
      const a = paintFigureAt(p, c, BANK, {at: BANK_STEP, facing, pose: 'P01', face: 'angry', faceState: {sweat: true, look: [-0.6, 0.1]},
        t: headT(G0 + local), seed: S + 4, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: {...b.knock!, back: true}, headYaw: -0.7 * look, sideShade: 0.1,
          ...(rTo ? {rArm: {to: rTo, exact: true, fist: mittenThumbSide('right', 'back')}} : {})},
        held: (q, an, uu) => {
          // the lanyard card hangs on his chest: drawn only once he has turned back toward the lens
          if (fromLens(facingAt(local)) < 70) bankLanyard(q, an, uu);
        }});
      if (!behind) paintFigureRing(p, c, ringAt, local, S + 600, 0.6);
      return {bank: a};
    },
  };
};
