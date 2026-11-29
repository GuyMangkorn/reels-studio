import {BONE, H, type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {frameOf, paintFrustum, type Frame3} from '../kit/hand-props';
import type {GestureId, HandSide} from '../kit/hand-gestures';
import {elbowIK, LANDMARKS, type Sk} from '../kit/hand-place';
import {macroSkeleton, type HandMacro} from '../kit/hands';
import type {Hand3DArm, Occluder3D} from '../kit/hand3d';
import {bodyDir, bodyFor, bodyShoulder, MID_POLE, placeMidHand, type Body, type MidHand, type MidPlaced} from '../kit/mid-hands';
import type {AnyPoseId} from '../kit/poses';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {MINT, MOM, MOM_COL, WELLNESS} from './cast53';

// EDU-EP53-SHORT SET-KITCHEN (Film W3.1 look pass, 29 Nov 2026; EDU-EP53-BRIEF-R1 "Set plans"). World metres, origin Oₖ on the floor at the
// counter's front edge under the sink centre, +x right facing the counter wall, +y up, +z into the room (toward the tripod). Painted back to
// front: wall, window and garden, backsplash, upper cabinets, fridge, counter, sink and tap, counter props (juicer station, toothbrush
// corner, jug), floor. Figures and the tripod rig are painted by the caller in depth order. `draft` = thumbnail grade (flat fills, no
// texture, no grout or grain); the finished grade adds texture washes, tile grout, wood grain and contact shadows.

export const K = {
  wall: '#f4efe4', tile: '#cfe3ea', grout: '#f7fbfc', top: '#d9d6cf', cab: '#ece4d2', chrome: '#c9ccd0', win: '#fff3d6', floor: '#c9a57a',
  fridge: '#f1efe9', juice: '#ff9a1f', juiceLit: '#ffc35a', pulp: '#f07f10', rind: '#f39a1e', flesh: '#ffcf6a', brush: '#ff8fb0', foam: '#fbfbf7',
  tube: '#f4f4f0', cap: '#3f9a5a', ink: '#5a4a3c', ring: '#fff6e6', phone: '#1d1d22', garden: '#bfd8a0', gardenFar: '#e3eccb',
} as const;
export const COUNTER_Y = 0.88;
export const PHONE_AT: V3 = [0.05, 1.42, 1.6];
/** Glass reamer (fix round 0, K0-2): beside Mom's RIGHT side, 0.31 m right of her ground point, inside her reach. */
export const REAMER_AT: V3 = [-0.84, COUNTER_Y, -0.15];
/** Where the squeezed-flat tube lies in the live view from B04 on (`KitchenOpts.tubeFlat`). */
export const TUBE_FLAT_AT: V3 = [0.6, COUNTER_Y, -0.27];

export type KitchenOpts = {draft?: boolean; /** window light 0..1.4 (1 = brief) */ win?: number; /** warm ring-light balance on near surfaces 0..1 */ warm?: number; /** pendant lamp over the sink (default on; off in CAM-LIVE, where it cuts the top edge as a grey blob) */ lamp?: boolean;
  /** W5.2 H2 (Boss, 29 Nov 2026), absent = as before: `brushOut` the pink brush is out of its tumbler (in Mint's hand, B04-SH01); `tubeFlat` the tube
   *  lies squeezed flat at that counter point (cap toward -x; BOARD-R2 from B04-SH01 on); `tap` the tap runs 0..1 (stream into the basin). */
  brushOut?: boolean; tubeFlat?: V3; /** the flat tube's long axis (default +x) */ tubeAxis?: V3; tap?: number;
  /** R1-12: the spout's and stream's z (default -0.36; the side-on sink view needs it further into the room to stay in frame). */ tapZ?: number;
  /** R2-01 (B03-SH06 part b): the cup brush lifted and tipped, `base` = the handle's bottom end, `dir` = unit axis toward the head (absent = at rest,
   *  leaning 15 deg toward +x). */ brushPose?: {base: V3; dir: V3};
  /** E1 (B01-SH04): a juice drop sliding down the jug's side, 0..1 (absent = none). */ drip?: number;
  /** R1-09: omit the counter jug where it would sit directly behind a held glass. */ noJug?: boolean};

const deg = (d: number) => (d * Math.PI) / 180;
/** Brief orbit/fixed lens line: position, yaw deg, f, hy, pitch deg. */
export const lens = (x: number, y: number, z: number, yawDeg: number, f: number, hy: number, pitchDeg = 0, near = 0.08): YCam => ({x, y, z, yaw: deg(yawDeg), f, hy, pitch: deg(pitchDeg), near});

const poly = (p: Painter, c: YCam, seed: number, color: string, pts: V3[], o: KitchenOpts, tex = 0.35, inkW = 0) => {
  const q = camPoly(c, pts);
  if (q.length < 3) return q;
  hardFill(p, seed, color, q);
  if (!o.draft) washAt(p, seed + 1, mixColor(color, '#6b5a48', 0.18), 70, q, 0.12, tex);
  if (inkW > 0) inkLine(p, seed + 2, q, {weight: inkW, color: mixColor(color, '#3a2e24', 0.55)});
  return q;
};
const box = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const flatY = (x0: number, x1: number, z0: number, z1: number, y: number): V3[] => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const up = (o: V3): Frame3 => frameOf(o, [0, 1, 0], [0, 0, 1]);

/** A clear glass (faint outline, two highlights) with juice to `level` (0..1); `f` frame y along the axis, origin at the base centre. */
export const paintJuiceGlass = (p: Painter, c: YCam, seed: number, f: Frame3, level: number, h = 0.14, rB = 0.03, rT = 0.036) => {
  const r = (k: number) => rB + (rT - rB) * k;
  paintFrustum(p, c, seed, f, 0, h * level, rB * 0.94, r(level) * 0.94, K.juice, K.juiceLit);
  // the glass wall above the juice: a pale cool band and the rim ring
  const rim = Array.from({length: 20}, (_, i) => { const a = (i / 20) * 2 * Math.PI; return camPoint(c, add(f, Math.cos(a) * rT, h, Math.sin(a) * rT)); }).filter(Boolean) as Pt[];
  const wall = [...Array.from({length: 11}, (_, i) => { const a = Math.PI * (i / 10); return camPoint(c, add(f, Math.cos(a) * r(level), h * level, Math.sin(a) * r(level))); }),
    ...Array.from({length: 11}, (_, i) => { const a = Math.PI * (1 - i / 10); return camPoint(c, add(f, Math.cos(a) * rT, h, Math.sin(a) * rT)); })].filter(Boolean) as Pt[];
  if (wall.length > 4) washAt(p, seed + 60, '#e4eef2', 110, wall, 0.05, 0.1);
  if (rim.length > 4) inkLine(p, seed + 61, rim, {weight: 0.8, color: '#8fa6b0'});
  const s0 = camPoint(c, add(f, -rT * 0.7, h * 0.15, rT * 0.7)), s1 = camPoint(c, add(f, -rT * 0.75, h * 0.92, rT * 0.66));
  if (s0 && s1) inkLine(p, seed + 62, [s0, s1], {weight: 1.6, color: '#fffaf0', closed: false});
};
const add = (f: Frame3, a: number, b: number, d: number): V3 => [f.o[0] + f.x[0] * a + f.y[0] * b + f.z[0] * d, f.o[1] + f.x[1] * a + f.y[1] * b + f.z[1] * d, f.o[2] + f.x[2] * a + f.y[2] * b + f.z[2] * d];

const shadow = (p: Painter, c: YCam, seed: number, at: V3, rx: number, op = 60) => {
  const q = camPoint(c, at), u = camUnit(c, at);
  if (q) washAt(p, seed, '#6b5a48', op, ell(q[0], q[1], rx * u, rx * u * 0.32, 14), 0.15, 0.15);
};

/** The gooseneck tap and, when it runs (`tap`), its stream into the basin. */
const paintTap = (p: Painter, c: YCam, o: KitchenOpts) => {
  const t0 = camPoint(c, [0, COUNTER_Y, -0.54]), t1 = camPoint(c, [0, 1.16, -0.54]), t2 = camPoint(c, [0, 1.18, (o.tapZ ?? -0.36) - 0.09]), t3 = camPoint(c, [0, 1.1, o.tapZ ?? -0.36]);
  if (t0 && t1 && t2 && t3 && camUnit(c, [0, 1.1, -0.5]) <= 900) { const tw = Math.max(2, 0.022 * camUnit(c, [0, 1.1, -0.5])); p.ink(53185, 'marker', K.chrome, tw / 3); p.brush.spline([t0, t1, t2, t3], 0.5); inkLine(p, 53186, [t0, t1, t2, t3], {weight: 0.6, color: '#7c8388', closed: false}); }
  if (t0 && t1 && t2 && t3 && camUnit(c, [0, 1.1, -0.5]) > 900) {
    // E1: in a close insert the marker stroke reads as a clear bottle; paint the tap as solid chrome with a base
    inkLine(p, 53190, [t0, t1, t2, t3], {weight: 11, color: '#7f888e', closed: false}); inkLine(p, 53191, [t0, t1, t2, t3], {weight: 6, color: '#c3cbd0', closed: false});
    const bs = camPoly(c, box(-0.035, 0.035, COUNTER_Y, COUNTER_Y + 0.05, -0.53)); if (bs.length > 2) { hardFill(p, 53192, '#aab3b9', bs); inkLine(p, 53193, bs, {weight: 1, color: '#6f787e'}); }
  }
  if ((o.tap ?? 0) > 0.01) {
    // H2: the running tap, a thin clear stream from the spout to the basin with a small splash ring
    const tz = o.tapZ ?? -0.36, s0 = camPoint(c, [0, 1.09, tz]), s1 = camPoint(c, [0, COUNTER_Y - 0.06, tz]), u = camUnit(c, [0, 1.0, tz]);
    if (s0 && s1) { const w = 0.018 * u * o.tap!, q: Pt[] = [[s0[0] - w, s0[1]], [s0[0] + w, s0[1]], [s1[0] + w * 1.3, s1[1]], [s1[0] - w * 1.3, s1[1]]];
      washAt(p, 53187, '#bfe2f0', 235 * o.tap!, q, 0.05, 0.05); inkLine(p, 53194, [q[0], q[3]], {weight: 1.2, color: '#7fb4cc', closed: false}); inkLine(p, 53195, [q[1], q[2]], {weight: 1.2, color: '#7fb4cc', closed: false}); inkLine(p, 53188, [[s0[0] + w * 0.3, s0[1]], [s1[0] + w * 0.3, s1[1]]], {weight: 0.8, color: '#ffffff', closed: false});
      washAt(p, 53189, '#e6f6fb', 160 * o.tap!, ell(s1[0], s1[1], 0.03 * u, 0.008 * u, 12), 0.1, 0.05); }
  }
};

/** The kitchen behind the figures (wall to counter props and floor). */
export const paintKitchen = (p: Painter, c: YCam, o: KitchenOpts = {}) => {
  const w = o.win ?? 1, d = !!o.draft;
  // floor and back wall
  poly(p, c, 53001, K.floor, flatY(-4, 3, -0.62, 6, 0), o, 0.5);
  if (!d) for (let i = 0; i < 9; i++) { const z = 0.25 + i * 0.42; const a = camPoint(c, [-4, 0, z]), b = camPoint(c, [3, 0, z]); if (a && b) inkLine(p, 53010 + i, [a, b], {weight: 0.5, color: '#a9875e', closed: false, still: true}); }
  const rug = poly(p, c, 53004, '#9fb8c8', flatY(-0.75, 0.85, 0.15, 0.95, 0.004), o, 0.5, 0.6);
  if (rug.length && !d) for (let i = 1; i < 6; i++) { const z = 0.15 + i * 0.133; const a = camPoint(c, [-0.75, 0.005, z]), b = camPoint(c, [0.85, 0.005, z]); if (a && b) inkLine(p, 53005 + i, [a, b], {weight: 1.2, color: '#eef3f5', closed: false, still: true}); }
  poly(p, c, 53020, K.wall, box(-4, 3, 0, 2.7, -0.62), o, 0.3);
  poly(p, c, 53021, mixColor(K.wall, '#cdbfa6', 0.35), flatY(-4, 3, -0.62, 6, 2.7), o, 0.2);
  // upper wall detail (look pass v2: the wall above the cabinets read bare, UT12): crown line, an open shelf over the window with jars, a
  // small herb-free fruit bowl and a hanging pot of pothos, a pendant lamp over the sink. No clock anywhere (fact-check R1, L14)
  poly(p, c, 53022, mixColor(K.wall, '#d8ccb4', 0.5), box(-4, 3, 2.58, 2.7, -0.6), {draft: true});
  poly(p, c, 53024, '#c9a57a', flatY(-0.7, 0.7, -0.62, -0.42, 2.12), {draft: true}, 0, 0.7);
  poly(p, c, 53025, '#b08a5e', box(-0.7, 0.7, 2.09, 2.12, -0.42), {draft: true});
  ([[-0.5, 0.12, '#e9d7b0'], [-0.36, 0.16, '#d98b4a'], [-0.25, 0.1, '#f0e6d2'], [0.2, 0.14, '#9fb8c8'], [0.36, 0.11, '#e9d7b0']] as [number, number, string][]).forEach(([x, h, col], k) => {
    paintFrustum(p, c, 53700 + k * 50, up([x, 2.12, -0.52]), 0, h, 0.04, 0.04, col, mixColor(col, '#ffffff', 0.3)); });
  const pot = up([-0.64, 2.12, -0.52]); paintFrustum(p, c, 53960, pot, 0, 0.09, 0.04, 0.055, '#c8734a');
  const leaf = camPoint(c, [-0.66, 2.05, -0.5]), ul = camUnit(c, [-0.66, 2.05, -0.5]);
  if (leaf) for (let k = 0; k < 4; k++) washAt(p, 53970 + k, k % 2 ? '#5f8f45' : '#79a85a', 230, ell(leaf[0] + (k - 1.5) * 0.04 * ul, leaf[1] + k * 0.07 * ul, 0.035 * ul, 0.05 * ul, 12), 0.1, 0.2);
  const cord0 = camPoint(c, [-0.05, 2.7, -0.15]), cord1 = camPoint(c, [-0.05, 2.25, -0.15]);
  if (cord0 && cord1 && o.lamp !== false) { inkLine(p, 53980, [cord0, cord1], {weight: 0.8, color: '#5a4a3c', closed: false}); paintFrustum(p, c, 53981, up([-0.05, 2.1, -0.15]), 0, 0.15, 0.17, 0.03, '#e7dcc4', '#f6efe0'); }
  // window and garden (the brightest area)
  const winQ = poly(p, c, 53030, mixColor(K.win, '#e8dcc0', Math.max(0, 1 - w) * 0.6), box(-0.55, 0.55, 1.05, 1.95, -0.615), {draft: true});
  if (winQ.length > 2) {
    poly(p, c, 53034, mixColor(K.gardenFar, K.win, 0.35), box(-0.55, 0.55, 1.05, 1.42, -0.612), {draft: true});
    const bush = (cx: number, cy: number, r: number, k: number) => { const q = camPoint(c, [cx, cy, -0.61]); const u = camUnit(c, [cx, cy, -0.61]); if (q) washAt(p, 53040 + k, mixColor(K.garden, K.win, 0.25 + 0.2 * (1 - w)), d ? 255 : 170, ell(q[0], q[1], r * u, r * 0.8 * u, 16), d ? 0 : 0.2, d ? 0 : 0.25); };
    bush(-0.38, 1.12, 0.16, 0); bush(-0.05, 1.08, 0.2, 1); bush(0.36, 1.12, 0.17, 2);
    // the white frame, mullion and sheer curtains tied to the sides
    for (const [x0, x1, y0, y1] of [[-0.6, -0.55, 1.0, 2.0], [0.55, 0.6, 1.0, 2.0], [-0.6, 0.6, 1.95, 2.0], [-0.6, 0.6, 1.0, 1.05], [-0.015, 0.015, 1.05, 1.95]]) poly(p, c, 53050 + Math.round((x0 + 1) * 40), '#fbf9f4', box(x0, x1, y0, y1, -0.61), {draft: true}, 0, 0.6);
    for (const s of [-1, 1]) poly(p, c, 53060 + (s > 0 ? 5 : 0), '#fffdf6', [[s * 0.6, 2.0, -0.6], [s * 0.36, 2.0, -0.6], [s * 0.5, 1.5, -0.6], [s * 0.42, 1.05, -0.6], [s * 0.62, 1.05, -0.6]], o, 0.15, 0.5);
    // the potted chilli on the sill (no mint plant anywhere)
    const pot = camPoint(c, [0.4, 1.05, -0.58]), u = camUnit(c, [0.4, 1.05, -0.58]);
    if (pot) { hardFill(p, 53070, '#c8734a', [[pot[0] - 0.045 * u, pot[1]], [pot[0] + 0.045 * u, pot[1]], [pot[0] + 0.055 * u, pot[1] - 0.08 * u], [pot[0] - 0.055 * u, pot[1] - 0.08 * u]]);
      washAt(p, 53071, '#5f8f45', 230, ell(pot[0], pot[1] - 0.13 * u, 0.075 * u, 0.06 * u, 14), 0.1, 0.2);
      for (const k of [0, 1, 2]) hardFill(p, 53072 + k, '#d8402e', ell(pot[0] + (k - 1) * 0.03 * u, pot[1] - (0.12 + (k % 2) * 0.03) * u, 0.008 * u, 0.02 * u, 8)); }
    if (w > 0.9 && !d) washAt(p, 53075, '#fff8e6', 60 * w, ell((winQ[0][0] + winQ[1][0]) / 2, (winQ[0][1] + winQ[2][1]) / 2, Math.abs(winQ[1][0] - winQ[0][0]) * 0.75, Math.abs(winQ[2][1] - winQ[0][1]) * 0.65, 24), 0.4, 0.1);
  }
  // backsplash tiles either side of the window (y 0.88..1.50), grout lines in the finished grade
  for (const [x0, x1] of [[-4, -0.6], [0.6, 3]] as [number, number][]) {
    poly(p, c, 53080 + (x0 < 0 ? 0 : 3), K.tile, box(x0, x1, COUNTER_Y, 1.5, -0.618), o, 0.25);
    if (!d) {
      for (let y = COUNTER_Y + 0.1; y < 1.5; y += 0.1) { const a = camPoint(c, [x0, y, -0.617]), b = camPoint(c, [x1, y, -0.617]); if (a && b) inkLine(p, 53090 + Math.round(y * 100) + (x0 < 0 ? 0 : 300), [a, b], {weight: 0.6, color: K.grout, closed: false, still: true}); }
      for (let x = Math.ceil(x0 * 10) / 10; x < x1; x += 0.1) { const a = camPoint(c, [x, COUNTER_Y, -0.617]), b = camPoint(c, [x, 1.5, -0.617]); if (a && b) inkLine(p, 53500 + Math.round((x + 4) * 10), [a, b], {weight: 0.6, color: K.grout, closed: false, still: true}); }
    }
  }
  poly(p, c, 53086, K.tile, box(-0.6, 0.6, COUNTER_Y, 1.0, -0.618), o, 0.25);
  // upper cabinets and the fridge
  for (const [x0, x1, s] of [[-2.1, -0.75, 0], [0.75, 1.5, 1]] as [number, number, number][]) {
    poly(p, c, 53100 + s * 10, mixColor(K.cab, '#b8ab90', 0.25), flatY(x0, x1, -0.62, -0.3, 1.55), o);
    poly(p, c, 53103 + s * 10, K.cab, box(x0, x1, 1.55, 2.25, -0.3), o, 0.3, 0.7);
    const mid = (x0 + x1) / 2, kq = camPoint(c, [mid, 1.62, -0.29]); if (kq) hardFill(p, 53106 + s * 10, '#b9a77f', ell(kq[0], kq[1], 3, 3, 8));
    const e0 = camPoint(c, [mid, 1.58, -0.295]), e1 = camPoint(c, [mid, 2.22, -0.295]); if (e0 && e1) inkLine(p, 53107 + s * 10, [e0, e1], {weight: 0.6, color: '#b8ab90', closed: false, still: true});
  }
  poly(p, c, 53130, mixColor(K.fridge, '#9a948a', 0.2), box(-2.85, -2.15, 0, 1.8, -0.0), o, 0.2, 0.8);
  poly(p, c, 53133, K.fridge, [[-2.15, 0, 0], [-2.15, 1.8, 0], [-2.15, 1.8, -0.7], [-2.15, 0, -0.7]], o, 0.2, 0.8);
  // counter: cabinet fronts, top slab and its front edge
  poly(p, c, 53140, K.cab, box(-2.1, 1.5, 0.08, COUNTER_Y - 0.04, 0.0), o, 0.3, 0.7);
  for (let i = 0; i < 6; i++) { const x = -2.1 + i * 0.6; const a = camPoint(c, [x, 0.1, 0.002]), b = camPoint(c, [x, COUNTER_Y - 0.05, 0.002]); if (a && b) inkLine(p, 53150 + i, [a, b], {weight: 0.6, color: '#b8ab90', closed: false, still: true});
    const kn = camPoint(c, [x + 0.52, 0.72, 0.004]); if (kn) hardFill(p, 53160 + i, '#b9a77f', ell(kn[0], kn[1], 2.6, 2.6, 8)); }
  poly(p, c, 53170, mixColor(K.cab, '#6b5a48', 0.35), box(-2.1, 1.5, 0, 0.08, 0.0), {draft: true});
  poly(p, c, 53172, K.top, flatY(-2.1, 1.5, -0.62, 0.02, COUNTER_Y), o, 0.3);
  poly(p, c, 53175, mixColor(K.top, '#6b5a48', 0.25), box(-2.1, 1.5, COUNTER_Y - 0.04, COUNTER_Y, 0.02), {draft: true}, 0, 0.6);
  // sink and gooseneck tap
  poly(p, c, 53180, '#aeb4b8', flatY(-0.28, 0.28, -0.48, -0.12, COUNTER_Y + 0.001), {draft: true}, 0, 0.7);
  poly(p, c, 53182, '#8e969c', flatY(-0.24, 0.24, -0.46, -0.3, COUNTER_Y + 0.002), {draft: true});
  if (o.tapZ === undefined) paintTap(p, c, o);
  paintJuicer(p, c, o);
  paintToothbrushCorner(p, c, o);
  // R1-12: a spout brought into the room is nearer the side-on lens than the counter props behind it, so it paints over them
  if (o.tapZ !== undefined) paintTap(p, c, o);
};

/** Juicer station on the left counter: glass reamer, four squeezed halves, a whole orange, the jug (80 %), board and knife. */
export const paintJuicer = (p: Painter, c: YCam, o: KitchenOpts = {}) => {
  const d = !!o.draft;
  const board = poly(p, c, 53200, '#d8b07a', flatY(-1.6, -1.3, -0.48, -0.28, COUNTER_Y + 0.012), o, 0.4, 0.6);
  if (board.length) { const k0 = camPoint(c, [-1.56, COUNTER_Y + 0.02, -0.36]), k1 = camPoint(c, [-1.38, COUNTER_Y + 0.02, -0.4]); if (k0 && k1) inkLine(p, 53202, [k0, k1], {weight: 1.4, color: '#9aa2a8', closed: false}); }
  // Fix round 0 (K0-2): the reamer sits beside Mom's RIGHT side (REAMER_AT), clear of her silhouette from CAM-RING, with a half pressed on
  // its cone (rind up) under her RIGHT mitten; the jug and the whole orange move out of its way.
  const [rx, , rz] = REAMER_AT;
  if (!d) shadow(p, c, 53205, [rx, COUNTER_Y + 0.002, rz], 0.1);
  paintFrustum(p, c, 53210, up([rx, COUNTER_Y, rz]), 0, 0.03, 0.06, 0.08, '#dfeef2', '#eef6f8');
  paintFrustum(p, c, 53260, up([rx, COUNTER_Y + 0.03, rz]), 0, 0.05, 0.035, 0.008, '#e6f1f4');
  const dish = camPoly(c, [[rx - 0.08, COUNTER_Y + 0.03, rz], [rx + 0.08, COUNTER_Y + 0.03, rz], [rx + 0.06, COUNTER_Y, rz], [rx - 0.06, COUNTER_Y, rz]]);
  if (dish.length > 2) inkLine(p, 53262, dish, {weight: 0.9, color: '#7f99a3'});
  // juice pooled in the dish and the half on the cone (a dome of rind, cut face down)
  const jq = camPoint(c, [rx, COUNTER_Y + 0.02, rz]), uj = camUnit(c, [rx, COUNTER_Y + 0.02, rz]);
  if (jq) hardFill(p, 53263, K.juice, ell(jq[0], jq[1], 0.062 * uj, 0.014 * uj, 16));
  const hq = camPoint(c, [rx, COUNTER_Y + 0.075, rz]), uh = camUnit(c, [rx, COUNTER_Y + 0.075, rz]);
  if (hq) { const dome: Pt[] = Array.from({length: 13}, (_, i): Pt => { const a = Math.PI + (Math.PI * i) / 12; return [hq[0] + Math.cos(a) * 0.045 * uh, hq[1] + Math.sin(a) * 0.04 * uh]; });
    hardFill(p, 53264, K.rind, dome); inkLine(p, 53265, dome, {weight: 0.8, color: '#b56a10'});
    hardFill(p, 53266, K.flesh, ell(hq[0], hq[1], 0.045 * uh, 0.008 * uh, 12)); }
  const half = (at: V3, k: number) => { const q = camPoint(c, at), u = camUnit(c, at); if (!q) return;
    // a squeezed half, cut face up: rind cup, pale pith ring, segment lines and a squashed hollow
    const cx = q[0], cy = q[1];
    hardFill(p, 53300 + k * 12, K.rind, ell(cx, cy - 0.012 * u, 0.04 * u, 0.022 * u, 16));
    hardFill(p, 53301 + k * 12, '#fff0cc', ell(cx, cy - 0.02 * u, 0.036 * u, 0.0155 * u, 16));
    hardFill(p, 53302 + k * 12, K.flesh, ell(cx, cy - 0.02 * u, 0.031 * u, 0.0128 * u, 16));
    for (let i = 0; i < 6; i++) { const t = (i * Math.PI) / 3 + 0.3; inkLine(p, 53303 + k * 12 + i, [[cx, cy - 0.02 * u], [cx + Math.cos(t) * 0.029 * u, cy - 0.02 * u + Math.sin(t) * 0.012 * u]], {weight: 0.9, color: '#fff0cc', closed: false}); }
    inkLine(p, 53310 + k * 12, ell(cx, cy - 0.016 * u, 0.04 * u, 0.022 * u, 16), {weight: 0.9, color: '#b56a10'}); };
  ([[-1.38, COUNTER_Y, -0.18], [-1.3, COUNTER_Y, -0.1], [-1.42, COUNTER_Y, -0.28], [-1.24, COUNTER_Y, -0.2]] as V3[]).forEach((a, k) => half(a, k));
  const orange = camPoint(c, [-1.5, COUNTER_Y + 0.052, -0.36]), uo = camUnit(c, [-1.5, COUNTER_Y + 0.052, -0.36]);
  if (orange) { if (!d) shadow(p, c, 53390, [-1.5, COUNTER_Y + 0.014, -0.36], 0.05); hardFill(p, 53391, K.rind, ell(orange[0], orange[1], 0.04 * uo, 0.04 * uo, 18));
    washAt(p, 53392, '#ffd28a', 150, ell(orange[0] - 0.012 * uo, orange[1] - 0.014 * uo, 0.014 * uo, 0.011 * uo, 10), 0.1, 0.1); inkLine(p, 53393, ell(orange[0], orange[1], 0.04 * uo, 0.04 * uo, 18), {weight: 0.9, color: '#b56a10'});
    hardFill(p, 53394, '#5f8f45', ell(orange[0] + 0.004 * uo, orange[1] - 0.038 * uo, 0.01 * uo, 0.004 * uo, 8, -0.4)); }
  if (!o.noJug) paintJug(p, c, o);
};
/** The glass jug of fresh juice (E1, 29 Nov 2026): a pot-bellied pitcher with a pinched spout toward -x, a thick D handle on +x and a wide
 *  base, so it can never read as a second drinking glass behind a held one (H1 open item). The silhouette is built in the camera's plane. */
export const JUG_AT: V3 = [-0.6, COUNTER_Y, -0.45];
const paintJug = (p: Painter, c: YCam, o: KitchenOpts) => {
  const [jx, jy, jz] = JUG_AT, rx = Math.cos(c.yaw), rz = Math.sin(c.yaw);
  const at = (r: number, h: number): V3 => [jx + rx * r, jy + h, jz + rz * r];
  if (!o.draft) shadow(p, c, 53330, [jx, jy + 0.002, jz], 0.1);
  // [height, radius]: foot, belly, waist, flared lip
  const prof: [number, number][] = [[0, 0.05], [0.015, 0.062], [0.05, 0.075], [0.09, 0.077], [0.13, 0.066], [0.165, 0.048], [0.195, 0.047], [0.225, 0.058]];
  const side = (s: number) => prof.map(([h, r]) => at(s * r, h));
  // up the +x side, across the lip to the pinched spout at -x, back down the -x side
  const outline = camPoly(c, [...side(1), at(-0.058, 0.225), at(-0.09, 0.234), at(-0.052, 0.2), ...side(-1).slice(0, -2).reverse()]);
  // the handle behind the body: a thick glass D from the shoulder to the belly
  const hq = camPoly(c, [at(0.05, 0.2), at(0.095, 0.2), at(0.122, 0.165), at(0.118, 0.1), at(0.095, 0.065), at(0.07, 0.055)]);
  if (hq.length > 3) { inkLine(p, 53331, hq, {weight: 9, color: '#9fbfca', closed: false}); inkLine(p, 53332, hq, {weight: 4.5, color: '#e6f3f6', closed: false}); }
  if (outline.length < 6) return;
  washAt(p, 53333, '#e4f0f3', 150, outline, 0.03, 0.05);
  // juice to the shoulder (80 %), the surface a paler ellipse
  const juice = camPoly(c, [at(-0.045, 0.006), at(0.045, 0.006), at(0.058, 0.018), at(0.07, 0.05), at(0.072, 0.09), at(0.061, 0.13), at(0.045, 0.165),
    at(-0.045, 0.165), at(-0.061, 0.13), at(-0.072, 0.09), at(-0.07, 0.05), at(-0.058, 0.018)]);
  if (juice.length > 6) { hardFill(p, 53340, K.juice, juice); washAt(p, 53341, K.juiceLit, 130, camPoly(c, [at(-0.055, 0.03), at(0.02, 0.025), at(0.03, 0.155), at(-0.04, 0.155)]), 0.2, 0.1); }
  const top = camPoint(c, at(0, 0.165)), u = camUnit(c, at(0, 0.1));
  // two orange wheels floating in the juice: what marks it as a pitcher, not a second drinking glass
  for (const [i, [r, h, s]] of ([[-0.022, 0.1, 0.034], [0.03, 0.052, 0.03]] as [number, number, number][]).entries()) {
    const q = camPoint(c, at(r, h)); if (!q) continue;
    hardFill(p, 53360 + i * 10, '#f08a0c', ell(q[0], q[1], s * u, s * u, 20)); hardFill(p, 53361 + i * 10, '#ffe2a0', ell(q[0], q[1], s * 0.78 * u, s * 0.78 * u, 20));
    for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3 + i; inkLine(p, 53362 + i * 10 + k, [[q[0], q[1]], [q[0] + Math.cos(t) * s * 0.74 * u, q[1] + Math.sin(t) * s * 0.74 * u]], {weight: 1.2, color: '#f39a1e', closed: false}); }
    inkLine(p, 53369 + i * 10, ell(q[0], q[1], s * u, s * u, 20), {weight: 0.9, color: '#b56a10'});
  }
  if (top) hardFill(p, 53342, '#ffc65a', ell(top[0], top[1], 0.045 * u, 0.007 * u, 18));
  const glint = [camPoint(c, at(-0.054, 0.03)), camPoint(c, at(-0.062, 0.08)), camPoint(c, at(-0.05, 0.13))];
  if (glint.every(Boolean)) inkLine(p, 53343, glint as Pt[], {weight: 0.009 * u, color: '#fff6dc', closed: false});
  inkLine(p, 53344, outline, {weight: 1.6, color: '#6f97a6'});
  const rim = camPoint(c, at(0, 0.225)); if (rim) inkLine(p, 53345, ell(rim[0], rim[1], 0.058 * u, 0.008 * u, 22), {weight: 1.4, color: '#6f97a6'});
  if (o.drip !== undefined) {
    // a drop leaving the spout lip and sliding down the belly
    const k = Math.min(1, Math.max(0, o.drip)), h = 0.205 - 0.15 * k, r = -(0.045 + 0.025 * Math.sin(Math.PI * Math.min(1, (0.205 - h) / 0.15)));
    const trail = [camPoint(c, at(-0.06, 0.215)), camPoint(c, at(r * 0.98, h + 0.02)), camPoint(c, at(r, h))];
    if (trail.every(Boolean)) inkLine(p, 53346, trail as Pt[], {weight: 0.004 * u, color: '#f59a12', closed: false});
    const q = camPoint(c, at(r, h)); if (q) { const e: Pt[] = [[q[0], q[1] - 0.016 * u], [q[0] + 0.008 * u, q[1]], [q[0] + 0.005 * u, q[1] + 0.008 * u], [q[0], q[1] + 0.01 * u], [q[0] - 0.005 * u, q[1] + 0.008 * u], [q[0] - 0.008 * u, q[1]]];
      hardFill(p, 53347, '#ffab1f', e); inkLine(p, 53348, e, {weight: 1, color: '#b56a10'}); hardFill(p, 53349, '#fff0cc', ell(q[0] - 0.003 * u, q[1], 0.002 * u, 0.003 * u, 8)); }
  }
};

