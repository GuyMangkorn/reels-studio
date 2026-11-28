import {ell, hardFill, inkLine, washAt} from './draw';
import type {Bite} from './head';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {flatCircle, hull, paintBox, qy, wFill, wInk, wp} from './world';
import {camPoint, camUnit, type YCam} from './ycam';

// EDU-EP48 props (KIT-P01, W8.4, 28 Nov 2026): copies of the delivered episode's prop painters (src/painted/edu48/, which stays unchanged and
// keeps its own code). The Lancer Spiral 825-shape pen and vented cap (no brand, logo or model number), the cap held in the teeth through
// `FaceState.bite` (head.ts), the zip bag, the coffee stirrer, and exam-room / hospital furniture: single desk, proctor desk, wall clock,
// kettle, wheelchair. World painters take a `YCam` and metres; `coneCap` takes picture px. Test tests/edu48-kit.test.ts holds them to the
// episode's brush marks.

// --------------------------------------------------------------------------------------------------------- pen and cap
type P2 = Pt;
const DEG = Math.PI / 180;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const tFill = (p: Painter, seed: number, color: string, pts: P2[], op: number) => hardFill(p.layer(op, seed * 7), seed, color, pts);
/** The cap, Lancer Spiral 825 shape (VD48-13, EDU-EP48-BRIEF-R2; drawn from the user's photo, store `projects/edu/EDU-EP48/references/user/
 *  2026-11-27_lancer825.jpg`; no brand name, logo or model number): an opaque deep violet-blue cone 0.035 long, outer Ø 0.0087 at the wide
 *  end and Ø 0.0039 at the narrow end, both ends open; a flat clip strip 0.0015 wide from 0.010 below the narrow tip along the top, running
 *  0.022 past the wide end. `clipFrom` / `clipTo` are fractions of `len` (from the wide end / past it). */
export const CAP = {blue: '#2a14a8', top: '#1b0c7a', lit: '#6f6fe0', len: 0.035, dw: 0.0087, dn: 0.0039, clipFrom: 0.714, clipTo: 0.629, clipW: 0.17};
/** The narrow end is fully open (user, real pen): bore Ø about 0.003 in a Ø 0.0039 tip. `dia` = inner Ø over the tip's outer Ø. */
export const CAP_HOLE = {end: 'tip' as const, dia: 0.77};
/**
 * The 825-shape cap in a flat side view (diagrams, the bay, the teeth): a tapered tube from its open pen end (`base`, picture px, width `wp`)
 * along `ang` (radians, picture) to the narrow end `lp` px away, which is open the tip's full width (`CAP_HOLE`); both open ends drawn as
 * rings seen a little end-on (`ends` = ellipse depth / width). The clip tab on `clipSide` (+1 = the left of the axis direction on screen) starts
 * `CAP.clipFrom` of the length in from the pen end and runs `CAP.clipTo` (or `o.clipTo`) past it. `chewed` (VD48-08 R3): tooth dents on the side wall just behind
 * the narrow rim (0.80, 0.88 and 0.84 of the length from the wide end) and the tab bent out a little; the end stays open (VD48-08). `inside`: the colour seen through the openings. Returns the tip centre and opening radius.
 */
