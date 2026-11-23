import {hardFill} from '../kit/draw';
import {macroHand, type HandMacro} from '../kit/hands';
import {elbowIK, toneFromSkin} from '../kit/hand-place';
import {mixColor, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {wp as camPolyClip} from '../kit/world';
import {DM} from './dm1';
import {chips, nearDressingEnd, nearShade, STING_SHOULDER, stingLayer} from './looks4';
import {CREW3D} from './village-cast';
import {lin, mix2} from './village35';

// EDU-EP35-SHORT B03-SH03 / B03-SH04 shared world (Boss W5.2, 2026-11-22): the ground dressing of Seba's chiselling spot (LF-SC, LF-SC-STING and
// LF-SC-END in one world, so the moving camera of B03-SH03 and the held end camera of B03-SH04 see the same sand), the scorpion's path and the
// RIGHT hand's plant and snap (the LF-SC-STING skeleton, raised off the sand while it comes down and goes up).

/** Sand around Seba's spot: the darker near strips (UT12a), the chips of his chiselling, the darker near dressing of the end camera. */
export const paintSpotGround = (p: Painter, c: YCam, close = 1) => {
  const ground = close < 1 ? p.layer(close, 0) : p;
  if (close > 0) nearShade(ground, c);
  const f = (sd: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(ground, sd, col, q); };
  if (close > 0) f(36392, mixColor(DM.ground, '#7d6c58', 0.12), [[-2.6, 0.002, 0.8], [-1.4, 0.002, 0.88], [-1.4, 0.002, 1.3], [-2.6, 0.002, 1.3]]);
  chips(p, c, 36300, -1.9, 0.6, 24, 0.36);
  chips(p, c, 36340, -1.75, 0.66, 10, 0.3, 0.45);
  chips(p, c, 36360, -1.95, 0.84, 18, 0.5, 0.5);
  chips(p, c, 36380, -1.98, 0.93, 12, 0.36, 0.75);
  chips(p, c, 36470, -2.0, 0.5, 18, 0.6);
};
export const paintSpotNear = (p: Painter, c: YCam) => nearDressingEnd(p, c);

export const SCORP_LEN = 0.13;
const STING = stingLayer();
/** One approach along the chip strip, a held strike mark, and a rightward exit. */
const ENTRY: [number, number] = [-1.45, 0.99];
const EXIT: [number, number] = [-1.15, 0.62];
export const scorpionAt = (f: number): {at: [number, number]; heading: number; walk: number; strike: number; tailLift: number} | null => {
  if (f < 524 || f >= 604) return null;
  const mark = STING.scAt;
  const heading = -150 * Math.PI / 180;
  // Remove the six paused frames from the distance and walk-cycle clocks.
  const approach = lin(f - Math.min(6, Math.max(0, f - 538)), 524, 555);
  const leave = lin(f, 586, 604);
  const strike = lin(f, 576, 579) * (1 - lin(f, 580, 586));
  const exitHeading = Math.atan2(EXIT[1] - mark[1], EXIT[0] - mark[0]);
  return {
    at: f < 586 ? mix2(ENTRY, mark, approach) : mix2(mark, EXIT, leave),
    heading: heading + (exitHeading - heading) * lin(f, 586, 591),
    walk: 9 * (approach * Math.hypot(mark[0] - ENTRY[0], mark[1] - ENTRY[1]) + leave * Math.hypot(EXIT[0] - mark[0], EXIT[1] - mark[1])),
    strike,
    tailLift: 0.08 * (lin(f, 536, 538) - lin(f, 544, 546)),
  };
};
export const STRIKE_TIP_SC = STING.tip;

/** Seba's RIGHT hand at scene frame f (null = off: above the frame or not yet down): the LF-SC-STING `macroHand('flat')` raised `lift` m off the
 *  sand and drawn in from his shoulder; plants f567–573, flat to f580, snaps up and out of the frame top-left f580–583. */
export const sebaHand = (f: number): {hand: HandMacro; elbow: V3} | null => {
  if (f < 567 || f >= 583) return null;
  const down = lin(f, 567, 573), up = lin(f, 580, 583);
  const lift = 0.3 * (1 - down) ** 2 + 0.55 * up * up;
  const at = mix2(mix2([-2.07, 0.55], [-2.02, 0.66], down), [-2.1, 0.5], up);
  const hand = macroHand('flat', {side: 1, base: 36600, size: 1.15, unit: 0.01, plane: lift, at, yaw: 120,
    tone: {...toneFromSkin(CREW3D.W5.head.skin), shade: mixColor(CREW3D.W5.head.skin, '#000000', 0.18)}, shadowDir: [0.35, -1, -0.25]});
  return {hand, elbow: elbowIK(STING_SHOULDER, hand.wrist, [0.25, 0.4, 1])};
};