/** Toothbrush corner right of the sink: the clear tumbler with Mint's pink toothbrush and its foam cap, the white tube with the green cap and
 *  mint-leaf picture (no letters). Fix round 0 (L0-1, 29 Nov 2026): the tumbler moves 0.25 m nearer the room (z -0.15) so it reads about
 *  200 px tall in CAM-LIVE (x 790-885, y 850-1055); the handle is an opaque outlined pink bar, the head bends sideways with a white bristle
 *  block and a wide outlined foam cap, and the tumbler carries a darker outline than the backsplash. */
export const BRUSH_CUP: V3 = [0.4, COUNTER_Y, -0.15];
export const paintToothbrushCorner = (p: Painter, c: YCam, o: KitchenOpts = {}) => {
  const d = !!o.draft, [bx, , bz] = BRUSH_CUP;
  if (!d) shadow(p, c, 53420, [bx, COUNTER_Y + 0.002, bz], 0.05);
  if (!o.brushOut) paintBrushInCup(p, c, bx, bz, o.brushPose);
  paintTumblerAndTube(p, c, o, bx, bz);
};
/** The cup brush's axis: at rest from inside the tumbler leaning 15 deg toward +x, or `brushPose`; `nrm` = the side direction (dir x +z). */
const brushAxis = (bx: number, bz: number, pose?: {base: V3; dir: V3}) => {
  const lean = deg(15), base: V3 = pose?.base ?? [bx, COUNTER_Y + 0.015, bz], dir: V3 = pose?.dir ?? [Math.sin(lean), Math.cos(lean), 0];
  const nl = Math.hypot(dir[1], dir[0]) || 1, nrm: V3 = [dir[1] / nl, -dir[0] / nl, 0];
  return (s: number, n = 0): V3 => [base[0] + dir[0] * s + nrm[0] * n, base[1] + dir[1] * s + nrm[1] * n, base[2] + dir[2] * s + nrm[2] * n];
};
const paintBrushInCup = (p: Painter, c: YCam, bx: number, bz: number, pose?: {base: V3; dir: V3}) => {
  // the brush first (the tumbler's clear wall is washed over its lower part): handle from inside the tumbler, leaning 15 deg toward +x
  const at = brushAxis(bx, bz, pose);
  const bar = (s0: number, s1: number, w0: number, w1: number) => camPoly(c, [at(s0, -w0), at(s0, w0), at(s1, w1), at(s1, -w1)]);
  const handle = bar(0, 0.17, 0.0125, 0.009), neck = bar(0.165, 0.215, 0.006, 0.006);
  for (const [k, q] of [[0, handle], [1, neck]] as [number, Pt[]][]) if (q.length > 2) { hardFill(p, 53440 + k * 3, K.brush, q); inkLine(p, 53441 + k * 3, q, {weight: 1.1, color: '#b8506e'}); }
  // the bristle block on the -x side of the head (toward Mint), the foam cap over it
  const blk = camPoly(c, [at(0.17, -0.006), at(0.17, -0.026), at(0.212, -0.026), at(0.212, -0.006)]);
  if (blk.length > 2) { hardFill(p, 53447, '#ffffff', blk); inkLine(p, 53448, blk, {weight: 0.9, color: '#8fa0aa'}); }
  const fc = camPoint(c, at(0.2, -0.03)), u = camUnit(c, at(0.2, -0.03));
  if (fc) [[-0.022, 0.004, 0.017], [0.0, -0.008, 0.02], [0.02, 0.002, 0.016], [0.006, 0.014, 0.014], [-0.01, 0.016, 0.012]].forEach(([dx, dy, r], k) => {
    const e = ell(fc[0] + dx * u, fc[1] + dy * u, r * u, r * u * 0.88, 14);
    hardFill(p, 53450 + k * 2, K.foam, e); inkLine(p, 53451 + k * 2, e, {weight: 0.9, color: '#9fb0b8'});
  });
};
const paintTumblerAndTube = (p: Painter, c: YCam, o: KitchenOpts, bx: number, bz: number) => {
  const d = !!o.draft, at = brushAxis(bx, bz, o.brushPose);
  const bar = (s0: number, s1: number, w0: number, w1: number) => camPoly(c, [at(s0, -w0), at(s0, w0), at(s1, w1), at(s1, -w1)]);
  // the tumbler: clear wall wash and a darker outline (reads against the pale tiles)
  paintFrustum(p, c, 53430, up(BRUSH_CUP), 0, 0.1, 0.03, 0.036, '#e2eef2', '#eef6f8');
  const cup = camPoly(c, [[bx - 0.03, COUNTER_Y, bz], [bx + 0.03, COUNTER_Y, bz], [bx + 0.036, COUNTER_Y + 0.1, bz], [bx - 0.036, COUNTER_Y + 0.1, bz]]);
  if (cup.length > 2) { washAt(p, 53436, '#d4e6ec', 90, cup, 0.05, 0.05); inkLine(p, 53437, cup, {weight: 1.3, color: '#6f8792'}); }
  // the visible handle inside the clear tumbler (repainted lighter, seen through the wall)
  const inQ = bar(0, 0.085, 0.0125, 0.011); if (!o.brushOut && inQ.length > 2) washAt(p, 53438, K.brush, 150, inQ, 0.02, 0.02);
  if (o.tubeFlat) { paintFlatTube(p, c, o.tubeFlat, d, o.tubeAxis); return; }
  // the tube lying on the counter, ribbed green cap toward -x, crimped tail, a green wave and a mint-leaf picture toward the room (no letters)
  const T = (x: number, y: number, z = -0.27): V3 => [x, COUNTER_Y + y, z];
  const tq = camPoly(c, [T(0.525, 0.008), T(0.545, 0.004), T(0.7, 0.004), T(0.7, 0.054), T(0.682, 0.052), T(0.545, 0.038), T(0.525, 0.034)]);
  if (tq.length > 2) {
    if (!d) shadow(p, c, 53470, [0.61, COUNTER_Y + 0.002, -0.27], 0.095, 45);
    hardFill(p, 53471, K.tube, tq);
    const wave = camPoly(c, [T(0.548, 0.004), T(0.682, 0.004), T(0.682, 0.016), T(0.65, 0.012), T(0.61, 0.019), T(0.575, 0.012), T(0.548, 0.015)]);
    if (wave.length > 2) hardFill(p, 53477, '#7fcfb4', wave);
    inkLine(p, 53472, tq, {weight: 0.9, color: '#7a8a86'});
    for (let i = 0; i < 4; i++) { const a = camPoint(c, T(0.684 + i * 0.0048, 0.006)), b = camPoint(c, T(0.684 + i * 0.0048, 0.05)); if (a && b) inkLine(p, 53478 + i, [a, b], {weight: 0.7, color: '#8a9a96', closed: false}); }
  }
  const cq = camPoly(c, [T(0.495, 0.008), T(0.527, 0.006), T(0.527, 0.038), T(0.495, 0.036)]);
  if (cq.length > 2) { hardFill(p, 53473, K.cap, cq); inkLine(p, 53474, cq, {weight: 0.8, color: '#245c36'});
    for (let i = 1; i < 5; i++) { const a = camPoint(c, T(0.495 + i * 0.0064, 0.009)), b = camPoint(c, T(0.495 + i * 0.0064, 0.035)); if (a && b) inkLine(p, 53490 + i, [a, b], {weight: 0.6, color: '#245c36', closed: false}); } }
  const lf = camPoint(c, T(0.612, 0.03, -0.266)), ul = camUnit(c, T(0.612, 0.03, -0.266));
  if (lf) {
    // two serrated mint leaves on a stem, with midribs
    const leaf = (cx: number, cy: number, len: number, wid: number, ang: number, color: string, k: number) => {
      const q: Pt[] = Array.from({length: 20}, (_, i): Pt => { const t = (i / 20) * 2 * Math.PI, ser = i % 2 ? 0.86 : 1, x = Math.cos(t) * len, y = Math.sin(t) * wid * ser; return [cx + (x * Math.cos(ang) - y * Math.sin(ang)) * ul, cy + (x * Math.sin(ang) + y * Math.cos(ang)) * ul]; });
      hardFill(p, 53500 + k * 3, color, q); inkLine(p, 53501 + k * 3, q, {weight: 0.7, color: '#2f7a42'});
      inkLine(p, 53502 + k * 3, [[cx - Math.cos(ang) * len * 0.8 * ul, cy - Math.sin(ang) * len * 0.8 * ul], [cx + Math.cos(ang) * len * 0.8 * ul, cy + Math.sin(ang) * len * 0.8 * ul]], {weight: 0.6, color: '#d6f2d6', closed: false});
    };
    leaf(lf[0] - 0.012 * ul, lf[1], 0.018, 0.009, -0.45, '#3f9a52', 0); leaf(lf[0] + 0.016 * ul, lf[1] - 0.002 * ul, 0.015, 0.0075, 0.5, '#5fbd6c', 1);
  }
};