export const coneCap = (p: Painter, seed: number, base: P2, ang: number, lp: number, wp: number, o: {ends?: number; chewed?: boolean; fill?: string; ink?: string; lit?: number; inside?: string; clipSide?: 1 | -1; clipTo?: number; baseRing?: boolean; bend?: number} = {}) => {
  const ax = Math.cos(ang), ay = Math.sin(ang), nx = -ay, ny = ax, e = o.ends ?? 0.3, ink = o.ink ?? '#1d1f55', fill = o.fill ?? CAP.blue, cs = o.clipSide ?? 1;
  const at = (s: number, n: number): P2 => [base[0] + ax * s + nx * n, base[1] + ay * s + ny * n];
  const wt = wp / 2 * CAP.dn / CAP.dw, hw = (s: number) => lerp(wp / 2, wt, s / lp);
  const ring = (s: number, r: number, k = 18): P2[] => Array.from({length: k}, (_, i) => { const t = i / k * 2 * Math.PI; return at(s + Math.sin(t) * r * e, Math.cos(t) * r); });
  // Clip tab first where it runs behind (it sits on the near side, so it is drawn over the body after).
  const body: P2[] = [at(0, -wp / 2), at(lp, -wt), at(lp, wt), at(0, wp / 2)];
  hardFill(p, seed, fill, body);
  tFill(p, seed + 1, CAP.lit, [at(lp * 0.04, -wp * 0.14), at(lp * 0.94, -wt * 0.3), at(lp * 0.94, wt * 0.05), at(lp * 0.04, wp * 0.06)], o.lit ?? 0.35);
  tFill(p, seed + 2, CAP.top, [at(0, wp / 2 * 0.62), at(lp, wt * 0.62), at(lp, wt), at(0, wp / 2)], 0.5);
  // Chewed (VD48-08 R3): tooth dents on the side wall just behind the narrow rim; the rim ring itself stays round.
  if (o.chewed) for (const [s, sd] of [[0.8, 1], [0.88, 1], [0.84, -1]] as const) hardFill(p, seed + 20 + Math.round(s * 100) + sd, CAP.lit, [at(lp * s - wp * 0.1, sd * hw(lp * s)), at(lp * s, sd * hw(lp * s) * 0.62), at(lp * s + wp * 0.1, sd * hw(lp * s))]);
  // The open ends: the pen end (wide) and the narrow end, open its full width.
  if (o.baseRing !== false) { hardFill(p, seed + 4, o.inside ?? '#151838', ring(0, wp / 2 * 0.86)); inkLine(p, seed + 5, ring(0, wp / 2), {weight: 1.2, color: CAP.lit}); }
  const tipC = at(lp, 0), tipR = wt * CAP_HOLE.dia;
  hardFill(p, seed + 6, CAP.top, ring(lp, wt));
  hardFill(p, seed + 7, o.inside ?? '#151838', ring(lp, tipR));
  inkLine(p, seed + 8, body, {weight: 1.4, color: ink});
  inkLine(p, seed + 9, ring(lp, wt), {weight: 1.2, color: ink});
  // Clip tab: flat, fixed near the pen end, running back past it along where the barrel would be.
  const bend = o.chewed ? wp * 0.14 * (o.bend ?? 1) : 0, c0 = lp * CAP.clipFrom, c1 = -lp * (o.clipTo ?? CAP.clipTo), cw = Math.max(2.5, wp * CAP.clipW), n0 = cs * (wp * 0.5 + 1), n1 = n0 + cs * cw;
  hardFill(p, seed + 12, CAP.blue, [at(c0, cs * hw(c0) * 0.9), at(c0, n1), at(c0 - cw * 1.4, n1), at(c0 - cw * 1.4, cs * hw(c0) * 0.9)]);
  const tab: P2[] = [at(c0, n0), at(c0, n1), at(c1, n1 + cs * bend), at(c1, n0 + cs * bend)];
  hardFill(p, seed + 10, mixColor(CAP.blue, CAP.lit, 0.2), tab);
  inkLine(p, seed + 11, tab, {weight: 1.2, color: ink});
  return {tip: tipC, tipR, base, ax, ay, wt, ink, ring};
};
/** The pen, Lancer Spiral 825 shape (VD48-13; no brand, logo, model number or printed text): a round white barrel Ø 0.0071 with pairs of
 *  thin blue spiral stripes about 30 deg to the axis, a pair every 0.005, a white front cone 0.009 with a brass ball tip, and a dark navy
 *  tail plug 0.002 long with the barrel's air hole at the centre of its end face (`PEN_HOLE`; exact spot on the plug assumed). Lying along x. */
