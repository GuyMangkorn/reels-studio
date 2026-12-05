import {ell, washAt} from '../../kit/draw';
import {viewAtCam} from '../../kit/figure-at';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {RESEARCHER, VOLUNTEER, armRatio, figLog, lens} from '../cast62';
import {FACE_X, flatSteps, labGait, paintVolunteer, sledAt, walkArm} from '../cast-lab62';
import {LAB_PAL, paintLab} from '../set-lab';
import {bump, camLine, type Pic62} from '../shots62';

// EDU-EP62-SHORT B03-SH02 (Boss W5.2 batch L, 5 Dec 2026; EDU-EP62-BOARD-R4): "แค่เดินรอบสองรอบ", [617, 663), 46 f, round two.
// CAM-LAB-SIDE (0.60, 1.15, 2.60) -> (0.70, 1.15, 2.45) (board x 1.60 -> 1.70, BL-04), yaw -6, pitch 0, f 950, hy 840, ease in-out local 0-45. The sled has reset (x 0);
// VOLUNTEER walks from feet x -0.60 (footfalls local 10, 20: the RIGHT foot onto the sled at local 20), the sled starts at local 18 (ramp
// to 1.0 m/s over 12 f), he keeps walking on it (sled-frame steps 0.12 m, local 30, 40), face `tired` (bored). Foreground: the RESEARCHER's
// LEFT hand with the tally counter, near the lens at lower left and soft (out of focus: washes, no ink), her arm entering from the frame's
// left edge (her body off frame); thumb clicks the button at local 15 and 33 (first and second "รอบ"). The counter's window faces away.
export const FRAMES = 46;
const G0 = 617, SLED0 = 18, P = 10;
// BL-04: the boarded lens x 1.60 -> 1.70 frames the sled only (x 0 at screen x 84); the volunteer is off frame until local 15 and reaches
// the sled at the left edge. Trucked 1.0 m left (x 0.60 -> 0.70, all else as boarded): he walks in at x 217 and rides to x 735.
const CAM_A = lens(0.6, 1.15, 2.6, -6, 0, 950, 840), CAM_B = lens(0.7, 1.15, 2.45, -6, 0, 950, 840);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const STEPS = flatSteps([['l', 10, -0.15], ['r', 20, 0.14, true], ['l', 30, 0.26, true], ['r', 40, 0.38, true]], P, 0);
const START = {r: [-0.45, 0.15, 0] as V3, l: [-0.75, 0.15, 0] as V3};
export const CLICKS = [15, 33];

/** World point at picture (sx, sy) and depth d through a pitch-0 lens (the inverse of kit `camSpace` + `camToPicture`). */
const camInv = (c: YCam, sx: number, sy: number, d: number): V3 => {
  const r = ((sx - 540 - (c.cx ?? 0)) * d) / c.f, u = ((c.hy - sy) * d) / c.f, sn = Math.sin(c.yaw), co = Math.cos(c.yaw);
  return [c.x + r * co + d * sn, c.y + u, c.z + r * sn - d * co];
};
/** The counter hand: fixed in the world (it parallaxes with the truck), placed from the mid lens at x 255, y 1430, 0.62 m from the lens. */
const HAND: V3 = camInv(camAt(22), 255, 1430, 0.62);

/** Soft (out of focus) shape: three stacked washes with a wide bleed instead of a hard fill and ink. */
const soft = (p: Painter, s: number, col: string, pts: Pt[], op = 110) => { for (let k = 0; k < 3; k++) washAt(p, s + k, col, op, pts, 0.55, 0.15); };