/** Tripod, the portrait phone (screen toward Mint, -z) and the warm ring light around it. `glow` 0..1. */
/** `dx` shifts the whole rig along x (pass the same value to `paintPhone`). */
export const paintRig = (p: Painter, c: YCam, {glow = 1, draft = false, dx: shift = 0}: {glow?: number; draft?: boolean; dx?: number} = {}) => {
  const at: V3 = [PHONE_AT[0] + shift, PHONE_AT[1], PHONE_AT[2]], [px, py, pz] = at;
  // legs and centre column
  ([[-0.22, 0.13], [0.22, 0.13], [0, -0.26]] as [number, number][]).forEach(([dx, dz], k) => { const a = camPoint(c, [px + dx, 0, pz + dz]), b = camPoint(c, [px, 1.0, pz]); if (a && b) inkLine(p, 53600 + k, [a, b], {weight: 2.4, color: '#2a2a30', closed: false}); });
  const cA = camPoint(c, [px, 1.0, pz]), cB = camPoint(c, [px, py - 0.2, pz]); if (cA && cB) inkLine(p, 53605, [cA, cB], {weight: 3.2, color: '#2a2a30', closed: false});
  // ring light: a tube Ø 0.32, its warm glow
  const R = 0.16, n = 36, ring = (r: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * 2 * Math.PI; return camPoint(c, [px + Math.cos(a) * r, py + Math.sin(a) * r, pz]); }).filter(Boolean) as Pt[];
  const outer = ring(R + 0.0125), inner = ring(R - 0.0125), uR = camUnit(c, at);
  if (outer.length === n && glow > 0) {
    const ctr = camPoint(c, at)!;
    washAt(p, 53610, '#fff1d6', 70 * glow, ell(ctr[0], ctr[1], (R + 0.12) * uR, (R + 0.12) * uR, 28), draft ? 0 : 0.4, draft ? 0 : 0.1);
  }
  if (outer.length === n && inner.length === n) {
    // the band as quads (the hole stays open: what is behind shows through)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; hardFill(p, 53630 + i, mixColor('#e8e2d8', K.ring, glow), [outer[i], outer[j], inner[j], inner[i]]); }
    // the cross bar holding the phone
    const b0 = camPoint(c, [px - R, py, pz + 0.005]), b1 = camPoint(c, [px + R, py, pz + 0.005]); if (b0 && b1) inkLine(p, 53616, [b0, b1], {weight: 2, color: '#2a2a30', closed: false});
    inkLine(p, 53614, outer, {weight: 0.8, color: '#9a8f80'});
    inkLine(p, 53615, inner, {weight: 0.8, color: '#9a8f80'});
  }
  return {outer, inner};
};
/** The phone in the ring (matte black back with a camera bump as seen from behind, or the dark screen seen from the front). */
export const paintPhone = (p: Painter, c: YCam, shift = 0) => {
  const at: V3 = [PHONE_AT[0] + shift, PHONE_AT[1], PHONE_AT[2]], [px, py, pz] = at, w = 0.0375, h = 0.0775;
  const q = camPoly(c, [[px - w, py - h, pz], [px + w, py - h, pz], [px + w, py + h, pz], [px - w, py + h, pz]]);
  if (q.length > 2) { hardFill(p, 53620, K.phone, q); inkLine(p, 53621, q, {weight: 0.7, color: '#000000'}); }
  const bump = camPoint(c, [px - w * 0.5, py + h * 0.72, pz + 0.004]), u = camUnit(c, at);
  if (bump) hardFill(p, 53622, '#3a3a42', ell(bump[0], bump[1], 0.012 * u, 0.012 * u, 10));
  const clamp = camPoly(c, [[px - w - 0.01, py - 0.012, pz + 0.005], [px + w + 0.01, py - 0.012, pz + 0.005], [px + w + 0.01, py + 0.012, pz + 0.005], [px - w - 0.01, py + 0.012, pz + 0.005]]);
  if (clamp.length > 2) hardFill(p, 53623, '#2a2a30', clamp);
};