export const PEN = {r: 0.00355, x0: -0.07, x1: 0.07, z: 0.02, plug: 0.068, plugR: 0.0029, cone: -0.059, stripe: {pitch: 0.039, w: 0.0006, pairs: 8, pairGap: 11}, white: '#f4f4f2', shade: '#d4d2cb', blue: '#2f4fd0', plugBlue: '#14135e'};
export const PEN_HOLE = {at: 'plug-end' as const, dia: 0.001};
/** Spiral-line phase (deg) of line `k` at barrel position `u` (m from the cone). */
const stripePhase = (u: number, k: number) => { const S0 = PEN.stripe; return (u / S0.pitch) * 360 + Math.floor(k / 2) * (360 / S0.pairs) + (k % 2) * S0.pairGap; };
/** The pen at macro scale (metres are only units), lying along x on the table y = 0; `lightEl` = the key light's elevation (deg) for its shadow. */
export const paintMacroPen = (p: Painter, c: YCam, lightEl = 55) => {
  const {r: R, x0, x1, z: z0, plug, plugR, cone} = PEN, cy = R, P = (q: V3): P2 => camPoint(c, q) ?? [-9999, -9999];
  // phi 0 faces +z, 90 up (+y).
  const sp = (x: number, phi: number, rr = R): V3 => [x, cy + rr * Math.sin(phi * DEG), z0 + rr * Math.cos(phi * DEG)];
  const strip = (xa: number, xb: number, pa: number, pb: number, rr = R): P2[] => {
    const xs = Array.from({length: 25}, (_, i) => lerp(xa, xb, i / 24));
    return [...xs.map((x) => P(sp(x, pa, rr))), ...xs.slice().reverse().map((x) => P(sp(x, pb, rr)))];
  };
  const ring = (x: number, rr: number, k = 36) => Array.from({length: k}, (_, i) => P(sp(x, i * 360 / k, rr)));
  const facesLens = (x: number, phi: number) => { const q = sp(x, phi); return (c.y - q[1]) * Math.sin(phi * DEG) + (c.z - q[2]) * Math.cos(phi * DEG) > 0; };
  const tanEl = Math.tan(lightEl * DEG);
  tFill(p, 7400, '#3b3530', hull([x0, x1].flatMap((x) => Array.from({length: 12}, (_, k) => { const q = sp(x, k * 30); return P([q[0], 0, q[2] + q[1] / tanEl]); }))), 0.35);
  const xs = Array.from({length: 25}, (_, i) => lerp(cone, plug, i / 24));
  hardFill(p, 7410, PEN.white, hull(xs.flatMap((x) => ring(x, R, 18))));
  tFill(p, 7411, PEN.shade, strip(cone, plug, -15, -75), 0.9);
  tFill(p, 7412, '#ffffff', strip(cone, plug, 55, 85), 0.9);
  const n = PEN.stripe.pairs * 2, w = PEN.stripe.w;
  for (let k = 0; k < n; k++) {
    let run: number[] = [], m = 0;
    const flush = () => {
      if (run.length > 1) hardFill(p, 7420 + k * 40 + m++, PEN.blue, [...run.map((x) => P(sp(x, stripePhase(x - cone, k)))), ...run.slice().reverse().map((x) => P(sp(x + w, stripePhase(x + w - cone, k) - 360 * w / PEN.stripe.pitch)))]);
      run = [];
    };
    for (let x = cone; x < plug - w; x += 0.0004) { if (facesLens(x, stripePhase(x - cone, k))) run.push(x); else flush(); }
    flush();
  }
  // Dark navy tail plug, flush end face toward x1, and the air hole at its centre.
  hardFill(p, 7510, PEN.plugBlue, hull([...ring(plug, plugR), ...ring(x1, plugR)]));
  tFill(p, 7511, '#4a50b0', strip(plug, x1, 55, 80, plugR), 0.8);
  const face = ring(x1, plugR), hole = ring(x1, PEN_HOLE.dia / 2, 18);
  if (c.x > x1) {
  hardFill(p, 7512, '#1c1c74', face);
  inkLine(p, 7513, face, {weight: 1.4, color: '#6f6fe0'});
  hardFill(p, 7541, '#03030e', hole);
  inkLine(p, 7542, hole, {weight: 1.1, color: '#8f92e8'});
  }
  const coneTip = x0 + 0.002;
  hardFill(p, 7520, '#ece9e2', hull([...ring(cone, R, 12), ...ring(coneTip, R * 0.3, 12)]));
  hardFill(p, 7521, '#c99a3e', hull([...ring(coneTip, R * 0.3, 12), P([x0, cy, z0])]));
  inkLine(p, 7530, hull([...ring(cone, R, 18), ...ring(plug, R, 18)]), {weight: 1.2, color: '#8d877c'});
};
/** The 825-shape pen at figure scale (Beam's hand, LF-HALL), from its tip to its tail (world): white barrel with blue spiral lines, white cone
 *  and brass tip, dark blue tail plug. Flat picture-px marks; the fingers (Hands3D overlay) lie over it. */
export const paintPenSmall = (p: Painter, c: YCam, tip: V3, tail: V3, r: number, seed = 7600) => {
  const L = Math.hypot(tail[0] - tip[0], tail[1] - tip[1], tail[2] - tip[2]);
  const at = (u: number): V3 => [tip[0] + (tail[0] - tip[0]) * u / L, tip[1] + (tail[1] - tip[1]) * u / L, tip[2] + (tail[2] - tip[2]) * u / L];
  const a = camPoint(c, tip), b = camPoint(c, tail);
  if (!a || !b) return;
  const dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
  const S = (u: number, side: number, k = 1): P2 => { const q = camPoint(c, at(u)) ?? a, w = r * camUnit(c, at(u)) * k; return [q[0] + nx * side * w, q[1] + ny * side * w]; };
  const quad = (u0: number, u1: number, k0 = 1, k1 = k0): P2[] => [S(u0, -1, k0), S(u1, -1, k1), S(u1, 1, k1), S(u0, 1, k0)];
  const cone = 0.018, plug = L - 0.004;
  hardFill(p, seed, '#c99a3e', quad(0, 0.006, 0.12, 0.35));
  hardFill(p, seed + 1, PEN.white, quad(0.006, cone, 0.35, 1));
  hardFill(p, seed + 2, PEN.white, quad(cone, plug));
  hardFill(p, seed + 3, PEN.shade, [S(cone, 0.35), S(plug, 0.35), S(plug, 1), S(cone, 1)]);
  // Spiral lines in pairs as slanted marks across the barrel.
  for (let u = cone + 0.004, k = 0; u < plug - 0.006; u += 0.007, k++) for (const g of [0, 0.0022]) {
    const u0 = u + g;
    inkLine(p, seed + 10 + k * 2 + (g ? 1 : 0), [S(u0, -0.95), S(u0 + 0.006, 0.95)], {closed: false, weight: 1.2, color: PEN.blue});
  }
  hardFill(p, seed + 40, PEN.plugBlue, quad(plug, L, 0.9));
  inkLine(p, seed + 41, [S(0, 0, 0), S(0.006, -0.35), S(cone, -1), S(plug, -1), S(L, -0.9), S(L, 0.9), S(plug, 1), S(cone, 1), S(0.006, 0.35)], {weight: 1, color: '#8d877c'});
};
// ---------------------------------------------------------------------------------------------------- cap in the teeth
/** Readability scale of the cap at Beam's mouth: in his teeth (front and profile) and in his hand on the way there. Was 3.8 up to the R3 draft
 *  cut (user: too big for Beam). The bag and forceps caps keep their own approved 2.8. */
