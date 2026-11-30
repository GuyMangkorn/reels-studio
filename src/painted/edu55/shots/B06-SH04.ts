import {paintFigureAt} from '../../kit/figure-at';
import type {Hand3DArm} from '../../kit/hand3d';
import {MID_ACTIONS, bodyFor, placeMidHand, type MidHand} from '../../kit/mid-hands';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, mixYCam} from '../../kit/ycam';
import {BANK, bankLanyard, lens} from '../cast55';
import {CROSS_LEG} from '../pee-dance';
import {BANK_BACK, HALL_PAL, bankT, dryPainter, paintHall, smooth} from '../set-hall';
import {SHOWER_START} from './B06-SH02';

// EDU-EP55-SHORT B06-SH04 (Boss batch H, W5.2; EDU-EP55-BOARD-R2): BANK "แม่! อย่าเปิดน้ำ!" and the 2 s hold, [1705, 1802), 97 f; the video
// ends here. Close-up: Bank frozen against the bathroom door (BANK-BACK, front, legs crossed below the frame: `CROSS_LEG`), palms pressed
// together in a `wai` at his chin (kit `MID_ACTIONS.wai`, five-finger three.js hands, rising over local 0..6), begging, eyes wide and wet;
// behind his head the shower streaks run and the steam spreads on the GLASS. One tiny tremble (local 70..76), legs press tighter at local
// 56 (shoulders drop 0.01 m). CAM-BATH-CLOSE pushes in, linear local 0..96 (hy 820 -> 630: face above y 1060 and the wai under the chin, fix F08). Never shown leaking. Direct-seekable. `shot(local)` returns
// `{paper, label, paint, hands3d}`: P1's index lays `hands3d` over the canvas with kit `Hands3D` (as EDU-EP54 `shots-index.tsx`).

export const FRAMES = 97;
// fix2: x 0.05 -> -0.08 and 0.04 -> -0.09 (follows BANK_BACK x -0.18; the shower glass shows at his left, screen right)
export const CAM_CLOSE_0 = lens(-0.08, 1.45, -1.75, 2, 0, 1000, 630);
export const CAM_CLOSE_1 = lens(-0.09, 1.45, -1.9, 1, 0, 1000, 630);
export const camAt = (local: number) => mixYCam(CAM_CLOSE_0, CAM_CLOSE_1, local / 96);
/** Shower clock continues from B06-SH02 (its streaks start at its local 62 = global 1678; this shot starts at global 1705). */
const SHOWER_T0 = (1705 - 1616 - SHOWER_START) / 30;
const W0 = MID_ACTIONS.wai as {r: MidHand; l: MidHand};
/** The kit wai wrist sits 0.16 m under the shoulder (a chest wai); Bank's begging wai is just under his chin: wrist raised to 0.035 m under it (fingertips below the chin line, mouth clear; fix F08). */
const WAI = {r: {...W0.r, w: [-0.13, -0.035, 0.24] as V3}, l: {...W0.l, w: [-0.13, -0.035, 0.24] as V3}};
/** Wrist path of the wai: from beside the hips (end of B06-SH02) up to the chin over local 0..6. */
const REST: V3 = [0.04, -0.5, -0.04];

/** fix2 (viewer check r1 A-M: "white forearms vanish into the shirt"): a form shade down the sleeves so the forearms crossing the white shirt read as
 *  round arms in front of it (kit `armShade`, as EDU-EP52 LF-TAXI). */
const SLEEVE_SHADE = {key: [-0.85, -0.5] as [number, number], shade: '#7c8594'};

export const handsAt = (local: number) => {
  const c = camAt(local), tr = local >= 70 && local <= 76 ? 0.0012 * Math.sin(local * 2.4) : 0, at: V3 = [BANK_BACK[0] + tr, 0, BANK_BACK[2]];
  // the crossed stance shifts the pelvis and the whole upper body sideways: read the painted shoulders (dry paint) and move the hands'
  // body frame with them, so the wai sits on the centre line of the painted chest
  const rise = -0.01 * smooth((local - 56) / 4), a0 = paintFigureAt(dryPainter(), c, BANK, {at, view: 'front', t: 0, shadow: false, fig: {knock: CROSS_LEG, rise}});
  const ref = camPoint(c, [at[0], 1.2, at[2]], 0.05), dx = a0 && ref ? ((a0.rShoulder[0] + a0.lShoulder[0]) / 2 - ref[0]) / camUnit(c, [at[0], 1.2, at[2]]) : 0;
  const bat: V3 = [at[0] + dx * Math.cos(c.yaw), 0, at[2] + dx * Math.sin(c.yaw)];
  const body = bodyFor(c, BANK, bat, 'front'), u = smooth(local / 6);
  const placed = (['r', 'l'] as const).map((k, j) => {
    const m = WAI[k], w = m.w!, ww: V3 = [REST[0] + (w[0] - REST[0]) * u, REST[1] + (w[1] - REST[1]) * u, REST[2] + (w[2] - REST[2]) * u];
    return placeMidHand(body, k === 'r' ? 'right' : 'left', {...m, w: ww}, 60500 + 700 + j * 240);
  });
  return {c, at, placed, rise};
};

export const shot = (local: number) => {
  const {c, at, placed, rise} = handsAt(local);
  const hands3d: {cam: typeof c; arms: Hand3DArm[]} = {cam: c, arms: placed.map((q) => ({hand: q.hand, elbow: q.E, handOnly: true}))};
  const talking = local >= 3 && local < 38;
  return {
    paper: HALL_PAL.wall,
    label: true,
    hands3d,
    paint: (p: Painter) => {
      const arm = (i: number) => { const q = placed[i], to = camPoint(c, q.hand.wrist, 0.05), via = camPoint(c, q.E, 0.05); return to && via ? {to, via, noHand: true, exact: true} : undefined; };
      return paintHall(p, {cam: c, state: {glass: 1, shower: {t: SHOWER_T0 + local / 30, fill: 1}}, bank: (q) => paintFigureAt(q, c, BANK, {at, view: 'front', face: 'terrified',
        faceState: {sweat: true, ...(talking ? {open: 0.35 + 0.35 * Math.abs(Math.sin(local * 0.9))} : {})}, t: bankT(local), seed: 60500, shadow: false,
        fig: {knock: CROSS_LEG, rArm: arm(0), lArm: arm(1), rise, armShade: SLEEVE_SHADE}, held: (r, an, u) => bankLanyard(r, an, u)})});
    },
  };
};