// ---------------------------------------------------------------------------------------------------------------- figures
/** Mint at a ground point facing +z, posed for the live view: RIGHT hand five-finger grip on the juice glass (sip at the lips, or at the
 *  chest), LEFT hand five-finger relaxed hanging. Hands in Three.js (`Hands3D`, user 29 Nov 2026: "มือใช้ three วาดนะ", then "แค่ฝ่ามือก็ได้มะ
 *  three แขนเป็น paint เหมือนเดิมได้มะ"): only the hand (palm and fingers from the wrist) is 3D (`handOnly`); the canvas paints the figure with
 *  both arms to the wrist (`noHand`) and the glass. L0-3 (fix round 0): the sip forearm is repainted over the upper arm in the shade tone with
 *  its own outline, so the elbow fold reads. */
export type MintLive = {at: V3; sip: boolean; level: number; face: Parameters<typeof paintFigureAt>[3]['face']; faceState?: Parameters<typeof paintFigureAt>[3]['faceState']; t?: number};
/** Sip: wrist in front of the chin on her right, glass axis tilted 35 deg back toward her (thumb up and back). Chest: elbow back by the ribs. */
export const MINT_SIP: MidHand = {gesture: 'grip', w: [-0.09, 0.11, 0.19], thumb: [0.12, 0.8, -0.58], b: [1, 0, 0.25], pole: [0.45, -1, 0.35]};
export const MINT_CHEST: MidHand = {gesture: 'grip', w: [0.0, -0.22, 0.25], thumb: [0, 1, 0], b: [1, 0, 0.3], pole: [0.4, -1, -0.3]};
/** Fix round 0 (L0-2): the resting LEFT hand turns its back to the lens (was mostly outward, so the fingers stacked edge-on); fingers down
 *  along the forearm axis, a little forward. */
