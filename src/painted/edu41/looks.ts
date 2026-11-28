import type {FaceState} from '../kit/head';
import type {CastDef, FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {EXPRESSIONS} from '../kit/expressions';
import {CHIN, HEAD_SPAN, paintHeadSide} from '../kit/head';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {polarUnion} from '../kit/quarter';
import {makePainter, mixColor, type Painter, type Pt} from '../kit/painter';
import type {Brush} from '../BrushCanvas';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {CUP_BIG, cupSpec, type CupSpec} from './cup41';
import {paintInsertHead, type InsertState} from './insert41';
import {BUS, C, DRIVER, PAO, PAO_AT, RAIL, STICKER, STICKER_R, busCamToStop, paintBus, paintStop, sunShadow, W, wheelPt, ycam} from './set';
import {washAt} from './wash';

// EDU-EP41-SHORT W3.1 look frames (Boss, 27 Nov 2026; EDU-EP41-BRIEF-R1 "Look frames needed", BOARD-R1 camera lines re-measured here):
// LF-STOP (B01-SH01 settled frame), LF-HEAD (B02-SH03, frost on the palate), LF-HEAD-L08 (B02-SH05 end state, the companion still), LF-BUS
// (B06-SH03). React-free (the measure script runs it headless with a no-op brush).

export type LookDef = {shot: string; t: number; paper: string; caption?: string; insert?: InsertState; cup?: {cam: YCam; s: CupSpec}; paint: (p: Painter) => void};
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
/** The anchors a placement would return, from a no-op paint (two-pass posing: an arm target from the rig's own rest pose). */
const NOOP = makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: 0, frame: 0});
export const anchorsOf = (c: YCam, def: CastDef, o: FigureAtOpts): FigAnchors | null => paintFigureAt(NOOP, c, def, o);
const fig = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts, id: string, key: string): FigAnchors | null => {
  const a = paintFigureAt(p, c, def, o);
  if (a) rec(id, {[`${key} lead px`]: Math.round(Math.min(a.bottom, 1920) - Math.max(0, a.top)), [`${key} head top y`]: Math.round(a.headTop), [`${key} chin y`]: Math.round(a.chin), [`${key} head px`]: Math.round(a.chin - a.headTop), [`${key} head x`]: Math.round(a.head[0])});
  return a;
};

// ------------------------------------------------------------------------------------------------------------------- mittens
/** Figure-scale mitten (UT14) with a legible thumb lobe (fix r1 F-08, F-21, F-22, F-24): `w` the wrist, `dir` the wrist -> fingers direction
 *  on screen, `thumb` from `mittenThumbSide` (+1 = the clockwise side of wrist -> fingers, hand-drawing section 2; y down: clockwise = (-dy, dx)).
 *  `fist`: a round fist with the thumb lobe across its front edge; open: a flat mitten with the lobe standing off its side. */
