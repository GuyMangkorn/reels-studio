import {shoulderPoint} from '../../kit/cast';
import {armBones} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {ExpressionId} from '../../kit/expressions';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {MILD, figLog, lens, paintMild} from '../cast62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, mix, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH02 (Boss W5.2 M1, 4 Dec 2026; EDU-EP62-BOARD-R3): "แต่ทำไมขาวูบ?", [33, 77), 44 f, label off. CAM-PROFILE from the
// atrium side (x 1.55 -> 1.45, yaw -90 -> -84, f 650), ease in-out local 0-43. MILD-LURCH: P39 side facing screen right, lean 0.55 -> 0.40
// (half-recovers); RIGHT (near: the lens is on her right) fist on the RIGHT rail at z -0.35 throughout; LEFT (far) arm two shoulder-centred
// windmill circles local 0-15 and 15-30, then out back for balance by local 34; face scared -> surprised at local 20 ("วูบ"). The near glass
// balustrade and rail are painted after her (`deferNear: 'all'`): her legs read through the glass, the rail covers the lower half of the fist.
export const FRAMES = 44;
const G0 = 33;
// BOARD-R4 M1-02: hy 960 -> 925 (a 35 px lens shift up, no perspective change), so the chin clears y 1060
const CAM_A = lens(1.55, 1.25, -0.1, -90, 0, 650, 925), CAM_B = lens(1.45, 1.25, -0.12, -84, 0, 650, 925);
export const camAt = (local: number): YCam => camLine(CAM_A, CAM_B, local, 0, FRAMES - 1);
const AT: V3 = [0.22, 0, -0.06], GRIP: V3 = railGrip(-0.35, 1, 0.065);
const [B1, B2] = armBones(MILD);

/** LEFT hand angle about the shoulder (0 = hanging, + = forward/up): two forward circles, then swung back and down for balance. */
const windmill = (local: number) => local < 30 ? (2 * Math.PI * local) / 15 : mix(0, -1.15, seg(local, 30, 34));

export const shot = (local: number): Pic62 => {
  const c = camAt(local), lean = mix(0.55, 0.4, seg(local, 0, 43));
  const face: ExpressionId = local < 20 ? 'scared' : 'surprised';
  return {
    paper: MALL_PAL.paper, label: false, signs: signWords(c),
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, deferNear: 'all'});
      const g = camPoint(c, AT)!, u = camUnit(c, AT), rp = camPoint(c, GRIP)!;
      const sl = shoulderPoint(MILD, g, u, {view: 'right', run: 0.3, lean}, 'l'), th = windmill(local), L = 0.93 * (B1 + B2) * u;
      const lh: Pt = [sl[0] + L * Math.sin(th), sl[1] + L * Math.cos(th)];
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: [0, -1], pose: 'P39', face,
        fig: {lean, rArm: {to: rp, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: lh, exact: true, open: mittenThumbSide('left', 'back')}},
        bagSwing: -0.05 * Math.sin(th)});
      m.nearRail?.();
      return {mild: figLog(a, u), grip: rp.map(Math.round), windmill: Math.round((th * 180) / Math.PI)};
    },
  };
};