export const MINT_HANG: MidHand = {gesture: 'relaxed', w: [0.03, -0.53, 0.05], f: [0.04, -1, 0.1], b: [0.3, 0, 0.95]};

/** The solved arms and glass frame of the live pose (shared by the canvas and the 3D hand layer). */
export const mintLiveRig = (c: YCam, m: Pick<MintLive, 'at' | 'sip'>) => {
  const body = bodyFor(c, MINT, m.at, 'front');
  const r = placeMidHand(body, 'right', m.sip ? MINT_SIP : MINT_CHEST, 7000), l = placeMidHand(body, 'left', MINT_HANG, 7240);
  const sk = macroSkeleton(r.hand), g = LANDMARKS.grip(sk, 0.032), f = frameOf(g, sk.toThumb, sk.forward);
  const gf: Frame3 = {...f, o: add(f, 0, -0.06, 0)};
  return {r, l, gf};
};
export const paintMintLive = (p: Painter, c: YCam, m: MintLive): {a: FigAnchors | null; u: number; glassTop: Pt | null} => {
  const {r, l, gf} = mintLiveRig(c, m);
  const arm = (q: typeof r) => ({to: camPoint(c, q.hand.wrist)!, via: camPoint(c, q.E)!, noHand: true, exact: true});
  const a = paintFigureAt(p, c, MINT, {at: m.at, view: 'front', t: m.t ?? 1.2, face: m.face, faceState: m.faceState, shadow: false, fig: {rArm: arm(r), lArm: arm(l)}});
  if (m.sip) paintForearm(p, c, 7580, r.E, r.hand.wrist, WELLNESS.top);
  paintJuiceGlass(p, c, 7600, gf, m.level);
  return {a, u: camUnit(c, m.at), glassTop: camPoint(c, add(gf, 0, 0.14, 0))};
};
/** A painted forearm from the elbow to the wrist, drawn over the upper arm: tapered quad with a round elbow end and an ink outline (sleeve
 *  colour for Mint's long sleeves; skin for Mom's short sleeves, with `re`/`rw` the bare-arm half widths). */