export const mitten = (p: Painter, seed: number, w: Pt, dir: Pt, u: number, thumb: 1 | -1, o: {fist?: boolean; skin?: string; ink?: string; scale?: number; merged?: boolean; point?: boolean; finger?: number; fingerW?: number} = {}) => {
  const l = Math.hypot(dir[0], dir[1]) || 1, dx = dir[0] / l, dy = dir[1] / l, k = (o.scale ?? 1) * u, skin = o.skin ?? C.skinPao, ink = o.ink ?? '#5a3a24';
  const ang = Math.atan2(dy, dx), cw: Pt = [-dy * thumb, dx * thumb];
  const len = o.fist ? 0.085 : 0.11, wid = o.fist ? 0.075 : 0.068;
  const c: Pt = [w[0] + dx * len * 0.5 * k, w[1] + dy * len * 0.5 * k];
  if (o.merged && !o.fist) {
    // Fix r2 STOP-R2-C2: one continuous silhouette, the thumb a swelling of the palm edge on the thumb side near the base (no lobe outline,
    // no line across the join); local frame x along wrist -> fingers, y toward the thumb side.
    const W2 = wid * 0.5 * k, tc: Pt = [w[0] + dx * len * 0.48 * k + cw[0] * W2 * 0.66, w[1] + dy * len * 0.48 * k + cw[1] * W2 * 0.66];
    const out = polarUnion([ell(c[0], c[1], len * 0.5 * k, W2, 32, ang), ell(tc[0], tc[1], 0.04 * k, 0.017 * k, 24, ang - thumb * 0.3)], c, 120);
    hardFill(p, seed, skin, out);
    washAt(p, seed + 1, mixColor(skin, '#6a3f22', 0.35), 0.3, ell(c[0] - cw[0] * wid * 0.18 * k, c[1] - cw[1] * wid * 0.18 * k, len * 0.42 * k, wid * 0.22 * k, 12, ang), 0.2, 0.2);
    inkLine(p, seed + 2, out, {weight: Math.max(1.2, 0.0028 * k), color: ink});
    return {center: c, thumbAt: tc};
  }
  const body = ell(c[0], c[1], len * 0.5 * k, wid * 0.5 * k, 16, ang);
  hardFill(p, seed, skin, body);
  washAt(p, seed + 1, mixColor(skin, '#6a3f22', 0.35), 0.35, ell(c[0] - cw[0] * wid * 0.18 * k, c[1] - cw[1] * wid * 0.18 * k, len * 0.42 * k, wid * 0.22 * k, 12, ang), 0.2, 0.2);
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
/** Painted arm segment (episode limb, AN15): sleeve or skin taper a -> b with a round cap at `a`. */
const seg = (p: Painter, seed: number, a: Pt, b: Pt, w0: number, w1: number, color: string, ink = '#5a3a24') => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  const pts: Pt[] = [[a[0] + nx * w0, a[1] + ny * w0], [b[0] + nx * w1, b[1] + ny * w1], [b[0] - nx * w1, b[1] - ny * w1], [a[0] - nx * w0, a[1] - ny * w0]];
  hardFill(p, seed, color, pts); hardFill(p, seed + 1, color, ell(a[0], a[1], w0, w0, 14));
  inkLine(p, seed + 2, [pts[0], pts[1]], {closed: false, weight: 1.2, color: ink}); inkLine(p, seed + 3, [pts[3], pts[2]], {closed: false, weight: 1.2, color: ink});
  const cap = Array.from({length: 9}, (_, i): Pt => { const t = Math.atan2(ny, nx) + (i / 8) * Math.PI; return [a[0] + Math.cos(t) * w0, a[1] + Math.sin(t) * w0]; });
  inkLine(p, seed + 4, cap, {closed: false, weight: 1.2, color: ink});
};

// ------------------------------------------------------------------------------------------------------------------- LF-STOP
/** B01-SH01 settled camera (R-01 confirmed in fix r1 F-01): turned to yaw 12 about PAO, eye (0.37, 1.32, 0.60), f 1000, `hy` 600. */
export const LF_STOP_CAM: YCam = {...ycam(0.37, 1.32, 0.6, 12, 1000, 600), near: 0.05};
/** B01-SH01 frame 0 (F-12, BOARD-R1.1 start values adapted to the yaw-12 restage): low and close on the cup, the dolly-back start. */
export const LF_STOP_F0_CAM: YCam = {...ycam(0.5, 1.06, 0.215, 12, 1000, 1000), near: 0.03};
/** PAO's mouth on the 1.55 m teen card (head 0.391 m: chin 1.159, mouth about 1.255), the face plane 0.06 m in front of the card. */
export const PAO_LIPS: V3 = [0.537, 1.264, -0.19];
/** SP41-1 in LF-STOP (fix r1 F-07, F-10): the jumbo cup in front of his chest, lid top just under the lips, straw into the mouth; RIGHT hand
 *  wraps the LOWER half of the body from his right (screen left): back of the hand to the lens and screen left, fingers round the front, the
 *  thumb on the upper edge mostly behind the cup. The sticker and icon turned to the lens on the upper third. */
