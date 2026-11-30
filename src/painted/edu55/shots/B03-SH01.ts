import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {elbowIK} from '../../kit/hand-place';
import type {Painter} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, mixYCam, type YCam} from '../../kit/ycam';
import {BANK, bankLanyard, lens} from '../cast55';
import {BANK_DOOR, PORCH_PAL_GLINT} from '../set-porch';
import {easeIn, headT, type Pic55} from '../shots55';
import {fistKeyVec, paintFigureRing, paintLookOut} from '../street55';

// EDU-EP55-SHORT B03-SH01 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): "เชื่อกันว่าสมองจำได้", [644, 694), 50 f. CAM-DOOR push from the door's
// view (VD55-05; the lens is in the leaf, so the set is `paintLookOut`, the street side, and the leaf is not painted): 70 % of the travel
// eased in over local 0..43, the last 30 % accelerating over 44..49 (VD55-08), f 1000 -> 1300, hy 860, near 0.05. Bank at BANK-DOOR facing
// -z (`front`), terrified, eyes on the lens; a 0.01 m bounce every 8 f; RIGHT fist on the key in the lock (out of frame by the end), LEFT
// arm hangs. Head seed S + 1 (the rig head, seed + 1: no blink in this shot).
export const FRAMES = 50;
const G0 = 644, S = 56900;
const CAM0 = lens(0.22, 1.48, -0.70, 180, 0, 1000, 860), CAM1 = lens(0.22, 1.48, 0.12, 180, 0, 1300, 860);
/** Push progress: 0.7 eased in by local 43, then +0.3 accelerating to local 49 (velocity continuous at 43). */
export const pushU = (local: number) => {
  if (local <= 43) return 0.7 * easeIn(local / 43);
  const d = Math.min(6, local - 43), v = (0.7 * 2) / 43;
  return Math.min(1, 0.7 + v * d + ((0.3 - v * 6) / 36) * d * d);
};
export const camAt = (local: number): YCam => mixYCam(CAM0, CAM1, pushU(local));
const TIP: V3 = [0.38, 1.05, 0.017], FIST: V3 = [0.384, 1.054, 0.077];

export const shot = (local: number): Pic55 => {
  const c = camAt(local), bob = 0.01 * Math.abs(Math.sin(Math.PI * 3.75 * (G0 + local) / 30));
  const at: V3 = [BANK_DOOR[0], -bob, BANK_DOOR[2]];
  const sh: V3 = [at[0] + 0.18, 1.4 - bob, at[2]], [ub, lb] = armBones(BANK), elbow = elbowIK(sh, FIST, [0.12, -1, 0.6], ub, lb);
  const rTo = camPoint(c, FIST, 0.05), rVia = camPoint(c, elbow, 0.05);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    vec: fistKeyVec(c, FIST, TIP, 0.9),
    log: {u: +pushU(local).toFixed(3), cam: [+c.z.toFixed(3), +c.f.toFixed(0)], eyeLine: camPoint(c, [at[0], 1.48 - bob, at[2]], 0.05), fist: rTo},
    paint: (p: Painter) => {
      paintLookOut(p, {cam: c, pal: PORCH_PAL_GLINT, portal: false});
      const a = paintFigureAt(p, c, BANK, {at, view: 'front', pose: 'P01', face: 'terrified',
        faceState: {sweat: true, eyes: 'wide', brow: 'up', look: [0, 0]},
        t: headT(G0 + local), seed: S + 1, pitchCue: false, shadow: {op: 70},
        fig: {rise: 0.02, ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      if (rTo) paintFigureRing(p, c, add3(FIST, [0.004, -0.03, 0.006]), local, S + 600);
      return {bank: a};
    },
  };
};
