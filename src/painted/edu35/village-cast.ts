import type {CastDef, FigAnchors, FigPose, Outfit} from '../kit/cast';
import {ell, hardFill, inkLine, INK} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {makePainter, mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';

// EDU-EP35-SHORT W3.1 group 2a (Film, 2026-11-22; EDU-EP35-BRIEF-R2 "R2 cast", VD35-21): the four-head village cast for the painted 3D camera.
// Wardrobe is new and built on existing kit `Outfit` fields only (no renderer change): bare torso = shirt and sleeve in skin, kilt = `skirt` +
// `skirtHem`, barefoot = pants and shoes in skin. Heads come from kit `PEOPLE` where the casting line names one; `new:` heads are new `CastDef`s.
// Things the kit does not draw (the cross-legged lap, the scribe's belly, the bead collar, Seba's headband, the eye band, the reed pen, the staff,
// the pen-case cord) are painted here from the figure's anchors, in world metres through the same lens, so Boss can file them at kit intake.
//   new: kilt-short      knee-length white linen kilt, bare chest, barefoot (crew W1-W8, the boy)
//   new: kilt-scribe     long white kilt to mid-shin (scribe, granary man)
//   new: official-wig    long pleated kilt to the ankle with a red-ochre sash, broad bead collar, black shoulder-length wig (kit cut `bob`), staff
//   new: egypt-scribe    `man-shaved` head and build, glasses off, belly, pen case on a cord, reed pen
//   new: sit-cross-legged-write   floor-sit hips (kit `floorSit`, legs hidden with `seated`) + a painted cross-legged lap

export const LINEN = '#efe8d8';
export const LINEN_SHADE = '#d9cfba';
export const SASH = '#a8432a';
export const COLLAR = {blue: '#2f5f9e', gold: '#d9a441', green: '#4f8f6a'} as const;
export const PEN = {reed: '#c9a35a', tip: '#1d1a17'} as const;

/** `new: kilt-short` / `new: kilt-scribe` / `new: official-wig` on a body of skin `skin`. */
const kilt = (skin: string, hem: number, shoulder: number, o: Partial<Outfit> = {}): Outfit => ({
  shoulder, shirt: skin, sleeve: skin, longSleeves: false, pants: skin, shoes: skin, skirt: LINEN, skirtHem: hem, ...o,
});
export const KILT_SHORT_HEM = 0.4;
export const KILT_SCRIBE_HEM = 0.24;
export const WIG_KILT_HEM = 0.1;

const withHead = (id: keyof typeof PEOPLE, o: {height?: number; skin?: string; seed: number; head?: Partial<CastDef['head']>; hem: number; shoulder?: number; outfit?: Partial<Outfit>}): CastDef => {
  const base = PEOPLE[id];
  const skin = o.skin ?? base.head.skin;
  return {...base, height: o.height ?? base.height, seed: o.seed, head: {...base.head, skin, ...o.head}, outfit: kilt(skin, o.hem, o.shoulder ?? base.outfit.shoulder, o.outfit)};
};

/** SCRIBE `new: egypt-scribe + new: kilt-scribe`: `man-shaved` (glasses off), 1.66 m, skin a warm brown one step from the wall's #b0603a. */
export const SCRIBE_SKIN = '#b06a44';
export const SCRIBE3D: CastDef = withHead('man-shaved', {height: 1.66, skin: SCRIBE_SKIN, seed: 35100, head: {glasses: false, hair: '#3a2a20', brows: '#2a2420'}, hem: KILT_SCRIBE_HEM, shoulder: 0.44});
/** Crew W1-W6 (brief R2 cast). W1-W4 keep their kit heads; W5 Seba and W6 are new heads on the `man-crop` card. */
export const CREW3D: Record<'W1' | 'W2' | 'W3' | 'W4' | 'W5' | 'W6', CastDef> = {
  W1: withHead('man-crop', {height: 1.72, skin: '#bf8a5e', seed: 35110, hem: KILT_SHORT_HEM}),
  W2: withHead('man-spiky', {height: 1.7, seed: 35120, hem: KILT_SHORT_HEM}),
  W3: withHead('man-buzz', {height: 1.74, seed: 35130, hem: KILT_SHORT_HEM}),
  W4: withHead('man-elder', {height: 1.66, skin: '#c99468', seed: 35140, hem: KILT_SHORT_HEM}),
  W5: withHead('man-crop', {height: 1.68, skin: '#6e4429', seed: 35150, head: {hair: '#151210', look: {lash: false, eye: 'round', nose: 'broad', brow: 'tapered', browDrop: 0.06, mouth: 'full', iris: '#2a1d16'}}, hem: KILT_SHORT_HEM, shoulder: 0.4}),
  W6: withHead('man-crop', {height: 1.7, skin: '#9a6440', seed: 35160, head: {hair: '#161311', look: {lash: false, eye: 'almond', nose: 'nostrils', brow: 'tapered', browDrop: 0.06, mouth: 'lip', iris: '#2e2019'}}, hem: KILT_SHORT_HEM, shoulder: 0.41}),
};
/** Seba's small blue headband (the viewer tracks him by it). */
export const SEBA_BAND = '#2f6fb0';
/** SUPERIOR `man-parted + new: official-wig`: 1.80 m, the wig is the kit `bob` cut in black over the parted head. */
export const SUPERIOR3D: CastDef = withHead('man-parted', {height: 1.8, skin: '#b9845a', seed: 35170, head: {cut: 'bob', hair: '#141110'}, hem: WIG_KILT_HEM, outfit: {gear: {belt: {color: SASH, h: 0.05}}}});

const NOOP = new Proxy({}, {get: () => () => undefined}) as Painter['brush'];
/** Anchors of a placement without painting (for authored arm targets and measures). */
export const dryAnchors = (c: YCam, def: CastDef, o: FigureAtOpts): FigAnchors | null => paintFigureAt(makePainter(NOOP, {t: o.t, frame: 0}), c, def, o);

/** Picture point at `fwd` m along the facing and `up` m above anchor `a` (dir +1 = facing screen right). */
const off = (a: Pt, dir: number, u: number, fwd: number, up: number): Pt => [a[0] + dir * fwd * u, a[1] - up * u];
const ink = (p: Painter, id: number, pts: Pt[], w: number, color = INK, closed = false) => inkLine(p, id, pts, {color, weight: w, still: true, curve: 0.25, closed});

/** Reed pen from the fist at `hand`, `len` px long toward angle `ang` (radians, screen; 0 = screen right, -PI/2 = up). Returns the tip. */
export const paintReedPen = (p: Painter, seed: number, hand: Pt, ang: number, len: number, w: number): Pt => {
  const d: Pt = [Math.cos(ang), Math.sin(ang)], n: Pt = [-d[1] * w * 0.5, d[0] * w * 0.5];
  const back: Pt = [hand[0] - d[0] * len * 0.2, hand[1] - d[1] * len * 0.2], tip: Pt = [hand[0] + d[0] * len * 0.8, hand[1] + d[1] * len * 0.8];
  const neck: Pt = [tip[0] - d[0] * w * 2.2, tip[1] - d[1] * w * 2.2];
  hardFill(p, seed, PEN.reed, [[back[0] + n[0], back[1] + n[1]], [neck[0] + n[0], neck[1] + n[1]], [neck[0] - n[0], neck[1] - n[1]], [back[0] - n[0], back[1] - n[1]]]);
  hardFill(p, seed + 1, PEN.tip, [[neck[0] + n[0], neck[1] + n[1]], tip, [neck[0] - n[0], neck[1] - n[1]]]);
  return tip;
};

export type ScribeAct = 'write' | 'penUp' | 'sigh' | 'pointUp' | 'holdUp' | 'rest';
export type ScribeOpts = {
  at: V3; view: 'left' | 'right' | 'front'; act: ScribeAct; t: number; face?: FigureAtOpts['face']; seed?: number;
  /** Picture point the pen tip must reach (LF-TR match): the RIGHT hand is placed so the pen tip lands here. */
  penTip?: Pt; penAng?: number; pointLift?: number;
  /** Writing hand target in picture px (write: the flake on its stand). */
  writeAt?: Pt;
  fig?: Partial<FigPose>;
  /** Authored arms from the seated shoulders (picture px, `u` px per metre at the hips), replacing the act's arms; the act still picks the pen.
   *  Group 3b LF-VOW: the flake held up beside the face by its lower corners. */
  arms?: (R: Pt, L: Pt, u: number) => {rArm: FigPose['rArm']; lArm: FigPose['lArm']};
};
export type ScribeOut = {a: FigAnchors; penTip?: Pt; top: number; bottom: number; u: number; g: Pt};

/**
 * SCRIBE seated cross-legged on his mat (`new: sit-cross-legged-write`): kit floor-sit hips (0.075 m) with the kit legs hidden, a painted lap (the
 * long kilt over the crossed thighs, the near shin and foot showing at the front), the belly, the pen-case cord, and the act's arms authored in
 * picture px from the seated shoulders of a dry run. Pen in the RIGHT hand (profile left: the far arm).
 */
export const paintScribe = (p: Painter, c: YCam, o: ScribeOpts): ScribeOut | null => {
  const g = camPoint(c, o.at);
  if (!g) return null;
  const u = camUnit(c, o.at), seed = o.seed ?? 35100;
  const dir = o.view === 'left' ? -1 : 1, prof = o.view !== 'front';
  const body: Partial<FigPose> = {floorSit: 1, seated: true, ...(o.act === 'sigh' ? {nod: [0.05, -0.12] as Pt, rise: -0.02} : {}), ...o.fig};
  const base: FigureAtOpts = {at: o.at, view: o.view, t: o.t, seed, face: o.face ?? 'neutral', shadow: false, pose: 'P01', fig: body};
  const dry = dryAnchors(c, SCRIBE3D, base);
  if (!dry) return null;
  const R = dry.rShoulder, L = dry.lShoulder;
  // Arm targets (picture px). Profile: `off(shoulder, dir, ...)`; front: the RIGHT arm is screen left.
  let rArm: FigPose['rArm'], lArm: FigPose['lArm'];
  let penHand: Pt | undefined, penAng = o.penAng ?? -Math.PI / 2;
  const fist = {flatFist: true, fist: (dir > 0 ? 1 : -1) as 1 | -1};
  if (o.act === 'penUp' || o.act === 'pointUp') {
    const tipWanted = o.penTip;
    const lift = o.pointLift ?? 1;
    const reach = o.act === 'pointUp' ? (lift === 1 ? [0.14, 0.46] : [0.26 - 0.12 * lift, -0.31 + 0.77 * lift]) : [0.3, 0.36];
    let hand = off(R, dir, u, reach[0], reach[1]);
    if (tipWanted && o.act === 'penUp') {
      const len = 0.2 * u, d: Pt = [Math.cos(penAng), Math.sin(penAng)];
      hand = [tipWanted[0] - d[0] * len * 0.8, tipWanted[1] - d[1] * len * 0.8];
    }
    const elbow = o.pointLift === undefined ? off(R, dir, u, 0.2, 0.06) : off(R, dir, u, 0.08 + 0.12 * lift, -0.23 + 0.29 * lift);
    rArm = {to: hand, via: elbow, ...fist, exact: true};
    lArm = {to: off(L, dir, u, 0.26, -0.3), via: off(L, dir, u, 0.1, -0.22), exact: true};
    penHand = hand;
    if (o.act === 'pointUp') penAng = Math.atan2(-1, dir * 0.12);
  } else if (o.act === 'write') {
    const hand = o.writeAt ?? off(R, dir, u, 0.36, -0.3);
    rArm = {to: hand, via: off(R, dir, u, 0.14, -0.24), ...fist, exact: true};
    lArm = {to: off(L, dir, u, 0.28, -0.3), via: off(L, dir, u, 0.08, -0.22), exact: true};
    penHand = hand; penAng = Math.atan2(0.9, dir * 0.45);
  } else if (o.act === 'holdUp') {
    rArm = {to: off(R, dir, u, 0.36, -0.24), via: off(R, dir, u, 0.12, -0.24), exact: true};
    lArm = {to: off(L, dir, u, 0.38, -0.26), via: off(L, dir, u, 0.12, -0.25), exact: true};
  } else {
    // sigh / rest: hands in the lap, the pen behind the ear (not drawn: a dark tip at the temple read as a second brow, group 1 v3).
    rArm = {to: off(R, dir, u, 0.26, -0.31), via: off(R, dir, u, 0.08, -0.23), exact: true};
    lArm = {to: off(L, dir, u, 0.28, -0.31), via: off(L, dir, u, 0.1, -0.23), exact: true};
  }
  if (!prof) {
    // Front: hands in the lap (write: the RIGHT hand on a board on the lap, screen left of centre).
    rArm = {to: [R[0] + 0.07 * u, R[1] + 0.3 * u], via: [R[0] - 0.02 * u, R[1] + 0.21 * u], behind: 'upper', exact: true, ...(o.act === 'write' ? fist : {})};
    lArm = {to: [L[0] - 0.08 * u, L[1] + 0.31 * u], via: [L[0] + 0.02 * u, L[1] + 0.21 * u], behind: 'upper', exact: true};
    penHand = o.act === 'write' ? rArm.to : undefined; penAng = Math.atan2(0.4, 0.9);
  }
  if (o.arms) ({rArm, lArm} = o.arms(R, L, u));
  // Back layer: the lap's far side (front view: nothing), then the figure, then the lap over the hips and the belly.
  hardFill(p, seed + 1, '#8a7656', ell(prof ? g[0] + dir * 0.18 * u : g[0], g[1], (prof ? 0.4 : 0.52) * u, 0.05 * u, 20));
  const a = paintFigureAt(p, c, SCRIBE3D, {...base, fig: {...body, rArm, lArm}});
  if (!a) return null;
  const lapPts = (prof
    ? [[0.05, 0], [0.07, 0.12], [0.02, 0.19], [-0.12, 0.17], [-0.3, 0.165], [-0.42, 0.18], [-0.5, 0.15], [-0.54, 0.07], [-0.5, 0]]
    : [[-0.5, 0], [-0.52, 0.08], [-0.36, 0.17], [-0.16, 0.24], [0.16, 0.24], [0.36, 0.17], [0.52, 0.08], [0.5, 0]]) as Pt[];
  // lap points: x = metres BEHIND the hips (negative = forward along the facing), y = up
  const P = (q: Pt): Pt => (prof ? off(g, dir, u, -q[0], q[1]) : [g[0] + q[0] * u, g[1] - q[1] * u]);
  // Belly (behind the lap top, in front of the torso).
  const belly = prof ? ell(...off(g, dir, u, 0.07, 0.3), 0.1 * u, 0.12 * u, 18) : ell(g[0], g[1] - 0.29 * u, 0.17 * u, 0.1 * u, 18);
  hardFill(p, seed + 2, SCRIBE_SKIN, belly);
  if (prof) ink(p, seed + 3, belly.filter(([x]) => (dir < 0 ? x < g[0] - 0.12 * u : x > g[0] + 0.12 * u)), 0.55, mixColor(SCRIBE_SKIN, INK, 0.55));
  else ink(p, seed + 3, [[g[0] - 0.12 * u, g[1] - 0.25 * u], [g[0], g[1] - 0.22 * u], [g[0] + 0.12 * u, g[1] - 0.25 * u]], 0.5, mixColor(SCRIBE_SKIN, INK, 0.5));
  // Near shin and foot in front of the lap (profile), both feet crossed (front).
  if (prof) {
    hardFill(p, seed + 4, SCRIBE_SKIN, [P([-0.5, 0.075]), P([-0.16, 0.06]), P([-0.14, 0]), P([-0.5, 0.005])]);
    hardFill(p, seed + 5, SCRIBE_SKIN, [P([-0.2, 0.075]), P([-0.06, 0.07]), P([-0.04, 0.02]), P([-0.12, 0]), P([-0.22, 0])]);
  }
  hardFill(p, seed + 6, LINEN, lapPts.map(P));
  hardFill(p, seed + 7, LINEN_SHADE, (prof ? [[-0.48, 0], [-0.5, 0.05], [-0.3, 0.065], [0.0, 0.045], [0.05, 0.02], [0.05, 0]] : [[-0.5, 0], [-0.4, 0.05], [0, 0.07], [0.4, 0.05], [0.5, 0]]).map((q) => P(q as Pt)));
  ink(p, seed + 8, lapPts.map(P), 0.6, mixColor(LINEN, INK, 0.6), true);
  // Kilt folds on the lap.
  (prof ? [[[-0.1, 0.2], [-0.32, 0.1]], [[0.0, 0.2], [-0.2, 0.06]]] : [[[-0.3, 0.16], [-0.12, 0.06]], [[0.3, 0.16], [0.12, 0.06]]]).forEach((seg, i) =>
    ink(p, seed + 9 + i, (seg as Pt[]).map(P), 0.4, LINEN_SHADE));
  // Pen-case cord over the far shoulder to the hip (profile: across the chest).
  const cordA: Pt = prof ? off(a.lShoulder, dir, u, 0.04, 0.0) : a.lShoulder, cordB: Pt = prof ? off(g, dir, u, 0.06, 0.2) : [g[0] - 0.12 * u, g[1] - 0.2 * u];
  ink(p, seed + 14, [cordA, [(cordA[0] + cordB[0]) / 2 + dir * 0.03 * u, (cordA[1] + cordB[1]) / 2], cordB], 0.7, '#5a3a22');
  let penTip: Pt | undefined;
  if (penHand) penTip = paintReedPen(p, seed + 20, penHand, penAng, 0.2 * u, Math.max(3, 0.014 * u));
  return {a, penTip, top: a.top, bottom: g[1], u, g};
};

/** Broad bead collar (`new: official-wig`): a crescent on the chest under the chin, three bands (blue, gold, green). */
export const paintCollar = (p: Painter, a: FigAnchors, u: number, view: 'front' | 'left' | 'right', seed: number) => {
  const neck: Pt = [a.head[0], a.chin + 0.03 * u];
  const prof = view !== 'front', dir = view === 'left' ? -1 : 1;
  const w = prof ? 0.13 : 0.2, d = prof ? 0.1 : 0.13;
  const cx = prof ? neck[0] + dir * 0.03 * u : (a.rShoulder[0] + a.lShoulder[0]) / 2;
  const y0 = Math.min(a.rShoulder[1], a.lShoulder[1]) - 0.015 * u;
  [[COLLAR.blue, 1], [COLLAR.gold, 0.72], [COLLAR.green, 0.46]].forEach(([col, k], i) => {
    const kk = k as number;
    const pts: Pt[] = Array.from({length: 13}, (_, j) => { const s = Math.PI * (j / 12); return [cx - Math.cos(s) * w * u, y0 + Math.sin(s) * d * kk * u] as Pt; });
    const inner: Pt[] = Array.from({length: 13}, (_, j) => { const s = Math.PI * (1 - j / 12); return [cx - Math.cos(s) * w * 0.72 * u, y0 + Math.sin(s) * d * (kk - 0.3) * u - 0.005 * u] as Pt; });
    hardFill(p, seed + i, col as string, [...pts, ...inner]);
  });
  ink(p, seed + 5, Array.from({length: 13}, (_, j) => { const s = Math.PI * (j / 12); return [cx - Math.cos(s) * w * u, y0 + Math.sin(s) * d * u] as Pt; }), 0.5, '#20304a');
};

/** Staff of office upright in a hand (`hand` picture px): from the ground point's row to `above` m over the hand; never raised at anyone (VD35-13). */
export const paintStaff = (p: Painter, hand: Pt, groundY: number, u: number, seed: number, above = 0.55) => {
  const w = 0.046 * u; // R2.4.1: thicker (0.028 -> 0.046 m) and darker so the staff reads at 270 px
  const top = hand[1] - above * u;
  hardFill(p, seed, '#4e2f17', [[hand[0] - w / 2, top], [hand[0] + w / 2, top], [hand[0] + w / 2, groundY], [hand[0] - w / 2, groundY]]);
  hardFill(p, seed + 1, '#d9a441', ell(hand[0], top, w * 0.9, w * 0.6, 10));
  ink(p, seed + 2, [[hand[0] - w / 2, top], [hand[0] - w / 2, groundY]], 0.4, '#3a2416');
};

/** A band across the head (Seba's blue headband; W4's linen eye band with `eye`). */
export const paintHeadBand = (p: Painter, a: FigAnchors, u: number, view: 'front' | 'left' | 'right', color: string, seed: number, o: {eye?: boolean} = {}) => {
  const hh = a.chin - a.headTop, cx = a.head[0], prof = view !== 'front', dir = view === 'left' ? -1 : 1;
  const half = (prof ? 0.4 : 0.47) * hh * 0.95;
  const y = a.headTop + hh * (o.eye ? 0.42 : 0.27), t = hh * (o.eye ? 0.13 : 0.09);
  const sl = o.eye ? -0.15 * hh : 0;
  const pts: Pt[] = [[cx - half, y - t / 2 - sl], [cx + half, y - t / 2 + sl], [cx + half, y + t / 2 + sl], [cx - half, y + t / 2 - sl]];
  if (prof) pts.forEach((q) => { q[0] += dir * 0.02 * hh; });
  if (o.eye && prof) hardFill(p, seed + 2, color, ell(cx + dir * 0.3 * hh, y + 0.1 * hh, hh * 0.1, hh * 0.11, 12));
  hardFill(p, seed, color, pts);
  ink(p, seed + 1, [...pts, pts[0]], 0.45, mixColor(color, INK, 0.6));
  if (o.eye && !prof) hardFill(p, seed + 2, color, ell(cx - half * 0.36, y + 0.12 * hh, hh * 0.12, hh * 0.1, 12));
  void u;
};