export const CUP_STOP: CupSpec = cupSpec(CUP_BIG, [0.57, 0.86, -0.07], [0.02, 1, 0.06], PAO_LIPS, {back: [-0.75, -0.05, 0.66], elbow: [-0.11, -0.06, -0.12], gripAt: 0.3, handSize: 0.9, face: -0.3});

/** One irregular sweat drop (F-04): a rounded bottom and a soft point, tilted, with a highlight; not a diamond. */
const drop = (p: Painter, seed: number, at: Pt, r: number, tilt: number) => {
  const pts: Pt[] = Array.from({length: 14}, (_, i) => { const t = (i / 14) * Math.PI * 2, top = Math.max(0, -Math.sin(t)); const rr = r * (1 + 0.9 * top ** 3); return [at[0] + Math.cos(t) * r * (1 - 0.45 * top), at[1] + Math.sin(t) * rr]; });
  const rot = pts.map(([x, y]): Pt => { const dx = x - at[0], dy = y - at[1]; return [at[0] + dx * Math.cos(tilt) - dy * Math.sin(tilt), at[1] + dx * Math.sin(tilt) + dy * Math.cos(tilt)]; });
  hardFill(p, seed, '#d9eff7', rot);
  inkLine(p, seed + 1, rot, {weight: 1, color: '#7fa9bd'});
  hardFill(p, seed + 2, '#ffffff', ell(at[0] - r * 0.3, at[1] - r * 0.05, r * 0.28, r * 0.36, 8));
};
/** SP41-2 decals on a front head (fix r1 F-04, F-05; fix r2 STOP-R2-C1, F0-R2-C1). `cheeks-sucked`: the pinched contour, its shadow
 *  crescent and cheekbone highlight are the kit head's `faceState.suck` (one outline ear to chin, no rig mouth); here only the lips pushed
 *  forward into a round pucker ring round the straw with a crease tick at each corner. `sweat`: beads on the brow and the upper lip only. */
export const faceDecals = (p: Painter, a: FigAnchors, o: {cheeks?: boolean; sweat?: boolean; seed: number; mouthY?: number}) => {
  const hp = a.chin - a.headTop, cx = a.head[0], top = a.headTop;
  if (o.cheeks) {
    // Pucker ring round the straw and the corner creases.
    const my = o.mouthY ?? a.chin - hp * 0.25, rr = hp * 0.05;
    hardFill(p, o.seed + 32, '#c47a68', ell(cx, my, rr, rr * 0.9, 16));
    inkLine(p, o.seed + 33, ell(cx, my, rr, rr * 0.9, 16), {weight: 1.6, color: '#7a3e30'});
    hardFill(p, o.seed + 34, '#5a2a24', ell(cx, my, rr * 0.42, rr * 0.38, 12));
    washAt(p, o.seed + 35, '#f0b2a0', 0.7, ell(cx - rr * 0.2, my - rr * 0.55, rr * 0.45, rr * 0.18, 10), 0.2, 0.2);
    for (const s of [-1, 1]) inkLine(p, o.seed + 36 + s, [[cx + s * rr * 1.25, my - rr * 0.2], [cx + s * rr * 1.5, my + rr * 0.15]], {closed: false, weight: 1.6, color: '#7a4a32'});
  }
  if (o.sweat) {
    const brow: [number, number, number, number][] = [[-0.17, 0.335, 0.026, -0.2], [-0.02, 0.31, 0.02, 0.1], [0.12, 0.345, 0.03, 0.25], [0.24, 0.37, 0.018, 0.35]];
    brow.forEach(([x, y, r, t], i) => drop(p, o.seed + 40 + i * 3, [cx + x * hp, top + y * hp], r * hp, t));
    drop(p, o.seed + 60, [cx - hp * 0.12, top + hp * 0.7], hp * 0.016, -0.15);
    drop(p, o.seed + 63, [cx + hp * 0.1, top + hp * 0.705], hp * 0.013, 0.2);
  }
};

