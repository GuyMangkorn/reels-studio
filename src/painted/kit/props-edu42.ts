// Kit copy of src/painted/edu42/props.ts (EDU-EP42-SHORT intake, KIT-P01, W8.4, 24 Nov 2026); the episode keeps its own file unchanged and nothing here imports an episode.
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';
import {C} from './set-edu42';

// EDU-EP42-SHORT A10 hand props and A08 sparkle (Boss, W5.2 batch 3, 2026-11-23). World-space props are projected through the plate camera so
// they sit at the hand's depth; picture-space ones take a point and a px-per-metre scale. The kit 3D hands (Hands3D overlay) are drawn over the
// canvas, so a prop painted here sits behind the fingers that wrap round it (the front of the grip), which is the side the lens sees.

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };
/** A circle of radius r about `o` in the plane normal to `ax`, projected; null when any point is behind the lens. */
const ring = (c: YCam, o: V3, ax: V3, r: number, n = 20): Pt[] | null => {
  const e1 = norm(cross(ax, Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), e2 = norm(cross(ax, e1)), out: Pt[] = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, q = camPoint(c, add(add(o, e1, r * Math.cos(a)), e2, r * Math.sin(a))); if (!q) return null; out.push(q); }
  return out;
};
const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), x = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length > 1 && x(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...s].reverse()) { while (up.length > 1 && x(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

export const MUG = {r: 0.042, h: 0.09, enamel: '#ece6d8', rim: '#2e4a6e', coffee: '#3a2416'};
/** The dented enamel camp mug (VD42-11): `base` the bottom centre, `ax` its up axis (world), `level` 0..1 of black coffee. Interior, coffee
 *  surface, then the front wall over it (so a low level hides behind the near rim), a navy rim, a handle on its +side and one dent. `inside`
 *  paints between the coffee surface and the front wall (the pour, fix batch 1), so a stream ends on the surface behind the near wall. */
export const paintMug = (p: Painter, c: YCam, seed: number, base: V3, ax: V3 = [0, 1, 0], level = 0, shadow = false, inside?: () => void) => {
  const a = norm(ax), top = add(base, a, MUG.h), R = ring(c, top, a, MUG.r), B = ring(c, base, a, MUG.r * 0.96), u = camUnit(c, base);
  if (!R || !B) return;
  if (shadow) { const b = camPoint(c, base); if (b) washAt(p, seed + 9, '#3a2a1a', 70, ell(b[0], b[1] + 0.004 * u, MUG.r * 1.5 * u, MUG.r * 0.45 * u, 14), 0.2, 0.2); }
  // handle: a loop on the camera-left side of the body (screen), drawn first so the body overlaps its root
  const hx = Math.min(...R.map((q) => q[0])), hy0 = R.reduce((s, q) => s + q[1], 0) / R.length, hy1 = B.reduce((s, q) => s + q[1], 0) / B.length;
  inkLine(p, seed, [[hx + 2, hy0 + (hy1 - hy0) * 0.2], [hx - 0.03 * u, hy0 + (hy1 - hy0) * 0.3], [hx - 0.03 * u, hy0 + (hy1 - hy0) * 0.7], [hx + 2, hy0 + (hy1 - hy0) * 0.8]], {closed: false, weight: Math.max(1.5, 0.012 * u / 3), color: MUG.enamel, curve: 0.6, still: true});
  hardFill(p, seed + 1, mixColor(MUG.enamel, '#8a7f70', 0.35), R);
  if (level > 0.02) { const L = ring(c, add(base, a, MUG.h * Math.min(0.95, level)), a, MUG.r * 0.95); if (L) { hardFill(p, seed + 2, MUG.coffee, L); washAt(p, seed + 3, '#7a5236', 90, L.filter((_, i) => i < 7), 0.3, 0.2); } }
  inside?.();
  // front wall: the hull of the bottom ring and the near half of the rim (the half whose points are lower on screen than the rim centre)
  const rc = R.reduce((s, q) => s + q[1], 0) / R.length, front = hullOf([...B, ...R.filter((q) => q[1] >= rc - 0.5)]);
  hardFill(p, seed + 4, MUG.enamel, front);
  washAt(p, seed + 5, '#b8ad98', 110, front.map(([x, y]): Pt => [x + 0.012 * u, y]), 0.3, 0.2);
  // the dent: a small shaded crescent low on the body
  const mb = camPoint(c, add(base, a, MUG.h * 0.35));
  if (mb) washAt(p, seed + 6, '#9b917f', 120, ell(mb[0] + 0.01 * u, mb[1], 0.012 * u, 0.016 * u, 10), 0.3, 0.2);
  inkLine(p, seed + 7, R, {weight: Math.max(1.2, 0.006 * u), color: MUG.rim, still: true});
  inkLine(p, seed + 8, front, {weight: 0.7, color: '#5a4c3a', still: true});
};

/** The steel thermos held by its body: `mid` the grip centre, `ax` its up axis (cap end), cap off and the spout open while pouring. */
export const paintThermosHeld = (p: Painter, c: YCam, seed: number, mid: V3, ax: V3, pouring = false) => {
  const a = norm(ax), r = 0.04, b = add(mid, a, -0.13), t = add(mid, a, 0.14), B = ring(c, b, a, r, 16), T = ring(c, t, a, r * 0.85, 16);
  if (!B || !T) return null;
  const body = hullOf([...B, ...T]);
  hardFill(p, seed, '#8e959a', body);
  const pb = camPoint(c, b), pt = camPoint(c, t), u = camUnit(c, mid);
  if (pb && pt) {
    const nx = -(pt[1] - pb[1]), ny = pt[0] - pb[0], n = Math.hypot(nx, ny) || 1, o = 0.4 * r * u;
    inkLine(p, seed + 1, [[pb[0] + (nx / n) * o, pb[1] + (ny / n) * o], [pt[0] + (nx / n) * o, pt[1] + (ny / n) * o]], {closed: false, weight: 0.012 * u / 2, color: '#d3d8dc', still: true});
  }
  hardFill(p, seed + 2, pouring ? '#1e2124' : '#3b3f44', T);
  inkLine(p, seed + 3, body, {weight: 0.8, color: '#3b3f44', still: true});
  return camPoint(c, t);
};

/** Black coffee pouring from the thermos mouth `from` to the surface `to` (picture px), fix batch 1 (viewer check 23 Nov 2026: the old
 *  constant-width ink line read as a straw). A parabola leaving along the thermos axis `dir` (screen unit vector), a brown ribbon that is
 *  widest at the lip (`w` px), thins as it falls and speeds up, and widens again where it lands; a warm highlight down its lit edge, a
 *  ring of splash on the surface and a few drops. `f` the frame (the ribbon wobbles a little so it reads as liquid). */
export const paintPour = (p: Painter, seed: number, from: Pt, to: Pt, w: number, dir: Pt = [0, 1], f = 0) => {
  const d = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1, dn = Math.hypot(dir[0], dir[1]) || 1;
  // control point along the exit direction, kept above the landing point so the stream only falls
  const k = 0.5 * d, c1: Pt = [from[0] + (dir[0] / dn) * k, Math.min(from[1] + (dir[1] / dn) * k, to[1] - 0.2 * d)];
  const at = (t: number): Pt => [(1 - t) ** 2 * from[0] + 2 * (1 - t) * t * c1[0] + t * t * to[0], (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * c1[1] + t * t * to[1]];
  const n = 14, L: Pt[] = [], R: Pt[] = [], mid: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = at(t), q2 = at(Math.min(1, t + 0.01)), q1 = at(Math.max(0, t - 0.01));
    const tx = q2[0] - q1[0], ty = q2[1] - q1[1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
    // half width: full at the lip, 45 % in the fall, back up to 80 % at the splash; a small travelling wobble
    const hw = 0.5 * w * (1 - 0.55 * Math.sin(Math.min(1, t / 0.85) * Math.PI / 2) + 0.35 * Math.max(0, (t - 0.85) / 0.15)) * (1 + 0.08 * Math.sin(f * 1.3 + t * 9));
    L.push([q[0] + nx * hw, q[1] + ny * hw]); R.push([q[0] - nx * hw, q[1] - ny * hw]); mid.push(q);
  }
  hardFill(p, seed, '#4a2714', [...L, ...[...R].reverse()]);
  // lit edge: a thin warm highlight down the screen-left side of the ribbon (the doorway light), stopping short of the ends
  const mx = (q: Pt[]) => q.reduce((t, v) => t + v[0], 0), lit = mx(L) < mx(R) ? L : R;
  inkLine(p, seed + 1, lit.slice(1, n - 1).map(([x, y], i): Pt => [x + (mid[i + 1][0] - x) * 0.45, y + (mid[i + 1][1] - y) * 0.45]), {closed: false, weight: Math.max(1, 0.22 * w), color: '#c08a52', curve: 0.5, still: true});
  // splash on the surface: a lighter crown ring and two drops jumping out
  washAt(p, seed + 2, '#8a5a34', 160, ell(to[0], to[1], w * 1.6, w * 0.55, 12), 0.2, 0.2);
  hardFill(p, seed + 3, '#6b4228', ell(to[0], to[1], w * 0.9, w * 0.32, 10));
  [-1, 1].forEach((s, j) => { const ph = (f * 0.4 + j * 0.5) % 1; hardFill(p, seed + 4 + j, '#4a2a16', ell(to[0] + s * w * (0.8 + 0.8 * ph), to[1] - w * (0.9 * Math.sin(ph * Math.PI)), w * 0.18, w * 0.22, 6)); });
};

/** Fah's blue enamel cup with the wet toothbrush, held: `g` the hand point (px), `u` px per metre. */
export const paintCupPx = (p: Painter, seed: number, g: Pt, u: number) => {
  const r = 0.043 * u, h = 0.09 * u, b: Pt = [g[0], g[1] + h * 0.45], t: Pt = [g[0], g[1] - h * 0.55];
  hardFill(p, seed, C.cup, [[b[0] - r, b[1]], [b[0] + r, b[1]], [t[0] + r * 1.05, t[1]], [t[0] - r * 1.05, t[1]]]);
  hardFill(p, seed + 1, '#f2f0ea', ell(t[0], t[1], r * 1.05, r * 0.3, 12).filter((_, i) => i < 7));
  inkLine(p, seed + 2, [[t[0] - 0.01 * u, t[1] + 0.02 * u], [t[0] + 0.05 * u, t[1] - 0.1 * u]], {closed: false, weight: Math.max(1.5, 0.01 * u), color: '#e9d36a', still: true});
  hardFill(p, seed + 3, '#f7f7f2', ell(t[0] + 0.052 * u, t[1] - 0.11 * u, 0.008 * u, 0.018 * u, 10));
};

/** Toothbrush held upright in a fist at `g` (px): yellow handle, white bristles at the top, a water bead. */
export const paintToothbrushPx = (p: Painter, seed: number, g: Pt, u: number, lean = 0.25) => {
  const top: Pt = [g[0] + lean * 0.16 * u, g[1] - 0.16 * u], bot: Pt = [g[0] - lean * 0.03 * u, g[1] + 0.03 * u];
  inkLine(p, seed, [bot, top], {closed: false, weight: Math.max(2, 0.012 * u), color: '#e9d36a', still: true});
  hardFill(p, seed + 1, '#fbfbf6', ell(top[0] + 0.01 * u, top[1] + 0.012 * u, 0.009 * u, 0.02 * u, 10));
  hardFill(p, seed + 2, '#dff3ff', ell(top[0] + 0.018 * u, top[1] - 0.008 * u, 0.005 * u, 0.005 * u, 8));
};

/** Cream towel draped over a shoulder: `sh` the shoulder point and `neck` the neck base (px), `u` px per metre. Fix batch 2 (viewer check
 *  fix 1, 23 Nov 2026: the short shaded band read as a cardboard box held at the shoulder): soft cloth laid over the shoulder top between the
 *  neck and the shoulder point, a rounded crown over the top, one long front end (0.27 m) hanging down the chest with a slight swing toward
 *  the midline, sagging sides, a wavy hem, two long soft folds with shade between them, one teal stripe near the hem, and a soft contact
 *  shadow on the fleece. No straight edges: every outline is sampled densely and curved. */
export const paintTowelPx = (p: Painter, seed: number, sh: Pt, neck: Pt, u: number) => {
  const dx = sh[0] - neck[0], dy = sh[1] - neck[1], c: Pt = [neck[0] + 0.58 * dx, neck[1] + 0.58 * dy], half = 0.055 * u, len = 0.27 * u;
  const inw = Math.sign(neck[0] - sh[0]) || -1; // screen direction toward the neck
  // centre line of the hanging end: from the crown down, swinging a little toward the midline, with a soft S
  const mid = (t: number): Pt => [c[0] + inw * (0.025 * u * t * t) + 0.006 * u * Math.sin(t * Math.PI * 1.3), c[1] + t * len];
  const wAt = (t: number) => half * (1 + 0.12 * t) * (1 - 0.1 * Math.sin(t * Math.PI));
  const n = 18, left: Pt[] = [], right: Pt[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, m = mid(t), w = wAt(t); left.push([m[0] - w, m[1]]); right.push([m[0] + w, m[1]]); }
  // the crown: the cloth arches over the shoulder top (above the shoulder line), rounded
  const crown: Pt[] = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (i / 10); crown.push([c[0] - half * 1.05 * Math.cos(a), c[1] - 0.028 * u * Math.sin(a) - 0.004 * u]); }
  // wavy hem from the right corner back to the left corner
  const hem: Pt[] = []; for (let i = 0; i <= 10; i++) { const t = i / 10, m = mid(1), w = wAt(1); hem.push([m[0] + w - 2 * w * t, m[1] + 0.012 * u * Math.sin(t * Math.PI * 2.5) + 0.006 * u]); }
  const shape: Pt[] = [...crown, ...right.slice(1), ...hem, ...left.slice(1, -1).reverse()];
  // contact shadow on the fleece (inner side and under the hem), then the cloth
  washAt(p, seed + 9, '#2a4a48', 70, shape.map(([x, y]) => [x + inw * 0.012 * u, y + 0.01 * u] as Pt), 0.5, 0.3);
  hardFill(p, seed, '#efe2c4', shape);
  // folds: two long soft creases; the shade between them and down the inner edge gives the cloth its roundness
  [-0.35, 0.3].forEach((k, j) => {
    const line: Pt[] = []; for (let i = 2; i <= n; i++) { const t = i / n, m = mid(t); line.push([m[0] + k * wAt(t) + 0.004 * u * Math.sin(t * 7 + j), m[1]]); }
    washAt(p, seed + 1 + j, '#c4ab80', 110, [...line.map(([x, y]) => [x - 0.006 * u, y] as Pt), ...line.slice().reverse().map(([x, y]) => [x + 0.008 * u, y] as Pt)], 0.4, 0.3);
    inkLine(p, seed + 3 + j, line, {closed: false, weight: Math.max(1, 0.004 * u), color: '#b39a70', curve: 0.6, still: true});
  });
  washAt(p, seed + 5, '#bfa477', 120, [...left.slice(1), ...left.slice(1).reverse().map(([x, y]) => [x + 0.022 * u, y] as Pt)], 0.4, 0.3);
  // the roll where the cloth turns over the shoulder: a soft arc just under the crown
  inkLine(p, seed + 6, crown.slice(1, -1).map(([x, y]) => [x, y + 0.02 * u] as Pt), {closed: false, weight: Math.max(1, 0.004 * u), color: '#b39a70', curve: 0.6, still: true});
  // one teal stripe near the hem, following the wave
  inkLine(p, seed + 7, hem.map(([x, y]) => [x, y - 0.035 * u] as Pt), {closed: false, weight: Math.max(2, 0.009 * u), color: '#3f8f8c', curve: 0.5, still: true});
  inkLine(p, seed + 8, shape, {weight: 0.9, color: '#9c8660', curve: 0.5, still: true});
};

/** A08 minty sparkle: four-point twinkles round `o` (px) in a ring of radius `r`; `n` twinkles shown (fizzle = fewer), `f` the ambient clock. */
export const paintSparkle = (p: Painter, seed: number, o: Pt, r: number, n: number, f: number, size = 1, col = '#eafff6') => {
  const all = 7;
  for (let k = 0; k < Math.min(all, Math.ceil(n)); k++) {
    const a = k * 2.4 + 0.6, rr = r * (0.75 + 0.3 * ((k * 0.37) % 1)), x = o[0] + rr * Math.cos(a), y = o[1] + rr * Math.sin(a) * 0.7;
    const tw = 0.55 + 0.45 * Math.sin(f * 0.7 + k * 1.9), s = size * (10 + 7 * ((k * 0.53) % 1)) * tw * (k + 1 > n ? n - k : 1);
    if (s <= 0.5) continue;
    washAt(p, seed + k * 3, '#c9fff0', 120, ell(x, y, s * 1.3, s * 1.3, 10), 0.4, 0.2);
    hardFill(p, seed + k * 3 + 1, col, [[x, y - s * 1.6], [x + s * 0.28, y - s * 0.28], [x + s * 1.6, y], [x + s * 0.28, y + s * 0.28], [x, y + s * 1.6], [x - s * 0.28, y + s * 0.28], [x - s * 1.6, y], [x - s * 0.28, y - s * 0.28]]);
    hardFill(p, seed + k * 3 + 2, '#ffffff', ell(x, y, s * 0.3, s * 0.3, 8));
  }
};
