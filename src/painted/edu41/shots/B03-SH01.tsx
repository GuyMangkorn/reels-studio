import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {mixColor, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {Item} from '../../kit/world';
import {camUnit} from '../../kit/ycam';
import {heatShimmer, heatWobble} from '../bus41';
import {anchorsOf, mitten, rec} from '../looks';
import {cup2d, PAO_BONE, paoShoulder} from '../pao41';
import {C, PAO, PAO_AT, W, paintStop, sunShadow} from '../set';
import {camMove, easeInOut, easeOut, lerp, shot41, span, type CamLine} from '../shot41';
import {washAt} from '../wash';

// B03-SH01 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): the bus appears. STOP ROAD, slow push down the road. PAO at P-A in back view facing
// -x (view cues on), a cropped shape at frame right, RIGHT hand holding the cup in front of him (hidden by his body), LEFT arm hanging
// (AN14). The ground runs to the horizon with the road's centre dashes. The bus (SP41-4 far state: a side three-quarter sprite at the
// projected place of front x -62 -> -58, cream with a blue belt) fades out of the heat haze over local 4-12 (visible at local 6, before
// "รถโรงเรียน"), wobbling ±2 px; heat shimmer on the far road. Head lifts local 22-30.
const ID = 'B03-SH01';
const A: CamLine = [3.2, 1.45, 0.15, -91.2, 2200, 700], B: CamLine = [2.9, 1.45, 0.15, -91.2, 2200, 700];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, f / 47), lift = easeInOut(span(f, 22, 30)), seen = easeOut(span(f, 4, 12));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    const at: V3 = PAO_AT, u = camUnit(cc, [at[0], 1.1, at[2]]);
    sunShadow(q, cc, 4180, at, 1.55);
    // Facing -x: forward -x, his right -z.
    const P = (fw: number, right: number, y: number): V3 => [at[0] - fw, y, at[2] - right];
    // The cup first, so only what passes his silhouette shows; the arm reaches forward behind the torso.
    cup2d(q, 4400, W(cc, P(0.18, 0.04, 0.96)), u, 0.85, {});
    const sh = paoShoulder((fw, r, y) => P(fw, -r, y), 'r'), wr = P(0.15, 0.07, 1.04), el = elbowIK(sh, wr, [0.2, -1, -0.4], PAO_BONE, PAO_BONE);
    const base = {at, facing: [-1, 0] as [number, number], pose: 'P01' as const, face: 'neutral' as const, t: 0, seed: 4101}, a0 = anchorsOf(cc, PAO, base);
    if (!a0) return;
    const a = paintFigureAt(q, cc, PAO, {...base, fig: {lArm: {to: a0.lHand, exact: true, noHand: true}, headPitch: -0.05 * lift, nod: [0, -0.025 * lift], rArm: {to: W(cc, wr), via: W(cc, el), exact: true, noHand: true}}});
    if (!a) return;
    mitten(q, 4500, [a.lHand[0] + (a.lUpper[0] - a.lHand[0]) * 0.09, a.lHand[1] + (a.lUpper[1] - a.lHand[1]) * 0.09], [a.lHand[0] - a.lUpper[0], a.lHand[1] - a.lUpper[1]], u, mittenThumbSide('left', 'palm'), {merged: true});
    const d = (x: V3, y: V3) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
    rec(ID, {[`f${f} pao head x`]: Math.round(a.head[0]), [`f${f} pao head top y`]: Math.round(a.headTop), [`f${f} pao chin y`]: Math.round(a.chin), [`f${f} view`]: (a as unknown as {view?: string}).view ?? '', [`f${f} R arm / bone`]: +(Math.max(d(sh, el), d(el, wr)) / PAO_BONE).toFixed(2)});
  }}];
  paintStop(p, c, {noYai: true, extra: items, road: (q) => {
    const hz = c.hy, front = lerp(-62, -58, f / 47);
    // The ground to the horizon (the set's road and pavement end short of it in this long lens), then the road and its dashes.
    hardFill(q, 4520, '#d8c8a0', [[-20, hz + 2], [1100, hz + 2], [1100, 1940], [-20, 1940]]);
    const qd = (x0: number, x1: number, z0: number, z1: number, y: number): Pt[] => [W(c, [x0, y, z0]), W(c, [x1, y, z0]), W(c, [x1, y, z1]), W(c, [x0, y, z1])];
    // W5.4 F-45: the road and its centre line run to x +1, past the frame's bottom edge (it ended in a hard line mid-frame at x -4).
    hardFill(q, 4521, C.asphalt, qd(-600, 1, 0, 9, -0.15));
    for (let i = 0; i < 12; i++) hardFill(q, 4522 + i, '#e9e4d6', qd(-14 - i * 7, -10 - i * 7, 3.42, 3.58, -0.149));
    for (const [i, x] of [-7, 0].entries()) hardFill(q, 4534 + i, '#e9e4d6', qd(x - 4, x, 3.42, 3.58, -0.149));
    // SP41-4 far state: side three-quarter minibus, nose toward the lens and screen right, at the projected place and height.
    if (f >= 4) {
      const [wx, wy] = heatWobble(f), base = W(c, [front, 0, 1.45]), h = base[1] - W(c, [front, 2.55, 1.45])[1];
      const x = base[0] + wx, y = base[1] + wy, at = (dx: number, dy: number): Pt => [x + dx * h, y - dy * h];
      const box = (seed: number, col: string, x0: number, x1: number, y0: number, y1: number, tilt = 0) => hardFill(q, seed, col, [at(x0, y0 + tilt), at(x1, y0), at(x1, y1), at(x0, y1 - tilt)]);
      for (const [i, wxk] of [-0.78, -0.12, 0.34].entries()) hardFill(q, 4540 + i, '#26282b', ell(...at(wxk, 0.13), h * 0.13, h * 0.13, 12));
      box(4545, mixColor(C.busCream, '#8a8070', 0.18), -1.0, -0.05, 0.14, 0.98, 0.04); // side
      box(4546, C.busCream, -0.05, 0.55, 0.14, 0.98); // front
      box(4547, C.busBlue, -1.0, -0.05, 0.4, 0.52, 0.015); box(4548, C.busBlue, -0.05, 0.55, 0.4, 0.5);
      for (let i = 0; i < 3; i++) box(4549 + i, '#36485a', -0.93 + i * 0.29, -0.71 + i * 0.29, 0.57, 0.82);
      box(4552, '#36485a', 0.02, 0.48, 0.55, 0.84);
      for (const [i, hx] of [0.07, 0.43].entries()) hardFill(q, 4553 + i, '#fff6d8', ell(...at(hx, 0.26), h * 0.045, h * 0.045, 8));
      inkLine(q, 4556, [at(-1.0, 0.18), at(-0.05, 0.14), at(0.55, 0.14), at(0.55, 0.98), at(-0.05, 0.98), at(-1.0, 0.94)], {weight: 1.6, color: '#3a3c40'});
      inkLine(q, 4557, [at(-0.05, 0.14), at(-0.05, 0.98)], {closed: false, weight: 1.2, color: '#3a3c40'});
      if (seen < 1) washAt(q, 4560, C.haze, 0.9 * (1 - seen), ell(...at(-0.22, 0.52), h * 1.1, h * 0.75, 20), 0.15, 0.2);
      rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(x - h)}..${Math.round(x + 0.55 * h)}`, [`f${f} bus y0..y1`]: `${Math.round(y - 0.98 * h)}..${Math.round(y)}`, [`f${f} bus fade`]: +seen.toFixed(2)});
    }
    heatShimmer(q, 7300, f, {x0: 240, x1: 800, y0: c.hy - 12, y1: c.hy + 70}, 0.7);
  }});
});