const paintCounterHand = (p: Painter, c: YCam, local: number) => {
  const press = Math.max(...CLICKS.map((f) => bump(local, f + 0.5, 2.5))), q = camPoint(c, [HAND[0], HAND[1] - 0.004 * press, HAND[2]]), u = camUnit(c, HAND);
  if (!q) return null;
  const [x, y] = q, S = 64900;
  // sleeve (white coat) and wrist from the left edge, the forearm slightly rising toward the hand
  soft(p, S, '#f4f4f0', [[-40, y + 0.075 * u], [-40, y - 0.06 * u], [x - 0.07 * u, y - 0.045 * u], [x - 0.06 * u, y + 0.05 * u]], 120);
  soft(p, S + 5, RESEARCHER.head.skin, [[x - 0.09 * u, y + 0.035 * u], [x - 0.09 * u, y - 0.03 * u], [x - 0.04 * u, y - 0.035 * u], [x - 0.04 * u, y + 0.04 * u]], 120);
  // the counter body held in the fist (grey, its window on the far side), the button on top under the thumb
  soft(p, S + 10, '#aeb6bd', ell(x + 0.035 * u, y + 0.01 * u, 0.04 * u, 0.034 * u, 16), 130);
  soft(p, S + 15, '#d6dadd', ell(x + 0.03 * u, y - 0.03 * u + 0.006 * u * press, 0.012 * u, 0.008 * u, 12), 140);
  // fist, seen from the inside of her LEFT arm: the curled fingers toward the lens, knuckles to screen right
  soft(p, S + 20, RESEARCHER.head.skin, ell(x, y + 0.012 * u, 0.045 * u, 0.04 * u, 18), 140);
  for (let k = 0; k < 3; k++) washAt(p, S + 30 + k, '#c79a7a', 90, [[x + 0.005 * u, y - 0.005 * u + k * 0.017 * u], [x + 0.035 * u, y - 0.008 * u + k * 0.017 * u], [x + 0.035 * u, y - 0.0 * u + k * 0.017 * u], [x + 0.005 * u, y + 0.003 * u + k * 0.017 * u]], 0.4, 0.1);
  // thumb lying on top of the fist, its tip on the button (pressed down by 6 mm on a click)
  const ty = y - 0.03 * u + 0.006 * u * press;
  soft(p, S + 40, RESEARCHER.head.skin, ell(x + 0.008 * u, ty, 0.03 * u, 0.012 * u, 14), 150);
  // click accent: two short strokes beside the button for the 3 frames of a press (no text)
  if (press > 0.3) for (let k = 0; k < 2; k++) washAt(p, S + 50 + k, '#ffffff', 200, [[x + (0.06 + k * 0.012) * u, ty - (0.03 - k * 0.03) * u], [x + (0.085 + k * 0.012) * u, ty - (0.05 - k * 0.07) * u], [x + (0.09 + k * 0.012) * u, ty - (0.046 - k * 0.07) * u], [x + (0.065 + k * 0.012) * u, ty - (0.026 - k * 0.03) * u]], 0.1, 0.05);
  return {hand: [Math.round(x), Math.round(y)], fist: Math.round(0.09 * u), press: Math.round(press * 100)};
};

export const shot = (local: number): Pic62 => {
  const c = camAt(local), s = sledAt(local, SLED0), g = labGait(STEPS, START, local, s), lean = 0.07;
  return {
    paper: LAB_PAL.paper, label: true,
    paint: (p: Painter) => {
      paintLab(p, {cam: c, sled: s, figures: false, streaks: s > 0.02});
      const V = paintVolunteer(p, c, {gait: g, global: G0 + local, lean, face: 'tired', reachR: walkArm(g, 'r', lean), reachL: walkArm(g, 'l', lean), look: [0.4, 0]});
      const H = paintCounterHand(p, c, local), u = camUnit(c, [g.at[0], 1.0, g.at[2]]);
      const rel = (k: 'r' | 'l') => V.swing[k] < 0 ? Math.round((V.feet[k][0] - (V.feet[k][0] > s - 0.02 ? s : 0)) * 1000) : null;
      return {vol: {...figLog(V.anchors, u), arm: armRatio(V.anchors, u, VOLUNTEER)}, counter: H, sledMm: Math.round(s * 1000), atXmm: Math.round(g.at[0] * 1000),
        footMm: {r: rel('r'), l: rel('l')}, view: viewAtCam(c, {at: g.at, facing: FACE_X})};
    },
  };
};
