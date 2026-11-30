import type {Arm} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import {mixYCam} from '../../kit/ycam';
import {BANK, PEE_LEGS, bankLanyard, lens} from '../cast55';
import {BANK_IN, CAM_HALL_0, HALL_PAL, bankT, clamp01, easeOut, hallRim, lerpPt, paintHall, poseArmsAt, smooth} from '../set-hall';

// EDU-EP55-SHORT B05-SH01 (Boss batch H, W5.2; EDU-EP55-BOARD-R2): BANK "เข้าแล้ว! รอดแล้ว!", [1175, 1268), 93 f. From inside the dim hall
// the front door swings in (0 -> 90 deg, ease-out, local 0..24) and the gold shaft grows with it; Bank stands in the doorway (BANK-IN, front,
// knees pressed together: `new: knock-knees bounce` held), backlit; his arms rise from his sides (P01) to the V (P08, fists at about 2.1 m)
// over local 12..20 and pump again at local 54. CAM-HALL-DOOR creeps in, ease in-out local 0..92. Direct-seekable. Interface for P1's
// `shots55.ts` / `shots-index.tsx`: `shot(local)` returns `{paper, label, paint}`; `paint` returns the measured anchors.

export const FRAMES = 93;
export const CAM_HALL_1 = lens(-0.1, 1.25, -2.1, 177, 2, 950, 960);
export const camAt = (local: number) => mixYCam(CAM_HALL_0, CAM_HALL_1, smooth(local / 92));

export const shot = (local: number) => ({
  paper: HALL_PAL.wall,
  label: true,
  paint: (p: Painter) => {
    const c = camAt(local), door = easeOut(local / 24);
    // arms: P01 -> P08 over 12..20, a second pump (dip and punch) around 54
    const up = smooth((local - 12) / 8) - 0.22 * Math.sin(Math.PI * clamp01((local - 48) / 12));
    const A = poseArmsAt(c, BANK_IN, 'P01'), B = poseArmsAt(c, BANK_IN, 'P08');
    const mixArm = (a?: Arm, b?: Arm): Arm | undefined => (a && b ? {...b, to: lerpPt(a.to, b.to, up), via: a.via && b.via ? lerpPt(a.via, b.via, up) : up > 0.5 ? b.via : a.via} : b);
    const talking = local >= 12 && local < 88;
    return paintHall(p, {cam: c, state: {door, leafDeg: 98, bankShadow: true}, bank: (q) => {
      const a = paintFigureAt(q, c, BANK, {at: BANK_IN, view: 'front', pose: 'P08', face: talking ? 'laugh' : local < 12 ? 'surprised' : 'happy', faceState: {sweat: true}, t: bankT(local),
        seed: 60500, shadow: {color: '#5a4a32', op: 70}, tint: {to: '#5a4636', u: 0.22},
        fig: {...PEE_LEGS, rArm: mixArm(A.r, B.r), lArm: mixArm(A.l, B.l)}, held: (r, an, u) => bankLanyard(r, an, u)});
      if (a) hallRim(q, a);
      return a;
    }});
  },
});