export const paintForearm = (p: Painter, c: YCam, seed: number, E: V3, W: V3, col: string, re0 = 0.042, rw0 = 0.032, openEnd = false) => {
  const e = camPoint(c, E), w = camPoint(c, W); if (!e || !w) return;
  const re = re0 * camUnit(c, E), rw = rw0 * camUnit(c, W), dx = w[0] - e[0], dy = w[1] - e[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const a0 = Math.atan2(ny, nx), cap: Pt[] = Array.from({length: 11}, (_, i): Pt => { const t = a0 + (Math.PI * i) / 10; return [e[0] + Math.cos(t) * re, e[1] + Math.sin(t) * re]; });
  const q: Pt[] = [...cap, [w[0] - nx * rw, w[1] - ny * rw], [w[0] + nx * rw, w[1] + ny * rw]];
  hardFill(p, seed, col, q); washAt(p, seed + 1, mixColor(col, '#3a2e48', 0.2), 60, q, 0.1, 0.2);
  // `openEnd` (R3-02): no ink across the W end, so an upper arm drawn this way (E = elbow, W = just past the shoulder) melts into the kit shoulder
  inkLine(p, seed + 2, openEnd ? [q[q.length - 1], ...q.slice(0, -1)] : q, {weight: 1.1, color: mixColor(col, '#2a2030', 0.55), closed: !openEnd});
};
/** `Hands3D` props for the live pose: the two hands only (`handOnly`, joined to the painted forearms at the wrist), and the glass as a depth
 *  stand-in so the fingertips behind it are hidden. */
export const mintLiveHands = (c: YCam, m: Pick<MintLive, 'at' | 'sip'>): {arms: Hand3DArm[]; occluders: Occluder3D[]} => {
  const {r, l, gf} = mintLiveRig(c, m);
  const ax = (k: number): V3 => add(gf, 0, 0.14 * k, 0);
  return {
    arms: [{hand: r.hand, elbow: r.E, handOnly: true}, {hand: l.hand, elbow: l.E, handOnly: true}],
    occluders: [{capsule: [ax(0.05), ax(0.95)], r: 0.03}],
  };
};

/** Mint full figure at mitten scale (≥ 2 m) holding the glass at her chest in her RIGHT hand. */
export const paintMintFar = (p: Painter, c: YCam, at: V3, face: MintLive['face'], faceState?: MintLive['faceState'], level = 0.9) => {
  const hand: V3 = [at[0] - 0.14, 1.12, at[2] + 0.2], elbow: V3 = [at[0] - 0.2, 1.0, at[2] + 0.0];
  const a = paintFigureAt(p, c, MINT, {at, view: 'front', t: 1.2, face, faceState, fig: {rArm: {to: camPoint(c, hand)!, via: camPoint(c, elbow)!, exact: true}}});
  const gf = up([hand[0] + 0.01, hand[1] - 0.06, hand[2] + 0.03]);
  paintJuiceGlass(p, c, 7700, gf, level);
  // the mitten wrapped round the front of the glass (repainted over it)
  const q = camPoint(c, [hand[0] + 0.012, hand[1] - 0.005, hand[2] + 0.06]), u = camUnit(c, hand);
  if (q) { hardFill(p, 7720, MINT.head.skin, ell(q[0], q[1], 0.042 * u, 0.034 * u, 14)); inkLine(p, 7721, ell(q[0], q[1], 0.042 * u, 0.034 * u, 14), {weight: 0.7, color: '#7a5038'}); }
  return a;
};

/** Mom at the juicer, back to the room (`view: back`), squeezing: RIGHT hand presses the half on the reamer beside her right side, LEFT steadies
 *  the dish. Fix round 0 (K0-2, 29 Nov 2026): the reamer moved to REAMER_AT so her RIGHT arm and mitten show past her side from CAM-RING
 *  (pure back view kept, no turn): shoulder (kit) -> elbow out and back at MOM_ELBOW -> mitten on the half. The LEFT arm stays behind the
 *  torso (hand hidden in front of her). Returns the anchors and the RIGHT arm's world points (for the reach check). */
export const MOM_HAND: V3 = [REAMER_AT[0] - 0.015, COUNTER_Y + 0.125, REAMER_AT[2] + 0.02];
export const MOM_ELBOW: V3 = [-0.83, 1.13, 0.07];
/** `twist` -1..1 (W5.2 H1 `squeeze-orange`): the RIGHT elbow swings out and back about MOM_ELBOW as the half is twisted on the cone (±20 deg
 *  of the hand reads at mitten scale as the elbow travelling about 0.035 m); the mitten stays on the half. */
export const paintMomJuicer = (p: Painter, c: YCam, at: V3, twist = 0) => {
  const el: V3 = [MOM_ELBOW[0] + 0.035 * twist, MOM_ELBOW[1] + 0.012 * Math.abs(twist), MOM_ELBOW[2] - 0.02 * twist];
  const g = camPoint(c, at)!, u = camUnit(c, at);
  const mir = (q: Pt): Pt => [2 * g[0] - q[0], q[1]];
  const S = (dx: number, h: number): Pt => [g[0] + dx * u, g[1] - h * u];
  const a = paintFigureAt(p, c, MOM, {at, view: 'back', t: 1.2, face: 'neutral', fig: {
    rArm: {to: camPoint(c, MOM_HAND)!, via: camPoint(c, el)!, exact: true}, lArm: {to: mir(S(0.03, 0.96)), via: mir(S(-0.21, 1.0)), behind: 'all'}}});
  if (a) paintMomExtras(p, a, u, 'back');
  return a;
};
/** Mom's overlays. Back view (fix round 0, K0-1/K0-2): the bob covers the back of the head down to the nape (the kit back bob stops at
 *  v 0.88 and left a chin-like skin U; kit bug for Boss, `back.ts`), grey streaks in the hair at both temples, the reading glasses' arms
 *  over the hair with the frame top across the crown, coral flowers on the blouse back, the mustard apron's neck strap, waist bow and
 *  side edges. Front view: grey temples and the glasses pushed up on the head. */
export const paintMomExtras = (p: Painter, a: FigAnchors, u: number, view: 'front' | 'back') => {
  const hr = (a.chin - a.headTop) * 0.5;
  if (view === 'front') {
    // W5.2 H1: grey strands over the hair at both temples and the gold reading glasses up on the crown (the first front render used grey
    // ellipse washes at the temples, which read as ear muffs, and thin dark lens rings that vanished in the hair)
    const hx = a.head[0], w = Math.max(1.2, hr * 0.028);
    // R1-10: two short strands per side ending above the lower eye line (longer, darker strands read as wires across the face)
    for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
      const y0 = a.headTop + hr * (0.3 + k * 0.06), y1 = a.head[1] - hr * 0.15;
      inkLine(p, 7800 + k + (s > 0 ? 3 : 0), [[hx + s * (0.6 + k * 0.06) * hr, y0], [hx + s * (0.66 + k * 0.055) * hr, (y0 + y1) / 2], [hx + s * (0.68 + k * 0.05) * hr, y1]], {weight: w * 0.5, color: '#8f8780', closed: false, curve: 0.4});
    }
    const gy = a.headTop + hr * 0.3;
    for (const s of [-1, 1]) { const e = ell(hx + s * hr * 0.24, gy, hr * 0.16, hr * 0.085, 14); washAt(p, 7822 + (s > 0 ? 1 : 0), '#dfe9ee', 90, e, 0.05, 0.05); inkLine(p, 7820 + (s > 0 ? 1 : 0), e, {weight: w * 1.3, color: '#c9a24a'}); }
    inkLine(p, 7824, [[hx - hr * 0.08, gy], [hx, gy - hr * 0.04], [hx + hr * 0.08, gy]], {weight: w * 1.3, color: '#c9a24a', closed: false});
    return;
  }
  const kh = (a.chin - a.headTop) / 2.39, hx = a.head[0], hy = a.head[1], H = (q: [number, number][]): Pt[] => q.map(([x, y]): Pt => [hx + x * kh, hy + y * kh]);
  const hair = MOM.head.hair;
  // the nape: hair down over the back of the jaw to a soft curved hem, the neck narrower below it
  const nape = H([[-1.16, 0.55], [1.16, 0.55], [1.13, 0.95], [0.9, 1.14], [0.42, 1.22], [0, 1.24], [-0.42, 1.22], [-0.9, 1.14], [-1.13, 0.95]]);
  hardFill(p, 7805, hair, nape);
  inkLine(p, 7806, H([[1.13, 0.95], [0.9, 1.14], [0.42, 1.22], [0, 1.24], [-0.42, 1.22], [-0.9, 1.14], [-1.13, 0.95]]), {weight: 0.8, color: '#141414', closed: false});
  // grey streaks: three strands per side from the crown down the outer hair
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) inkLine(p, 7830 + k + (s > 0 ? 3 : 0), H([[s * (0.62 + k * 0.14), -0.75 + k * 0.12], [s * (0.86 + k * 0.1), -0.1], [s * (0.92 + k * 0.08), 0.6 + k * 0.12]]), {weight: 2.2, color: MOM_COL.grey, closed: false, curve: 0.4});
  // reading glasses up on the head (gold frame, so it reads on black hair): the frame top across the crown and the two arms running back over the hair
  inkLine(p, 7840, H([[-0.78, -0.62], [-0.3, -0.92], [0.3, -0.92], [0.78, -0.62]]), {weight: 2, color: '#c9a24a', closed: false, curve: 0.4});
  for (const s of [-1, 1]) inkLine(p, 7841 + (s > 0 ? 1 : 0), H([[s * 0.78, -0.62], [s * 1.02, -0.2], [s * 1.08, 0.12]]), {weight: 1.8, color: '#c9a24a', closed: false, curve: 0.3});
  // blouse back: small coral five-petal flowers between the shoulders and the waist
  const wy = a.headTop + (a.feet[1] - a.headTop) * 0.6, sy = Math.max(a.rShoulder[1], a.lShoulder[1]);
  const x0 = Math.min(a.rShoulder[0], a.lShoulder[0]), x1 = Math.max(a.rShoulder[0], a.lShoulder[0]);
  const fr = 0.016 * u;
  let k = 0;
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    const fx = x0 + (x1 - x0) * ((col + 0.5 + (row % 2 ? 0.45 : 0)) / 4.3), fy = sy + 0.04 * u + (wy - sy - 0.08 * u) * (row / 3.2);
    if (fx < x0 + fr || fx > x1 - fr) continue;
    for (let i = 0; i < 5; i++) { const ang = (i / 5) * 2 * Math.PI + row; hardFill(p, 7850 + k * 6 + i, MOM_COL.flower, ell(fx + Math.cos(ang) * fr * 0.55, fy + Math.sin(ang) * fr * 0.55, fr * 0.42, fr * 0.42, 8)); }
    hardFill(p, 7855 + k * 6, '#f6d27a', ell(fx, fy, fr * 0.25, fr * 0.25, 8)); k++;
  }
  // apron neck strap across the back of the neck (at the collar), waist ties and bow, side edges of the wrapped panel
  const ny = hy + 1.42 * kh;
  // a straight band across the neck base (a curved loop read as a smiling mouth under the hair on the first v4 render)
  const strap: Pt[] = [[hx - 0.065 * u, ny + 0.012 * u], [hx + 0.065 * u, ny + 0.012 * u], [hx + 0.065 * u, ny + 0.032 * u], [hx - 0.065 * u, ny + 0.032 * u]];
  hardFill(p, 7900, MOM_COL.apron, strap); inkLine(p, 7901, strap, {weight: 0.7, color: '#8a6418'});
  const hw = (x1 - x0) * 0.5 * 0.86, cx = (x0 + x1) / 2;
  for (const s of [-1, 1]) {
    const e: Pt[] = [[cx + s * hw, wy - 0.01 * u], [cx + s * (hw - 0.045 * u), wy - 0.01 * u], [cx + s * (hw - 0.03 * u), wy + 0.42 * u], [cx + s * (hw + 0.025 * u), wy + 0.42 * u]];
    hardFill(p, 7902 + (s > 0 ? 2 : 0), MOM_COL.apron, e); inkLine(p, 7903 + (s > 0 ? 2 : 0), e, {weight: 0.7, color: '#8a6418'});
  }
  const tie: Pt[] = [[cx - hw, wy - 0.014 * u], [cx + hw, wy - 0.014 * u], [cx + hw, wy + 0.016 * u], [cx - hw, wy + 0.016 * u]];
  hardFill(p, 7910, MOM_COL.apron, tie); inkLine(p, 7911, tie, {weight: 0.7, color: '#8a6418'});
  for (const s of [-1, 1]) { const loop = ell(cx + s * 0.035 * u, wy, 0.035 * u, 0.02 * u, 10, s * -0.4); hardFill(p, 7912 + (s > 0 ? 2 : 0), MOM_COL.apron, loop); inkLine(p, 7913 + (s > 0 ? 2 : 0), loop, {weight: 0.7, color: '#8a6418'}); }
  for (const [s, dx, dy] of [[-1, -0.02, 0.12], [1, 0.03, 0.11]] as [number, number, number][]) { const tl: Pt[] = [[cx + s * 0.006 * u, wy], [cx + (dx - s * 0.008) * u, wy + dy * u], [cx + (dx + s * 0.012) * u, wy + dy * u]]; hardFill(p, 7920 + (s > 0 ? 1 : 0), MOM_COL.apron, tl); }
};

