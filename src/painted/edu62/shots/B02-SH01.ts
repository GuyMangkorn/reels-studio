import {shoulderPoint} from '../../kit/cast';
import {armBones} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {MILD, figLog, lens, paintMild} from '../cast62';
import {SPECIMEN_COLOR, paintMask62} from '../grade62';
import {MALL_PAL, paintMall, railGrip} from '../set-mall';
import {camLine, mix, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B02-SH01 (Boss W5.2 boss-apply, 5 Dec 2026; EDU-EP62-BOARD-R4 D6): "ขาวูบแบบนี้ มีชื่อจริง ๆ... ฝรั่งเรียก อาการบันไดเลื่อนเสีย", [314, 464), 150 f.
// The specimen freeze: Mild held in her B01-SH02 lurch (P39 side, lean 0.55, RIGHT fist on the RIGHT rail at z -0.35, LEFT arm flung back, scared,
// head clock and bag frozen). Over local 0-10 the set outside the keep hull goes to #efe6d2 at 90 % (paintMask62, poly keep shape = hull of the
// projected body box, the two treads under her and the rail segment z -0.10..-0.60); a soft spot from above (6 % white lift inside the radius,
// kept pixels x1.00 -> x0.88 at the edge); camera orbit about (0.25, 0.85, -0.30), r 1.35 -> 1.30, yaw -90 -> -80, eye 1.15, f 850, hy 880.
// Her facing turns with the yaw (cos, sin of the camera yaw): she stays a profile card to the lens, the set orbits behind her (a fixed -z facing flips the kit figure to a back view at yaw -80).
export const FRAMES = 150;
const G = 320, TARGET: V3 = [0.25, 0.85, -0.25];
export const camAt = (local: number): YCam => {
  const u = seg(local, 0, FRAMES - 1), r = mix(1.35, 1.3, u), yaw = mix(-90, -80, u), a = (yaw * Math.PI) / 180;
  return lens(TARGET[0] - r * Math.sin(a), 1.15, TARGET[2] + r * Math.cos(a), yaw, 0, 850, 880);
};
const AT: V3 = [0.25, 0, -0.25], GRIP: V3 = railGrip(-0.35, 1, 0.0), LEAN = 0.55, TH = -1.15;
const [B1, B2] = armBones(MILD);

const hull = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...s].reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)].reverse();
};
/** Half-plane clip (Sutherland-Hodgman): the part of `poly` on the screen-up side of the line a-b. */
const above = (poly: Pt[], a: Pt, b: Pt): Pt[] => {
  const side = (q: Pt) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]), up = (q: Pt) => (a[0] < b[0] ? side(q) < 0 : side(q) > 0);
  const out: Pt[] = [];
  poly.forEach((q, i) => {
    const r = poly[(i + 1) % poly.length], sq = side(q), sr = side(r);
    if (up(q)) out.push(q);
    if (up(q) !== up(r)) { const t = sq / (sq - sr); out.push([q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]); }
  });
  return out;
};
const circle = (c: Pt, r: number, n = 48, rev = false): Pt[] => Array.from({length: n}, (_, i) => { const t = ((rev ? -i : i) / n) * Math.PI * 2; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as Pt; });
const wash = (p: Painter, seed: number, color: string, a: number, pts: Pt[]) => { const {brush} = p; brush.seed(seed); brush.noiseSeed(seed); brush.noStroke(); brush.noFill(); brush.wash(color, 255 * a * p.alpha); brush.polygon(pts); brush.noWash(); };
/** Disc (hole = null) or frame-with-hole annulus [r0, outside the picture) around c. */
const outside = (c: Pt, r0: number): Pt[] => [[1140, c[1]], [1140, 1980], [-60, 1980], [-60, -60], [1140, -60], [1140, c[1] - 0.01], ...circle(c, r0, 48, true), [c[0] + r0, c[1]]];

export const shot = (local: number): Pic62 => {
  const c = camAt(local), ya = c.yaw, k = seg(local, 0, 10, (t) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 2);
  return {
    paper: MALL_PAL.paper, label: false, signs: undefined,
    paint: (p: Painter) => {
      paintMall(p, {cam: c});
      const g = camPoint(c, AT)!, u = camUnit(c, AT);
      // keep hull (convex, the poly keep shape): her head and forward lean (the figure itself is painted after the mask), the two treads, the rail segment she holds
      const pts3: V3[] = [];
      pts3.push([0.25, 1.8, -0.85], [0.25, 1.8, -0.2], [0.25, 0.4, -0.85]);
      for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.3]) pts3.push([x, 0, z]);
      for (const z of [-0.1, -0.6]) { pts3.push([0.62, GRIP[1] - 0.05, z], [0.62, GRIP[1] + 0.08, z]); }
      const keep = hull(pts3.map((q) => camPoint(c, q)).filter((q): q is Pt => !!q));
      // soft spot centre 0.25 m above her pelvis on screen, radius 0.9 x her screen height (1.7 m)
      const pel = camPoint(c, [AT[0], 0.95, AT[2]])!, spot: Pt = [pel[0], pel[1] - 0.25 * u], R = 0.9 * 1.7 * u;
      paintMask62(p, {kind: 'poly', pts: keep, feather: 12, color: SPECIMEN_COLOR, alpha: 0.9 * k});
      // the hull is convex, so the wall and glass between her head and the rail stay inside it: cover that part (above the rail segment line) too
      const rt = [-0.1, -0.6].map((z) => camPoint(c, [0.62, GRIP[1] + 0.08, z])).filter((q): q is Pt => !!q), gap = rt.length === 2 ? above(keep, rt[0], rt[1]) : [];
      if (k > 0 && gap.length > 2) for (let i = 0; i < 3; i++) wash(p, 62940 + i, SPECIMEN_COLOR, (0.9 * k) / 2.2, gap);
      if (k > 0) wash(p, 62950, '#ffffff', 0.06 * k, circle(spot, R));
      const sl = shoulderPoint(MILD, g, u, {view: 'right', run: 0.3, lean: LEAN}, 'l'), L = 0.93 * (B1 + B2) * u;
      const lh: Pt = [sl[0] + L * Math.sin(TH), sl[1] + L * Math.cos(TH)], rp = camPoint(c, GRIP)!;
      const a = paintMild(p, c, {global: G, at: AT, facing: [Math.cos(ya), Math.sin(ya)], pose: 'P39', face: 'scared',
        fig: {lean: LEAN, rArm: {to: rp, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: lh, exact: true, open: mittenThumbSide('left', 'back')}},
        bagSwing: -0.05 * Math.sin(TH)});
      // edge fall-off of the spot: x1.00 at the centre to x0.88 at the radius (nested annuli of warm shadow, constant beyond)
      if (k > 0) for (let i = 1; i <= 6; i++) wash(p, 62960 + i, '#4a3a22', (0.12 * k) / 6 * (i === 6 ? 1.4 : 1), outside(spot, (R * (i - 0.5)) / 6));
      return {mild: figLog(a, u), grip: rp.map(Math.round), keep: keep.length, spot: spot.map(Math.round), R: Math.round(R)};
    },
  };
};
