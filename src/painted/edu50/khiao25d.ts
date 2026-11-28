import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import {CHAM_VARIANTS, type ChamPalette} from '../survival/beast-chameleon';
import {brTop} from './set';

// SPIKE (EDU-EP50-SHORT, Boss, 28 Nov 2026; user question "2.5D vs the current creature"). Not production, not user-approved.
// Khiao drawn as a flat side-view painted figure: designed in creature-local 2D metres (s forward from the body anchor, h up from the BR-1 top line),
// placed on the branch in world metres and squared to the lens like painted people (a card facing the camera; its x axis follows the branch's screen
// line through the anchor so the feet stay on the bark at any yaw, its size from camUnit at the anchor). No volume: the view is always a pure profile.
// Palettes are the AS-CHAM-KHIAO-R1 ones (beast-chameleon.ts) so colour matches the current model.

type L2 = [number, number];
export type Khiao25Pose = {
  /** skin: rest/flush/drab palettes; `to` + `t` runs the snout-to-tail wash front (t 0..1). */ skin: {from: string; to?: string; t?: number};
  /** display 0..1: taller body, throat puffed, casque up. */ display?: number;
  /** pupil direction in the turret (unit-circle offset, s forward, h up): [1, 0] forward, [0, 0] on the lens. */ look?: L2;
};
export type Khiao25Place = {at: number; dir: 1 | -1; seed: number};

const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Closed Catmull-Rom through key points (n samples per span). */
const cr = (k: L2[], n = 6, closed = true): L2[] => {
  const out: L2[] = [], m = k.length, at = (i: number) => k[closed ? (i + m) % m : Math.max(0, Math.min(m - 1, i))];
  for (let i = 0; i < (closed ? m : m - 1); i++) { const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)) as L2); } }
  if (!closed) out.push(k[m - 1]);
  return out;
};
/** Keep the part of a polygon with s >= c (or s <= c when `below`). */
const clipS = (q: L2[], c: number, below = false): L2[] => {
  const out: L2[] = [], inn = (p: L2) => (below ? p[0] <= c : p[0] >= c);
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if (inn(a)) out.push(a); if (inn(a) !== inn(b)) { const k = (c - a[0]) / (b[0] - a[0]); out.push([c, a[1] + (b[1] - a[1]) * k]); } });
  return out;
};
const circ = (c: L2, r: number, n = 20): L2[] => Array.from({length: n}, (_, i) => [c[0] + r * Math.cos((i / n) * 6.2832), c[1] + r * Math.sin((i / n) * 6.2832)] as L2);
/** Tapered limb segment a -> b with round ends (half widths ra, rb). */
const seg = (a: L2, b: L2, ra: number, rb: number): L2[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, out: L2[] = [];
  for (let i = 0; i <= 8; i++) { const an = Math.PI / 2 + (i / 8) * Math.PI, c = Math.cos(an), s = Math.sin(an); out.push([b[0] + rb * (ux * c - uy * s), b[1] + rb * (uy * c + ux * s)]); }
  for (let i = 0; i <= 8; i++) { const an = -Math.PI / 2 + (i / 8) * Math.PI, c = Math.cos(an), s = Math.sin(an); out.push([a[0] - ra * (ux * c - uy * s), a[1] - ra * (uy * c + ux * s)]); }
  return out;
};

/** The side silhouette (head + body, one closed outline) and the landmark points, for a display amount d. */
const shape = (d: number) => {
  const body: L2[] = [[-0.060, 0.042], [-0.050, 0.054], [-0.032, 0.063 + 0.004 * d], [-0.010, 0.068 + 0.008 * d], [0.012, 0.067 + 0.008 * d], [0.028, 0.062 + 0.005 * d], [0.035, 0.061 + 0.004 * d],
    [0.039, 0.073 + 0.006 * d], [0.049, 0.070 + 0.003 * d], [0.060, 0.066], [0.071, 0.061], [0.080, 0.054], [0.0868, 0.0475], [0.0885, 0.0425], [0.0862, 0.0372],
    [0.075, 0.0335], [0.061, 0.0305 - 0.007 * d], [0.047, 0.030 - 0.006 * d], [0.036, 0.0315], [0.024, 0.027 - 0.002 * d], [0.000, 0.0235 - 0.003 * d], [-0.025, 0.0245 - 0.003 * d], [-0.045, 0.029], [-0.060, 0.034]];
  const sil = cr(body, 6), topN = 13 * 6;   // samples 0..topN run along the top (tail root -> snout), the rest along the underside
  const line = (pts: L2[]) => (s: number) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; if ((a[0] - s) * (b[0] - s) <= 0 && a[0] !== b[0]) return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]); } return pts[0][1]; };
  return {sil, top: line(sil.slice(0, topN)), bot: line(sil.slice(topN).reverse())};
};