// ---------------------------------------------------------------------------------------------------------------- W5.2 H1 rig helpers
// Boss W5.2 batch H1 (29 Nov 2026; EDU-EP53-BOARD-R2). Shared by every EP53 shot module (H1 `shots-h1.ts`, then H2 and E1): world-facing
// bodies, keyed five-finger hands placed by a landmark on a world point (`HandKey`, the board's glass and hand positions are grip or palm
// points), mitten arm chains solved from the kit shoulder, the glass that travels with a grip, and one figure call that joins painted arms to
// either. Rule (user, 29 Nov 2026): a five-finger hand is `Hands3D` `handOnly` (palm and fingers); its painted arm ends `exact` on the 3D wrist.

const deg2 = (d: number) => (d * Math.PI) / 180;
/** Floor-plane facing from a heading in degrees: 0 = +z (toward the room and the phone), +90 = +x, -90 = -x (toward the juicer), 180 = -z. */
export const facingOf = (heading: number): [number, number] => [Math.sin(deg2(heading)), Math.cos(deg2(heading))];
/** A body frame fixed in the world (x = the character's right, z = forward), so a hand keyed in metres stays put while the lens orbits. */
export const bodyFacing = (def: CastDef, at: V3, heading: number): Body => {
  const [fx, fz] = facingOf(heading);
  return {at, x: [-fz, 0, fx], y: [0, 1, 0], z: [fx, 0, fz], def, view: 'front'};
};

/** A five-finger hand key: the gesture, a landmark (`grip` centre of a held glass, or `palm` centre) on a world point, and its orientation in
 *  the body frame (x outward for that side): `thumb` + `b` (back of the hand), or `f` (fingers) + `b`. `pole` pulls the elbow (kit `MID_POLE`). */
export type HandKey = {gesture: GestureId; at: V3; lm?: 'grip' | 'palm'; thumb?: V3; f?: V3; b?: V3; pole?: V3};
const GRIP_LM = (sk: Sk) => LANDMARKS.grip(sk, 0.032);
const PALM_LM = (sk: Sk) => sk.palmCentre as V3;
export const placeKey = (body: Body, side: HandSide, k: HandKey, base: number): MidPlaced => {
  const q = placeMidHand(body, side, {gesture: k.gesture, put: {landmark: k.lm === 'palm' ? PALM_LM : GRIP_LM, at: k.at}, thumb: k.thumb, f: k.f, b: k.b, pole: k.pole}, base);
  // R3-02: the elbow re-solved on the episode bones (the kit `placeMidHand` solves it on 1.08 / 1.05 x BONE); the hand is unchanged
  const s = side === 'right' ? 1 : -1, pole = k.pole ?? MID_POLE, [l1, l2] = armBones53(body.def);
  return {...q, E: elbowIK(q.S, q.hand.wrist, bodyDir(body, [s * pole[0], pole[1], pole[2]]), l1, l2)};
};
/** R3-02 (user, draft review 29 Nov 2026: "เช็ค แขนของแม่กับลูก ความยาว ต้นแขน แขน การขยับ anatomy"): the arm bones (m) of an EP53 figure from
 *  its own body, not the kit's fixed 0.26 m (which with the kit IK's 1.08 / 1.05 gave 0.554 m: wrist below the crotch, the forearm drawn as long
 *  as the upper arm, Mom's arm 1.20 x her torso). Shoulder-to-wrist = the kit shoulder anchor down to the crotch (CP-L09: a hanging wrist at
 *  the crotch, fingertips at mid-thigh), split upper : forearm 54 : 46 (the upper arm is the longer bone). Mint 0.268 / 0.228, Mom 0.249 / 0.212.
 *  Shots only: the look frames (`mintLiveRig`, `paintMomJuicer`, `paintMintFar`) keep the approved kit solve. */
export const armBones53 = (def: CastDef): [number, number] => {
  const HD = H * (def.headScale ?? 1), chin = def.height - HD, shV = chin - 0.16 * HD, torso = (chin - 0.068) * 0.44, crotch = shV - torso + 0.034 - 0.0425;
  const L = shV - 0.0255 - crotch;
  return [0.54 * L, 0.46 * L];
};
/** R3-02: the arm at rest for an EP53 figure (replaces `MINT_HANG` in the shots; that look-frame hang was keyed 0.53 m x height/1.75 below the
 *  shoulder, past the crotch for Mint and out of Mom's reach): wrist 0.95 of the arm under the shoulder, 0.02 m in toward the hip and 0.05 m
 *  forward, so the elbow keeps a slight bend back (AN14); fingers down, back of the hand to the lens as `MINT_HANG`. */
