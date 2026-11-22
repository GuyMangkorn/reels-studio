import type {Painter, Pt} from '../kit/painter';
import {hash} from '../kit/hash';
import {EG, lineW} from './style';

// EDU-EP35-SHORT hero flake `new: limestone-ostracon` (Film, W3.1 group 1, 2026-11-22; brief VD35-08). A painted reconstruction of the absence
// register: cream limestone, an irregular flake about 1.4 : 1 with a chipped corner, both sides written. The writing is a DRAWN APPROXIMATION of
// hieratic (invented strokes from a few primitives, no real sign traced), rows read right to left: a check tick, a black name group, black date
// strokes, and on some rows a RED reason written ABOVE the dates (N1: never the whole flake red). One outline function serves every space
// (stand, insert, corner inset, case), so the object stays one object (brief contact/identity seam).

/** Outline in unit space (x −0.5..0.5 by y −0.36..0.36), clockwise, with a chipped notch at the upper right. `side` 'back' mirrors it (flipped
 *  about the vertical axis). */
export const flakeOutline = (side: 'front' | 'back' = 'front'): Pt[] => {
  const raw: Pt[] = [
    [-0.47, -0.2], [-0.41, -0.31], [-0.25, -0.355], [-0.04, -0.34], [0.16, -0.36], [0.3, -0.33], [0.34, -0.27], [0.4, -0.29], [0.47, -0.2],
    [0.5, -0.04], [0.48, 0.13], [0.42, 0.27], [0.27, 0.35], [0.06, 0.33], [-0.15, 0.36], [-0.33, 0.32], [-0.45, 0.2], [-0.5, 0.02],
  ];
  return side === 'back' ? raw.map(([x, y]) => [-x, y] as Pt).reverse() : raw;
};

/** Half-width of the outline at unit height y (scan of the polygon), for fitting rows inside the stone. */
const spanAt = (o: Pt[], y: number): [number, number] => {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < o.length; i++) {
    const [ax, ay] = o[i], [bx, by] = o[(i + 1) % o.length];
    if ((ay - y) * (by - y) > 0 || ay === by) continue;
    const x = ax + ((y - ay) / (by - ay)) * (bx - ax);
    lo = Math.min(lo, x); hi = Math.max(hi, x);
  }
  return [lo, hi];
};

/**
 * Invented hieratic-like signs in a unit box (x 0 at the right edge going left, y −0.5..0.5), each a few reed strokes. They are NOT real signs: shapes
 * were drawn to read as flowing ink with hooks and wedges, avoiding bars, circles and S-curves that read as Latin letters or digits (no number on
 * screen). `tall` signs fill the row height; flat ones stack two to a column (hieratic groups stack flat signs).
 */
type Sign = {w: number; tall: boolean; strokes: Pt[][]};
const SIGNS: Sign[] = [
  {w: 0.4, tall: true, strokes: [[[0, -0.5], [-0.08, -0.2], [-0.1, 0.15], [-0.24, 0.38], [-0.36, 0.28]], [[-0.04, -0.4], [-0.24, -0.3]]]},
  {w: 0.45, tall: true, strokes: [[[-0.05, -0.45], [-0.22, -0.3], [-0.1, -0.1], [-0.24, 0.2], [-0.08, 0.45]], [[-0.26, 0.0], [-0.42, 0.16]]]},
  {w: 0.6, tall: true, strokes: [[[0, -0.2], [-0.13, -0.36], [-0.26, -0.14], [-0.3, 0.2], [-0.56, 0.32]], [[-0.22, 0.3], [-0.27, 0.46]]]},
  {w: 0.55, tall: true, strokes: [[[0, 0.12], [-0.16, -0.32], [-0.36, -0.26], [-0.3, 0.08], [-0.52, 0.3]]]},
  {w: 0.8, tall: false, strokes: [[[0, 0], [-0.3, -0.08], [-0.66, 0.03], [-0.76, -0.14]]]},
  {w: 0.6, tall: false, strokes: [[[0, -0.12], [-0.25, -0.22], [-0.5, 0.02], [-0.6, 0.16]]]},
  {w: 0.34, tall: false, strokes: [[[0, -0.04], [-0.06, 0.04]], [[-0.14, -0.14], [-0.26, -0.02], [-0.3, 0.14]]]},
  {w: 0.55, tall: false, strokes: [[[0, 0.06], [-0.2, -0.12], [-0.45, -0.06], [-0.52, 0.12]]]},
  {w: 0.7, tall: false, strokes: [[[0, -0.1], [-0.12, 0.1], [-0.4, 0.06], [-0.68, -0.08]], [[-0.3, -0.26], [-0.36, -0.12]]]},
];
const TALL = SIGNS.filter((g) => g.tall), FLAT = SIGNS.filter((g) => !g.tall);

