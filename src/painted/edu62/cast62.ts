import {armBones, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {paintShoulderBag} from '../kit/props';
import {dress} from '../kit/wardrobe';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';

// EDU-EP62-SHORT cast and shared geometry helpers (Film W3.1 look pass, 4 Dec 2026; EDU-EP62-BRIEF-R1 "Cast", VD62-04, VD62-09). One home:
// sets, looks and (later) shots import from here; Boss hardens at W5.2 (D3 AUTO alpha, D4 flip-flops, D5 hat/whistle/props).
// MILD: `woman-ponytail + new: mall-weekend` (deep jade oversized tee, cream knee shorts, bare shins, red rubber flip-flops) + kit
//   `paintShoulderBag` recoloured kraft on her LEFT shoulder. Figure-scale flip-flops are the kit shoe in red over a skin "sock" (look
//   stand-in, D4); the hero foot of B01-SH01 is `paintFlipFlopFoot` in world metres.
// AUTO: MILD tinted toward pale cyan (`AUTO_TINT`) + `new: campaign hat` + `new: whistle on a cord`; drawn in the BrushCanvas `layer` pass
//   only and shown at `AUTO_ALPHA`, so the set shows through (VD62-09, D3; DF-20261029-painted-timeline-dissolve: image composite, not ink alpha).
// VOLUNTEER: `man-crop + new: lab tee, harness, bike helmet` (kit helmet hat). RESEARCHER: `woman-pixie + doctor`.

export const SKIN_MILD = PEOPLE['woman-ponytail'].head.skin;
export const FLIP_RED = '#d8322b';
const base = PEOPLE['woman-ponytail'];
export const MILD: CastDef = {...base, outfit: {...base.outfit, shoulder: 0.38, shirt: '#1f6b5a', sleeve: '#1f6b5a', longSleeves: false, jacket: undefined,
  pants: '#eadfc4', shorts: {sock: SKIN_MILD}, shoes: FLIP_RED}};
export const KRAFT = '#b88a55';

/** LF62-06: u 0.62 -> 0.85 toward a stronger cyan and alpha 0.6 -> 0.7 (v1 read as a faint grey figure at 270 px; TH-AUTO-C direction). */
export const AUTO_TINT = {to: '#8fe1ff', u: 0.85};
export const AUTO_ALPHA = 0.7;
export const AUTO_GLOW = '#a8ecff';
export const AUTO_RIM = '#ffffff';

const crop = PEOPLE['man-crop'];
export const VOLUNTEER: CastDef = {...crop, outfit: {...crop.outfit, shirt: '#3d7cc9', sleeve: '#3d7cc9', pants: '#3a3f47', gear: {hat: {kind: 'helmet', color: '#f05a28', band: '#c43f15'}}}};
export const RESEARCHER: CastDef = dress(PEOPLE['woman-pixie'], 'doctor');
/** RIDERS on the RUN flight (BOARD-R4 Cast; B01-SH05 casting): RIDER-1 `woman-long + commuter`, RIDER-2 `man-parted + office`, P01, still. */
export const RIDER1: CastDef = dress(PEOPLE['woman-long'], 'commuter');
export const RIDER2: CastDef = dress(PEOPLE['man-parted'], 'office');

// ---- world-metre quads ----
export const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
export const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];
export const xq = (X: number, z0: number, z1: number, y0: number, y1: number): V3[] => [[X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0]];
const deg = (d: number) => (d * Math.PI) / 180;
export const lens = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number): YCam => ({x, y, z, yaw: deg(yaw), pitch: deg(pitch), f, hy, near: 0.05});
/** World-polygon helpers bound to one camera and seed base: `f` crisp flat (architecture), `w` soft wash, `ink` a line. */
export const filler = (p: Painter, c: YCam, S: number) => ({
  f: (s: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, S + s, col, q); return q; },
  w: (s: number, col: string, op: number, pts: V3[], bleed = 0.2, tex = 0.2) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, S + s, col, op, q, bleed, tex); return q; },
  ink: (s: number, pts: V3[], o: {color?: string; weight?: number; closed?: boolean} = {}) => { const q = camPoly(c, pts); if (q.length >= 2) inkLine(p, S + s, q, {curve: 0, closed: false, ...o}); },
});
export const mix = (a: string, b: string, t: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`; };
export const h01 = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Mild's kraft bag on her LEFT shoulder (strap across to the LEFT hip). Works for front and back cards from the anchors. */
export const mildBag = (p: Painter, a: FigAnchors, u: number, seed = 62400, swing = 0) => {
  const s = a.lShoulder, hipY = a.feet[1] - 0.92 * u, side = a.lShoulder[0] < a.rShoulder[0] ? -1 : 1;
  const bag: Pt = [s[0] + side * 0.06 * u + swing * u, hipY];
  paintShoulderBag(p, seed, s, bag, 0.22 * u, 0.18 * u, {strapW: 0.018 * u});
  // recolour over the kit body with the kraft paper and a folded top edge
  hardFill(p, seed + 30, KRAFT, [[bag[0] - 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.12 * u, bag[1] + 0.09 * u], [bag[0] - 0.12 * u, bag[1] + 0.09 * u]]);
  hardFill(p, seed + 31, '#9c7041', [[bag[0] - 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.11 * u, bag[1] - 0.06 * u], [bag[0] - 0.11 * u, bag[1] - 0.06 * u]]);
  inkLine(p, seed + 32, [[bag[0] - 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.11 * u, bag[1] - 0.09 * u], [bag[0] + 0.12 * u, bag[1] + 0.09 * u], [bag[0] - 0.12 * u, bag[1] + 0.09 * u]], {closed: true, weight: 1.6, color: '#5a3d1e', curve: 0.1});
};

/**
 * The hero foot of B01-SH01 in world metres (VD62-04): Mild's RIGHT foot flat on the step with a red rubber flip-flop, bare toes and the
 * thong strap, seen through camera `c`. `heel` = the heel point on the tread, `dir` = the foot's forward direction [x, z]. Painted after the
 * figure (it is the nearest thing). Returns the projected toe and heel.
 */
export const paintFlipFlopFoot = (p: Painter, c: YCam, heel: V3, dir: [number, number], S = 62600, ankleTop?: Pt) => {
  const F = filler(p, c, S);
  const [hx, hy, hz] = heel, l = Math.hypot(dir[0], dir[1]), fx = dir[0] / l, fz = dir[1] / l, sx = -fz, sz = fx; // side = to the foot's right
  const P = (a: number, s: number, y: number): V3 => [hx + fx * a + sx * s, hy + y, hz + fz * a + sz * s];
  // sole outline (0.27 m long, 0.10 wide at the ball), 0.022 thick
  const outline: [number, number][] = [[-0.02, 0], [-0.01, 0.04], [0.06, 0.05], [0.17, 0.06], [0.25, 0.05], [0.285, 0.015], [0.285, -0.03], [0.25, -0.05], [0.17, -0.05], [0.06, -0.042], [-0.01, -0.035]];
  const top = outline.map(([a, s]) => P(a, s, 0.022)), bot = outline.map(([a, s]) => P(a, s, 0.0));
  // sole edge: one quad per outline segment, then the top face
  for (let i = 0; i < outline.length; i++) {
    const j = (i + 1) % outline.length;
    F.f(i, '#a51f1a', [bot[i], bot[j], top[j], top[i]]);
  }
  F.f(20, FLIP_RED, top);
  F.ink(21, [...top, top[0]], {color: '#5a0d0a', weight: 1.6});
  // foot: heel, arch and the toes (skin), a flattened box from heel to toe tips standing on the sole
  const skin = SKIN_MILD, skinShade = mix(SKIN_MILD, '#a86a4a', 0.35);
  const footTop = (a: number, s: number) => P(a, s, 0.022 + (a < 0.15 ? 0.055 - a * 0.12 : Math.max(0.018, 0.037 - (a - 0.15) * 0.25)));
  const foot: V3[] = [P(0.0, 0.035, 0.022), P(0.15, 0.045, 0.022), P(0.23, 0.04, 0.022), footTop(0.24, 0.035), footTop(0.15, 0.04), footTop(0.02, 0.03),
    footTop(0.02, -0.03), footTop(0.15, -0.035), footTop(0.24, -0.03), P(0.23, -0.04, 0.022), P(0.15, -0.04, 0.022), P(0.0, -0.03, 0.022)];
  F.f(30, skin, foot);
  F.w(31, skinShade, 120, [P(0.0, -0.03, 0.022), P(0.15, -0.04, 0.022), footTop(0.15, -0.035), footTop(0.02, -0.03)]);
  // five toes along the front edge
  for (let k = 0; k < 5; k++) {
    const s = 0.032 - k * 0.016, a = 0.255 - Math.abs(k - 0.6) * 0.008;
    const q = camPoint(c, P(a, s, 0.034)), u = camUnit(c, P(a, s, 0.034));
    if (q) { hardFill(p, S + 40 + k, skin, ell(q[0], q[1], (k === 0 ? 0.013 : 0.009) * u, (k === 0 ? 0.011 : 0.008) * u, 12)); inkLine(p, S + 50 + k, ell(q[0], q[1], (k === 0 ? 0.013 : 0.009) * u, (k === 0 ? 0.011 : 0.008) * u, 12), {closed: true, weight: 1.1, color: '#7a4a32', curve: 0.4}); }
  }
  F.ink(60, foot.slice(3, 9), {color: '#7a4a32', weight: 1.4});
  // thong strap: from between the big toe and the next one to both sides of the arch (red rubber, 0.012 wide)
  const post = P(0.215, 0.022, 0.03), sL = P(0.12, 0.05, 0.024), sR = P(0.12, -0.045, 0.024), knot = footTop(0.15, 0.0);
  for (const [i, end] of [[0, sL], [1, sR]] as const) {
    const a0 = camPoint(c, post), a1 = camPoint(c, knot), a2 = camPoint(c, end);
    if (a0 && a1 && a2) inkLine(p, S + 70 + i, [a0, a1, a2], {closed: false, weight: 0.018 * camUnit(c, knot), color: '#c42520', curve: 0.5});
  }
  if (ankleTop) {
    const ank = camPoint(c, P(0.03, 0, 0.09)), u = camUnit(c, P(0.03, 0, 0.09));
    if (ank) hardFill(p, S + 80, skin, [[ank[0] - 0.035 * u, ank[1]], [ank[0] + 0.035 * u, ank[1]], [ankleTop[0] + 0.03 * u * 0.6, ankleTop[1]], [ankleTop[0] - 0.03 * u * 0.6, ankleTop[1]]]);
  }
  return {toe: camPoint(c, P(0.285, 0, 0.02)), heel: camPoint(c, P(0, 0, 0))};
};

/** AUTO's campaign hat (drill sergeant; `new: campaign hat`): wide flat brim and a pinched "Montana" crown, seen from the front or behind. */
export const campaignHat = (p: Painter, a: FigAnchors, u: number, S = 62700, back = false) => {
  const hx = a.head[0], top = a.headTop, w = 0.36 * u, brimY = top + 0.085 * u;
  const brim = ell(hx, brimY, w * 0.62, w * 0.14, 22);
  hardFill(p, S, '#8a6a3e', brim);
  inkLine(p, S + 1, brim, {closed: true, weight: 1.6, color: '#3a2a14', curve: 0.4});
  const crown: Pt[] = [[hx - w * 0.3, brimY - 0.005 * u], [hx - w * 0.24, top - 0.05 * u], [hx - w * 0.07, top - 0.1 * u], [hx, top - 0.08 * u], [hx + w * 0.07, top - 0.1 * u], [hx + w * 0.24, top - 0.05 * u], [hx + w * 0.3, brimY - 0.005 * u]];
  hardFill(p, S + 2, '#9c7a48', crown);
  hardFill(p, S + 3, '#4a3520', [[hx - w * 0.3, brimY - 0.005 * u], [hx + w * 0.3, brimY - 0.005 * u], [hx + w * 0.29, brimY - 0.025 * u], [hx - w * 0.29, brimY - 0.025 * u]]);
  inkLine(p, S + 4, crown, {closed: false, weight: 1.6, color: '#3a2a14', curve: 0.3});
  if (!back) inkLine(p, S + 5, [[hx, top - 0.05 * u], [hx, brimY - 0.03 * u]], {closed: false, weight: 1.2, color: '#5a4020', curve: 0});
};

/** The whistle on its cord: the cord from the neck to the hand, the whistle in the hand (or at the mouth). */
export const whistle = (p: Painter, a: FigAnchors, u: number, at: Pt, S = 62750) => {
  const neck: Pt = [a.head[0], a.chin + 0.03 * u];
  inkLine(p, S, [neck, [(neck[0] + at[0]) / 2, Math.max(neck[1], at[1]) + 0.06 * u], at], {closed: false, weight: 2, color: '#d23a2a', curve: 0.6});
  const w: Pt[] = [[at[0] - 0.022 * u, at[1] - 0.012 * u], [at[0] + 0.03 * u, at[1] - 0.012 * u], [at[0] + 0.03 * u, at[1] + 0.012 * u], [at[0] - 0.022 * u, at[1] + 0.016 * u]];
  hardFill(p, S + 1, '#e8eef2', w);
  inkLine(p, S + 2, w, {closed: true, weight: 1.4, color: '#2a3a44', curve: 0.2});
};

/**
 * AUTO (VD62-09): Mild's card tinted pale cyan with the hat and whistle, a white rim (the card painted 4 % larger in white first) and a light
 * speckle. Call it only in the layer pass of the BrushCanvas (shown at AUTO_ALPHA); the main pass paints the set without it.
 */
export const paintAuto = (p: Painter, c: YCam, o: FigureAtOpts & {whistleAt?: 'hand' | 'mouth'}) => {
  const seed = o.seed ?? 62800;
  // glow halo behind AUTO (layer pass only, so it reads as light, not as a wall)
  const g = camPoint(c, o.at), uu = camUnit(c, o.at) * (o.scale ?? 1);
  if (g) for (let k = 0; k < 3; k++) washAt(p, seed + 900 + k, AUTO_GLOW, 45 - k * 12, ell(g[0], g[1] - 0.8 * uu, (0.42 + k * 0.1) * uu, (0.98 + k * 0.08) * uu, 24), 0.4, 0.2);
  // LF62-10: no white rim card (scaled about the feet it showed as white balls above the hands); the halo and speckle carry the glow
  const a = paintFigureAt(p, c, MILD, {...o, seed, tint: AUTO_TINT, shadow: {color: '#9fd8ea', op: 50}, held: (q, an, u) => {
    const back = o.view === 'back' || (o.facing !== undefined && camPoint(c, o.at) !== null && an.rShoulder[0] > an.lShoulder[0]);
    campaignHat(q, an, u, seed + 100, back);
    const hand = an.rHand;
    whistle(q, an, u, o.whistleAt === 'mouth' ? [an.head[0] + 0.02 * u, an.chin - 0.02 * u] : hand, seed + 150);
    o.held?.(q, an, u);
  }});
  if (a) {
    const u = a.bottom - a.top;
    for (let k = 0; k < 18; k++) {
      const x = a.head[0] + (h01(seed + k) - 0.5) * 0.42 * u, y = a.top + h01(seed + 40 + k) * u * 0.95, r = (0.004 + 0.006 * h01(seed + 80 + k)) * u;
      washAt(p, seed + 300 + k, '#ffffff', 200, ell(x, y, r, r, 8), 0.1, 0.1);
    }
    // a light cyan glaze over the body so the cream and skin parts turn too
    washAt(p, seed + 400, AUTO_GLOW, 60, ell(a.head[0], (a.top + a.bottom) / 2, 0.24 * u, 0.5 * u, 24), 0.3, 0.2);
  }
  return a;
};

/** Mild in a shot (W5.2 M1): the cast card with her kraft bag on the LEFT shoulder, head clock t = global / 30 + 0.3 (no blink at frame 0),
 *  seed 62100 in every shot so her face and cloth marks match across cuts. */
export const paintMild = (p: Painter, c: YCam, o: Omit<FigureAtOpts, 't'> & {global: number; bagSwing?: number}) =>
  paintFigureAt(p, c, MILD, {seed: 62100, ...o, t: o.global / 30 + 0.3, held: (q, an, uu) => { mildBag(q, an, uu, 62400, o.bagSwing ?? 0); o.held?.(q, an, uu); }});

/** Arm check (hand-drawing section 8): shoulder-to-hand distance on screen over the whole arm `armBones(MILD)` at `u` px per metre, per side.
 *  A screen ratio; foreshortening only lowers it, so a value above 1.05 is a stretched arm. */
export const armRatio = (a: FigAnchors | null, u: number, def: CastDef = MILD) => {
  if (!a) return null;
  const [b1, b2] = armBones(def), L = (b1 + b2) * u, d = (s: Pt, h: Pt) => Math.hypot(h[0] - s[0], h[1] - s[1]) / L;
  return {r100: Math.round(d(a.rShoulder, a.rHand) * 100), l100: Math.round(d(a.lShoulder, a.lHand) * 100)}; // percent of the whole arm
};
/** QA log of a figure: lead height (top to bottom px), head top, chin, hands, the arm ratio (`armRatio`). */
export const figLog = (a: FigAnchors | null, u: number) => a && {h: Math.round(a.bottom - a.top), top: Math.round(a.top), bottom: Math.round(a.bottom), headTop: Math.round(a.headTop),
  chin: Math.round(a.chin), head: a.head.map(Math.round), rHand: a.rHand.map(Math.round), lHand: a.lHand.map(Math.round), arm: armRatio(a, u)};