export const hangOf = (def: CastDef): MidHand => {
  const [l1, l2] = armBones53(def), k = def.height / 1.75;
  return {...MINT_HANG, w: [-0.02 / k, (-0.95 * (l1 + l2)) / k, 0.05 / k]};
};
/** The key of a look-frame `MidHand` (w-based), so keyed moves start exactly on the approved pose. */
export const keyOf = (body: Body, side: HandSide, m: MidHand, base: number, lm: 'grip' | 'palm' = 'grip'): HandKey => {
  const sk = macroSkeleton(placeMidHand(body, side, m, base).hand);
  return {gesture: m.gesture, lm, at: lm === 'palm' ? PALM_LM(sk) : GRIP_LM(sk), thumb: m.thumb, f: m.f, b: m.b, pole: m.pole};
};
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const opt = (a: V3 | undefined, b: V3 | undefined, u: number) => (a && b ? lerp3(a, b, u) : u < 0.5 ? a : b);
/** Blend two keys of the same kind (positions and directions linearly; the solver normalises; the gesture switches at the half). */
export const mixKey = (a: HandKey, b: HandKey, u: number): HandKey =>
  ({gesture: u < 0.5 ? a.gesture : b.gesture, lm: u < 0.5 ? a.lm : b.lm, at: lerp3(a.at, b.at, u), thumb: opt(a.thumb, b.thumb, u), f: opt(a.f, b.f, u), b: opt(a.b, b.b, u), pole: opt(a.pole ?? MID_POLE, b.pole ?? MID_POLE, u)});
/** Keyed track [[local, key], ...], eased in-out per span (smoothstep), held outside. */
export const keyTrack = (local: number, ks: [number, HandKey][]): HandKey => {
  if (local <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (local <= ks[i][0]) { const t = (local - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0] || 1); return mixKey(ks[i - 1][1], ks[i][1], t * t * (3 - 2 * t)); }
  return ks[ks.length - 1][1];
};

/** Glass frame of a gripping five-finger hand: the axis along the thumb, the base 0.06 m under the grip centre (as `mintLiveRig`). */
export const glassOf = (hand: HandMacro): Frame3 => {
  const sk = macroSkeleton(hand), f = frameOf(GRIP_LM(sk), sk.toThumb, sk.forward);
  return {...f, o: add(f, 0, -0.06, 0)};
};
/** Depth stand-in of that glass for `Hands3D` (fingertips behind it hidden). */
export const glassOccluder = (gf: Frame3): Occluder3D => ({capsule: [add(gf, 0, 0.007, 0), add(gf, 0, 0.133, 0)], r: 0.03});

/** One painted arm as world points: shoulder, elbow, wrist; `hand3d` = the five-finger hand drawn by `Hands3D` on the wrist (arm `noHand`). */
export type ArmChain = {S: V3; E: V3; W: V3; hand3d?: HandMacro; over?: boolean; overFore?: boolean; behind?: 'upper' | 'all'};
export const chainOf = (q: MidPlaced): ArmChain => ({S: q.S, E: q.E, W: q.hand.wrist, hand3d: q.hand});
/** Mitten arm (figures at 2 m and more): the wrist on a world point, the elbow from the kit two-bone IK about the kit shoulder. */
export const mittenChain = (body: Body, side: HandSide, W: V3, pole: V3 = MID_POLE): ArmChain => {
  const s = side === 'right' ? 1 : -1, S = bodyShoulder(body, side);
  const [l1, l2] = armBones53(body.def); // R3-02 episode bones (was l x 1.08 / 1.05)
  return {S, W, E: elbowIK(S, W, bodyDir(body, [s * pole[0], pole[1], pole[2]]), l1, l2)};
};
const armOf = (c: YCam, a: ArmChain) => ({to: camPoint(c, a.W)!, via: camPoint(c, a.E)!, exact: true, ...(a.hand3d ? {noHand: true} : {}), ...(a.over ? {over: true} : {}), ...(a.overFore ? {overFore: true} : {}), ...(a.behind ? {behind: a.behind} : {})});
/** `Hands3D` arm of a chain (hand only, joined to the painted forearm). */
export const hand3dOf = (a: ArmChain): Hand3DArm[] => (a.hand3d ? [{hand: a.hand3d, elbow: a.E, shoulder: a.S, handOnly: true}] : []);

/** A cast figure at a world heading (`facing`: the kit picks front / three-quarter / profile / back from the lens) or a forced four-view. */
export type FigSpec = {def: CastDef; at: V3; heading: number; view?: 'front' | 'back' | 'left' | 'right'; face: MintLive['face']; faceState?: MintLive['faceState']; pose?: AnyPoseId;
  fig?: Partial<FigPose>; r?: ArmChain; l?: ArmChain; t?: number; shadow?: false; seed?: number};
export const paintFig = (p: Painter, c: YCam, s: FigSpec): FigAnchors | null => paintFigureAt(p, c, s.def, {
  at: s.at, ...(s.view ? {view: s.view} : {facing: facingOf(s.heading)}), t: s.t ?? 1.2, face: s.face, faceState: s.faceState, pose: s.pose, seed: s.seed,
  ...(s.shadow === false ? {shadow: false as const} : {}),
  fig: {...s.fig, ...(s.r ? {rArm: armOf(c, s.r)} : {}), ...(s.l ? {lArm: armOf(c, s.l)} : {})},
});
/** The glass in a mitten (≥ 2 m): glass upright under the wrist point, the mitten wrapped round its camera side and repainted over it. */
export const paintMittenGlass = (p: Painter, c: YCam, seed: number, def: CastDef, W: V3, level: number) => {
  const dx = c.x - W[0], dz = c.z - W[2], L = Math.hypot(dx, dz) || 1, n: V3 = [dx / L, 0, dz / L];
  paintJuiceGlass(p, c, seed, up([W[0], W[1] - 0.075, W[2]]), level);
  const q = camPoint(c, [W[0] + n[0] * 0.04, W[1] - 0.012, W[2] + n[2] * 0.04]), u = camUnit(c, W);
  if (q) { const e = ell(q[0], q[1], 0.042 * u, 0.036 * u, 14); hardFill(p, seed + 20, def.head.skin, e); inkLine(p, seed + 21, e, {weight: 0.8, color: '#7a5038'}); }
};
/** The glass a mitten does not hold any more, or held by someone else: upright at a world point (base centre). */
export const paintGlassAt = (p: Painter, c: YCam, seed: number, base: V3, level: number) => paintJuiceGlass(p, c, seed, up(base), level);
/** The squeezed-flat tube (H2, BOARD-R2 from B04-SH01): lying on the counter at `at` (centre), cap toward -x, crumpled thin with a rolled-up
 *  tail and a dented middle, white with the green cap and the mint-leaf picture (no letters). */
export const paintFlatTube = (p: Painter, c: YCam, at: V3, d = false, axis: V3 = [1, 0, 0]) => {
  // built along +x about `at`, then turned onto `axis` in the floor plane (the camera sees it lengthwise in B04-SH01's profile lens)
  const [ox, y, oz] = at, h = (s: number) => y + 0.004 + s, aL = Math.hypot(axis[0], axis[2]) || 1, ax = axis[0] / aL, az = axis[2] / aL;
  const W = (q: V3): V3 => { const dx = q[0] - ox, dz = q[2] - oz; return [ox + dx * ax - dz * az, q[1], oz + dx * az + dz * ax]; };
  const camPolyW = (c2: YCam, qs: V3[]) => camPoly(c2, qs.map(W)), camPointW = (c2: YCam, q: V3) => camPoint(c2, W(q));
  const x = ox, z = oz;
  if (!d) shadow(p, c, 53480, [x, y + 0.002, z], 0.09, Math.abs(az) > 0.7 ? 0 : 45);
  const tq = camPolyW(c, [[x - 0.08, h(0), z], [x + 0.06, h(0), z + 0.005], [x + 0.075, h(0.004), z + 0.005], [x + 0.06, h(0.012), z], [x - 0.01, h(0.008), z], [x - 0.08, h(0.016), z]]);
  if (tq.length > 2) { hardFill(p, 53481, K.tube, tq); inkLine(p, 53482, tq, {weight: 0.8, color: '#8a8a82'}); }
  const roll = camPolyW(c, [[x + 0.055, h(0), z], [x + 0.08, h(0), z], [x + 0.08, h(0.02), z], [x + 0.055, h(0.02), z]]);
  if (roll.length > 2) { hardFill(p, 53483, '#e6e6e0', roll); inkLine(p, 53484, roll, {weight: 0.7, color: '#8a8a82'}); }
  const dent = [camPointW(c, [x - 0.03, h(0.006), z]), camPointW(c, [x + 0.02, h(0.004), z])];
  if (dent[0] && dent[1]) inkLine(p, 53485, dent as Pt[], {weight: 0.6, color: '#a0a098', closed: false});
  const cq = camPolyW(c, [[x - 0.105, h(0.002), z], [x - 0.08, h(0.002), z], [x - 0.08, h(0.03), z], [x - 0.105, h(0.03), z]]);
  if (cq.length > 2) { hardFill(p, 53486, K.cap, cq); inkLine(p, 53487, cq, {weight: 0.6, color: '#245c36'}); }
  const lf = camPointW(c, [x - 0.03, h(0.009), z + 0.001]), ul = camUnit(c, [x - 0.03, y, z]);
  if (lf) { hardFill(p, 53488, '#4fae62', ell(lf[0], lf[1], 0.016 * ul, 0.005 * ul, 10, -0.3)); hardFill(p, 53489, '#7fcf86', ell(lf[0] + 0.012 * ul, lf[1] + 0.002 * ul, 0.01 * ul, 0.004 * ul, 10, 0.4)); }
};
