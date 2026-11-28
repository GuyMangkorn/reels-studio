import {shoulderHeight} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import type {Item} from '../../kit/world';
import {camUnit} from '../../kit/ycam';
import {PAO_BONE} from '../pao41';
import {paintMinibus} from '../bus41';
import {crushedCup, mitten, rec} from '../looks';
import {C, PAO, W, paintStop, sunShadow} from '../set';
import {camMove, easeInOut, lerp, shot41, span, type CamLine} from '../shot41';

// B06-SH02 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "แล้วกุมหัวขึ้นรถ". STOP DOOR wide, slow truck. The stopped bus (SP41-4, front +9.40,
// door open, sticker Ø 0.16 on the folded front leaf). PAO `step-up` (POSES41), back three-quarter (facing +z through `facing`, view cues on):
// from the pavement at (8.45, 0, -0.15) to the top step at (8.62, 0.30, 0.70); R foot onto the lower tread local 6 (contact 8), L foot up to
// the top step local 18 (contact 22), R foot joins local 30 (kit walk phase with the stride easing out; the body rises 0.30 m over 18-22).
// LEFT palm on the forehead (elbow out to screen left, hand behind his head), RIGHT fist with the 2D crushed cup down by his hip.
const ID = 'B06-SH02';
const A: CamLine = [9.9, 1.45, -2.6, -155.0, 1100, 760], B: CamLine = [9.75, 1.45, -2.45, -156.3, 1100, 760];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 36)), m = easeInOut(span(f, 0, 30)), y = 0.3 * easeInOut(span(f, 18, 22));
  const at: V3 = [lerp(8.45, 8.62, m), y, lerp(-0.15, 0.7, m)], walk = f < 6 ? 0 : span(f, 6, 30), stride = f < 6 ? 0 : 0.7 * (1 - span(f, 24, 32));
  const items: Item[] = [{at, draw: (q, cc) => {
    const u = camUnit(cc, [at[0], at[1] + 1.0, at[2]]);
    // His left is +x (facing +z); forehead and elbow points on his own frame, the fist by the right hip.
    // W5.4 F-41: the LEFT wrist at the side of his head just outside the hair (his left, screen left), the mitten laid over the side-top of
    // the head with the fingers toward the crown (back of the hand to the lens), elbow out to screen left: two-bone IK from his shoulder.
    const lWw: V3 = [at[0] + 0.15, at[1] + 1.4, at[2] - 0.01], lSh: V3 = [at[0] + 0.17, at[1] + shoulderHeight(PAO), at[2]];
    const lEw = elbowIK(lSh, lWw, [1, -0.35, -0.15], PAO_BONE, PAO_BONE), lW = W(cc, lWw), lE = W(cc, lEw), crown = W(cc, [at[0] + 0.01, at[1] + 1.56, at[2] - 0.02]);
    const rW = W(cc, [at[0] - 0.2, at[1] + 0.8, at[2] + 0.03]), rE = W(cc, [at[0] - 0.2, at[1] + 1.02, at[2] - 0.02]);
    if (y < 0.01) sunShadow(q, cc, 4180, at, 1.55);
    const a = paintFigureAt(q, cc, PAO, {at, facing: [0, 1], pose: 'P01', face: 'ouch', t: f / 30, seed: 4101, fig: {walk, stride, lean: 0, lArm: {to: lW, via: lE, exact: true, noHand: true}, rArm: {to: rW, via: rE, exact: true, noHand: true}}});
    if (!a) return;
    const hd: [number, number] = [crown[0] - lW[0], crown[1] - lW[1]], hl = Math.hypot(...hd) || 1, hp = a.chin - a.headTop;
    mitten(q, 4510, lW, hd, u, mittenThumbSide('left', 'back'), {merged: true});
    // Measure: share of the mitten centre line (wrist -> fingertips, 0.11 m) inside the head ellipse; arm segments / bone.
    let inside = 0; for (let i = 0; i <= 20; i++) { const x = lW[0] + (hd[0] / hl) * 0.11 * u * (i / 20), yy = lW[1] + (hd[1] / hl) * 0.11 * u * (i / 20); if (((x - a.head[0]) / (hp * 0.45)) ** 2 + ((yy - (a.headTop + a.chin) / 2) / (hp * 0.5)) ** 2 <= 1) inside++; }
    const d3 = (p0: V3, p1: V3) => Math.hypot(p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]);
    rec(ID, {[`f${f} L hand on hair share`]: +(inside / 21).toFixed(2), [`f${f} L elbow x - wrist x px`]: Math.round(lE[0] - lW[0]), [`f${f} L arm / bone`]: +(Math.max(d3(lSh, lEw), d3(lEw, lWw)) / PAO_BONE).toFixed(2)});
    crushedCup(q, 4480, [rW[0] + 0.004 * u, rW[1] + 0.05 * u], u);
    mitten(q, 4500, rW, [0.05, 1], u, mittenThumbSide('right', 'palm'), {fist: true});
    rec(ID, {[`f${f} pao lead px`]: Math.round(a.feet[1] - a.headTop), [`f${f} pao head top y`]: Math.round(a.headTop), [`f${f} pao head x`]: Math.round(a.head[0]), [`f${f} pao feet y`]: Math.round(a.feet[1]), [`f${f} view`]: (a as unknown as {view?: string}).view ?? ''});
  }}];
  paintStop(p, c, {soft: 0.05, noYai: true, extra: items, road: (q) => {
    const b = paintMinibus(q, c, {front: 9.4, door: 1}, 6100), d0 = W(c, [8.1, 1.9, 0.3]), d1 = W(c, [8.9, 1.9, 0.3]);
    rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(b.x0)}..${Math.round(b.x1)}`, [`f${f} door x (top)`]: `${Math.round(d0[0])}..${Math.round(d1[0])}`, [`f${f} sticker`]: W(c, [8.79, 2.05, 0.27]).map(Math.round).join(',')});
  }});
});
