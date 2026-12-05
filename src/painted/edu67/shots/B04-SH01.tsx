import type {Painter} from '../../kit/painter';
import {paintShoe, shoeBend, shoePt, type Shoe} from '../macro';
import {camPoint} from '../../kit/ycam';
import {rec} from '../measure';
import {camAt, defineEp67Plate, ease, mix, PLATE_SET, rideState, sAt, type CamMark} from '../plate';
import {FOOT_BACK, paintEscSet, rider} from '../set';

// B04-SH01 [1030, 1128) the warning, and Bank's own move: CAM-WARN rides from s_ref 10.00; pan eased f 50 -> 88 (static before). The clog's
// outer edge drifts from x 0.40 into the bristle tips (x 0.444) by f 34 ("เตือน"), the bristles bend over it and do not move it; hold to
// f 52; `new: foot-draw-back` f 52 -> 84 (ease in-out) to centre x 0.12, planted; bristles spring back as it leaves; left clog x -0.08.
const ID = 'B04-SH01';
const A: CamMark = [0.1, 5.24, -9.56, 45, -22, 900, 760], B: CamMark = [0.06, 5.4, -9.25, 0, -40, 900, 760];
export const footX = (L: number) => L <= 34 ? mix(0.35, 0.394, L / 34) : L <= 52 ? 0.394 : mix(0.394, 0.12, ease(L, 52, 84));
export const paint = (p: Painter, L: number) => {
  const s = sAt(10.0, L), c = camAt(A, B, ease(L, 50, 88), {ride: L / 60, near: 0.05}), r = rider(s, 0.3);
  const right: Shoe = {kind: 'clog', heel: [footX(L), r[1], r[2] + FOOT_BACK], yaw: -0.04};
  const left: Shoe = {kind: 'clog', heel: [-0.08, r[1], r[2] + FOOT_BACK + 0.03], yaw: 0.02};
  const bb = (sh: Shoe) => { const xs: number[] = [], ys: number[] = []; for (const u of [0, 0.5, 1]) for (const v of [-1, 1]) for (const h of [0, 0.09]) { const q = camPoint(c, shoePt(sh, u, v, h)); if (q) { xs.push(q[0]); ys.push(q[1]); } }
    return xs.length ? `x ${Math.round(Math.min(...xs))}-${Math.round(Math.max(...xs))} y ${Math.round(Math.min(...ys))}-${Math.round(Math.max(...ys))}` : 'off'; };
  rec(ID, {[`f${L} right clog px`]: bb(right), [`f${L} left clog px`]: bb(left)});
  paintEscSet(p, c, {...rideState(s), cleat: 0.012, sMin: s - 0.8, sMax: s + 1.8, brushFine: 0.006, bend: shoeBend(right), ...PLATE_SET, serrate: false,
    items: [{at: [-0.08, r[1], r[2]], draw: (q) => paintShoe(q, c, left, {seed: 67460, cuff: true})}, {at: [footX(L), r[1], r[2]], draw: (q) => paintShoe(q, c, right, {seed: 67400, cuff: true})}]});
};
export default defineEp67Plate(ID, {paper: '#8e949a', paint});
