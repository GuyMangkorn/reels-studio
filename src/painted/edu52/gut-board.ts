import {ell, hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';

// EDU-EP52-SHORT INSERT-GUT board (Film, W3.1 look pass, 28 Nov 2026; EDU-EP52-BRIEF-R2 VD52-04, set plan "INSERT-GUT", spike SP52-4).
// A painted comic schematic of Non's gut in board space D (px, origin top-left, y down, 1080 x 1500), seen through a picture-stage window
// `{cx, cy, zoom}`: screen = (540 + (x - cx) * zoom, 960 + (y - cy) * zoom). Every mark is a pure function of `GutState` (no clock inside),
// so a shot drives the spark, bell, squeeze and lever from its own frames. `draft: true` paints the W3 thumbnail grade (flat washes, no
// texture, no haustra hatching). Picture honesty (brief): the coffee stays in the stomach; a signal (spark on a wire) runs to the colon; the
// parcel is painted only when `parcel` is set (L10 onward), so earlier shots conceal it by state, not by crop. React-free.

export type GutWindow = {cx: number; cy: number; zoom: number};
export type GutPalette = {field: string; fieldEdge: string; shirt: string; shirtOp: number; stomach: string; stomachShade: string; small: string;
  smallLine: string; colon: string; colonShade: string; colonLit: string; coffee: string; ink: string};
export type GutState = {
  win: GutWindow;
  pal?: GutPalette;
  draft?: boolean;
  /** 0 dim (before B03) … 1 full colour. */
  colonLit?: number;
  /** Lever angle in degrees: +30 up (idle, handle at his chest) … -20 down (yanked, handle at his hip, where his straight arms end). */
  lever?: number;
  /** Spark position along the wire 0 … 1; undefined = no spark. */
  spark?: number;
  /** Bell tilt in degrees (ringing ±12). */
  bell?: number;
  /** Squeeze ring position along the colon 0 (ascending start) … 1 (exit); undefined = none. */
  squeeze?: number;
  parcel?: boolean;
  /** Parcel nudge toward the exit, px. */
  nudge?: number;
  decafTag?: boolean;
  /** Dispatcher pose: idle (upright), yank (both hands on the lowered handle, leaning back). */
  dispatcher?: 'idle' | 'yank' | 'off';
  /** W5.2 B03-SH02 (Boss): the dispatcher's jolt upright, board px up (0 = standing). */
  jolt?: number;
  /** W5.2 B03-SH02: one silent whistle puff, 0 (none) … 1 (spent); a white cloud leaving the whistle toward the lever. */
  puff?: number;
  /** W5.2 B03-SH02: the coffee splash landing in the pool, 0 (none) … 1 (settled rings). */
  splash?: number;
  /** W5.2 B01-SH03 / B03-SH04: one ripple ring crossing the coffee pool, 0 … 1; the pool itself does not move. */
  ripple?: number;
  /** W5.2 B04-SH05: the dispatcher's yawn, 0 (none) … 1 (widest): mouth open, eye shut to a line, head tipped back a little. */
  yawn?: number;
  /** W5.2 B04-SH05: the dispatcher's eye shut to a line (half asleep; he never looks at the tag). */
  sleepy?: boolean;
};
/** Centre of the floating DECAF tag on the pool (board px). */
export const DECAF_TAG: Pt = [668, 450];

export const GUT_NAVY: GutPalette = {field: '#2b2e3a', fieldEdge: '#22242e', shirt: '#f2f0ea', shirtOp: 0.25, stomach: '#e9a5a0', stomachShade: '#c98580',
  small: '#f0c4b4', smallLine: '#c9988a', colon: '#d98f86', colonShade: '#b46d68', colonLit: '#e79a8f', coffee: '#1e130d', ink: '#3a2a2e'};
/** Light-balance alternative (thumbnail T2): warm paper field, Non's shirt as a darker line. */
export const GUT_PAPER: GutPalette = {field: '#efe4cf', fieldEdge: '#e2d3b8', shirt: '#8a7a68', shirtOp: 0.35, stomach: '#e59b95', stomachShade: '#c47f79',
  small: '#f2c6b5', smallLine: '#c4917f', colon: '#d4847b', colonShade: '#a9625d', colonLit: '#e0907f', coffee: '#1e130d', ink: '#4a3434'};

// Board geometry (brief set plan, estimates; measured frames win).
export const STOMACH: Pt[] = [[575, 262], [640, 228], [730, 230], [800, 272], [818, 352], [795, 432], [742, 480], [662, 500], [592, 490], [552, 470], [566, 442], [606, 428], [636, 398], [628, 330]];
export const POOL: Pt[] = [[652, 428], [784, 424], [772, 450], [732, 474], [664, 486], [612, 478], [598, 467], [624, 452]];
export const COLON_PATH: Pt[] = [[260, 1180], [260, 560], [800, 560], [800, 1120], [760, 1240], [640, 1300], [560, 1330], [540, 1400]];
export const COLON_W = 90;
// Viewer check look r1 (28 Nov 2026): bell 2.2x and hung outside the descending colon on a bracket; the post 1.6x (POST_K 1.5 -> 2.4) on a
// lower ledge so the figure, the box (mounted on the stomach wall) and the lever fit inside the stomach above the coffee.
export const WIRE: Pt[] = [[768, 318], [950, 420], [950, 620], [930, 672]];
/** Bell pivot (top of the bell under its bracket); the bell hangs about 80 board px below it. */
export const BELL: Pt = [930, 676];
/** Bell size against the first-look bell (about 36 board px wide). */
export const BELL_K = 2.2;
export const LEDGE: Pt = [650, 414];
export const LEVER_BOX: Pt = [706, 376];
/** The dispatcher's post (ledge, box, lever, figure) is drawn 2.4x about the ledge so the lever pull reads at phone size (figure about 150 board px tall). */
export const POST_K = 2.4;
const post = ([x, y]: Pt): Pt => [LEDGE[0] + (x - LEDGE[0]) * POST_K, LEDGE[1] + (y - LEDGE[1]) * POST_K];
export const PARCEL: Pt = [590, 1292];
export const EXIT: Pt = [540, 1405];

const DEG = Math.PI / 180;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** Closed or open Catmull-Rom densify. */
export const smooth = (pts: Pt[], n = 6, closed = true): Pt[] => {
  const out: Pt[] = [], N = pts.length, at = (i: number) => pts[closed ? (i + N) % N : Math.max(0, Math.min(N - 1, i))];
  for (let i = 0; i < (closed ? N : N - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)) as Pt);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
};

