import type {Arm, FigAnchors} from '../kit/cast';
import {hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {makePainter, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {poseFor, type AnyPoseId} from '../kit/poses';
import type {Pt} from '../kit/painter';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {BANK, PEE_LEGS, bankLanyard, circle3, lens, xq, yq, zq} from './cast55';
import {PORCH_PAL} from './set-porch';

// EDU-EP55-SHORT SET-HALL (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "House space Oᴴ", LF-HALL = B05-SH01). Shares Oᴴ with
// SET-PORCH: origin at the front door's threshold, outside face; the hall is z < 0 (x -0.60..+0.60, ceiling 2.60, beige gloss tiles on a
// 0.60 grid), ending at the bathroom door wall (z -3.00). The front door (hinges at x -0.45) swings inward (`HallState.door`; open = its
// leaf along x -0.45 from z 0 to z -0.90, the outside face with the keys in its lock toward +x). Gold sun pours through the doorway along
// the tiles (LF55-05). Boss W5.2 batch H (30 Nov 2026) hardened the look prototype for the six hall shots: the door swing and the dim hall
// before it, the bathroom door with GLASS (cool white light, `new: shower streaks` and steam), the knob twist, the B05-SH03 stretch, the
// porch-side facade for the lenses outside the doorway (B05-SH02, B05-SH03) and the cutaway side lens (B06-SH01: the left wall is not
// painted when the lens is beyond it). The look path (`paintHall` with no `bank`, no `state`) paints LF-HALL as approved.

export const HALL_PAL = {wall: '#c9d3b8', wallShade: '#a9b59a', ceil: '#dfe2d2', tile: '#d8c8a6', tileHi: '#e8dcc0', grout: '#b9a888', gold: '#ffcf7a',
  goldHi: '#ffe7b0', lamp: '#fff0c8', wood: '#8a6446', outside: '#fff3d6'};
export type HallPal = typeof HALL_PAL;

/** CAM-HALL-DOOR start (BOARD-R1 B05-SH01): pos (-0.12, 1.25, -2.30), yaw 180, pitch 2, f 950, hy 960. */
export const CAM_HALL_0 = lens(-0.12, 1.25, -2.3, 180, 2, 950, 960);
export const BANK_IN: V3 = [0.05, 0, 0.05];
/** Bank at the bathroom door (BOARD-R2 B06-SH01) and with his back to it (B06-SH02 on). */
export const BANK_BATH: V3 = [0.05, 0, -2.62];
/** fix2: x 0.0 -> -0.18 (he backs against the hinge half of the door, so the lit GLASS with the running shower shows beside his head). */
export const BANK_BACK: V3 = [-0.18, 0, -2.72];
/** Bathroom door wall, GLASS panel and knob (BOARD-R2 B05-SH02, B06-SH01). */
export const HALL_END = -3.0;
/** fix2: 0.60 x 0.97 m (was 0.56 x 0.80) so the shower head and the falling water show above and beside Bank's head in B06-SH02/04. */
export const GLASS = {x0: -0.3, x1: 0.3, y0: 0.95, y1: 1.92, z: -2.993};
export const KNOB: V3 = [0.3, 0.95, -2.98];

/**
 * Shot state of the hall (all optional; absent = the LF-HALL state: door open, bathroom light off, no stretch).
 * `door` 0 closed .. 1 open (90 deg, ease applied by the shot); the hall is dim and the sun shaft narrow while it is closed. `leafDeg` the
 * leaf's angle at `door` 1 (default 90; fix2 B05-SH01: 98, folded back toward the left wall so the lens sees its face, not its edge).
 * `glass` 0..1 the bathroom light behind the frosted panel (cool white). `shower`: `t` seconds since the streaks started, `fill` 0..1 how much
 * of the panel they and the steam cover. `knob` twist in degrees. `bankShadow`: Bank's long shadow in the shaft (a figure in the doorway; default on for the look path only). `stretch`: every hall point beyond `zb` (z < zb) is moved to
 * zb + (z - zb) * s (B05-SH03 dolly-zoom hall; `zb` sits just beyond Bank's feet so the tiles under him hold still).
 */
export type HallState = {door?: number; leafDeg?: number; bankShadow?: boolean; glass?: number; shower?: {t: number; fill: number}; knob?: number; stretch?: {s: number; zb: number}};
export type HallLook = {cam: YCam; pal?: HallPal; draft?: boolean; seed?: number; state?: HallState;
  /** Paints the figure (after the set, before the facade seen from the porch); absent = the LF-HALL Bank. */
  bank?: (p: Painter) => FigAnchors | null};
export type HallAnchors = {a: FigAnchors | null; doorTop: [number, number] | null; doorL: [number, number] | null; doorR: [number, number] | null;
  glass: [number, number] | null; knob: [number, number] | null; farDoor: {top: number; bottom: number} | null};

/** Colour blend a -> b by t. */
const mix = (a: string, b: string, t: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`; };
/** Small deterministic hash 0..1. */
const h01 = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** LF-HALL Bank in the doorway, backlit: P08 arms up in a V, knees together, looks up; a warm rim from the sun behind. */
const lookBank = (p: Painter, c: YCam, S: number) => {
  const a = paintFigureAt(p, c, BANK, {at: BANK_IN, view: 'front', pose: 'P08', face: 'happy', t: 0, seed: S + 500, shadow: {color: '#5a4a32', op: 70},
    tint: {to: '#5a4636', u: 0.22}, fig: {...PEE_LEGS}, held: (q, an, u) => bankLanyard(q, an, u)});
  if (a) hallRim(p, a, S);
  return a;
};
/** Gold rim on both sides of a backlit front figure (the sun behind it). */
export const hallRim = (p: Painter, a: FigAnchors, S = 60000) => {
  const u = a.feet[1] - a.top;
  for (const [k, s] of [-1, 1].entries()) inkLine(p, S + 700 + k, [[a.feet[0] + s * 0.14 * u, a.top + 0.32 * u], [a.feet[0] + s * 0.13 * u, a.top + 0.55 * u]], {closed: false, weight: 3, color: HALL_PAL.goldHi});
};

export const paintHall = (p: Painter, o: HallLook): HallAnchors => {
  const c = o.cam, P = o.pal ?? HALL_PAL, Q = PORCH_PAL, S = (o.seed ?? 0) + 60000, st = o.state ?? {};
  const door = Math.min(1, Math.max(0, st.door ?? 1)), glass = st.glass ?? 0, sx = st.stretch;
  // the stretch: z beyond zb scaled away from it; polygon edges crossing zb get a vertex there so walls and tiles bend exactly at zb
  const Z = (z: number) => (!sx || z >= sx.zb ? z : sx.zb + (z - sx.zb) * sx.s);
  const mp = (pts: V3[], closed = true): V3[] => {
    if (!sx) return pts;
    const out: V3[] = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      out.push([a[0], a[1], Z(a[2])]);
      if (!closed && i === pts.length - 1) break;
      if ((a[2] - sx.zb) * (b[2] - sx.zb) < 0) {
        const t = (sx.zb - a[2]) / (b[2] - a[2]);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, sx.zb]);
      }
    }
    return out;
  };
  const f = (s: number, col: string, pts: V3[]) => { const q = camPoly(c, mp(pts)); if (q.length >= 3) hardFill(p, S + s, col, q); return q; };
  const w = (s: number, col: string, op: number, pts: V3[], bleed = 0.3, tex = 0.3) => { const q = camPoly(c, mp(pts)); if (q.length >= 3) washAt(p, S + s, col, op, q, bleed, tex); return q; };
  const ink = (s: number, pts: V3[], k: {color?: string; weight?: number; closed?: boolean} = {}) => { const q = camPoly(c, mp(pts, !!k.closed)); if (q.length >= 2) inkLine(p, S + s, q, {curve: 0, ...k}); };
  const pq = (v: V3) => camPoint(c, [v[0], v[1], Z(v[2])], 0.05);
  const fz = -Math.cos(c.yaw), inside = c.z < 0, seesOut = inside && fz > 0, porchSide = c.z > 0;
  const seesL = c.x > -0.6, seesR = c.x < 0.6, seesEnd = c.z > HALL_END;
  const ease = (u: number) => 1 - (1 - u) * (1 - u);
  const k = ease(door), th = (door * (st.leafDeg ?? 90) * Math.PI) / 180;

  hardFill(p, S + 1, P.wall, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  if (seesOut) {
    // outside through the doorway: bright sky, across-street house, gate wall, yard, porch tiles in full sun (overexposed warm)
    f(2, P.outside, zq(14, -12, 12, -1, 12));
    f(3, '#f1dcb6', zq(13, -12, 12, 0, 3.6));
    f(4, '#e9d2a8', zq(5, -6, 6, -0.15, 1.0));
    for (let i = 0; i < 9; i++) f(5 + i * 0.1, '#8a8378', zq(4.97, -1.0 + i * 0.25, -0.97 + i * 0.25, -0.15, 0.95));
    f(6, '#efe0c4', yq(-0.15, -6, 6, 2.0, 5.0));
    f(7, '#d98a5e', yq(0, -2.4, 2.4, 0.04, 2.05));
    w(8, P.goldHi, 160, yq(0.001, -2.4, 2.4, 0.04, 2.05), 0.3, 0.2);
    f(9, '#c9a98c', yq(2.7, -2.4, 2.4, 0.04, 2.05));
  }
  // hall shell: ceiling, side walls, the facade's inside face around the doorway (z 0), floor
  const xl = seesL ? -0.6 : -0.95, E = HALL_END;
  // fix2: for the lenses looking out at the door, the shell stops 0.6 m in front of the lens (beyond the frame edges) instead of running
  // behind it, where the near-clipped polygons reached ~10^5 px and their brush edges left a brown wedge on the floor (B05-SH01)
  const En = seesOut ? Math.max(E, c.z + 0.6) : E;
  f(20, P.ceil, yq(2.6, xl, 0.6, En, 0));
  if (seesL) f(21, P.wallShade, xq(-0.6, En, 0, 0, 2.6));
  if (seesR) f(22, P.wall, xq(0.6, En, 0, 0, 2.6));
  if (seesOut) f(23, P.wall, [[-0.6, 0, -0.001], [-0.53, 0, -0.001], [-0.53, 2.18, -0.001], [0.53, 2.18, -0.001], [0.53, 0, -0.001], [0.6, 0, -0.001], [0.6, 2.6, -0.001], [-0.6, 2.6, -0.001]]);
  if (seesEnd) paintBathDoor(p, {f, w, ink, pq}, P, glass, st, xl, o.draft);
  f(24, P.tile, yq(0, xl, 0.6, En, 0));
  if (!o.draft) for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) w(25 + i * 6 + j, P.tileHi, 70, yq(0.0005, -0.6 + i * 0.6, i * 0.6, Math.max(En, -0.6 * (j + 1)), -0.6 * j), 0.3, 0.3);
  for (const x of [-0.6, 0, 0.6]) ink(40 + x, [[x, 0.001, En], [x, 0.001, 0]], {weight: 1.0, color: P.grout});
  for (let j = 0; j <= 4; j++) ink(45 + j, [[-0.6, 0.001, -0.6 * j], [0.6, 0.001, -0.6 * j]], {weight: 1.0, color: P.grout});
  // the bathroom light on the floor in front of its door
  if (glass > 0 && seesEnd) w(48, '#e8f2ff', 90 * glass, yq(0.0012, -0.5, 0.5, E, E + 0.7), 0.4, 0.2);
  // skirting
  if (seesL) f(52, '#8e9a80', xq(-0.599, En, 0, 0, 0.08));
  if (seesR) f(53, '#a9b49a', xq(0.599, En, 0, 0, 0.08));
  const paintCabinet = () => {
    if (!seesR || (inside && fz < 0 && c.z > -1.5)) return;
    {
      // shoe cabinet with a key bowl (fix2: moved from the left wall, where the front door's leaf swings through it). Left out for the
      // lenses just inside the doorway looking down the hall (B05-SH02/03, fix F06): it would stand between that lens and Bank.
      f(70, P.wood, xq(0.599, -0.9, -0.2, 0, 0.9));
      f(71, '#a07a58', yq(0.9, 0.25, 0.6, -0.9, -0.2));
      if (c.x < 0.25) f(72, '#6e4f37', [[0.25, 0, -0.9], [0.25, 0, -0.2], [0.25, 0.9, -0.2], [0.25, 0.9, -0.9]]);
      if (c.x < 0.25) ink(73, [[0.25, 0.45, -0.9], [0.25, 0.45, -0.2]], {weight: 1.1, color: '#3e2b1d'});
      if (c.x < 0.25) ink(73.5, [[0.25, 0, -0.9], [0.25, 0.9, -0.9], [0.25, 0.9, -0.2], [0.25, 0, -0.2]], {weight: 1.2, color: '#3e2b1d'});
      f(74, '#c9b68e', circle3([0.42, 0.93, -0.55], 0.08, 'y', 14, 0.07));
      // painted after the hall's dim wash for the out-looking lens: dim it the same while the front door is closed
      if (seesOut && k < 1) for (const [i, q] of [xq(0.599, -0.9, -0.2, 0, 0.9), yq(0.9, 0.25, 0.6, -0.9, -0.2), xq(0.25, -0.9, -0.2, 0, 0.9)].entries()) w(79 + i * 0.1, '#24262a', 80 * (1 - k), q, 0.05, 0.1);
    }
  };
  if (seesR) {
    // right wall (x +0.60): doorway to the living room z -1.0..-1.9 (dim, TV glow), wall clock
    f(60, '#7a7264', xq(0.598, -1.9, -1.0, 0, 2.05));
    w(61, '#a9bfc4', 70, xq(0.597, -1.8, -1.2, 0.5, 1.4), 0.5, 0.3);
    f(67, Q.frame, xq(0.596, -1.98, -1.9, 0, 2.13)); f(68, Q.frame, xq(0.596, -1.0, -0.92, 0, 2.13)); f(69, Q.frame, xq(0.595, -1.9, -1.0, 2.05, 2.13));
    ink(62, xq(0.594, -1.9, -1.0, 0, 2.05), {weight: 1.2, closed: true, color: '#5a5448'});
    f(63, '#f4f0e6', circle3([0.59, 2.0, -0.5], 0.12, 'x', 18));
    ink(64, circle3([0.588, 2.0, -0.5], 0.12, 'x', 18), {weight: 1.4, closed: true, color: '#3a3a34'});
    if (!seesOut) paintCabinet();
  }
  if (seesR) {
    ink(65, [[0.587, 2.0, -0.5], [0.587, 2.07, -0.5]], {weight: 2, color: '#3a3a34'}); ink(66, [[0.587, 2.0, -0.5], [0.587, 2.0, -0.44]], {weight: 2, color: '#3a3a34'});
  }
  if (seesL) {
    // left wall (x -0.60): three family photo frames, the calendar (the shoe cabinet moved to the right wall in fix2)
    for (let i = 0; i < 3; i++) { const z = -0.35 - i * 0.3; f(75 + i, '#5a4434', xq(-0.598, z - 0.11, z + 0.11, 1.5, 1.74)); f(78 + i, ['#d8c7a5', '#b8c4cf', '#d9b9a0'][i], xq(-0.597, z - 0.08, z + 0.08, 1.53, 1.71)); }
    // wall calendar. fix2 (Editor E55-P06: "a red-topped white card floating" in the B05-SH03 stretch): hung on a nail by a cord, a soft
    // shadow on the wall below and behind it, an inked edge, the binding strip and a grid of dates, so it reads as paper on the wall
    w(80.5, '#7f8a72', 120, xq(-0.5995, -2.37, -2.07, 1.27, 1.72), 0.3, 0.2);
    f(81, '#f4f0e6', xq(-0.598, -2.35, -2.05, 1.3, 1.75)); f(82, '#c4453a', xq(-0.597, -2.35, -2.05, 1.66, 1.75));
    ink(83, xq(-0.596, -2.35, -2.05, 1.3, 1.75), {weight: 1.4, closed: true, color: '#5a5448'});
    ink(83.2, [[-0.596, 1.75, -2.31], [-0.596, 1.85, -2.2], [-0.596, 1.75, -2.09]], {weight: 1.3, color: '#3a3a34'});
    f(83.4, '#3a3a34', circle3([-0.595, 1.855, -2.2], 0.012, 'x', 8));
    for (let r = 0; r < 4; r++) ink(83.5 + r * 0.01, [[-0.596, 1.6 - r * 0.07, -2.33], [-0.596, 1.6 - r * 0.07, -2.07]], {weight: 0.9, color: '#b8b0a0'});
    for (let k = 1; k < 5; k++) ink(83.6 + k * 0.01, [[-0.596, 1.62, -2.35 + k * 0.06], [-0.596, 1.34, -2.35 + k * 0.06]], {weight: 0.9, color: '#b8b0a0'});
  }
  // ceiling lamp (0, 2.55, -1.5), warm; its glow disc (a vertical disc) only for the lenses looking out at the door (LF-HALL)
  f(85, '#f6e7c0', circle3([0, 2.57, -1.5], 0.16, 'y', 18));
  if (seesOut) w(86, P.lamp, 120, circle3([0, 2.0, -1.5], 0.6, 'z', 18, 0.5), 0.6, 0.3);
  // the door frame (off-white), inside face
  if (seesOut) f(90, Q.frame, [[-0.53, 0, -0.002], [-0.45, 0, -0.002], [-0.45, 2.1, -0.002], [0.45, 2.1, -0.002], [0.45, 0, -0.002], [0.53, 0, -0.002], [0.53, 2.18, -0.002], [-0.53, 2.18, -0.002]]);
  if (seesOut) {
    // fix2 B05-SH01: the end wall reads as a wall round the door from frame 0: skirting along the facade, ink at its corners with the side
    // walls and the ceiling, the frame's edges inked, a doormat on the tiles in front of the door
    f(91, '#a9b49a', [[-0.6, 0, -0.003], [-0.53, 0, -0.003], [-0.53, 0.08, -0.003], [-0.6, 0.08, -0.003]]);
    f(92, '#a9b49a', [[0.53, 0, -0.003], [0.6, 0, -0.003], [0.6, 0.08, -0.003], [0.53, 0.08, -0.003]]);
    for (const [i, x] of [-0.6, 0.6].entries()) ink(93 + i * 0.1, [[x, 0, -0.004], [x, 2.6, -0.004]], {weight: 2.2, color: '#7f8a72'});
    ink(93.3, [[-0.6, 2.6, -0.004], [0.6, 2.6, -0.004]], {weight: 2.2, color: '#9aa08c'});
    ink(93.5, [[-0.53, 0, -0.004], [-0.53, 2.18, -0.004], [0.53, 2.18, -0.004], [0.53, 0, -0.004]], {weight: 2, color: '#8c8574'});
    ink(93.7, [[-0.45, 0, -0.004], [-0.45, 2.1, -0.004], [0.45, 2.1, -0.004], [0.45, 0, -0.004]], {weight: 1.6, color: '#8c8574'});
    f(94, '#6b4a34', yq(0.003, -0.36, 0.36, -0.55, -0.06));
    ink(94.5, yq(0.004, -0.33, 0.33, -0.52, -0.09), {weight: 1.2, closed: true, color: '#9a7656'});
    // sun leaking round the closed leaf: under it and down its latch edge (the gaps widen into the doorway as it opens)
    if (k < 0.5) {
      const g = 1 - k * 2;
      w(96, P.goldHi, 255 * g, zq(-0.003, -0.45, 0.45, 0, 0.02), 0.05, 0.05);
      w(97, P.goldHi, 230 * g, zq(-0.003, 0.43, 0.45, 0, 2.1), 0.05, 0.05);
      w(98, P.gold, 120 * g, yq(0.005, -0.45, 0.45, -0.22, -0.002), 0.3, 0.2);
    }
  }
  // the dim hall while the front door is closed (B05-SH01 local 0..24; fix2: lighter, so the end wall and frame keep their values)
  if (k < 1) washAt(p, S + 95, '#24262a', 80 * (1 - k), [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]], 0.1, 0.2);
  // gold shaft (LF55-05: for this shot the sun runs along the hall, direction (+0.15, -0.40, -0.90)): the doorway projected along it onto the
  // floor, clipped at x 0.60 and at the frame; Bank's long shadow in it. It opens with the door (its left edge follows the leaf's tip).
  if (k > 0.02) {
    const L0 = 0.45 - 0.9 * k, L1 = 0.6 - 0.52 * k, L2 = 0.35 - 0.65 * k, L3 = 0.5 - 0.35 * k;
    w(100, P.gold, 220 * k, [[L0, 0.002, 0], [0.45, 0.002, 0], [0.6, 0.002, -0.9], [0.6, 0.002, E], [L1, 0.002, E]], 0.15, 0.15);
    w(101, P.goldHi, 150 * k, [[Math.max(L0, -0.3), 0.003, -0.05], [0.35, 0.003, -0.05], [0.5, 0.003, -1.0], [0.5, 0.003, E + 0.1], [Math.min(L3, Math.max(L2, 0.15)), 0.003, E + 0.1]], 0.3, 0.2);
    if (inside && (st.bankShadow ?? !o.bank)) w(102, '#6a4a2a', 170, [[0.0, 0.004, 0.02], [0.12, 0.004, 0.02], [0.62, 0.004, E], [0.38, 0.004, E]], 0.2, 0.2);
    // (not for the lenses just inside the doorway looking down the hall, B05-SH02/03: it washed the lit GLASS gold)
    if (inside && !(fz < 0 && c.z > -1.5)) w(103, P.goldHi, 50 * k, [[-0.45, 2.1, -0.003], [0.45, 2.1, -0.003], [0.6, 0.0, E], [L1, 0.0, E]], 0.6, 0.3); // dusty air in the beam
  }
  // B05-SH03 (fix F07): heavy grout over the shaft, cross lines every 0.3 m of the unstretched hall, so the tiles beyond `zb` visibly lengthen
  if (sx) {
    for (const [i, x] of [-0.3, 0, 0.3].entries()) ink(105 + i, [[x, 0.006, E], [x, 0.006, 0]], {weight: 2.6, color: '#8f744c'});
    for (let j = 1; j <= 10; j++) ink(500 + j, [[-0.6, 0.006, -0.3 * j], [0.6, 0.006, -0.3 * j]], {weight: 2.6, color: '#8f744c'});
  }
  // the front door leaf (thickness 0.04): hinge (-0.45, z 0), along d = (cos th, -sin th), the outside face offset along n = (sin th, cos th)
  const paintLeaf = () => {
    const d: [number, number] = [Math.cos(th), -Math.sin(th)], n: [number, number] = [Math.sin(th), Math.cos(th)];
    const at = (s: number, off: number, y: number): V3 => [-0.45 + d[0] * s + n[0] * off, y, d[1] * s + n[1] * off];
    const quad = (off: number, s0: number, s1: number, y0: number, y1: number): V3[] => [at(s0, off, y0), at(s1, off, y0), at(s1, off, y1), at(s0, off, y1)];
    const outFace = (c.x + 0.45) * n[0] + c.z * n[1] > 0.04;
    const dim = (col: string) => mix(col, '#0c1416', 0.55 * (1 - k));
    f(110, outFace ? Q.doorShade : dim('#1b5656'), quad(outFace ? 0 : 0.04, 0, 0.9, 0, 2.1));
    f(111, outFace ? Q.door : dim('#226a6a'), quad(outFace ? 0.04 : 0, 0, 0.9, 0, 2.1));
    ink(112, quad(outFace ? 0.04 : 0, 0, 0.9, 0, 2.1), {weight: 1.3, closed: true, color: '#0f3a3a'});
    if (inside) {
      // fix2 B05-SH01: a solid door, not a slab: the free edge (thickness) as its own face, two sunk panels on the face toward the lens,
      // three hinge knuckles on the jamb edge (the leaf turns on them)
      const fo2 = outFace ? 0.046 : -0.006;
      const edgeSeen = (c.x - at(0.9, 0, 0)[0]) * d[0] + (c.z - at(0.9, 0, 0)[2]) * d[1] > 0;
      if (edgeSeen) { f(110.5, '#3d8c86', [at(0.9, 0, 0), at(0.9, 0.04, 0), at(0.9, 0.04, 2.1), at(0.9, 0, 2.1)]); ink(110.6, [at(0.9, 0, 0), at(0.9, 0.04, 0), at(0.9, 0.04, 2.1), at(0.9, 0, 2.1)], {weight: 1.3, closed: true, color: '#0f3a3a'}); }
      for (const [i, [y0, y1]] of [[1.15, 1.95], [0.15, 0.95]].entries()) {
        const pnl = quad(fo2, 0.14, 0.76, y0, y1);
        f(119 + i, outFace ? Q.doorPanel : dim('#1d5f5f'), pnl);
        ink(121 + i, pnl, {weight: 1.6, closed: true, color: '#0f3a3a'});
        ink(123 + i, [pnl[3], pnl[2]], {weight: 1.4, color: '#5fa59c'});
      }
      for (const [i, y] of [0.25, 1.05, 1.85].entries()) f(125 + i, '#8f6a1c', quad(fo2, 0, 0.03, y - 0.07, y + 0.07));
    }
    if (outFace) {
      f(113, Q.brass, quad(0.045, 0.8, 0.86, 0.92, 1.12));
      const keys = pq(at(0.83, 0.05, 1.0));
      if (keys) for (let i = 0; i < 5; i++) inkLine(p, S + 114 + i, [[keys[0], keys[1]], [keys[0] - 2 + i * 2, keys[1] + 14 + (i % 2) * 4]], {closed: false, weight: 2.5, color: Q.brass, curve: 0});
    } else {
      // inside handle: brass rose and lever pointing to the hinge side
      f(113, '#d3a845', quad(-0.012, 0.8, 0.86, 0.9, 1.1));
      f(113.5, '#e7c25e', quad(-0.02, 0.66, 0.84, 0.97, 1.02));
      ink(113.6, quad(-0.02, 0.66, 0.84, 0.97, 1.02), {weight: 1.2, closed: true, color: '#6e5428'});
    }
  };
  if (door >= 1 && !porchSide) paintLeaf();
  if (porchSide) paintLeaf();
  const a = o.bank ? o.bank(p) : lookBank(p, c, S);
  if (door < 1 && !porchSide) paintLeaf();
  // fix2: seen from down the hall looking out (B05-SH01) the cabinet stands between the lens and the door, so it paints over frame and leaf
  if (seesOut) paintCabinet();
  if (porchSide) {
    // seen from the porch (B05-SH02, B05-SH03 start): porch tiles in the sun, the facade's outside face with the doorway, its frame
    const R = PORCH_PAL;
    f(150, R.tile, yq(0, -2.4, 2.4, 0, 2.05));
    w(151, R.sun, 140, yq(0.001, -2.4, 2.4, 0, 2.05), 0.3, 0.2);
    for (let i = -7; i <= 7; i++) ink(160 + i, [[i * 0.3, 0.002, 0], [i * 0.3, 0.002, 2.05]], {weight: 0.9, color: R.grout});
    for (let i = 1; i < 7; i++) ink(175 + i, [[-2.4, 0.002, i * 0.3], [2.4, 0.002, i * 0.3]], {weight: 0.9, color: R.grout});
    f(185, R.wall, [[-2.2, 0, 0.001], [-0.53, 0, 0.001], [-0.53, 2.18, 0.001], [0.53, 2.18, 0.001], [0.53, 0, 0.001], [2.2, 0, 0.001], [2.2, 2.7, 0.001], [-2.2, 2.7, 0.001]]);
    w(186, R.wallShade, 150, [[-2.2, 1.9, 0.002], [2.2, 1.9, 0.002], [2.2, 2.7, 0.002], [-2.2, 2.7, 0.002]], 0.3, 0.2);
    f(187, R.frame, [[-0.53, 0, 0.003], [-0.45, 0, 0.003], [-0.45, 2.1, 0.003], [0.45, 2.1, 0.003], [0.45, 0, 0.003], [0.53, 0, 0.003], [0.53, 2.18, 0.003], [-0.53, 2.18, 0.003]]);
    ink(188, [[-0.45, 0, 0.004], [-0.45, 2.1, 0.004], [0.45, 2.1, 0.004], [0.45, 0, 0.004]], {weight: 1.2, color: '#8c8574'});
  }
  const gc = pq([0, (GLASS.y0 + GLASS.y1) / 2, GLASS.z]), dt = pq([0, 2.05, E]), db = pq([0, 0, E]);
  return {a, doorTop: pq([0, 2.18, 0]), doorL: pq([0.53, 1, 0]), doorR: pq([-0.53, 1, 0]), glass: seesEnd ? gc : null, knob: seesEnd ? pq(KNOB) : null,
    farDoor: seesEnd && dt && db ? {top: dt[1], bottom: db[1]} : null};
};

type Fill = (s: number, col: string, pts: V3[]) => unknown;
type Wash = (s: number, col: string, op: number, pts: V3[], bleed?: number, tex?: number) => unknown;
type Ink = (s: number, pts: V3[], k?: {color?: string; weight?: number; closed?: boolean}) => void;

/** The bathroom door at the end of the hall (z -3.00): end wall, off-white door in its frame, the frosted GLASS panel (cool white when the
 *  light is on), `new: shower streaks` and steam behind it, the light under the door, the knob (with its twist). */
const paintBathDoor = (p: Painter, d: {f: Fill; w: Wash; ink: Ink; pq: (v: V3) => [number, number] | null}, P: HallPal, glass: number, st: HallState, xl: number, draft?: boolean) => {
  const {f, w, ink, pq} = d, E = HALL_END, G = GLASS;
  f(200, P.wall, zq(E, xl, 0.6, 0, 2.6));
  f(201, '#efe9dc', zq(E + 0.002, -0.46, 0.46, 0, 2.11));
  f(202, '#e6e0d2', zq(E + 0.004, -0.4, 0.4, 0, 2.05));
  w(203, '#b9b2a2', 110, zq(E + 0.005, -0.4, 0.4, 0, 0.5), 0.3, 0.2);
  ink(204, zq(E + 0.005, -0.4, 0.4, 0, 2.05), {weight: 1.2, closed: true, color: '#8c8574'});
  // the panel: grey when unlit, cool white when lit; a soft halo on the door around it; frosted texture
  const gp = (z: number): V3[] => zq(z, G.x0, G.x1, G.y0, G.y1);
  f(205, mix('#9ea7ad', '#eaf3fb', glass), gp(G.z));
  if (glass > 0) w(206, '#f4fbff', 90 * glass, zq(G.z + 0.001, G.x0 - 0.08, G.x1 + 0.08, G.y0 - 0.08, G.y1 + 0.08), 0.5, 0.2);
  // frosted texture: soft mottling (fix2: the four vertical bands before it read as window bars)
  if (!draft) for (let i = 0; i < 10; i++) w(207 + i * 0.1, '#d6dfe5', 45, circle3([G.x0 + 0.05 + (G.x1 - G.x0 - 0.1) * h01(i * 2.3), G.y0 + 0.08 + (G.y1 - G.y0 - 0.16) * h01(i * 5.9), G.z + 0.002], 0.05 + 0.04 * h01(i * 8.1), 'z', 12), 0.5, 0.5);
  if (st.shower && st.shower.fill > 0) {
    // fix2 (viewer check r1: "a window with clouds and sky"): a running shower seen through frosted glass. The pane turns a warm frosted
    // white; a blurred shower-head silhouette in its upper right corner (pipe, arm, head); a cone of falling water dashes from the head
    // to the bottom, moving down every frame; warm steam fogging up from the bottom edge with puffs rising; drops sliding on the glass.
    const {t, fill} = st.shower, Zg = G.z + 0.003, H = G.y1 - G.y0;
    const cl = (v: V3): V3 => [Math.min(G.x1, Math.max(G.x0, v[0])), Math.min(G.y1, Math.max(G.y0, v[1])), v[2]];
    f(215, mix(mix('#9ea7ad', '#eaf3fb', glass), '#c3cbcf', Math.min(1, fill * 3)), gp(G.z + 0.0025));
    // shower head: pipe down from the top edge, arm to the head, head tilted toward the water (soft halo = blurred by the frosting)
    const hx = G.x1 - 0.075, hy = G.y1 - 0.12;
    const pipe: V3[] = [[hx + 0.035, G.y1, Zg], [hx + 0.05, G.y1, Zg], [hx + 0.05, G.y1 - 0.06, Zg], [hx + 0.012, hy + 0.012, Zg], [hx, hy, Zg], [hx + 0.035, G.y1 - 0.07, Zg]];
    const head: V3[] = [[hx - 0.05, hy - 0.005, Zg], [hx + 0.035, hy + 0.02, Zg], [hx + 0.03, hy - 0.012, Zg], [hx - 0.045, hy - 0.035, Zg]];
    w(216, '#9aa6ae', 150 * Math.min(1, fill * 3), ([[hx - 0.07, G.y1, Zg], [hx + 0.07, G.y1, Zg], [hx + 0.06, hy - 0.06, Zg], [hx - 0.08, hy - 0.06, Zg]] as V3[]).map(cl), 0.5, 0.3);
    f(217, mix('#c3cbcf', '#46525b', Math.min(1, fill * 3)), pipe.map(cl));
    f(218, mix('#c3cbcf', '#3f4b55', Math.min(1, fill * 3)), head.map(cl));
    // the water: a cone from the head face down to the bottom edge
    const ax = hx - 0.008, ay = hy - 0.025, spread = 0.3, rows = 22;
    w(219, '#e9eef2', 150 * fill, ([[ax - 0.04, ay, Zg], [ax + 0.04, ay, Zg], [ax + spread * 0.2, G.y0, Zg], [ax - spread, G.y0, Zg]] as V3[]).map(cl), 0.4, 0.3);
    for (let i = 0; i < rows; i++) {
      const u = i / (rows - 1), x0 = ax - 0.035 + 0.07 * u, x1 = ax - spread + (spread * 1.2) * u + (h01(i * 3.7) - 0.5) * 0.02;
      const len = 0.05 + 0.04 * h01(i * 1.3), gap = 0.035, per = len + gap, v = 1.4 + 0.5 * h01(i * 2.1), off = (t * v + h01(i * 9.7)) % per;
      for (let y = ay - off + per; y > G.y0 - per; y -= per) {
        const a = Math.min(ay, y), b = Math.max(G.y0, y - len);
        if (fill < h01(i * 4.4) * 0.6 || a - b < 0.012) continue;
        const xa = x0 + (x1 - x0) * ((ay - a) / (ay - G.y0)), xb = x0 + (x1 - x0) * ((ay - b) / (ay - G.y0)), hw = 0.0065;
        f(300 + i * 20 + Math.round((ay - y) * 50) % 20, i % 3 ? '#4f6878' : '#ffffff', [[xa - hw, a, Zg + 0.0002], [xa + hw, a, Zg + 0.0002], [xb + hw, b, Zg + 0.0002], [xb - hw, b, Zg + 0.0002]]);
      }
    }
    // steam: a warm fog band rising from the bottom edge, its top growing with `fill`, puffs drifting up and spreading
    const sh = H * (0.25 + 0.4 * fill);
    w(262, '#fffaf0', 245 * fill, zq(Zg + 0.0005, G.x0, G.x1, G.y0, G.y0 + sh * 0.6), 0.2, 0.3);
    w(263, '#fffaf0', 200 * fill, zq(Zg + 0.0005, G.x0, G.x1, G.y0 + sh * 0.5, G.y0 + sh), 0.5, 0.3);
    for (let i = 0; i < 8; i++) {
      const ph = (t * 0.35 + h01(i * 6.1)) % 1, py = G.y0 + 0.04 + ph * (sh + 0.2), px = G.x0 + 0.04 + (G.x1 - G.x0 - 0.08) * h01(i * 3.3) + 0.03 * Math.sin(t * 1.7 + i);
      const r = (0.045 + 0.05 * ph) * (0.5 + 0.5 * fill);
      w(265 + i * 0.1, '#ffffff', 235 * fill * (1 - ph * 0.8), circle3([px, py, Zg + 0.0008], r, 'z', 14).map(cl), 0.35, 0.3);
    }
    // drops sliding down the glass (on its outside face, sharp)
    for (let i = 0; i < 9; i++) {
      if (fill < 0.3 + 0.07 * i) continue;
      const dx = G.x0 + 0.03 + (G.x1 - G.x0 - 0.06) * h01(i * 7.3), dy = G.y1 - 0.05 - ((t * (0.05 + 0.04 * h01(i)) + h01(i * 2.9)) % 1) * (H - 0.1);
      f(270 + i * 0.1, '#5d7383', circle3([dx, dy, Zg + 0.001], 0.011, 'z', 8));
      f(271 + i * 0.1, '#8ea2b0', zq(Zg + 0.0009, dx - 0.002, dx + 0.002, dy, Math.min(G.y1, dy + 0.05)));
    }
  }
  ink(272, gp(G.z + 0.005), {weight: 1.4, closed: true, color: '#7d7a70'});
  if (glass > 0) w(273, '#eef7ff', 170 * glass, zq(E + 0.006, -0.38, 0.38, 0, 0.02), 0.1, 0.1);
  // knob: brass on a darker rose; with `state.knob` (B06-SH01, fix F13) a big picture-space knob (the side lens sees a flat disc edge-on)
  // standing off the door, its grip bar turning with the twist
  if (st.knob === undefined) {
    f(274, '#6e5730', circle3([KNOB[0], KNOB[1], E + 0.007], 0.045, 'z', 16));
    f(275, '#d3a845', circle3([KNOB[0], KNOB[1], KNOB[2]], 0.03, 'z', 16));
    ink(277, circle3([KNOB[0], KNOB[1], KNOB[2]], 0.03, 'z', 16), {weight: 1.1, closed: true, color: '#6e5428'});
    return;
  }
  const rose = pq([KNOB[0], KNOB[1], E + 0.01]), head = pq([KNOB[0], KNOB[1], E + 0.075]);
  if (!rose || !head) return;
  const tw = (st.knob * Math.PI) / 180, hy = head[1] + (st.knob / 15) * 5;
  const disc = (cx: number, cy: number, rx: number, ry: number): Pt[] => Array.from({length: 24}, (_, i): Pt => [cx + rx * Math.cos((i / 24) * 2 * Math.PI), cy + ry * Math.sin((i / 24) * 2 * Math.PI)]);
  const blob = (n: number, col: string, pts: Pt[], line?: number) => { hardFill(p, 60000 + n, col, pts); if (line) inkLine(p, 60000 + n + 400, pts, {weight: line, color: '#4a3818'}); };
  blob(274, '#6e5730', disc(rose[0], rose[1], 20, 42), 1.4);
  blob(275, '#a9833a', [[rose[0], rose[1] - 14], [head[0], hy - 14], [head[0], hy + 14], [rose[0], rose[1] + 14]]);
  blob(276, '#d9ab42', disc(head[0], hy, 34, 34), 1.6);
  const a2 = tw * 3.5, dx = Math.sin(a2), dy = -Math.cos(a2);
  inkLine(p, 60278, [[head[0] - 24 * dx, hy - 24 * dy], [head[0] + 24 * dx, hy + 24 * dy]], {closed: false, weight: 6, color: '#7a5a1e', curve: 0});
  blob(277, '#fbe7a6', disc(head[0] - 13, hy - 14, 7, 5));
};

// ---- shot helpers for the six hall shots (B05-SH01..B06-SH04) ----
export const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
export const smooth = (u: number) => { const v = clamp01(u); return v * v * (3 - 2 * v); };
export const easeOut = (u: number) => { const v = clamp01(u); return 1 - (1 - v) * (1 - v); };
export const easeIn = (u: number) => { const v = clamp01(u); return v * v; };
export const lerpPt = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
/** Bank's head clock (LF55-07: no blink at frame 0). */
export const bankT = (local: number) => local / 30 + 0.3;
/** The front-card arm targets of pose `id` for Bank standing at `at` (as `paintFigureAt` computes them; the back view takes the front ones). */
export const poseArmsAt = (c: YCam, at: V3, id: AnyPoseId) => {
  const g = camPoint(c, at) as Pt, ps = poseFor(id, BANK, g, camUnit(c, at), 'front');
  return {r: ps.rArm, l: ps.lArm};
};
/** A world point as an arm target on the figure's card: projected, mirrored about the feet for the back view (`back.ts` mirrors it again). */
export const cardTo = (c: YCam, at: V3, back: boolean, v: V3): Pt | null => {
  const q = camPoint(c, v, 0.05), g = camPoint(c, at);
  if (!q || !g) return null;
  return back ? [2 * g[0] - q[0], q[1]] : q;
};
/**
 * Bank's arms lowering seen from behind (fix F06): u 0 = a narrow V overhead, 0.5 = elbows down by the ribs with the forearms up, 1 = hanging.
 * The upper arm swings forward and down (foreshortened into depth), so the elbows never leave the shoulders by more than 0.06 m. `a` = the
 * painted anchors (dry paint) of the same pose, `unit` = px per m. Back view: the character's RIGHT is screen right.
 */
export const backArms = (a: FigAnchors, unit: number, u: number, bob: {r?: number; l?: number} = {}): {rArm: Arm; lArm: Arm} => {
  const k1 = smooth(u / 0.65), k2 = smooth((u - 0.35) / 0.65);
  const one = (S: Pt, s: 1 | -1, dy: number): Arm => {
    const E: Pt = [S[0] + s * (0.058 - 0.015 * k1) * unit, S[1] + (-0.25 + 0.505 * k1) * unit];
    const T: Pt = [E[0] + s * (0.05 - 0.035 * k2) * unit, E[1] + (-0.235 + 0.46 * k2 + dy) * unit];
    return {to: T, via: E, exact: true};
  };
  const [sr, sl] = a.rShoulder[0] > a.lShoulder[0] ? [a.rShoulder, a.lShoulder] : [a.lShoulder, a.rShoulder];
  return {rArm: one(sr, 1, bob.r ?? 0), lArm: one(sl, -1, bob.l ?? 0)};
};
/** A painter that draws nothing (to read a figure's anchors before painting it). */
export const dryPainter = (): Painter => {
  const brush = new Proxy({}, {get: () => () => 0}) as unknown as Painter['brush'];
  const d = makePainter(brush, {t: 0, frame: 0});
  return {...d, layer: () => d, wash: () => undefined, flat: () => undefined};
};