/** Paint Khiao 2.5D. Returns the drawn screen polygons (bark masks) and the world x of the four feet and of the vent/neck (contact shade). */
export const paintKhiao25 = (p: Painter | null, cam: YCam, pl: Khiao25Place, pose: Khiao25Pose) => {
  const d = pose.display ?? 0, S = CHAM_VARIANTS.KHIAO.palettes, A = S[pose.skin.from], B = S[pose.skin.to ?? pose.skin.from], t = pose.skin.to ? pose.skin.t ?? 0 : 0;
  const lift = 0.003 * d;   // display: straighter legs, body up
  // card frame: anchor on the BR-1 top line, x along the branch's screen line (forward = pl.dir), y perpendicular (up)
  const A3: V3 = [pl.at, brTop(pl.at), 0], a = camPoint(cam, A3) as Pt, b = camPoint(cam, [pl.at + 0.05, brTop(pl.at + 0.05), 0]) as Pt, u = camUnit(cam, A3);
  const bl = Math.hypot(b[0] - a[0], b[1] - a[1]), bx: Pt = [(b[0] - a[0]) / bl, (b[1] - a[1]) / bl], ex: Pt = [bx[0] * pl.dir, bx[1] * pl.dir], ey: Pt = [bx[1], -bx[0]];
  const P = ([s, h]: L2): Pt => [a[0] + u * (s * ex[0] + h * ey[0]), a[1] + u * (s * ex[1] + h * ey[1])];
  const Q = (q: L2[]) => q.map(P), up = (q: L2[], k: number): L2[] => q.map(([s, h]) => [s, h + k]);
  const {sil: sil0, top, bot} = shape(d), sil = up(sil0, lift);
  // skin colour along the wash path (snout 0 -> tail tip): front at t x 0.25 m, soft 1.5 cm edge
  const PATH = 0.25, front = t * PATH, mixAt = (q: number) => sm(front + 0.012, front - 0.012, q), col = (key: keyof ChamPalette, q: number) => mixColor(A[key], B[key], pose.skin.to ? mixAt(q) : 0);
  const qOfS = (s: number) => 0.0885 - s;
  const masks: Pt[][] = [], fill = (seed: number, c: string, q: L2[], mask = true) => { const sp = Q(q); if (p) hardFill(p, seed, c, sp); if (mask) masks.push(sp); return sp; };
  const ink = (id: number, q: L2[], o: {w?: number; c?: string; open?: boolean} = {}) => { if (p) inkLine(p, id, Q(q), {closed: !o.open, weight: o.w ?? 1.1, color: o.c ?? '#22301a', still: true, curve: 0.2}); };
  const sd = pl.seed;
  // ---- legs: [shoulder/hip, elbow/knee, wrist/hock, foot on the bark]; AQ01 elbow back, wrist joint below; AQ02 knee forward, hock back
  const legs: {id: string; j: L2[]; far: boolean}[] = [
    {id: 'FL', far: true, j: [[0.024, 0.036], [0.015, 0.020], [0.040, 0.0065], [0.044, 0]]},
    {id: 'HL', far: true, j: [[-0.046, 0.036], [-0.034, 0.021], [-0.058, 0.0065], [-0.057, 0]]},
    {id: 'FR', far: false, j: [[0.022, 0.038], [0.009, 0.021], [0.026, 0.0065], [0.029, 0]]},
    {id: 'HR', far: false, j: [[-0.044, 0.037], [-0.029, 0.022], [-0.045, 0.0065], [-0.041, 0]]},
  ].map((l) => ({...l, j: l.j.map(([s, h], i) => [s, i < 2 ? h + lift : i === 2 ? h + lift * 0.3 : h] as L2)}));
  const paintLeg = (l: (typeof legs)[number], k: number) => {
    const s0 = l.j[0][0], c0 = col('base', qOfS(s0)), c = l.far ? mixColor(c0, '#1c2a14', 0.38) : mixColor(c0, '#2a3a1c', 0.08), [sh, el, wr, ft] = l.j;
    // r2: one continuous chain (shoulder/hip -> elbow/knee -> wrist), sturdy widths, side contours inked open so the top melts into the flank
    const hind = l.id[0] === 'H', w = hind ? [0.0072, 0.0050, 0.0038] : [0.0064, 0.0047, 0.0037], ch = [sh, el, wr];
    const nrm2 = (i: number): L2 => { const a0 = ch[Math.max(0, i - 1)], b0 = ch[Math.min(2, i + 1)], dx = b0[0] - a0[0], dy = b0[1] - a0[1], q = Math.hypot(dx, dy) || 1; return [-dy / q, dx / q]; };
    const sideL = ch.map((q, i) => [q[0] + nrm2(i)[0] * w[i], q[1] + nrm2(i)[1] * w[i]] as L2), sideR = ch.map((q, i) => [q[0] - nrm2(i)[0] * w[i], q[1] - nrm2(i)[1] * w[i]] as L2);
    const limbPoly: L2[] = [...cr(sideL, 5, false), ...cr(sideR, 5, false).reverse()];
    // mitten: two fat splayed toe bundles from the wrist (zygodactyl); the near foot wraps down the near face of the branch, the far foot shows its bundles on top only
    const tips: L2[] = l.far ? [[ft[0] + 0.0060, 0.0005], [ft[0] - 0.0060, 0.0005]] : [[ft[0] + 0.0085, -0.0105], [ft[0] - 0.0075, -0.0100]];
    const toes = tips.map((tp) => seg([wr[0] + (tp[0] - wr[0]) * 0.1, wr[1]], tp, 0.0042, 0.0046));
    fill(sd + k * 20, c, limbPoly, !l.far);
    toes.forEach((q, i) => fill(sd + k * 20 + 2 + i, mixColor(c, '#3a3020', 0.12), q, !l.far));
    const ic = l.far ? '#1c2614' : '#22301a', iw = l.far ? 0.8 : 1.1;
    ink(sd + k * 40, cr(sideL, 5, false), {open: true, w: iw, c: ic}); ink(sd + k * 40 + 1, cr(sideR, 5, false), {open: true, w: iw, c: ic});
    toes.forEach((q, i) => ink(sd + k * 40 + 2 + i, q, {w: iw * 0.9, c: ic}));
    if (!l.far) tips.forEach((tp, i) => ink(sd + k * 40 + 5 + i, [[tp[0] + (i ? -0.0016 : 0.0016), tp[1] - 0.0016], [tp[0] + (i ? -0.003 : 0.003), tp[1] - 0.0042]], {open: true, w: 1.3, c: '#2a2014'}));
  };
  legs.filter((l) => l.far).forEach((l, i) => paintLeg(l, 10 + i));
  // ---- tail: clothoid from the vent going back and down, curvature rising so it rolls into a coil under the branch (ventral side in)
  const TL = 0.165, n = 90, tc: L2[] = [[-0.056, 0.039 + lift]];
  let th = Math.PI + 0.28;
  for (let i = 1; i <= n; i++) { const uu = (i / n) * TL, k = 3.5 + 165 * Math.pow(uu / TL, 2.4) * (0.9 + 0.1 * d); th += k * (TL / n); const [x, y] = tc[i - 1]; tc.push([x + Math.cos(th) * (TL / n), y + Math.sin(th) * (TL / n)]); }
  const tw = (i: number) => 0.0078 * Math.pow(1 - i / n, 0.85) + 0.0011;
  const nor = (i: number): L2 => { const [a0, b0] = [tc[Math.max(0, i - 1)], tc[Math.min(n, i + 1)]], dx = b0[0] - a0[0], dy = b0[1] - a0[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
  const side = (i: number, sg: number): L2 => [tc[i][0] + sg * nor(i)[0] * tw(i), tc[i][1] + sg * nor(i)[1] * tw(i)];
  const tailPoly: L2[] = [...tc.map((_, i) => side(i, 1)), ...tc.map((_, i) => side(n - i, -1))];
  const qTail = (i: number) => qOfS(-0.056) + (i / n) * TL;
  fill(sd + 200, col('base', qTail(0)), tailPoly);
  // the wash front on the tail, then tail bands (the bar colour), in pieces along the path
  for (let i = 0; i < n; i += 3) { const j = Math.min(n, i + 3), band = Math.floor((i / n) * 9) % 2 === 1 && i / n < 0.8;
    const c = band ? mixColor(col('base', qTail(i)), col('bar', qTail(i)), 0.55) : col('base', qTail(i));
    if (c !== col('base', qTail(0)) || band) fill(sd + 210 + i, c, [side(i, 1), side(j, 1), side(j, -1), side(i, -1)], false); }
  if (p) washAt(p, sd + 260, '#1c2a14', 55, Q([...tc.slice(0, n - 4).map((_, i) => side(i, -1)), ...tc.slice(0, n - 4).map((_, i) => tc[n - 4 - i])]), 0.15, 0.35);
  ink(sd + 270, tailPoly, {w: 1.0});
  // ---- body + head fill; the wash front clipped along s; a shade wash along the belly, a lit wash along the back
  const sF = 0.0885 - front;
  fill(sd + 300, A.base, sil);
  if (pose.skin.to && t > 0) [[sF + 0.012, 0.35], [sF + 0.004, 0.7], [sF - 0.004, 1]].forEach(([c, m], i) => { const part = clipS(sil, c); if (part.length > 2) fill(sd + 310 + i, mixColor(A.base, B.base, m), part, false); });
  // head: a touch warmer/lighter than the body (palette `head`) from the neck forward
  const warm = pose.skin.to ? mixAt(0.02) : pose.skin.from === 'flush' ? 1 : 0, headCol = mixColor(col('head', 0.02), '#f5b443', 0.32 * warm), hd = clipS(sil, 0.038);
  if (hd.length > 2) fill(sd + 320, headCol, hd, false);
  // vertical bars: 6 tapered bands from the lateral stripe to near the crest (AS-CHAM-KHIAO-R1 bars n 6), plus the pale lateral stripe and the lip
  [0.030, 0.0165, 0.003, -0.011, -0.025, -0.039].forEach((s0, i) => {
    const w = 0.0034 * (1 + 0.15 * Math.sin(i * 2.1)), y0 = bot(s0) + lift + 0.006, y1 = top(s0) + lift - 0.004;
    fill(sd + 330 + i, mixColor(col('base', qOfS(s0)), col('bar', qOfS(s0)), 0.72), [[s0 - w, y0], [s0 + w, y0], [s0 + w * 0.6 + 0.001, y1], [s0 - w * 0.6 + 0.001, y1]], false);
  });
  const stripe: L2[] = cr([[0.046, 0.0335], [0.030, 0.0315], [0.0, 0.0285], [-0.030, 0.0295], [-0.050, 0.0335]], 5, false), sw = 0.0016;
  fill(sd + 340, col('stripe', 0.07), up([...stripe.map(([s, h]) => [s, h + sw] as L2), ...stripe.slice().reverse().map(([s, h]) => [s, h - sw] as L2)], lift), false);
  const mouth: L2[] = [[0.0878, 0.0405], [0.080, 0.0375], [0.068, 0.036], [0.056, 0.0365], [0.050, 0.0385]];
  fill(sd + 345, col('lip', 0.01), up([...mouth.slice(0, 4), [0.056, 0.0335], [0.068, 0.0335], [0.080, 0.0350], [0.0865, 0.0385]], lift), false);
  if (p) {   // volume washes: belly shade (watercolour bleed), back light
    washAt(p, sd + 350, '#14240e', 110, Q(up([...cr([[0.036, 0.0315], [0.024, 0.027], [0.0, 0.0235], [-0.025, 0.0245], [-0.045, 0.029], [-0.058, 0.034]], 4, false), [-0.056, 0.040], [-0.040, 0.0355], [0.0, 0.030], [0.030, 0.034]], lift)), 0.2, 0.4);
    washAt(p, sd + 351, '#fff4c8', 85, Q(up([...cr([[-0.050, 0.054], [-0.032, 0.063], [-0.010, 0.068], [0.012, 0.067], [0.028, 0.062]], 4, false).map(([s, h]) => [s, h + 0.006 * d * sm(-0.05, -0.01, s)] as L2), [0.026, 0.057], [0.0, 0.0605], [-0.030, 0.056], [-0.048, 0.050]], lift)), 0.2, 0.4);
  }
  // dorsal crest: small cones along the spine
  for (let i = 0; i < 9; i++) { const s0 = 0.028 - i * 0.0088, h0 = top(s0) + lift - 0.0008; fill(sd + 360 + i, col('crest', qOfS(s0)), [[s0 - 0.0028, h0], [s0 + 0.0028, h0], [s0 - 0.0006, h0 + 0.0042 - i * 0.0002]], true); ink(sd + 380 + i, [[s0 - 0.0028, h0], [s0 - 0.0006, h0 + 0.0042 - i * 0.0002], [s0 + 0.0028, h0]], {open: true, w: 0.7}); }
  ink(sd + 400, sil, {w: 1.25});
  // casque ridge and rostral ridge (ink), mouth line
  ink(sd + 401, up([[0.0385, 0.0715 + 0.006 * d], [0.046, 0.062], [0.054, 0.0605]], lift), {open: true, w: 0.8});
  ink(sd + 402, up([[0.068, 0.0605], [0.076, 0.0545], [0.0855, 0.0465]], lift), {open: true, w: 0.7});
  ink(sd + 403, up(mouth, lift), {open: true, w: 1.0});
  // ---- the turret eye: a big cone of skin with ring folds, the small pupil free to aim (pose.look)
  const ec: L2 = [0.0615, 0.0525 + lift], er = 0.0098, lk = pose.look ?? [1, 0];
  fill(sd + 420, mixColor(headCol, '#2a3a1c', 0.06), circ(ec, er, 28));
  if (p) washAt(p, sd + 421, '#14240e', 60, Q(circ([ec[0] - 0.002, ec[1] - 0.003], er * 0.8, 18)), 0.15, 0.3);
  const pc: L2 = [ec[0] + lk[0] * er * 0.42, ec[1] + lk[1] * er * 0.42];
  [0.82, 0.62].forEach((k, i) => ink(sd + 422 + i, circ([ec[0] + (pc[0] - ec[0]) * (1 - k), ec[1] + (pc[1] - ec[1]) * (1 - k)], er * k, 24), {w: 0.9, c: mixColor(headCol, '#1c2614', 0.7)}));
  fill(sd + 425, A.iris === B.iris ? A.iris : mixColor(A.iris, B.iris, mixAt(0.02)), circ(pc, er * 0.36, 18));
  fill(sd + 426, '#0b0a08', circ(pc, er * 0.24, 16));
  fill(sd + 427, '#fbf6e6', circ([pc[0] + er * 0.08, pc[1] + er * 0.1], er * 0.08, 8));
  ink(sd + 428, circ(ec, er, 28), {w: 1.1});
  ink(sd + 429, circ(pc, er * 0.36, 18), {w: 0.8});
  // ---- near legs over the body
  legs.filter((l) => !l.far).forEach((l, i) => paintLeg(l, 20 + i));
  const wx = (s: number) => pl.at + s * pl.dir;
  return {masks, feet: legs.map((l) => wx(l.j[3][0])), belly: [wx(-0.056), wx(0.036)] as [number, number], gap: 0.023 + lift};
};
