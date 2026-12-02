// EDU-EP56-LONG C05-S03-SH02 [12508, 12544), SET03-C, Z5, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH02.md).
// Boss G11 (30 Nov 2026). L093 "ไดโนเสาร์!": SET03-C looks back (yaw 180) at the bubble's front over the whale's skull (A3
// `paintSkullFore`, the near layer); Jo at the glass facing the lens; f1-6 his LEFT arm swings up and points down-right at the skull
// (kit P05 base with the arm aimed; the sheet's P14 point-at-the-lens reads as a hand on the chest at this size, G08's finding, and the
// skull is screen right), surprised from f4, mouth moving f4-30. Dolly z -1.60 -> -1.40.
// Also exports the G11 SET03-C plate (`slopeC`, `J_C3`, `talkOf`) for SH06 and SH09.
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {logDisc, paintBubbleBack, paintBubbleFront} from '../bubble';
import {shoulder56} from '../cast56';
import {paintPosed56} from '../poses56';
import {paintSkullFore, paintSlope, SET03_C} from '../set-slope';
import {paintWater} from '../column';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {add3, JO5, JO5_LAMP, LAMP3, LOOK5, O3, particles3, r2, Z5} from './C05-S03-SH03';

/** Jo's mark seen from SET03-C: on the floor disc toward the front glass of this view (-z), a little to his right of centre (screen left)
 *  so the skull in the lower right does not cover him. */
export const J_C3: V3 = add3(O3, [0.25, -0.85, -0.5]);
/** Mouth open amount for a line spoken over [a, b] (shot-local frames). */
export const talkOf = (local: number, a: number, b: number) => (local >= a && local <= b ? 0.25 + 0.35 * Math.abs(Math.sin((local / 30) * 9)) : 0);

/** SET03-C plate: water, the slope behind (A3: from yaw 180 the skeleton lies under the frame), particles, the bubble with Jo (`inside`), then
 *  the skull as the near layer. */
export const slopeC = (p: Painter, c: YCam, t: number, log: (o: object) => void, inside: (p: Painter) => void) => {
  paintWater(p, Z5);
  paintSlope(p, c, LAMP3, 57500, {t});
  particles3(p, c, t, [[-6, -3, -1], [6, 6, 10]], 160);
  logDisc(log, paintBubbleBack(p, c, LOOK5));
  inside(p);
  paintBubbleFront(p, c, LOOK5);
  paintSkullFore(p, c);
};

const N = 36;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET03_C, z: mix(-1.6, -1.4, easeIO(local / (N - 1)))};
  const k = seg(local, 1, 6, easeIO), face = local < 4 ? 'neutral' : 'surprised';
  // LEFT arm (screen right in the front view) swings up from the hang (90 deg, straight down) to point down-right at the skull's eye hollow
  // (18 deg below level): upper arm 0.282 m + forearm 0.241 m on the drawn shoulder; elbow 4 deg under the line, finger out
  const sh = shoulder56(c, JO5, J_C3, 'l'), u = camUnit(c, J_C3), a = (mix(90, 18, k) * Math.PI) / 180, ae = a + (4 * Math.PI) / 180;
  const via: Pt = [sh[0] + Math.cos(ae) * 0.282 * u, sh[1] + Math.sin(ae) * 0.282 * u], to: Pt = [via[0] + Math.cos(a) * 0.235 * u, via[1] + Math.sin(a) * 0.235 * u];
  const ratio = Math.hypot(to[0] - sh[0], to[1] - sh[1]) / (0.523 * u);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    slopeC(p, c, t, log, (q) => {
      paintPosed56(q, {c, def: JO5, at: J_C3}, {pose: 'P05', view: 'front', fig: {lArm: {to, via, finger: k > 0.5}}, faceState: {mouth: 'talk', open: talkOf(local, 4, 30), look: [0.35, 0.2]}, arms: {}, marks: {}},
        {face, S: 57600, t, ...JO5_LAMP}, log);
    });
    return {...L, camZ: r2(c.z), k: r2(k), lArm: {sh: sh.map(Math.round), via: via.map(Math.round), to: to.map(Math.round), ratio: r2(ratio)}};
  }};
};