/** A group of `n` sign columns written right to left from x (row centre y, row height sz); returns strokes and the x where it ends. */
export const group = (seed: number, n: number, x: number, y: number, sz: number) => {
  const strokes: Pt[][] = [];
  let cx = x;
  const put = (g: Sign, ox: number, oy: number, k: number) => g.strokes.forEach((st) => strokes.push(st.map(([u, v]) => [ox + u * sz * k + (hash(seed + u * 9 + v) - 0.5) * sz * 0.04, oy + v * sz * k] as Pt)));
  for (let i = 0; i < n; i++) {
    const r = hash(seed + i * 17.13);
    if (r < 0.5) {
      const g = TALL[Math.floor(hash(seed + i * 5.1) * TALL.length)];
      put(g, cx, y, 1);
      cx -= g.w * sz + sz * 0.2;
    } else {
      const a = FLAT[Math.floor(hash(seed + i * 7.7) * FLAT.length)], b = FLAT[Math.floor(hash(seed + i * 3.9) * FLAT.length)];
      put(a, cx, y - sz * 0.24, 0.62);
      put(b, cx, y + sz * 0.22, 0.62);
      cx -= Math.max(a.w, b.w) * sz * 0.62 + sz * 0.2;
    }
  }
  return {strokes, end: cx};
};

/** Smooth a polyline (Catmull-Rom, `k` samples per segment). */
const smooth = (pts: Pt[], k = 5): Pt[] => {
  if (pts.length < 3) return pts;
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)) as Pt);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

/** One reed-pen stroke as a flat tapered polygon (thick in the middle, fine at both ends), `w` the widest width in px. */
export const reedStroke = (p: Painter, pts: Pt[], w: number, color: string) => {
  const sm = smooth(pts);
  if (sm.length < 2) return;
  const len = [0];
  for (let i = 1; i < sm.length; i++) len.push(len[i - 1] + Math.hypot(sm[i][0] - sm[i - 1][0], sm[i][1] - sm[i - 1][1]));
  const L = len[len.length - 1] || 1, left: Pt[] = [], right: Pt[] = [];
  sm.forEach((q, i) => {
    const a = sm[Math.max(0, i - 1)], b = sm[Math.min(sm.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const t = len[i] / L, hw = (w / 2) * (0.28 + 0.72 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15)), 0.6));
    left.push([q[0] - dy * hw, q[1] + dx * hw]); right.push([q[0] + dy * hw, q[1] - dx * hw]);
  });
  p.flat(color, [...left, ...right.reverse()]);
};
/** Partial polyline: the first u (0..1) of its length (the reed-pen write-on). */
export const partial = (pts: Pt[], u: number): Pt[] => {
  if (u >= 1) return pts;
  if (u <= 0 || pts.length < 2) return [];
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let left = u * seg.reduce((a, b) => a + b, 0);
  const out: Pt[] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue; }
    const f = left / seg[i];
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]);
    break;
  }
  return out;
};

/** Which rows carry a red reason (front 8 rows, back 7). The hero flake only ever ties illness, eye trouble, the scorpion and "working for a
 *  superior" to a chip (VD35-08); the strokes themselves say nothing readable. */
export const REASON_ROWS = {front: [1, 2, 4, 5, 7], back: [0, 2, 3, 5]} as const;

export type FlakeOpts = {
  /** Centre and long side on screen px. */
  cx: number; cy: number; w: number;
  side?: 'front' | 'back';
  /** Rows written (0..n); the last row's red reason is drawn to `u`. Default: all rows, complete. */
  rows?: number; u?: number;
  /** All black rows drawn (front 8, back 7, brief count); `rows`/`u` then only gate the red reasons (R2.4.1: one line count on every still). */
  allRows?: boolean;
  /** Draw the stone's thickness edge (insert and case); off for tiny insets. */
  edge?: boolean;
  id?: number;
  /** W5.2 B01-SH03 (Boss): the last shown row's BLACK writing drawn to `blackU` 0..1, right to left (its first write-on); absent = whole. */
  blackU?: number;
  /** Insert cues indexed by zero-based row. */
  register?: {ticks: number; dimmed: readonly number[]; red: readonly number[]};
};
export type FlakeOut = {box: [number, number, number, number]; redTips: Pt[]; rowsY: number[]; blackTip?: Pt};