export const MOUTH_CAP_K = 2.4;
/** Chew cycle (VD48-11): about 2.5 chews/s, a 2-3 px jaw nudge; deterministic in `t` (seconds). Returns the vertical offset in px. */
export const chewOffset = (t: number, amp = 2.5) => amp * Math.max(0, Math.sin(t * 2.5 * 2 * Math.PI));
/** The chewed cap held between the teeth (SP48-2): the narrow end sits between the face rig's own upper and lower teeth (`Bite`, kit/head.ts),
 *  which close over it, so it follows the mouth on every frame (camera, lean, nod, face). The cone leaves toward `dir` (front view: +1 = screen
 *  right = Beam's LEFT; profile: the facing side) and a little down, its open pen end out with the clip tab running on past it along the upper side.
 *  The chew nudge moves the teeth and the cap together. `u` px per metre at the head; `k` readability scale. Set `faceState.bite` to `.bite` with the
 *  `clench` mouth; after the figure is painted `end` holds the cap's outer (pen) end and `mouth` the rig mouth point (px, before any card squash). */
export const capInTeeth = (u: number, o: {t?: number; dir?: 1 | -1; k?: number; tilt?: number; seed?: number; amp?: number; bend?: number} = {}) => {
  const dir = o.dir ?? 1, k = o.k ?? MOUTH_CAP_K, s = o.seed ?? 4870;
  const ang = (o.tilt ?? 18) * Math.PI / 180, L = CAP.len * u * k, w = CAP.dw * u * k, ox = dir * Math.cos(ang), oy = Math.sin(ang);
  const held: {bite: Bite; end: Pt; mouth: Pt} = {end: [0, 0], mouth: [0, 0], bite: {side: dir, dy: 0.8 * chewOffset(o.t ?? 0, 2.5 * (o.amp ?? 1) * u / 805.6), draw: ({p, tip, mouth}) => {
    held.mouth = mouth;
    held.end = [tip[0] + ox * L * 0.94, tip[1] + oy * L * 0.94];
    coneCap(p, s, held.end, Math.atan2(-oy, -ox), L, w, {chewed: true, ends: 0.34, clipSide: dir === 1 ? 1 : -1, ink: '#1d1f55', bend: o.bend});
  }}};
  return held;
};
// ------------------------------------------------------------------------------------------ zip bag and coffee stirrer
const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
/** The zip bag (new prop, sized to the K 2.8 cap): 0.12 wide x 0.17 tall, a blue zip strip along the top. */
export const BAG = {w: 0.12, h: 0.17, k: 2.8};
/** The zip bag hanging from `top` (world centre of its zip edge): clear plastic, the chewed cap inside (`cap`), or empty and slack. */
export const paintBag = (p: Painter, c: YCam, top: V3, o: {cap: boolean; seed?: number; tilt?: number; hk?: number}) => {
  const s = o.seed ?? 4930, u = camUnit(c, top), t0 = W(c, top), w = BAG.w * u, h = BAG.h * u * (o.hk ?? 1), tl = (o.tilt ?? 0) * Math.PI / 180;
  const at = (x: number, y: number): Pt => [t0[0] + x * Math.cos(tl) - y * Math.sin(tl), t0[1] + x * Math.sin(tl) + y * Math.cos(tl)];
  const slack = o.cap ? 0 : 0.18 * w;
  const body = [at(-w / 2, 0), at(w / 2, 0), at(w / 2 - slack * 0.4, h), at(-w / 2 + slack * 0.4, h)];
  hardFill(p, s, '#e4edf1', body);
  if (o.cap) {
    const L = CAP.len * u * BAG.k, cw = CAP.dw * u * BAG.k, a = tl - 80 * Math.PI / 180, mid = at(0, h * 0.36); // narrow end up; the clip tail runs down past the pen end, inside the bag
    coneCap(p, s + 2, [mid[0] - Math.cos(a) * L / 2, mid[1] - Math.sin(a) * L / 2], a, L, cw, {chewed: true, ends: 0.45, clipSide: 1});
  } else inkLine(p, s + 3, [at(-w * 0.2, h * 0.3), at(-w * 0.05, h * 0.75)], {closed: false, weight: 1, color: '#b8c6cc'});
  // Plastic sheen over the cap, the zip strip, the outline.
  inkLine(p, s + 4, [at(w * 0.3, h * 0.12), at(w * 0.24, h * 0.8)], {closed: false, weight: 2, color: '#ffffff'});
  hardFill(p, s + 5, '#5a7fb8', [at(-w / 2, 0), at(w / 2, 0), at(w / 2, h * 0.08), at(-w / 2, h * 0.08)]);
  inkLine(p, s + 6, body, {closed: true, weight: 1.2, color: '#8b9aa3'});
  return {top: t0, u};
};
/** White hollow coffee stirrer on a clear stand, open end toward +z, beside the cap on its stand (macro scale: axis height 0.012 - 0.0048). */
export const STIRRER = {x: 0.009, y: 0.012 - 0.0048, r: 0.0017, rIn: 0.00125, z0: -0.03, z1: CAP.len / 2};
export const paintStirrer = (p: Painter, c: YCam) => {
  const P = (q: V3): Pt => W(c, q), {x, y, r, rIn, z0, z1} = STIRRER;
  const circ = (z: number, rr: number, k = 28) => Array.from({length: k}, (_, i) => { const a = i / k * 2 * Math.PI; return P([x + rr * Math.cos(a), y + rr * Math.sin(a), z]); });
  const band = (a0: number, a1: number): Pt[] => {
    const zs = Array.from({length: 13}, (_, i) => lerp(z0, z1, i / 12)), at = (z: number, a: number) => P([x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180), z]);
    return [...zs.map((z) => at(z, a0)), ...zs.slice().reverse().map((z) => at(z, a1))];
  };
  tFill(p, 4860, '#4a4460', hull([z0, z1].flatMap((z) => [P([x - r, 0, z - 0.008]), P([x + r, 0, z - 0.008])])), 0.25);
  const st = hull([-0.0013, 0.0013].flatMap((dx) => [[x + dx, 0, -0.0013], [x + dx, 0, 0.0013], [x + dx, y - r * 0.9, -0.0013], [x + dx, y - r * 0.9, 0.0013]] as V3[]).map(P));
  tFill(p, 4861, '#ffffff', st, 0.3);
  inkLine(p, 4862, st, {weight: 1, color: '#fbf8f0'});
  const sil = hull([...circ(z0, r), ...circ(z1, r)]);
  hardFill(p, 4863, '#f3f1ea', sil);
  tFill(p, 4864, '#c9c4b8', band(-100, -20), 0.9);
  tFill(p, 4865, '#ffffff', band(60, 100), 0.9);
  inkLine(p, 4866, sil, {weight: 1.2, color: '#8d877c'});
  const out = circ(z1, r), inn = circ(z1, rIn);
  hardFill(p, 4867, '#fbfaf6', out);
  hardFill(p, 4868, '#3a332c', inn);
  inkLine(p, 4869, out, {weight: 1.2, color: '#8d877c'});
  inkLine(p, 4870, inn, {weight: 1, color: '#6e675c'});
};
// ------------------------------------------------------------------------------------ exam room and hospital furniture
const C = {
  ink: '#2b2a30', cream: '#efe7d2', creamShade: '#d9cfb6', wood: '#c9a26b', steel: '#8d939b', floor: '#b9b2a4', board: '#f4f4ef',
  clock: '#c8453a', tree: '#8fbf88', treeDark: '#5e8f63', shirt: '#f4f1ea', navy: '#26334d', paper: '#f7f5ee', line: '#9a9ca3',
  hospGreen: '#cfe3d6', hospCream: '#f1ecdf', vinyl: '#d6d8d4', curtain: '#b9d3cc', curtainShade: '#93b3ab', sheet: '#f3f2ee', blanket: '#a9c4dd',
  warm: '#ffd9a0', cool: '#e9f1f4', trace: '#4fd18a',
};
/** Vertical circle in the plane x = const ('x') or z = const ('z'), centre `v`. */
const vcirc = (v: V3, r: number, axis: 'x' | 'z', n = 22, ry = r): V3[] =>
  Array.from({length: n}, (_, i): V3 => { const a = (i / n) * 2 * Math.PI, u = r * Math.cos(a), w = ry * Math.sin(a); return axis === 'z' ? [v[0] + u, v[1] + w, v[2]] : [v[0], v[1] + w, v[2] + u]; });
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const ok = (q: Pt[]) => q.length >= 3;
/** Soft radial glow at a picture point. */
const glow = (p: Painter, seed: number, at: Pt, r: number, color: string, op: number) => {
  for (let i = 0; i < 3; i++) washAt(p, seed + i, color, op * (1 - i * 0.25), ell(at[0], at[1], r * (1 - i * 0.28), r * (1 - i * 0.28), 22), 0.3, 0.2);
};
/** Thin upright rod (desk leg, pole) as a box. */
const rod = (p: Painter, c: YCam, seed: number, x: number, z: number, y0: number, y1: number, w: number, color: string) =>
  paintBox(p, c, seed, {x0: x - w / 2, x1: x + w / 2, y0, y1, z0: z - w / 2, z1: z + w / 2}, color, {}, {ink: false});