/** W5.2 easy batch (B01-SH01, SH02): optional face override and a hook over the finished figure; defaults = the approved stills. */
export type StopFigOpts = {faceState?: Partial<FaceState>; rim?: (q: Painter, a: FigAnchors) => void; after?: (q: Painter, a: FigAnchors) => void};
export const lfStop = (c: YCam = LF_STOP_CAM, s: CupSpec = CUP_STOP, id = 'LF-STOP', o: StopFigOpts = {}): LookDef => {
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    sunShadow(q, cc, 4180, PAO_AT, 1.55);
    const po: FigureAtOpts = {at: PAO_AT, view: 'front', pose: 'P01', face: 'relieved', faceState: {mouth: 'flat', eyes: 'shut', suck: 1, ...o.faceState}, t: 0, seed: 4101,
      fig: {rArm: {to: W(cc, s.wrist), via: W(cc, s.elbow), exact: true, noHand: true}}};
    const a0 = anchorsOf(cc, PAO, po);
    const a = a0 && fig(q, cc, PAO, {...po, fig: {...po.fig, lArm: {to: a0.lHand, exact: true, noHand: true}}}, id, 'pao');
    if (!a) return;
    const hp = a.chin - a.headTop, u = camUnit(cc, PAO_AT);
    // Damp shirt patch at the chest; the hard sun from high frame right: a warm rim on the screen-right cheek, ear and shoulder, short hard
    // shadows under the nose and chin and of the cup lid on the shirt (F-11 (2)).
    washAt(q, 4190, '#c9d2d8', 0.22, ell(a.head[0] + hp * 0.15, a.chin + hp * 0.75, hp * 0.3, hp * 0.22, 16), 0.3, 0.4);
    washAt(q, 4191, '#fff1c8', 0.45, [[a.head[0] + hp * 0.36, a.headTop + hp * 0.42], [a.head[0] + hp * 0.4, a.headTop + hp * 0.5], [a.head[0] + hp * 0.36, a.headTop + hp * 0.66], [a.head[0] + hp * 0.33, a.headTop + hp * 0.6]], 0.15, 0.2);
    washAt(q, 4192, '#fff1c8', 0.35, ell(a.lShoulder[0] - hp * 0.02, a.lShoulder[1] - hp * 0.02, hp * 0.16, hp * 0.05, 14, 0.25), 0.15, 0.2);
    washAt(q, 4193, mixColor(C.skinPao, '#5a3420', 0.25), 0.3, ell(a.head[0] - hp * 0.035, a.headTop + hp * 0.665, hp * 0.04, hp * 0.012, 10), 0.3, 0.2);
    washAt(q, 4194, mixColor(C.skinPao, '#5a3420', 0.3), 0.35, [[a.head[0] - hp * 0.14, a.chin + 3], [a.head[0] + hp * 0.08, a.chin + 3], [a.head[0] + hp * 0.02, a.chin + hp * 0.06], [a.head[0] - hp * 0.1, a.chin + hp * 0.06]], 0.15, 0.2);
    // Left arm at rest beside the hip (AN14): the rig's hand repainted as a mitten with its thumb toward the midline (front view, back shows).
    const lw = a.lHand, le = a.lUpper, ld: Pt = [lw[0] - le[0], lw[1] - le[1]];
    mitten(q, 4196, lw, ld, u, mittenThumbSide('left', 'back'), {merged: true});
    o.rim?.(q, a);
    faceDecals(q, a, {cheeks: true, sweat: true, seed: 4200, mouthY: W(cc, s.lips)[1]});
    o.after?.(q, a);
    rec(id, {'pao px per m': Math.round(u), 'mouth y (rig, chin-0.25 head)': Math.round(a.chin - hp * 0.25), 'lips y (3D straw end)': Math.round(W(cc, s.lips)[1]), 'lips x': Math.round(W(cc, s.lips)[0]), 'lHand': lw.map(Math.round).join(',')});
  }}];
  return {shot: 'B01-SH01', t: 0, paper: C.sky, caption: 'ทำไมสเลอปี้เย็นอยู่ในปาก…', cup: {cam: c, s}, paint: (p) => {
    paintStop(p, c, {soft: 0.35, shade: 1, extra: items});
    const lid = W(c, [s.base[0], s.base[1] + s.size.h, s.base[2]]), bot = W(c, s.base);
    rec(id, {'cup lid y': Math.round(lid[1]), 'cup base y': Math.round(bot[1]), 'cup px wide (top)': Math.round(2 * s.size.rTop * camUnit(c, s.base)), 'wrist': s.wrist.map((v) => v.toFixed(3)).join(',')});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-HEAD
export const lfHead = (end = false): LookDef => ({shot: end ? 'B02-SH05' : 'B02-SH03', t: 0, paper: '#f3e6cf', caption: end ? 'ไปปวดหน้าผากแทน' : 'เย็นแค่เพดานปาก',
  insert: end ? {frost: 1, branches: 1, trunk: 1, pulse: null, dial: 'forehead', glow: 1, dim: 1} : {frost: 1},
  paint: (p) => paintInsertHead(p)});

// ------------------------------------------------------------------------------------------------------------------- LF-BUS
/** B06-SH03, AISLE family (fix r1 F-02, replaces the windscreen restage): the camera stands in the aisle at the first seat row and looks
 *  forward (bus frame, yaw 168, settled end values eye (-0.19, 1.40, -0.93), f 850, hy 590). Driver at screen right seen from behind over his
 *  seat back; PAO on the top step in the open door at screen left. */
export const LF_BUS_CAM: YCam = {...ycam(-0.19, 1.4, -0.93, 168, 850, 590), near: 0.05};
/** B06-SH04 REVERSE (BOARD-R2 settled camera, W5.2): start `ycam(-0.33, 1.20, 0.395, 112, 1000, 380)`, ease-out push to the local-50 value
 *  below, then f 1000 -> 1020 over local 50-149. `hy` 380 (was 960, chin in the caption band) puts his face at about y 500. */
export const SH04_CAM_START: YCam = {...ycam(-0.33, 1.2, 0.395, 112, 1000, 380), near: 0.05};
export const SH04_CAM: YCam = {...ycam(-0.27, 1.2, 0.42, 112, 1000, 380), near: 0.05};
/** Seated card raised 0.25 m (a bus driver's high seat; the DF-20261116 card sits low): chin about 1.13 m, shoulders above the seat back. */
export const DRIVER_AT: V3 = [-0.45, 0.25, 0.7];
export const PAO_BUS: V3 = [0.74, -0.3, 0.92];
/** `slush-cup crushed` (F-22, 2D figure scale): the clear jumbo cup squeezed into an hourglass by the fist at `c` (screen), lid caved and
 *  tilted, the white straw bent about 40 deg, three zigzag creases at the bottom, a pool of red residue in the bottom with a streak up the
 *  wall, the "20.-" sticker crumpled. `u` px per metre; the axis runs up the screen. */
export const crushedCup = (p: Painter, seed: number, c: Pt, u: number) => {
  const H = 0.24 * u, wT = 0.11 * u, wM = 0.045 * u, wB = 0.07 * u, top = c[1] - H * 0.48, bot = c[1] + H * 0.52;
  const shape: Pt[] = [[c[0] - wT / 2, top + 0.01 * u], [c[0] - wT * 0.2, top - 0.012 * u], [c[0] + wT * 0.25, top + 0.006 * u], [c[0] + wT / 2, top - 0.004 * u], [c[0] + wM / 2, c[1] - 0.02 * u], [c[0] + wM / 2, c[1] + 0.02 * u],
    [c[0] + wB / 2, bot - 0.035 * u], [c[0] + wB * 0.42, bot - 0.012 * u], [c[0] + wB / 2, bot], [c[0] - wB / 2, bot], [c[0] - wB * 0.42, bot - 0.018 * u], [c[0] - wB / 2, bot - 0.04 * u], [c[0] - wM / 2, c[1] + 0.02 * u], [c[0] - wM / 2, c[1] - 0.02 * u]];
  // Bent straw first (it stands out of the caved lid).
  const s0: Pt = [c[0] + 0.01 * u, top + 0.02 * u], s1: Pt = [c[0] + 0.015 * u, top - 0.04 * u], s2: Pt = [c[0] + 0.015 * u + Math.sin(0.7) * 0.06 * u, top - 0.04 * u - Math.cos(0.7) * 0.06 * u];
  inkLine(p, seed, [s0, s1, s2], {closed: false, weight: Math.max(5, 0.009 * u), color: '#5b6b6e'});
  inkLine(p, seed + 1, [s0, s1, s2], {closed: false, weight: Math.max(3, 0.006 * u), color: '#fbfbf7'});
  hardFill(p, seed + 2, '#cfe3e6', shape);
  // Red residue pool in the bottom and a streak up the inside wall.
  hardFill(p, seed + 3, '#e8243a', [[c[0] - wB * 0.44, bot - 0.035 * u], [c[0] + wB * 0.44, bot - 0.03 * u], [c[0] + wB * 0.45, bot - 0.004 * u], [c[0] - wB * 0.45, bot - 0.004 * u]]);
  hardFill(p, seed + 4, '#e8243a', [[c[0] - wB * 0.3, bot - 0.035 * u], [c[0] - wM * 0.3, c[1] + 0.01 * u], [c[0] - wM * 0.1, c[1] + 0.012 * u], [c[0] - wB * 0.18, bot - 0.034 * u]]);
  // Caved, tilted dome lid.
  const lid: Pt[] = [[c[0] - wT / 2 - 3, top + 0.012 * u], [c[0] - wT * 0.25, top - 0.02 * u], [c[0], top - 0.006 * u], [c[0] + wT * 0.3, top - 0.024 * u], [c[0] + wT / 2 + 3, top - 0.004 * u], [c[0] + wT * 0.2, top + 0.012 * u]];
  hardFill(p, seed + 5, '#e9f5f7', lid); inkLine(p, seed + 6, lid, {weight: 2, color: '#4f6a6e'});
  // Crumpled sticker on the upper third.
  hardFill(p, seed + 7, '#ffffff', [[c[0] - 0.022 * u, top + 0.028 * u], [c[0] + 0.02 * u, top + 0.022 * u], [c[0] + 0.016 * u, top + 0.044 * u], [c[0] - 0.02 * u, top + 0.048 * u]]);
  inkLine(p, seed + 8, [[c[0] - 0.012 * u, top + 0.033 * u], [c[0] + 0.01 * u, top + 0.031 * u]], {closed: false, weight: 2, color: '#d8262f'});
  // White crease highlights and the bottom zigzags, then the grey-teal outline.
  for (let i = 0; i < 3; i++) { const y = bot - (0.012 + i * 0.012) * u; inkLine(p, seed + 9 + i, [[c[0] - wB * 0.42, y], [c[0] - wB * 0.15, y - 0.006 * u], [c[0] + wB * 0.1, y + 0.002 * u], [c[0] + wB * 0.4, y - 0.005 * u]], {closed: false, weight: 1.6, color: '#ffffff'}); }
  inkLine(p, seed + 12, [[c[0] + wT * 0.3, top + 0.01 * u], [c[0] + wM * 0.3, c[1] - 0.025 * u]], {closed: false, weight: 2, color: '#ffffff'});
  inkLine(p, seed + 13, shape, {weight: 3, color: '#3d5a5c'});
  return {top: Math.min(s2[1], top - 0.024 * u), bot};
};
/** Unit vector in the floor plane. */
const n2 = (x: number, z: number): [number, number] => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
/** W5.2 batch B (B06-SH03 motion; defaults = the approved LF-BUS still): `turn` 0..1 of the driver's 25 deg torso turn, `profile` paints the
 *  left-profile head (false = the rig's own back-three-quarter head, before the head turn), `headK` scales that profile head (M4), `mouth`
 *  open 0..1 for the line, `look` his eyes, `paoNod` PAO's nod (head units), `id` the measure key. */
export type BusOpts41 = {turn?: number; profile?: boolean; headK?: number; mouth?: number; look?: [number, number]; brows?: boolean; paoNod?: number; id?: string};
export const lfBus = (c: YCam = LF_BUS_CAM, o: BusOpts41 = {}): LookDef => {
  const id = o.id ?? 'LF-BUS', turn = o.turn ?? 1;
  // DRIVER (F-23, F-24, F-28): seated, torso turned about 25 deg to his left (bus +x), seen from behind (back three-quarter); hands on the rim
  // at about 10 and 2 o'clock, backs to the lens; head repainted in left profile facing screen left, eyes down on the crushed cup.
  const lGrip = wheelPt((20 * Math.PI) / 180), rGrip = wheelPt((160 * Math.PI) / 180);
  const dFace: [number, number] = [Math.sin(25 * turn * (Math.PI / 180)), Math.cos(25 * turn * (Math.PI / 180))];
  // PAO (F-21, F-22): three-quarter front facing screen right toward the driver; LEFT (far) palm on the forehead, RIGHT fist with the cup.
  const toCam = n2(c.x - PAO_BUS[0], c.z - PAO_BUS[2]), sr = n2(Math.cos(c.yaw), Math.sin(c.yaw));
  const fw = n2(toCam[0] * Math.cos(22 * (Math.PI / 180)) + sr[0] * Math.sin(22 * (Math.PI / 180)), toCam[1] * Math.cos(22 * (Math.PI / 180)) + sr[1] * Math.sin(22 * (Math.PI / 180)));
  const P = (f: number, r: number, y: number): V3 => [PAO_BUS[0] + fw[0] * f + sr[0] * r, PAO_BUS[1] + y, PAO_BUS[2] + fw[1] * f + sr[1] * r];
  const lElb = P(0.14, 0.12, 1.22), lWr = P(0.13, 0.1, 1.42), rWr = P(0.16, -0.11, 0.86), rElb = P(0.0, -0.13, 0.9);
  const items: Item[] = [
    {at: DRIVER_AT, bias: -1, draw: (q, cc) => {
      const u = camUnit(cc, lGrip), lg = W(cc, lGrip), rg = W(cc, rGrip);
      const a = fig(q, cc, DRIVER, {at: DRIVER_AT, facing: dFace, pose: 'P31', face: 'surprised', t: 0, seed: 4401,
        fig: {rArm: {to: W(cc, rGrip), exact: true, noHand: true}, lArm: {to: W(cc, lGrip), exact: true, noHand: true}}}, id, 'driver');
      if (!a) return;
      // Mittens on the rim, backs to the lens, fingers over the rim (up and away): painted after the arms.
      mitten(q, 4430, [lg[0], lg[1] + 0.035 * u], [0.1, -1], u, mittenThumbSide('left', 'back'), {fist: true, skin: DRIVER.head.skin});
      mitten(q, 4440, [rg[0], rg[1] + 0.035 * u], [-0.1, -1], u, mittenThumbSide('right', 'back'), {fist: true, skin: DRIVER.head.skin});
      const K = ((a.chin - a.headTop) / HEAD_SPAN) * (o.headK ?? 1);
      if (o.profile ?? true) paintHeadSide(q, 4450, a.head[0], a.chin - CHIN * K, K, {...(o.brows ?? true ? EXPRESSIONS.surprised : EXPRESSIONS.neutral), look: o.look ?? [-0.5, 0.9], mouth: 'o', open: o.mouth ?? 0.5}, DRIVER.head, -1, 0);
      rec(id, {'driver K px': Math.round(K), 'driver head px (profile)': Math.round(K * HEAD_SPAN), 'driver lGrip': lg.map(Math.round).join(','), 'driver rGrip': rg.map(Math.round).join(',')});
    }},
    {at: PAO_BUS, bias: 1, draw: (q, cc) => {
      const a = fig(q, cc, PAO, {at: PAO_BUS, view: 'front', pose: 'P01', face: 'tired', faceState: {eyes: 'half', squint: 0, look: [0.9, 0.1]}, t: 0, seed: 4452,
        fig: {quarter: 'right', quarterDeg: 22, ...(o.paoNod ? {nod: [0, o.paoNod] as Pt} : {}), lArm: {to: W(cc, lWr), via: W(cc, lElb), exact: true, noHand: true}, rArm: {to: W(cc, rWr), via: W(cc, rElb), exact: true, noHand: true}}}, id, 'pao');
      if (!a) return;
      const u = camUnit(cc, PAO_BUS), e = W(cc, lElb), w = W(cc, lWr), rw = W(cc, rWr);
      // The LEFT forearm and mitten repainted over the face edge: skin forearm from the elbow, palm flat on the forehead, fingers up-left.
      seg(q, 4460, e, w, 0.03 * u, 0.026 * u, C.skinPao);
      // The hand's soft contact shadow on the forehead, then the palm in a lighter, warmer skin so it parts from the face.
      washAt(q, 4464, mixColor(C.skinPao, '#5a3420', 0.35), 0.5, ell(w[0] - 0.03 * u, w[1] - 0.035 * u, 0.06 * u, 0.03 * u, 12, -1.0), 0.3, 0.2);
      mitten(q, 4466, w, [-0.55, -1], u, mittenThumbSide('left', 'back'), {skin: mixColor(C.skinPao, '#ffe2c0', 0.3), ink: '#4a2c18'});
      const cup = crushedCup(q, 4480, [rw[0] + 0.004 * u, rw[1] + 0.05 * u], u);
      mitten(q, 4500, rw, [0.05, 1], u, mittenThumbSide('right', 'back'), {fist: true});
      rec(id, {'pao fist': rw.map(Math.round).join(','), 'cup px tall (straw tip to base)': Math.round(cup.bot - cup.top), 'pao lHand wrist': w.map(Math.round).join(','), 'pao elbow': e.map(Math.round).join(',')});
    }},
  ];
  return {shot: 'B06-SH03', t: 0, paper: C.busIn, caption: 'อ้าว หมดแล้วเหรอ…', paint: (p) => {
    paintBus(p, c, {extra: items, street: (q) => paintStop(q, busCamToStop(c), {noYai: true, soft: 0.25})});
    const st = W(c, STICKER), d = BUS.door, op = [W(c, [d.x, 1.9, d.z0]), W(c, [d.x, 1.9, d.z1]), W(c, [d.x, -0.6, d.z0])];
    rec(id, {'sticker x,y': st.map(Math.round).join(','), 'sticker px': Math.round(2 * STICKER_R * camUnit(c, STICKER)), 'door x0..x1 (top)': `${Math.round(op[0][0])}..${Math.round(op[1][0])}`, 'door top y': Math.round(op[0][1]),
      'rail x': Math.round(W(c, [RAIL.x, 1.0, RAIL.z])[0]), 'rim top y': Math.round(W(c, wheelPt(Math.PI / 2))[1]), 'SH04 sticker x': Math.round(W(SH04_CAM, STICKER)[0])});
  }};
};

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF-STOP': () => lfStop(),
  'LF-STOP-F0': () => lfStop(LF_STOP_F0_CAM, CUP_STOP, 'LF-STOP-F0'),
  'LF-HEAD': () => lfHead(false),
  'LF-HEAD-L08': () => lfHead(true),
  'LF-BUS': () => lfBus(),
};