/** Paint the flake (stone, speckle, writing). Ink weights scale with `w` (900 px insert: strokes about 4.5 px). */
export const paintFlake = (p: Painter, o: FlakeOpts): FlakeOut => {
  const side = o.side ?? 'front', out = flakeOutline(side);
  const S = (q: Pt): Pt => [o.cx + q[0] * o.w, o.cy + q[1] * o.w];
  const poly = out.map(S);
  const id = o.id ?? 0;
  if (o.edge !== false) p.flat(EG.limestoneEdge, poly.map(([x, y]) => [x + o.w * 0.012, y + o.w * 0.016] as Pt));
  p.flat(EG.limestone, poly);
  for (let i = 0; i < 70; i++) {
    const x = (hash(910 + i) - 0.5) * 0.86, y = (hash(970 + i) - 0.5) * 0.6, r = (0.002 + hash(990 + i) * 0.004) * o.w;
    const [px, py] = S([x, y]);
    p.flat(EG.limestoneSpeck, [[px - r, py], [px, py - r], [px + r, py], [px, py + r]]);
  }
  p.inkStill(id * 50 + 1, 'rotring', '#b7a47c', lineW(Math.max(1.2, o.w * 0.0032)));
  p.brush.spline([...poly, poly[0]], 0.25);

  const nRows = side === 'front' ? 8 : 7, pitch = side === 'front' ? 0.077 : 0.084, top = -0.27 + (side === 'front' ? 0.035 : 0.04);
  const shown = o.rows ?? nRows, u = o.u ?? 1, sz = o.w * 0.043, inset = 0.055;
  const reasons: readonly number[] = REASON_ROWS[side];
  const register = o.register;
  // Lay out the original strokes, then inset the entire ink field uniformly. This keeps glyph proportions
  // and spacing and clears the tapered bottom and chipped sides, including the reed's smoothed edges.
  const inkScale = 0.87;
  const inkY = (y: number) => o.cy + (y - o.cy) * inkScale - o.w * 0.018;
  const fit = (stroke: Pt[]): Pt[] => stroke.map(([x, y]) => [o.cx + (x - o.cx) * inkScale, inkY(y)]);
  const blackW = Math.max(1.6, o.w * 0.0068) * inkScale, redW = Math.max(1.6, o.w * 0.0072) * inkScale;
  const redTips: Pt[] = [], rowsY: number[] = [];
  let blackTip: Pt | undefined;
  for (let r = 0; r < (o.allRows ? nRows : Math.min(shown, nRows)); r++) {
    const uy = top + r * pitch + 0.02;
    const [lo, hi] = spanAt(out, uy);
    const xr = (hi - inset) * o.w + o.cx, xl = (lo + inset) * o.w + o.cx, y = o.cy + uy * o.w;
    rowsY.push(Math.round(inkY(y)));
    const seed = (side === 'front' ? 100 : 500) + r * 31;
    // Check tick at the right end, then the name group, then the date strokes.
    // The check mark by each name: a short heavy wedge with a hooked foot (a two-arm tick read as a Latin v, v4).
    const tick: Pt[] = [[xr, y - sz * 0.3], [xr - sz * 0.1, y + sz * 0.05], [xr - sz * 0.26, y + sz * 0.2]];
    const name = group(seed, 3 + Math.floor(hash(seed) * 3), xr - sz * 0.8, y, sz);
    const dateX = name.end - sz * 0.5;
    const date = group(seed + 7, 3, dateX, y, sz * 0.92);
    const more = group(seed + 11, 14, date.end - sz * 0.5, y, sz);
    const ink = register?.dimmed.includes(r) ? EG.limestoneEdge : EG.ink.black;
    const black = [...(!register || r < register.ticks ? [tick] : []), ...name.strokes, ...date.strokes, ...more.strokes].filter((st) => st.every(([x]) => x > xl));
    if (o.blackU !== undefined && !o.allRows && r === Math.min(shown, nRows) - 1) {
      black.forEach((st, i) => {
        const su = Math.max(0, Math.min(1, o.blackU! * black.length - i)), ps = fit(partial(st, su));
        if (ps.length < 2) return;
        reedStroke(p, ps, blackW, EG.ink.black);
        if (su > 0) blackTip = ps[ps.length - 1];
      });
    } else black.forEach((st) => reedStroke(p, fit(st), blackW, ink));
    const progress = register ? (register.red[r] ?? 0) : reasons.includes(r) && r < Math.min(shown, nRows) ? (r === Math.min(shown, nRows) - 1 ? u : 1) : 0;
    if (progress > 0) {
      // Red reason above the dates, smaller and starting over the date group.
      const ry = y - o.w * 0.035;
      const red = group(seed + 13, 4 + Math.floor(hash(seed + 5) * 2), dateX + sz * 0.3, ry, sz * 0.86);
      const last = r === Math.min(shown, nRows) - 1;
      const total = red.strokes.length;
      red.strokes.forEach((st, i) => {
        const su = Math.max(0, Math.min(1, progress * total - i));
        const ps = fit(partial(st, su));
        if (ps.length < 2) return;
        reedStroke(p, ps, redW, EG.ink.red);
        if (last && su > 0 && su < 1) redTips.push(ps[ps.length - 1]);
      });
    }
  }
  const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]);
  return {box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], redTips, rowsY, blackTip};
};