/** Desk heights (m): `seat` chair seat, `deskTop` writing surface, `proctorDesk` the proctor desk's floor centre in the exam hall. */
export const EXAM_DESK = {deskTop: 0.72, seat: 0.42, proctorDesk: [0, 0, -3.0] as V3};
/** Beam's desk centre: the desk sits in front of the seat (toward -z), the seat at the row z. */
export const deskCentre = (x: number, row: number): V3 => [x, EXAM_DESK.deskTop, row - 0.28];
/** Single student desk (0.60 x 0.45, top 0.72, steel frame) with its exam paper; the chair at the row z behind it. `paper` false = no paper. */
export const paintDesk = (p: Painter, c: YCam, seed: number, x: number, row: number, o: {paper?: boolean; chair?: boolean | 'only'; num?: boolean} = {}) => {
  const d = deskCentre(x, row), t = EXAM_DESK.deskTop;
  const chair = () => {
    const s = row + 0.02;
    paintBox(p, c, seed + 20, {x0: x - 0.2, x1: x + 0.2, y0: EXAM_DESK.seat - 0.03, y1: EXAM_DESK.seat, z0: s - 0.2, z1: s + 0.2}, C.wood, {}, {ink: true});
    paintBox(p, c, seed + 26, {x0: x - 0.19, x1: x + 0.19, y0: 0.62, y1: 0.86, z0: s + 0.18, z1: s + 0.21}, C.wood, {}, {ink: true});
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.19], [0.18, 0.19]]) rod(p, c, seed + 32 + dx * 10 + dz * 100, x + dx, s + dz, 0, dz > 0 ? 0.86 : EXAM_DESK.seat - 0.03, 0.022, C.steel);
  };
  const desk = () => {
    for (const [dx, dz] of [[-0.27, -0.2], [0.27, -0.2], [-0.27, 0.2], [0.27, 0.2]]) rod(p, c, seed + 40 + dx * 10 + dz * 100, x + dx, d[2] + dz, 0, t - 0.03, 0.025, C.steel);
    paintBox(p, c, seed + 50, {x0: x - 0.28, x1: x + 0.28, y0: t - 0.14, y1: t - 0.04, z0: d[2] - 0.2, z1: d[2] + 0.2}, mixColor(C.steel, C.ink, 0.25), {}, {ink: false});
    paintBox(p, c, seed + 56, {x0: x - 0.3, x1: x + 0.3, y0: t - 0.03, y1: t, z0: d[2] - 0.225, z1: d[2] + 0.225}, C.wood, {top: -0.12}, {ink: true, grain: 18});
    if (o.paper !== false) {
      const pz = d[2] + 0.04;
      wFill(p, c, seed + 70, C.paper, qy(t + 0.001, x - 0.105, x + 0.105, pz - 0.148, pz + 0.148));
      for (let i = 0; i < 9; i++) { const z = pz - 0.1 + i * 0.026; wInk(p, c, seed + 72 + i, [[x - 0.08, t + 0.002, z], [x + (i % 3 === 2 ? 0.02 : 0.085), t + 0.002, z]], {color: C.line, weight: 0.5}); }
      if (o.num !== false) wFill(p, c, seed + 90, '#3a3c44', qy(t + 0.002, x - 0.085, x - 0.06, pz - 0.135, pz - 0.115));
    }
  };
  // `chair` 'only' paints the chair alone (its own depth item behind or in front of the sitter); default paints desk then chair by camera side.
  if (o.chair === 'only') { chair(); return; }
  if (o.chair === false) { desk(); return; }
  if (c.z < row) { chair(); desk(); } else { desk(); chair(); }
};
/** Wall clock on a z-plane wall: red rim, white face, black hands at `hour` (0..12). */
export const paintClock = (p: Painter, c: YCam, at: V3, hour: number) => {
  const rim = wp(c, vcirc(at, 0.2, 'z', 28)), face = wp(c, vcirc(add(at, [0, 0, 0.005]), 0.17, 'z', 28));
  if (!ok(rim)) return;
  hardFill(p, 4920, C.clock, rim);
  hardFill(p, 4921, '#fbfaf6', face);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; wInk(p, c, 4922 + i, [add(at, [0.14 * Math.sin(a), 0.14 * Math.cos(a), 0.006]), add(at, [0.16 * Math.sin(a), 0.16 * Math.cos(a), 0.006])], {color: '#2b2a30', weight: 0.8}); }
  const ha = (hour / 12) * 2 * Math.PI, ma = ((hour % 1) * 60 / 60) * 2 * Math.PI;
  wInk(p, c, 4940, [add(at, [0, 0, 0.007]), add(at, [0.09 * Math.sin(ha), 0.09 * Math.cos(ha), 0.007])], {color: '#1b1a1e', weight: 2.2});
  wInk(p, c, 4941, [add(at, [0, 0, 0.007]), add(at, [0.14 * Math.sin(ma), 0.14 * Math.cos(ma), 0.007])], {color: '#1b1a1e', weight: 1.4});
  inkLine(p, 4942, rim, {weight: 0.7, color: '#7a2a24'});
};
/** The proctor's desk (1.20 x 0.60, top 0.75) with a paper stack and a pen holder. */
export const paintProctorDesk = (p: Painter, c: YCam) => {
  const [x, , z] = EXAM_DESK.proctorDesk, t = 0.75;
  paintBox(p, c, 4950, {x0: x - 0.6, x1: x + 0.6, y0: 0.05, y1: t - 0.03, z0: z - 0.3, z1: z + 0.3}, mixColor(C.wood, '#7b5a3a', 0.35), {}, {ink: true});
  paintBox(p, c, 4956, {x0: x - 0.62, x1: x + 0.62, y0: t - 0.03, y1: t, z0: z - 0.31, z1: z + 0.31}, C.wood, {}, {ink: true});
  paintBox(p, c, 4962, {x0: x + 0.15, x1: x + 0.45, y0: t, y1: t + 0.08, z0: z - 0.15, z1: z + 0.06}, C.paper, {}, {ink: true});
  paintBox(p, c, 4968, {x0: x - 0.42, x1: x - 0.34, y0: t, y1: t + 0.1, z0: z - 0.1, z1: z - 0.02}, '#4a6a8e', {}, {ink: true});
};
/** White electric kettle (Ø 0.16 x 0.22) with a warm indicator light. */
export const paintKettle = (p: Painter, c: YCam, at: V3) => {
  const b = flatCircle(c, at, 0.08, 18), t = flatCircle(c, add(at, [0, 0.22, 0]), 0.065, 18);
  if (!ok(b) || !ok(t)) return;
  const body = hull([...b, ...t]);
  hardFill(p, 5730, '#f6f6f3', body);
  hardFill(p, 5731, '#e3e4e0', t);
  const h = wp(c, [add(at, [0.06, 0.04, 0.03]), add(at, [0.11, 0.06, 0.03]), add(at, [0.11, 0.2, 0.03]), add(at, [0.06, 0.2, 0.03])]);
  if (ok(h)) inkLine(p, 5732, h, {closed: false, weight: 2.4, color: '#c9cbc6'});
  inkLine(p, 5733, body, {weight: 0.8, color: '#8d918c'});
  const led = camPoint(c, add(at, [-0.03, 0.035, 0.075]));
  if (led) { glow(p, 5734, led, 0.03 * camUnit(c, at), '#ff9a3a', 0.6); hardFill(p, 5737, '#ff7a2a', ell(led[0], led[1], 0.008 * camUnit(c, at), 0.006 * camUnit(c, at), 8)); }
};
/** Wheelchair at ground `at` heading +z (toward a yaw-0 camera): seat 0.48, wheels Ø 0.60 at the sides, push handles at 0.95 behind the back.
 *  `spin` turns the spokes (rad). `part`: 'back' (back rest, handles, seat and the two footplates, under the sitter) or 'front'
 *  (wheels, frame tubes, armrests, castors). `feet`: the sitter's measured soles, so each plate touches its foot (AN10). */