/** Polyline sampled at even arc length; returns points and the point/tangent at u. */
const resample = (pts: Pt[], step = 6): Pt[] => {
  const out: Pt[] = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay);
    let d = step - carry;
    while (d <= l) { out.push([lerp(ax, bx, d / l), lerp(ay, by, d / l)]); d += step; }
    carry = l - (d - step);
  }
  out.push(pts[pts.length - 1]);
  return out;
};
export const colonLine = () => resample(smooth(COLON_PATH, 8, false), 6);
/** Bell height on the colon: u (0..1) of the descending-colon point level with the bell's body, where the squeeze pinches in B03-SH03. */
export const colonUAtBell = (): number => {
  const cl = colonLine(), y = BELL[1] + 40 * BELL_K * 0.5;
  let best = 0, bd = Infinity;
  cl.forEach(([x, py], i) => { if (x > 780 && Math.abs(py - y) < bd) { bd = Math.abs(py - y); best = i; } });
  return best / (cl.length - 1);
};
const wireLine = () => resample(smooth([post([LEVER_BOX[0] + 12, LEVER_BOX[1]]), ...WIRE.slice(1)], 8, false), 4);
export const alongAt = (line: Pt[], u: number): {p: Pt; t: Pt} => {
  const i = Math.max(1, Math.min(line.length - 1, Math.round(u * (line.length - 1))));
  const a = line[i - 1], b = line[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return {p: b, t: [(b[0] - a[0]) / l, (b[1] - a[1]) / l]};
};
/** A band of width w along a line, as one polygon (left edge out, right edge back). */
const band = (line: Pt[], w: (i: number) => number): Pt[] => {
  const L: Pt[] = [], R: Pt[] = [];
  line.forEach((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, h = w(i) / 2;
    L.push([p[0] + nx * h, p[1] + ny * h]); R.push([p[0] - nx * h, p[1] - ny * h]);
  });
  return [...L, ...R.reverse()];
};

export const boardToScreen = (win: GutWindow) => ([x, y]: Pt): Pt => [540 + (x - win.cx) * win.zoom, 960 + (y - win.cy) * win.zoom];

export const paintGutBoard = (p: Painter, st: GutState) => {
  const pal = st.pal ?? GUT_NAVY, z = st.win.zoom, S = boardToScreen(st.win), M = (pts: Pt[]) => pts.map(S);
  const draft = !!st.draft;
  const fill = (seed: number, color: string, pts: Pt[], op = 0.9) => {
    if (draft) hardFill(p, seed, color, pts);
    else { hardFill(p, seed, mixColor(color, pal.field, 0.12), pts); p.wash(color, op, pts, 0.18, 0.5); }
  };
  const ink = (id: number, pts: Pt[], w = 1.4, closed = true, color = pal.ink) => inkLine(p, id, pts, {color, weight: w * Math.min(1.6, z), curve: 0.15, closed, still: draft});

  // Field and Non's shirt outline (collar, the halfway tie, shirt edges) at low opacity: "inside Non".
  // The field covers the whole 1080 x 1920 frame past every edge (viewer check r1, UT03: the board panel left a band at the top and right).
  hardFill(p, 2, pal.field, [[-40, -40], [1120, -40], [1120, 1960], [-40, 1960]]);
  if (!draft) p.wash(mixColor(pal.field, '#ffffff', 0.06), 0.5, M(smooth([[300, 300], [800, 260], [880, 900], [700, 1350], [300, 1300], [200, 800]], 4)), 0.4, 0.6);
  const sh = mixColor(pal.field, pal.shirt, pal.shirtOp);
  ink(10, M([[120, 1480], [130, 160], [400, 60], [540, 150], [680, 60], [950, 160], [960, 1480]]), 2.2, false, sh);
  ink(11, M([[540, 150], [505, 230], [540, 520], [575, 230], [540, 150]]), 1.8, true, sh); // tie, knotted halfway
  ink(12, M([[400, 60], [470, 190], [540, 150]]), 1.6, false, sh);
  ink(13, M([[680, 60], [610, 190], [540, 150]]), 1.6, false, sh);

  // Colon: an upside-down U framing the coil, haustra bumps, then the sigmoid to the arched exit door.
  const lit = st.colonLit ?? 1, cCol = mixColor(mixColor(pal.colon, pal.field, 0.45 * (1 - lit)), pal.colonLit, 0.35 * lit);
  const cl = colonLine();
  const bump = (i: number) => COLON_W * (1 + 0.07 * Math.sin(i * 6 / 9.2 * 1.0));
  const sq = st.squeeze, sqI = sq === undefined ? -1 : Math.round(sq * (cl.length - 1));
  // Squeeze (viewer check r1; EP52 F04): a pinch to about 50 % of the width over ~110 board px with a bulge above and below (the contents pushed on).
  const pinch = (i: number) => {
    if (sqI < 0) return 1;
    const s = (i - sqI) * 6;
    return 1 - 0.5 * Math.exp(-((s / 56) ** 2)) + 0.16 * Math.exp(-(((Math.abs(s) - 125) / 42) ** 2));
  };
  const wAt = (i: number) => bump(i) * pinch(i) * (i > cl.length * 0.9 ? 0.82 : 1);
  fill(20, cCol, M(band(cl, wAt)));
  if (!draft) {
    p.group(300);
    p.wash(mixColor(pal.colonShade, pal.field, 0.2 * (1 - lit)), 0.55, M(band(cl.map(([x, y], i) => {
      const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [x + (b[1] - a[1]) / l * 22, y - (b[0] - a[0]) / l * 22] as Pt;
    }), (i) => wAt(i) * 0.4)), 0.15, 0.45);
  }
  ink(21, M(band(cl, wAt)), 1.6);
  if (sqI >= 0) {
    // The brush thins a 700-point band polygon and the 110 px pinch vanished (gut-r2). Repaint the squeeze segment from a short polyline:
    // field strips over the straight walls, the pinched-and-bulged band in colon colour, then its two walls in ink.
    const seg: number[] = [];
    for (let i = Math.max(0, sqI - 36); i <= Math.min(cl.length - 1, sqI + 36); i += 2) seg.push(i);
    const off = (i: number, r: number, s: number): Pt => {
      const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [cl[i][0] - (b[1] - a[1]) / l * r * s, cl[i][1] + (b[0] - a[0]) / l * r * s];
    };
    for (const s of [-1, 1]) {
      const inner = seg.map((i) => off(i, Math.min(wAt(i), bump(i)) / 2 - 1, s)), outer = seg.map((i) => off(i, Math.max(wAt(i), bump(i)) / 2 + 6, s));
      hardFill(p, 24 + s, pal.field, M([...inner, ...outer.reverse()]));
    }
    const L = seg.map((i) => off(i, wAt(i) / 2, 1)), R = seg.map((i) => off(i, wAt(i) / 2, -1));
    fill(26, cCol, M([...L, ...[...R].reverse()]));
    ink(27, M(L), 1.6, false);
    ink(28, M(R), 1.6, false);
  }
  if (!draft) for (let i = 9; i < cl.length - 8; i += 9) { // haustra creases across the tube
    const {p: c, t} = alongAt(cl, i / (cl.length - 1)), h = wAt(i) * 0.42;
    ink(400 + i, M([[c[0] - t[1] * h, c[1] + t[0] * h], [c[0] + t[0] * 4, c[1] + t[1] * 4], [c[0] + t[1] * h, c[1] - t[0] * h]]), 0.9, false, mixColor(pal.colonShade, pal.field, 0.1));
  }
  if (sq !== undefined) { // squeeze: a darker crease ring at the waist, then inward motion marks either side of the constriction
    const {p: c, t} = alongAt(cl, sq), h = wAt(sqI) / 2;
    ink(498, M([[c[0] - t[1] * h, c[1] + t[0] * h], [c[0] + t[0] * 5, c[1] + t[1] * 5], [c[0] + t[1] * h, c[1] - t[0] * h]]), 1.6, false, pal.colonShade);
    for (const s of [-1, 1]) for (const k of [0, 1]) {
      const o = (h + 10 + k * 14) * s, a = 18 - k * 4; // ( ) marks bowed toward the tube
      ink(500 + k * 2 + (s + 1), M([[c[0] - t[1] * o - t[0] * a, c[1] + t[0] * o - t[1] * a], [c[0] - t[1] * (o - 6 * s), c[1] + t[0] * (o - 6 * s)], [c[0] - t[1] * o + t[0] * a, c[1] + t[0] * o + t[1] * a]]), 2.4, false, '#fbe9a8');
    }
  }
  // Cecum: the ascending colon's bottom is a round pouch, not a cut (viewer check r1).
  {
    const [cx0, cy0] = COLON_PATH[0], rx = bump(0) / 2, ry = 36;
    const pouch: Pt[] = Array.from({length: 13}, (_, k) => [cx0 + rx * Math.cos(k * Math.PI / 12), cy0 - 2 + ry * Math.sin(k * Math.PI / 12)] as Pt);
    fill(22, cCol, M([[cx0 + rx, cy0 - 8], ...pouch, [cx0 - rx, cy0 - 8]]));
    ink(23, M(pouch), 1.6, false);
  }
  // Exit door: a small arch (comic, mild).
  const [ex, ey] = EXIT;
  fill(30, mixColor(pal.colonShade, pal.field, 0.3), M(smooth([[ex - 24, ey + 20], [ex - 24, ey - 6], [ex, ey - 26], [ex + 24, ey - 6], [ex + 24, ey + 20]], 4, false)));
  ink(31, M([[ex - 24, ey + 20], [ex - 24, ey - 6], [ex, ey - 26], [ex + 24, ey - 6], [ex + 24, ey + 20]]), 1.2, false);

  // Small intestine: one long tube snaking in rows inside the colon's frame (reads as "long coiled gut"), over a darker backing.
  const back = smooth([[360, 640], [520, 618], [720, 640], [748, 800], [740, 980], [705, 1112], [520, 1128], [350, 1104], [334, 930], [344, 760]], 6);
  fill(40, mixColor(pal.small, pal.smallLine, 0.55), M(back));
  const rows: Pt[] = []; // the duodenum lands on the first row at x 535
  for (let r = 0; r < 6; r++) {
    const y = 672 + r * 82, right = r % 2 === 0;
    rows.push(right ? [400, y] : [700, y], right ? [700, y] : [400, y]);
  }
  // The last row runs on to the colon's lower left and enters the ascending colon above the cecum (viewer check r1: no open tube end).
  const ileum: Pt = [COLON_PATH[0][0] + 22, 1128];
  rows.push([336, 1108], ileum);
  const tube = resample(smooth(rows.map(([x, y], k) => [x + (k % 3 === 1 ? 10 : 0), y] as Pt), 8, false), 5);
  const tubeW = (k: number) => 48 * (1 + 0.06 * Math.sin(k * 0.21));
  fill(41, pal.small, M(band(tube, tubeW)));
  if (!draft) p.wash(mixColor(pal.small, '#ffffff', 0.25), 0.4, M(band(tube.map(([x, y]) => [x, y - 9] as Pt), (k) => tubeW(k) * 0.35)), 0.1, 0.4);
  ink(49, M(band(tube, tubeW)), 1.3);
  for (let k = 14; k < tube.length - 6; k += 14) { // soft creases along the tube
    const {p: c, t} = alongAt(tube, k / (tube.length - 1)), h = tubeW(k) * 0.36;
    ink(50 + k, M([[c[0] - t[1] * h, c[1] + t[0] * h], [c[0] + t[1] * h, c[1] - t[0] * h]]), 0.8, false, pal.smallLine);
  }
  // Join: colon colour over the ileum's end and the colon wall between its sides, so the two tubes read as one passage.
  fill(48, cCol, M(ell(ileum[0] + 8, ileum[1], 26, 30, 16)));
  // Duodenum: the stomach outlet curving down into the coil.
  const duo = smooth([[556, 468], [520, 520], [512, 580], [535, 630]], 6, false);
  fill(55, pal.small, M(band(resample(duo, 6), () => 30)));
  ink(56, M(band(resample(duo, 6), () => 30)), 1.2);

  // Stomach (J-shaped bag, Non's left = board right) and the coffee pool that stays in it.
  const stom = smooth(STOMACH, 6);
  fill(60, pal.stomach, M(stom));
  if (!draft) p.wash(pal.stomachShade, 0.45, M(smooth([[600, 440], [700, 470], [790, 420], [800, 470], [700, 500], [590, 488]], 4)), 0.15, 0.45);
  const pool = smooth(POOL, 5);
  hardFill(p, 62, pal.coffee, M(pool));
  hardFill(p, 63, '#7a4520', M(ell(700, 420, 26, 4, 10)));
  hardFill(p, 64, '#f2e4cf', M(ell(735, 418, 7, 2.5, 8)));
  hardFill(p, 65, '#f2e4cf', M(ell(660, 430, 4, 1.8, 8)));
  if (st.ripple !== undefined && st.ripple > 0 && st.ripple < 1) {
    for (let i = 0; i < 2; i++) {
      const v = Math.min(1, Math.max(0, (st.ripple - i * 0.25) / 0.7));
      if (v > 0 && v < 1) inkLine(p, 160 + i, M(ell(704, 448, 16 + 44 * v, 5 + 12 * v, 20)), {color: '#c9a27a', weight: 2 * (1 - v) + 0.5, closed: true});
    }
  }
  ink(61, M(stom), 1.8);
  if (st.decafTag) { // a white card floating on the pool, tilted a little; the word is set over it in look.tsx
    const [tx, ty] = DECAF_TAG, card: Pt[] = [[tx - 50, ty - 15], [tx + 50, ty - 18], [tx + 52, ty + 16], [tx - 48, ty + 19]];
    hardFill(p, 66, '#f7f3ea', M(card));
    ink(67, M(card), 0.9);
  }

  // Signal wire (dashed) from the lever box round the outside of the coil to the bell on the descending colon.
  const wl = wireLine();
  for (let i = 0; i + 3 < wl.length; i += 6) ink(700 + i, M(wl.slice(i, i + 4)), 1.1, false, '#d9c9a8');
  // Bell on its bracket.
  // Viewer check r1: a real school bell, 2.2x: top knob, dome, flared rim, dark mouth, clapper swinging the other way, bright yellow, ring arcs.
  const [bx, by] = BELL, ba = (st.bell ?? 0) * DEG, K = BELL_K;
  const B = (pts: Pt[], swing = ba): Pt[] => pts.map(([x, y]) => [bx + K * (x * Math.cos(swing) - y * Math.sin(swing)), by + K * (x * Math.sin(swing) + y * Math.cos(swing))] as Pt);
  const cb = cl[Math.round(colonUAtBell() * (cl.length - 1))], wallX = cb[0] + COLON_W / 2 - 4;
  hardFill(p, 79, '#7d828c', M([[wallX - 6, by - 10], [bx + 4, by - 10], [bx + 4, by - 3], [wallX - 6, by - 3]])); // bracket from the colon wall
  hardFill(p, 80, '#7d828c', M(ell(bx, by - 2, 4, 4, 10)));
  const dome: Pt[] = [[-5, 4], [-10, 8], [-13, 16], [-14, 24], [-17, 29], [-19.5, 32], [19.5, 32], [17, 29], [14, 24], [13, 16], [10, 8], [5, 4]];
  const clap = ba * -1.6;
  ink(86, M(B([[0, 24], [0, 36]], clap)), 1.6, false, '#5a3d0e');
  hardFill(p, 87, '#6b4a12', M(B(ell(0, 37, 3.4, 3.4, 10), clap)));
  hardFill(p, 81, '#ffcc22', M(B(smooth(dome, 4, true))));
  if (!draft) p.wash('#d89412', 0.55, M(B([[6, 8], [10, 8], [13, 16], [14, 24], [17, 29], [19, 31], [9, 31], [9, 20]])), 0.1, 0.4);
  hardFill(p, 88, '#fff2a6', M(B([[-7, 9], [-4, 7], [-6, 18], [-8, 27], [-11, 27], [-10, 16]]))); // highlight
  hardFill(p, 89, '#7a5410', M(B(ell(0, 32, 18.5, 2.6, 16)))); // mouth under the rim
  hardFill(p, 85, '#ffcc22', M(B(ell(0, 2.5, 3.2, 2.6, 10)))); // top knob
  ink(82, M(B(smooth(dome, 4, true))), 1.5, true, '#6b4a12');
  ink(84, M(B(ell(0, 2.5, 3.2, 2.6, 10))), 1.1, true, '#6b4a12');
  if (st.bell) for (const k of [0, 1, 2]) { // ring arcs on the open side (screen right), three widening curves
    const r = (21 + k * 4) * K, cy = by + 18 * K;
    ink(83 + k * 10, M(Array.from({length: 7}, (_, j) => { const a = (-34 + j * (68 / 6)) * DEG; return [bx + r * Math.cos(a), cy + r * Math.sin(a)] as Pt; })), 2.4 - k * 0.4, false, '#ffe27a');
  }

  // Dispatcher post: ledge, lever box, red lever (the red rhyme of the countdown box).
  const [lx, ly] = LEDGE, [kx, ky] = LEVER_BOX, PM = (pts: Pt[]) => M(pts.map(post));
  hardFill(p, 90, '#8c8f98', PM([[lx - 10, ly], [lx + 40, ly], [lx + 40, ly + 6], [lx - 10, ly + 6]]));
  fill(91, '#9a9ea8', PM([[kx - 10, ky - 12], [kx + 12, ky - 12], [kx + 12, ky + 16], [kx - 10, ky + 16]]));
  ink(92, PM([[kx - 10, ky - 12], [kx + 12, ky - 12], [kx + 12, ky + 16], [kx - 10, ky + 16]]), 1.0);
  // Lever (viewer check r1): a thick red bar (3x the first look) on a grey hub, a round knob on the handle where his mittens hold it.
  const la = (st.lever ?? 30) * DEG, L = 26, hx = kx - L * Math.cos(la), hy = ky - L * Math.sin(la);
  const ux = (hx - kx) / L, uy = (hy - ky) / L, lw = 2.3;
  const bar: Pt[] = [[kx - uy * lw, ky + ux * lw], [hx - uy * lw * 0.8, hy + ux * lw * 0.8], [hx + uy * lw * 0.8, hy - ux * lw * 0.8], [kx + uy * lw, ky - ux * lw]];
  const paintLever = () => {
    hardFill(p, 93, '#d8322a', PM(bar));
    ink(95, PM(bar), 0.9, true, '#5a1a16');
    hardFill(p, 96, '#6d7078', PM(ell(kx, ky, 3.6, 3.6, 12)));
    hardFill(p, 94, '#e8443a', PM(ell(hx, hy, 5.2, 5.2, 14)));
    hardFill(p, 97, '#ff9a8a', PM(ell(hx - 1.4, hy - 1.6, 1.6, 1.4, 8)));
    ink(98, PM(ell(hx, hy, 5.2, 5.2, 14)), 0.9, true, '#5a1a16');
  };
  // EP52 F06: in the yank the lever goes between his far arm and far mitten (`paintDispatcher` paints it there)
  if (st.dispatcher !== 'yank') paintLever();
  if (st.dispatcher !== 'off') paintDispatcher(p, (q: Pt) => { const r = S(post(q)); return [r[0], r[1] - (st.jolt ?? 0) * z]; }, z * POST_K, st.dispatcher ?? 'idle', [hx, hy], draft, pal.ink, st.yawn ?? 0, !!st.sleepy, paintLever, [(kx - hx) / L, (ky - hy) / L]);
  // W5.2 B03-SH02: whistle puff beside the head (idle head ≈ ledge + (26, -65) in post space), drifting toward the lever and fading in size
  if (st.puff !== undefined && st.puff > 0 && st.puff < 1 && st.dispatcher !== 'off') {
    const u = st.puff, [lx, ly] = LEDGE, w0 = S(post([lx + 33 + 10 * u, ly - 66 - 4 * u])), r = (3 + 7 * Math.sin(Math.PI * u)) * z * POST_K * 0.5;
    const w: Pt = [w0[0], w0[1] - (st.jolt ?? 0) * z];
    [[0, 0, 1], [0.9, -0.5, 0.7], [1.5, 0.3, 0.55]].forEach(([dx, dy, k], i) => hardFill(p, 130 + i, '#f6f4ee', ell(w[0] + dx * r, w[1] + dy * r, r * k, r * k * 0.85, 12)));
  }
  // W5.2 B03-SH02: the splash in the pool: a crown and drops on the way up (u < 0.5), rings on the surface after
  if (st.splash !== undefined && st.splash > 0) {
    const u = st.splash, c0 = S([700, 446]), k = z;
    if (u < 0.6) {
      const h = Math.sin(Math.PI * u / 0.6);
      hardFill(p, 140, pal.coffee, [[c0[0] - 22 * k, c0[1]], [c0[0] - 12 * k, c0[1] - 26 * h * k], [c0[0] - 4 * k, c0[1] - 8 * k], [c0[0] + 2 * k, c0[1] - 32 * h * k], [c0[0] + 8 * k, c0[1] - 8 * k], [c0[0] + 15 * k, c0[1] - 24 * h * k], [c0[0] + 22 * k, c0[1]]]);
      [[-18, -40], [6, -48], [24, -36]].forEach(([dx, dy], i) => hardFill(p, 141 + i, pal.coffee, ell(c0[0] + dx * k * (0.6 + u), c0[1] + dy * h * k, 3.2 * k, 3.6 * k, 8)));
    }
    for (let i = 0; i < 2; i++) {
      const v = Math.min(1, Math.max(0, (u - 0.25 - i * 0.2) / 0.6));
      if (v > 0 && v < 1) inkLine(p, 150 + i, ell(c0[0], c0[1] + 2 * k, (14 + 46 * v) * k, (4 + 9 * v) * k, 20), {color: '#c9a27a', weight: 1.4 * (1 - v) + 0.4, closed: true});
    }
  }

  // Parcel (L10 onward only): white paper, pink band, banana-leaf corner, tiny suitcase handle.
  if (st.parcel) {
    const [px0, py0] = PARCEL, px = px0 - (st.nudge ?? 0) * 0.6, py = py0 + (st.nudge ?? 0) * 0.8;
    const box: Pt[] = [[px - 35, py - 22], [px + 35, py - 25], [px + 37, py + 23], [px - 33, py + 25]];
    fill(100, '#f4efe2', M(box), 1);
    hardFill(p, 101, '#5f9a3c', M([[px - 35, py - 22], [px - 12, py - 23], [px - 34, py - 2]]));
    ink(102, M([[px - 2, py - 24], [px + 2, py + 24]]), 1.6, false, '#e86a8a');
    ink(103, M([[px - 34, py + 2], [px + 36, py - 1]]), 1.6, false, '#e86a8a');
    ink(104, M([[px - 10, py - 24], [px - 10, py - 34], [px + 10, py - 34], [px + 10, py - 24]]), 1.4, false, '#6b5a48');
    ink(105, M(box), 1.2);
  }

  // Signal spark: a warm dot with a short trail along the wire.
  if (st.spark !== undefined) {
    for (let k = 5; k >= 0; k--) {
      const {p: c} = alongAt(wl, Math.max(0, st.spark - k * 0.025));
      hardFill(p, 110 + k, mixColor('#ffd84a', pal.field, k * 0.14), M(ell(c[0], c[1], 12 - k * 1.5, 12 - k * 1.5, 12)));
    }
    const {p: c} = alongAt(wl, st.spark);
    hardFill(p, 117, '#fff6c8', M(ell(c[0], c[1], 5, 5, 10)));
  }
};

/** The tiny dispatcher (board scale, about 70 board px tall): navy vest over a white shirt, cap with a yellow band, whistle on a cord,
 * mitten hands. Profile facing screen right toward the lever. 'yank': both hands on the lowered handle, knees bent, torso leaning back. */
const paintDispatcher = (p: Painter, S: (q: Pt) => Pt, z: number, pose: 'idle' | 'yank', handle: Pt, draft: boolean, inkC: string, yawn = 0, sleepy = false, paintLever: () => void = () => {}, toPivot: Pt = [1, 0]) => {
  const [lx, ly] = LEDGE, M = (pts: Pt[]) => pts.map(S);
  const yank = pose === 'yank';
  const footX = lx + 26, base = ly; // feet on the ledge, one arm's length from the handle
  const lean = yank ? -14 * DEG : 0; // torso tilts back (away from the lever)
  const knee: Pt = yank ? [footX + 6, base - 14] : [footX + 2, base - 16];
  const hip: Pt = yank ? [footX - 4, base - 28] : [footX, base - 32];
  const torsoLen = 24, neck: Pt = [hip[0] + Math.sin(lean) * torsoLen, hip[1] - Math.cos(lean) * torsoLen];
  const head: Pt = [neck[0] + Math.sin(lean) * 9 - 1.5 * yawn, neck[1] - Math.cos(lean) * 9 - 0.8 * yawn];
  const ink = (id: number, pts: Pt[], w = 1.1, closed = true) => inkLine(p, id, M(pts), {color: inkC, weight: w * Math.min(1.5, z), curve: 0.15, closed, still: draft});
  // Far leg, then near leg (trousers navy); shoes dark.
  const leg = (seed: number, f: Pt, k: Pt, h: Pt, col: string) => {
    for (const [a, b, s] of [[f, k, 0], [k, h, 1]] as [Pt, Pt, number][]) {
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * 3.4, ny = dx / l * 3.4;
      hardFill(p, seed + s, col, M([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]));
    }
    hardFill(p, seed + 3, col, M(ell(k[0], k[1], 3.4, 3.4, 10))); // round knee (AN15)
    hardFill(p, seed + 2, '#1c1d22', M(ell(f[0] + 3, f[1] - 1.5, 5, 2.6, 8)));
  };
  leg(1200, [footX - 6, base], [knee[0] - 6, knee[1]], hip, '#1f2a42');
  leg(1210, [footX + 4, base], knee, hip, '#26324d');
  // Torso: white shirt under the navy vest.
  const tw = 8, tdx = Math.cos(lean) * tw, tdy = Math.sin(lean) * tw;
  const torso: Pt[] = [[hip[0] - tdx, hip[1] - tdy], [hip[0] + tdx, hip[1] + tdy], [neck[0] + tdx, neck[1] + tdy], [neck[0] - tdx, neck[1] - tdy]];
  hardFill(p, 1220, '#f2f0ea', M(torso));
  hardFill(p, 1221, '#2d3b5a', M([torso[0], torso[1], [lerp(torso[1][0], torso[2][0], 0.85), lerp(torso[1][1], torso[2][1], 0.85)], [lerp(torso[0][0], torso[3][0], 0.85), lerp(torso[0][1], torso[3][1], 0.85)]]));
  ink(1222, torso, 1.0);
  // Arms: shoulder → elbow → mitten on the handle (far arm first, mostly behind the torso). Bone 12 + 12 board px.
  const sh: Pt = [neck[0] + Math.sin(lean) * -2, neck[1] + 3];
  const target: Pt = yank ? handle : [sh[0] + 5, sh[1] + 22];
  const arm = (seed: number, s: Pt, tgt: Pt, col: string, bend: number, mitten: string | null = '#f0d7b8') => {
    const dx = tgt[0] - s[0], dy = tgt[1] - s[1], d = Math.min(Math.hypot(dx, dy), 23.6), a = Math.atan2(dy, dx);
    const off = Math.acos(Math.min(1, d / 24)) * bend; // elbow below the shoulder–hand line (bends down, the human way)
    const el: Pt = [s[0] + Math.cos(a + off) * 12, s[1] + Math.sin(a + off) * 12];
    const hd: Pt = [s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d];
    for (const [u, v, k] of [[s, el, 0], [el, hd, 1]] as [Pt, Pt, number][]) {
      const ux = v[0] - u[0], uy = v[1] - u[1], l = Math.hypot(ux, uy) || 1, nx = -uy / l * 2.4, ny = ux / l * 2.4;
      hardFill(p, seed + k, col, M([[u[0] + nx, u[1] + ny], [v[0] + nx, v[1] + ny], [v[0] - nx, v[1] - ny], [u[0] - nx, u[1] - ny]]));
    }
    hardFill(p, seed + 3, col, M(ell(el[0], el[1], 2.4, 2.4, 10))); // round elbow (AN15)
    if (mitten) hardFill(p, seed + 2, mitten, M(ell(hd[0], hd[1], 3.6, 3.2, 8)));
    return hd;
  };
  // LEFT arm (far side in a right-facing profile). In the yank (EP52 F06) it holds the same bar 12 board px toward the pivot from the near
  // grip: far arm → lever → far mitten (shade skin) → near arm; its shoulder sits 2 px further forward so the 12 + 12 bones reach.
  if (yank) {
    const k = 12 / POST_K, farGrip: Pt = [handle[0] + toPivot[0] * k, handle[1] + toPivot[1] * k];
    const hd = arm(1230, [sh[0] + 4, sh[1]], farGrip, '#e6e3dc', 1, null);
    paintLever();
    hardFill(p, 1232, '#d3ae8c', M(ell(hd[0], hd[1], 3.6, 3.2, 8)));
    ink(1233, ell(hd[0], hd[1], 3.6, 3.2, 8), 0.7);
  } else arm(1230, [sh[0] + 2, sh[1]], target, '#e6e3dc', 1);
  // Head: skin, ear, cap with a yellow band and a short brim facing right; small dot eye; whistle on its cord.
  hardFill(p, 1240, '#f0d7b8', M(ell(head[0], head[1], 8, 8.5, 14)));
  ink(1241, ell(head[0], head[1], 8, 8.5, 14), 1.0);
  hardFill(p, 1242, '#2d3b5a', M([[head[0] - 8.5, head[1] - 3], [head[0] - 7, head[1] - 10], [head[0] + 6, head[1] - 10], [head[0] + 8.5, head[1] - 3]]));
  hardFill(p, 1243, '#f2c43a', M([[head[0] - 8.5, head[1] - 4.5], [head[0] + 8.5, head[1] - 4.5], [head[0] + 8.5, head[1] - 2.5], [head[0] - 8.5, head[1] - 2.5]]));
  hardFill(p, 1244, '#1f2a42', M([[head[0] + 5, head[1] - 3.5], [head[0] + 13, head[1] - 2.5], [head[0] + 12, head[1] - 1], [head[0] + 5, head[1] - 1.5]]));
  if (sleepy || yawn > 0.2) inkLine(p, 1245, M([[head[0] + 2.4, head[1] + 0.6], [head[0] + 5.8, head[1] + 0.6]]), {color: inkC, weight: Math.max(1.4, z * 0.7), curve: 0, closed: false, still: draft});
  else hardFill(p, 1245, inkC, M(ell(head[0] + 4, head[1] + 0.5, 1.1, 1.4, 6)));
  if (yawn > 0) hardFill(p, 1246, inkC, M(ell(head[0] + 5, head[1] + 4.6, 1.4 + 1.2 * yawn, 0.8 + 2.4 * yawn, 10)));
  else hardFill(p, 1246, inkC, M(yank ? ell(head[0] + 6, head[1] + 4.5, 1.8, 1.0, 6) : ell(head[0] + 6, head[1] + 4.5, 1.6, 0.6, 6))); // mouth: effort / rest
  inkLine(p, 1247, M([[neck[0] + 1, neck[1] + 1], [neck[0] + 4, neck[1] + 8]]), {color: '#c9ccd0', weight: 0.8, curve: 0.1, closed: false, still: draft});
  hardFill(p, 1248, '#c9ccd0', M(ell(neck[0] + 4.5, neck[1] + 9, 1.8, 1.2, 6)));
  arm(1250, sh, target, '#f2f0ea', 1); // RIGHT arm (near side), drawn over the torso
};
