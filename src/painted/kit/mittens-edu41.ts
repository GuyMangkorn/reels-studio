// Copied from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026); the episode keeps src/painted/edu41/ unchanged and does not import this file.
// Figure-scale screen mitten (a hand mode drawn over a rig arm ending with `noHand`): `fist`, `merged` (one silhouette), `point` with `finger` / `fingerW`.
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import {polarUnion} from './quarter';

/** Wash with the opacity as a 0..1 fraction (the kit's `washAt` takes p5.brush's 0..255 fill alpha). */
const washFrac = (p: Painter, seed: number, color: string, opacity: number, pts: Pt[], bleed?: number, texture?: number) => washAt(p, seed, color, opacity * 255, pts, bleed, texture);

/** Figure-scale mitten (UT14) with a legible thumb lobe (fix r1 F-08, F-21, F-22, F-24): `w` the wrist, `dir` the wrist -> fingers direction
 *  on screen, `thumb` from `mittenThumbSide` (+1 = the clockwise side of wrist -> fingers, hand-drawing section 2; y down: clockwise = (-dy, dx)).
 *  `fist`: a round fist with the thumb lobe across its front edge; open: a flat mitten with the lobe standing off its side. */
export const mitten = (p: Painter, seed: number, w: Pt, dir: Pt, u: number, thumb: 1 | -1, o: {fist?: boolean; skin?: string; ink?: string; scale?: number; merged?: boolean; point?: boolean; finger?: number; fingerW?: number} = {}) => {
  const l = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / l, dy = dir[1] / l, k = (o.scale ?? 1) * u, skin = o.skin ?? '#d4a073', ink = o.ink ?? '#5a3a24';
  const ang = Math.atan2(dy, dx), cw: Pt = [-dy * thumb, dx * thumb];
  const len = o.fist ? 0.085 : 0.11, wid = o.fist ? 0.075 : 0.068;
  const c: Pt = [w[0] + dx * len * 0.5 * k, w[1] + dy * len * 0.5 * k];
  if (o.merged && !o.fist) {
    // Fix r2 STOP-R2-C2: one continuous silhouette, the thumb a swelling of the palm edge on the thumb side near the base (no lobe outline,
    // no line across the join); local frame x along wrist -> fingers, y toward the thumb side.
    const W2 = wid * 0.5 * k, tc: Pt = [w[0] + dx * len * 0.48 * k + cw[0] * W2 * 0.66, w[1] + dy * len * 0.48 * k + cw[1] * W2 * 0.66];
    const out = polarUnion([ell(c[0], c[1], len * 0.5 * k, W2, 32, ang), ell(tc[0], tc[1], 0.04 * k, 0.017 * k, 24, ang - thumb * 0.3)], c, 120);
    hardFill(p, seed, skin, out);
    washFrac(p, seed + 1, mixColor(skin, '#6a3f22', 0.35), 0.3, ell(c[0] - cw[0] * wid * 0.18 * k, c[1] - cw[1] * wid * 0.18 * k, len * 0.42 * k, wid * 0.22 * k, 12, ang), 0.2, 0.2);
    inkLine(p, seed + 2, out, {weight: Math.max(1.2, 0.0028 * k), color: ink});
    return {center: c, thumbAt: tc};
  }
  const body = ell(c[0], c[1], len * 0.5 * k, wid * 0.5 * k, 16, ang);
  hardFill(p, seed, skin, body);
  washFrac(p, seed + 1, mixColor(skin, '#6a3f22', 0.35), 0.35, ell(c[0] - cw[0] * wid * 0.18 * k, c[1] - cw[1] * wid * 0.18 * k, len * 0.42 * k, wid * 0.22 * k, 12, ang), 0.2, 0.2);
  inkLine(p, seed + 2, body, {weight: Math.max(1.2, 0.0028 * k), color: ink});
  // Thumb lobe: open, off the side near the base, angled out toward the fingers; fist, across the front edge on the thumb side.
  const tb: Pt = o.fist ? [c[0] + cw[0] * wid * 0.42 * k - dx * len * 0.05 * k, c[1] + cw[1] * wid * 0.42 * k - dy * len * 0.05 * k]
    : [w[0] + dx * len * 0.42 * k + cw[0] * wid * 0.55 * k, w[1] + dy * len * 0.42 * k + cw[1] * wid * 0.55 * k];
  const ta = o.fist ? ang + Math.PI / 2 : ang + thumb * 0.55;
  const lobe = ell(tb[0], tb[1], (o.fist ? 0.026 : 0.034) * k, (o.fist ? 0.016 : 0.017) * k, 12, o.fist ? ang : ta);
  hardFill(p, seed + 3, mixColor(skin, '#ffffff', 0.06), lobe);
  inkLine(p, seed + 4, lobe, {weight: Math.max(1.2, 0.0028 * k), color: ink});
  // W5.2 batch B (`new: tongue-show-point`): `point` with `fist` extends the index finger along `dir` from the knuckles (mitten point).
  // W5.4 F-40: `finger` (m past the knuckles, default 0.064) and `fingerW` (half-width, default 0.011) make a longer, separate index; the tip
  // sits at w + dir * (0.0765 + finger) * k - cw * 0.015 * k (`pointTip`).
  if (o.fist && o.point) { const fl = o.finger ?? 0.064, fwd = o.fingerW ?? 0.011, b: Pt = [c[0] + dx * len * 0.4 * k - cw[0] * wid * 0.2 * k, c[1] + dy * len * 0.4 * k - cw[1] * wid * 0.2 * k], fc: Pt = [b[0] + dx * (fl / 2 - 0.002) * k, b[1] + dy * (fl / 2 - 0.002) * k], fg = ell(fc[0], fc[1], (fl / 2 + 0.002) * k, fwd * k, 16, ang);
    hardFill(p, seed + 9, skin, fg); inkLine(p, seed + 10, fg, {weight: Math.max(1.2, 0.0028 * k), color: ink}); }
  if (o.fist && !o.point) for (let i = 1; i < 3; i++) { const q = -wid * 0.5 + (wid * i) / 3; inkLine(p, seed + 5 + i, [[c[0] + dx * len * 0.18 * k + cw[0] * q * k, c[1] + dy * len * 0.18 * k + cw[1] * q * k], [c[0] + dx * len * 0.42 * k + cw[0] * q * k, c[1] + dy * len * 0.42 * k + cw[1] * q * k]], {closed: false, weight: Math.max(1, 0.002 * k), color: ink}); }
  return {center: c, thumbAt: tb};
};