export const WHEELCHAIR = {seat: 0.48, wheelR: 0.3, halfW: 0.3, backZ: -0.22, handleY: 0.95, handleX: 0.31};
export const wheelchairHandles = (at: V3): [V3, V3] => [add(at, [-WHEELCHAIR.handleX, WHEELCHAIR.handleY, WHEELCHAIR.backZ - 0.1]), add(at, [WHEELCHAIR.handleX, WHEELCHAIR.handleY, WHEELCHAIR.backZ - 0.1])];
export type Soles = {xs: [number, number]; y: number; z: number};
export const paintWheelchair = (p: Painter, c: YCam, seed: number, at: V3, part: 'back' | 'front', spin: number, feet: Soles) => {
  const Wc = WHEELCHAIR, frame = '#5b6470', grey = '#2e3036';
  const wheel = (sx: number, k: number) => {
    const ctr = add(at, [sx * Wc.halfW, Wc.wheelR, -0.05]), tyre = wp(c, vcirc(ctr, Wc.wheelR, 'x', 26)), rim = wp(c, vcirc(add(ctr, [sx * 0.01, 0, 0]), Wc.wheelR * 0.86, 'x', 26));
    if (!ok(tyre)) return;
    hardFill(p, seed + k, grey, tyre);
    hardFill(p, seed + k + 1, '#c7ccd3', rim);
    hardFill(p, seed + k + 2, mixColor(C.vinyl, '#ffffff', 0.2), wp(c, vcirc(add(ctr, [sx * 0.012, 0, 0]), Wc.wheelR * 0.8, 'x', 26)));
    for (let i = 0; i < 8; i++) { const a = spin + (i / 8) * Math.PI * 2; wInk(p, c, seed + k + 3 + i, [ctr, add(ctr, [0, Wc.wheelR * 0.8 * Math.sin(a), Wc.wheelR * 0.8 * Math.cos(a)])], {color: '#8a9099', weight: 0.6}); }
    hardFill(p, seed + k + 12, '#8a9099', wp(c, vcirc(ctr, 0.03, 'x', 10)));
  };
  if (part === 'back') {
    // Back rest canvas and push handles; the far wheel first.
    paintBox(p, c, seed, {x0: at[0] - 0.22, x1: at[0] + 0.22, y0: Wc.seat + 0.05, y1: 0.9, z0: at[2] + Wc.backZ - 0.03, z1: at[2] + Wc.backZ}, '#30343c', {}, {ink: true});
    for (const s of [-1, 1]) {
      const grip = s * Wc.handleX, foot = add(at, [grip, Wc.handleY - 0.075, Wc.backZ - 0.1]), head = add(at, [grip, Wc.handleY + 0.075, Wc.backZ - 0.1]);
      wInk(p, c, seed + 5 + s, [add(at, [s * 0.22, Wc.seat, Wc.backZ]), add(at, [s * 0.235, Wc.handleY - 0.1, Wc.backZ]), foot], {color: frame, weight: 3});
      // The rubber grip stands upright at the handle end, so it shows above and below each fist closed round it (AN07).
      const g0 = camPoint(c, foot), g1 = camPoint(c, head), r = 0.018 * camUnit(c, foot);
      if (g0 && g1) {
        hardFill(p, seed + 9 + s, '#23252b', [[g0[0] - r, g0[1]], [g0[0] + r, g0[1]], [g1[0] + r, g1[1]], [g1[0] - r, g1[1]]]);
        hardFill(p, seed + 12 + s, '#23252b', ell(g1[0], g1[1], r, r, 12));
        hardFill(p, seed + 15 + s, '#23252b', ell(g0[0], g0[1], r, r, 12));
      }
    }
    // Seat and the two footplates lie under the sitter.
    paintBox(p, c, seed + 60, {x0: at[0] - 0.22, x1: at[0] + 0.22, y0: Wc.seat - 0.04, y1: Wc.seat, z0: at[2] - 0.22, z1: at[2] + 0.2}, '#4a505a', {}, {ink: true});
    feet.xs.forEach((x, i) => paintBox(p, c, seed + 80 + i * 6, {x0: x - 0.08, x1: x + 0.08, y0: feet.y - 0.015, y1: feet.y, z0: feet.z - 0.06, z1: feet.z + 0.06}, '#8a9099', {}, {ink: true}));
    return;
  }
  // Front part: the two big wheels (beside the sitter's hips), frame tubes down to the footplates, armrests, small castors.
  wheel(-1, 20); wheel(1, 40);
  for (const s of [-1, 1]) {
    const foot = feet.xs[s < 0 ? 0 : 1];
    wInk(p, c, seed + 66 + s, [add(at, [s * 0.22, Wc.seat, 0.2]), [foot + s * 0.08, feet.y - 0.008, feet.z + 0.06]], {color: frame, weight: 2});
    // A short vertical stem down from under the plate's outer front corner to the castor (fixlist R5).
    const cx = foot + s * 0.08, cz = feet.z + 0.06;
    wInk(p, c, seed + 76 + s, [[cx, feet.y - 0.015, cz], [cx, 0.09, cz]], {color: frame, weight: 2});
    wInk(p, c, seed + 70 + s, [add(at, [s * 0.24, 0.66, -0.2]), add(at, [s * 0.24, 0.66, 0.15])], {color: frame, weight: 2.4}); // armrest
    const cast = camPoint(c, [cx, 0.05, cz]);
    if (cast) hardFill(p, seed + 74 + s, grey, ell(cast[0], cast[1], 0.02 * camUnit(c, at), 0.05 * camUnit(c, at), 10));
  }
};
