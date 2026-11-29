import {type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {seatedGround} from '../kit/car-seat';
import {ell, hardFill, inkLine, openHandParts, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {handCentre} from '../kit/hand-gestures';
import {macroSkeleton, paintHandMacro} from '../kit/hands';
import {LANDMARKS} from '../kit/hand-place';
import {bodyFor, placeMidHand, type MidHand, type MidPlaced} from '../kit/mid-hands';
import type {Hand3DArm} from '../kit/hand3d';
import {clipTo, glassCues, paintInMirror, type MirrorZ} from '../kit/mirror-plane';
import {makePainter, tintPainter, type Painter, type Pt} from '../kit/painter';
import type {AnyPoseId} from '../kit/poses';
import type {ExpressionId} from '../kit/expressions';
import type {FaceState} from '../kit/head';
import type {V3} from '../kit/space';
import {chairSeat, paintChairScene, rimGrip, sitterDepth, WC_HIP, wheelchairItems, type ChairPose, type DepthItem} from '../kit/wheelchair';
import {camDepth, camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {TEE, teeExtras} from './cast54';
import {LIFT, LIFT_PAL_WARM, LIFT_PARTS, type Ctx, type LiftPal} from './set-lift';

// EDU-EP54-SHORT SET-LIFT shot world (Boss W5.2 hard batch, 29 Nov 2026; EDU-EP54-BOARD-R2). One painter for every lift lens: the car
// (set-lift.ts parts, LF-LIFT palette), the door wall with centre-opening doors and the two-digit indicator, the landing beyond (floor 5:
// water dispenser, floor 9: potted plant, both at landing x -0.25 per SS54-02; numeral on the landing wall), Tee and Nun in her chair.
// Three frame builders share it: `paintOts` (behind Tee toward the mirror: room, reflected world through the kit mirror helper, glass cues,
// real figures in front), `paintMirrorSide` (lenses behind the glass plane looking +z: the rear wall is not painted, a glass-edge vignette
// says "through the mirror") and `paintLanding` (lenses on the landing: the lift's landing face is painted over the car while Nun's chair
// is still inside, SS54-08). Figures are given in world terms (ground point, facing, world hand targets); their card view follows the lens,
// so the mirror pass draws each one as the opposite view, mirror-reversed, with no hand reversal (VD54-05, SS54-02).

const P = LIFT_PARTS;
export const MIR: MirrorZ = {z: LIFT.z0, ...LIFT.mir};
export const LANDING = {z1: 2.45, x0: -1.6, x1: 2.4, h: 2.6, prop: [-0.25, 0, 2.3] as V3, numeral: [-0.55, 1.75, 2.449] as V3};
const LAND_PAL = {floor: '#b7bec2', floorHi: '#d3d9dc', wall: '#dde4e6', wallLow: '#c3cdd1', ceil: '#eef2f2', num: '#4a5560', face: '#c9b896'};

export type Fig = {
  def: CastDef; at: V3; facing: [number, number]; pose?: AnyPoseId; face?: ExpressionId; faceState?: Partial<FaceState>; fig?: Partial<FigPose>;
  /** World hand targets (mitten hands, kit two-bone solve). */
  rH?: V3; lH?: V3;
  /** RIGHT hand with `rH` drawn as the open mitten (`openHandParts`, fingers along screen angle `ang`, thumb on `side`): the unlit rig
   *  draws its own mitten as a round ball and ignores `Arm.open`. Front view. */
  rOpen?: {ang: number; side: 1 | -1};
  /** Screen hand targets from a dry pose (`poseHands`), blended toward `rH`-free poses; already in the card's own space. */
  rTo?: Pt;
  /** RIGHT arm between two kit poses (u 0..1): per lens, the hand target eased between the two poses' hands (dry paints); 1 = pose `b`. */
  blend?: {a: AnyPoseId; b: AnyPoseId; u: number};
  /** World elbow for `rH` (R1 FX54-15): projected through each camera, so the reflected pass draws the arm through its own mirror camera. */
  rE?: V3;
  /** Five-finger hands (kit mid-hands, body frame; front and back views only). */
  mid?: {r?: MidHand; l?: MidHand};
  /** R1 G2 (user, 29 Nov 2026 "มือใช้ three นะ"): the `mid` hands are three.js hands (`Hands3D`, laid over the canvas from `figHands3D`),
   *  not painted; the painted arm still runs to the wrist, the watch and comb are still painted (under the 3D hand). */
  three?: boolean;
  /** Tee's props: lanyard + watch (front card), the comb in the RIGHT hand. */
  tee?: {watch?: boolean; comb?: boolean};
  seed: number; shadow?: number; tint?: {to: string; u: number};
};
export type Nun = {chair: ChairPose; def: CastDef; face?: ExpressionId; faceState?: Partial<FaceState>; seed: number; rimA?: number};
export type LiftState = {floor: string; doors: number; landing?: '5' | '9' | null; /** per-shot place of the landing numeral */ numeral?: V3; copLit?: number[]; /** leave out the right-wall handrail (B04-SH03: its bracket poked in under the panel) */ noRightRail?: boolean; tee?: Fig | null; nun?: Nun | null; pal?: LiftPal};

type View = 'front' | 'back' | 'left' | 'right';
/** Card view of a figure facing `facing` at `at` for camera `c` (front within 50 deg of the lens, back within 50 deg away, else profile
 *  toward the screen side it faces). */
export const viewFor = (c: YCam, at: V3, [fx, fz]: [number, number]): View => {
  const dx = c.x - at[0], dz = c.z - at[2], n = Math.hypot(dx, dz) || 1, m = Math.hypot(fx, fz) || 1, dot = (dx * fx + dz * fz) / (n * m);
  if (dot > 0.64) return 'front';
  if (dot < -0.64) return 'back';
  return fx * Math.cos(c.yaw) + fz * Math.sin(c.yaw) > 0 ? 'right' : 'left';
};
const mirrorX = (g: Pt, q: Pt): Pt => [2 * g[0] - q[0], q[1]];

/** A painter that paints nothing (for the anchors of a pose: `poseHands`). */
export const dryPainter = (p: Painter): Painter => {
  const brush = new Proxy({}, {get: () => () => 0}) as unknown as Painter['brush'];
  const d = makePainter(brush, {t: p.t, frame: 0});
  return {...d, layer: () => d, wash: () => undefined, flat: () => undefined};
};

const WATCH = '#c3c7cb';
/** The steel watch band across a forearm at `wrist` (screen), oriented along elbow -> wrist. */
export const paintWatch = (p: Painter, seed: number, wrist: Pt, elbow: Pt, u: number) => {
  const dx = wrist[0] - elbow[0], dy = wrist[1] - elbow[1], n = Math.hypot(dx, dy) || 1, ax: Pt = [dx / n, dy / n], nx: Pt = [-ax[1], ax[0]];
  const c: Pt = [wrist[0] - ax[0] * 0.03 * u, wrist[1] - ax[1] * 0.03 * u], w = 0.034 * u, h = 0.02 * u;
  const band: Pt[] = [[c[0] - nx[0] * w - ax[0] * h, c[1] - nx[1] * w - ax[1] * h], [c[0] + nx[0] * w - ax[0] * h, c[1] + nx[1] * w - ax[1] * h],
    [c[0] + nx[0] * w + ax[0] * h, c[1] + nx[1] * w + ax[1] * h], [c[0] - nx[0] * w + ax[0] * h, c[1] - nx[1] * w + ax[1] * h]];
  hardFill(p, seed, WATCH, band);
  hardFill(p, seed + 1, '#e9eef2', ell(c[0], c[1], h * 0.9, h * 0.9, 12));
  inkLine(p, seed + 2, band, {weight: 1.1, curve: 0, color: '#4a4f55'});
};
/** The black pocket comb in a hand at `at` (screen), pointing along screen direction `dir`, length 0.12 m at `u` px/m. */
export const paintComb = (p: Painter, seed: number, at: Pt, dir: Pt, u: number) => {
  const n = Math.hypot(dir[0], dir[1]) || 1, a: Pt = [dir[0] / n, dir[1] / n], nx: Pt = [-a[1], a[0]], L = 0.12 * u, H = 0.026 * u;
  const q = (s: number, t: number): Pt => [at[0] + a[0] * s + nx[0] * t, at[1] + a[1] * s + nx[1] * t];
  hardFill(p, seed, '#1d1d22', [q(-0.25 * L, -H / 2), q(0.75 * L, -H / 2), q(0.75 * L, H / 2), q(-0.25 * L, H / 2)]);
  for (let i = 1; i < 9; i++) inkLine(p, seed + i, [q(-0.2 * L + i * 0.1 * L, 0), q(-0.2 * L + i * 0.1 * L, H / 2)], {weight: 0.6, curve: 0, color: '#5a5a63'});
};

/** The figure's five-finger `mid` hands placed in world (front and back views only); the painted arm runs to each wrist. */
export const figMidHands = (c: YCam, f: Fig): MidPlaced[] => {
  const view = viewFor(c, f.at, f.facing);
  if (!f.mid || (view !== 'front' && view !== 'back')) return [];
  const body = bodyFor(c, f.def, f.at, view);
  return (['r', 'l'] as const).flatMap((k, j) => {
    const m = f.mid![k];
    return m ? [placeMidHand(body, k === 'r' ? 'right' : 'left', m, f.seed + 700 + j * 240)] : [];
  });
};
/** The `three` figure's hands for `Hands3D` (hand only: the painted arm runs to the wrist). */
export const figHands3D = (c: YCam, f: Fig | null | undefined): Hand3DArm[] => (f?.three ? figMidHands(c, f).map((q) => ({hand: q.hand, elbow: q.E, handOnly: true})) : []);
/** Tee's long sleeves grow out of the shirt's shoulder as one outline (kit `armShade.join`; the shade is the sleeve colour, so no form
 *  gradient shows): no line across a bent elbow (AN15, R1 G2c) and no separate pill at the top of a hanging back-view arm (R1 FX54-13). */
const TEE_JOIN = {key: [0.55, -0.83] as Pt, shade: TEE.outfit.sleeve, join: true};

/** Paint a figure in world terms; returns its anchors (in the painter's space). */
export const paintFig = (p: Painter, c: YCam, f0: Fig): FigAnchors | null => {
  let f = f0;
  if (f0.blend) {
    const {a: pa, b: pb, u} = f0.blend, base = {...f0, blend: undefined, rH: undefined, rTo: undefined};
    if (u >= 0.999) f = {...base, pose: pb};
    else if (u <= 0.001) f = {...base, pose: pa};
    else {
      const ha = paintFig(dryPainter(p), c, {...base, pose: pa})?.rHand, hb = paintFig(dryPainter(p), c, {...base, pose: pb})?.rHand;
      f = ha && hb ? {...base, pose: pa, rTo: [ha[0] + (hb[0] - ha[0]) * u, ha[1] + (hb[1] - ha[1]) * u]} : {...base, pose: u < 0.5 ? pa : pb};
    }
  }
  const view = viewFor(c, f.at, f.facing), g = camPoint(c, f.at);
  if (!g) return null;
  const card = (q: Pt): Pt => (view === 'back' ? mirrorX(g, q) : q);
  const arms: Partial<FigPose> = {};
  const rH = f.rH && camPoint(c, f.rH), lH = f.lH && camPoint(c, f.lH);
  const rE = rH && f.rE && camPoint(c, f.rE);
  if (rH) arms.rArm = {to: card(rH), exact: true, ...(rE ? {via: card(rE)} : {}), ...(f.rOpen ? {noHand: true} : {})};
  else if (f.rTo) arms.rArm = {to: card(f.rTo), exact: true};
  if (lH) arms.lArm = {to: card(lH), exact: true};
  const placed = figMidHands(c, f);
  for (const q of placed) {
    const to = camPoint(c, q.hand.wrist), via = camPoint(c, q.E);
    if (to && via) arms[q.side === 'right' ? 'rArm' : 'lArm'] = {to: card(to), via: card(via), noHand: true};
  }
  const tp = f.tint ? tintPainter(p, f.tint.to, f.tint.u, {brush: true}) : p;
  const u0 = camUnit(c, f.at);
  const a = paintFigureAt(tp, c, f.def, {at: f.at, view, pose: f.pose ?? 'P01', face: f.face ?? 'neutral', faceState: f.faceState, t: 0, seed: f.seed,
    shadow: {op: f.shadow ?? 60}, pitchCue: false, fig: {...(f.def === TEE ? {armShade: TEE_JOIN} : {}), ...arms, ...f.fig},
    held: f.tee && view === 'front' ? (q, an, u) => {
      // lanyard always; the hanging-wrist watch only when the LEFT arm hangs (a raised LEFT arm gets its watch at the wrist below)
      const lHangs = !f.lH && !f.mid?.l;
      if (lHangs) teeExtras(q, an, u); else teeExtras({...q, brush: q.brush}, {...an, lHand: [-1e4, -1e4]}, u);
    } : undefined});
  if (a && f.rOpen) {
    const H = openHandParts(a.rHand, f.rOpen.ang, u0, f.rOpen.side), skin = f.def.head.skin;
    hardFill(tp, f.seed + 970, skin, H.palm);
    inkLine(tp, f.seed + 971, H.palm, {weight: 1.2});
    [...H.creases, H.thumbCrease].forEach((cr, i) => inkLine(tp, f.seed + 972 + i, cr, {closed: false, weight: 1.2, curve: 0.5, color: '#4a2c1c'}));
  }
  for (const q of placed) {
    if (!f.three) paintHandMacro(tp, c, {...q.hand, crisp: false});
    const w = camPoint(c, q.hand.wrist), e = camPoint(c, q.E);
    if (q.side === 'left' && f.tee?.watch && w && e) paintWatch(tp, f.seed + 950, w, e, u0);
    if (q.side === 'right' && f.tee?.comb && w && f.three) {
      // R1 FX54-09: held in the power grip, the comb runs through the fist along the knuckle row and stands out of its thumb side (teeth up
      // past the thumb); painted under the 3D hand, so the fist covers its handle end
      const sk = macroSkeleton(q.hand), g = camPoint(c, LANDMARKS.grip(sk, 0.008)), ti = camPoint(c, sk.fingers.index.joints[0]), tl = camPoint(c, sk.fingers.little.joints[0]);
      if (g && ti && tl) { const d = Math.hypot(ti[0] - tl[0], ti[1] - tl[1]) || 1, k = 0.04 * u0 * 1.3; paintComb(tp, f.seed + 960, [g[0] + ((ti[0] - tl[0]) / d) * k, g[1] + ((ti[1] - tl[1]) / d) * k], [ti[0] - tl[0], ti[1] - tl[1]], u0 * 1.3); }
    } else if (q.side === 'right' && f.tee?.comb && w) {
      const hc = camPoint(c, handCentre(q.hand));
      if (hc) paintComb(tp, f.seed + 960, hc, [hc[0] - w[0], hc[1] - w[1] - 0.2 * Math.abs(hc[0] - w[0])], u0);
    }
  }
  if (a && f.tee?.watch && view === 'front' && lH && !f.mid?.l) paintWatch(tp, f.seed + 950, a.lHand, [a.lHand[0], a.lHand[1] + 0.25 * u0], u0);
  if (a && f.tee?.comb && !f.mid?.r) paintComb(tp, f.seed + 960, a.rHand, view === 'back' ? [-0.4, -1] : [0.4, -1], u0);
  return a;
};

/** Nun in her chair as depth items for `paintChairScene`. Hands on the rim grips (mittens, kit solve), P31 seated card. */
export const nunItems = (c: YCam, n: Nun, out: {a?: FigAnchors | null}): DepthItem[] => {
  const s = n.chair, seat = chairSeat(s), F: [number, number] = [Math.sin(s.yaw), -Math.cos(s.yaw)], view = viewFor(c, seat, F);
  const sv = view === 'back' ? 'front' : view;
  const at = seatedGround(n.def, [seat[0], WC_HIP, seat[2]], sv);
  const g = camPoint(c, at), card = (q: Pt): Pt => (view === 'back' && g ? mirrorX(g, q) : q);
  const rh = camPoint(c, rimGrip(s, 1, n.rimA)), lh = camPoint(c, rimGrip(s, -1, n.rimA));
  // R1 FX54-10 (AN07, AN05): each elbow sits back by the waist, under the shoulder (0.12 m in from the rim grip, 0.12 m above it, 0.15 m
  // toward the chair back): the upper arm hangs, the forearm runs out and down to the rim, so the front and back views read as hands on
  // the rims with bent arms instead of arms held straight out to the wheels
  const Rx = Math.cos(s.yaw), Rz = Math.sin(s.yaw);
  const elbow = (sd: 1 | -1) => { const g0 = rimGrip(s, sd, n.rimA); return camPoint(c, [g0[0] - F[0] * 0.15 - sd * Rx * 0.12, g0[1] + 0.12, g0[2] - F[1] * 0.15 - sd * Rz * 0.12]); };
  const re = view === 'front' || view === 'back' ? elbow(1) : null, le = view === 'front' || view === 'back' ? elbow(-1) : null;
  const fig: Partial<FigPose> = {};
  if (rh) fig.rArm = {to: card(rh), exact: true, ...(re ? {via: card(re)} : {})};
  if (lh) fig.lArm = {to: card(lh), exact: true, ...(le ? {via: card(le)} : {})};
  return [...wheelchairItems(s, n.seed + 500), {d: sitterDepth(c, s), draw: (p, cc) => {
    out.a = paintFigureAt(p, cc, n.def, {at, view, pose: 'P31', face: n.face ?? 'happy', faceState: n.faceState, t: 0, seed: n.seed, shadow: false, pitchCue: false, fig});
  }}];
};

// ------------------------------------------------------------------ set parts
const ctx = (p: Painter, c: YCam, pal: LiftPal, S = 54000): Ctx => ({p, c, refl: false, pal, draft: false, S});
const zq = P.zq, yq = P.yq, xq = P.xq;

/** Two-digit floor indicator above the doors (z = Z), read from inside; `arrow` up. */
const paintIndicator = (x: Ctx, s: number, floor: string, Z: number) => {
  P.fill(x, s, '#141518', zq(Z, -0.14, 0.14, 2.13, 2.23));
  const ds = [...floor];
  ds.forEach((d, i) => P.paintDigit(x, s + 10 + i * 10, d, ds.length === 1 ? -0.02 : 0.035 - i * 0.065, 2.18, 0.07, Z - 0.006, '#ffb43a'));
  P.fill(x, s + 40, '#ffb43a', [[0.11, 2.155, Z - 0.006], [0.09, 2.155, Z - 0.006], [0.1, 2.205, Z - 0.006]]);
};

/** The landing beyond the doors (cool, brighter than the car): floor, side and far walls, ceiling, numeral, the floor's prop. */
const paintLandingSet = (x: Ctx, which: '5' | '9', numeral: V3 = LANDING.numeral) => {
  const L = LANDING, s = 3000;
  P.fill(x, s, LAND_PAL.ceil, yq(L.h, L.x0, L.x1, LIFT.z1, L.z1));
  P.fill(x, s + 1, LAND_PAL.floor, yq(0, L.x0, L.x1, LIFT.z1, L.z1));
  for (let i = 0; i < 6; i++) P.fill(x, s + 2 + i, LAND_PAL.floorHi, yq(0.001, L.x0, L.x1, LIFT.z1 + 0.3 * (i + 1) - 0.004, LIFT.z1 + 0.3 * (i + 1) + 0.004));
  P.fill(x, s + 10, LAND_PAL.wall, zq(L.z1, L.x0, L.x1, 0, L.h));
  P.fill(x, s + 11, LAND_PAL.wallLow, zq(L.z1 - 0.001, L.x0, L.x1, 0, 0.12));
  P.fill(x, s + 12, LAND_PAL.wall, xq(L.x0, LIFT.z1, L.z1, 0, L.h));
  P.fill(x, s + 13, LAND_PAL.wall, xq(L.x1, LIFT.z1, L.z1, 0, L.h));
  P.paintDigit(x, s + 20, which, numeral[0], numeral[1], 0.34, numeral[2], LAND_PAL.num);
  const [px, , pz] = L.prop, c = x.c;
  if (which === '9') {
    P.fill(x, s + 40, '#8a5a3a', zq(pz - 0.12, px - 0.13, px + 0.13, 0, 0.32));
    P.fill(x, s + 41, '#74492e', xq(px + 0.13, pz - 0.12, pz + 0.12, 0, 0.32));
    P.fill(x, s + 42, '#74492e', xq(px - 0.13, pz - 0.12, pz + 0.12, 0, 0.32));
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI * 2, v: V3 = [px + 0.16 * Math.cos(a) * (k % 2 ? 0.6 : 1), 0.55 + 0.22 * ((k * 37) % 5) / 5, pz + 0.1 * Math.sin(a)];
      const q = camPoint(c, v), u = camUnit(c, v);
      if (q) hardFill(x.p, x.S + s + 50 + k, k % 3 ? '#5f8a46' : '#7aa356', ell(q[0], q[1], 0.09 * u, 0.2 * u, 14, (k - 4) * 0.25));
    }
  } else {
    P.fill(x, s + 40, '#eef1f2', zq(pz - 0.15, px - 0.15, px + 0.15, 0, 0.95));
    P.fill(x, s + 41, '#d5dadd', xq(px + 0.15, pz - 0.15, pz + 0.15, 0, 0.95));
    P.fill(x, s + 42, '#d5dadd', xq(px - 0.15, pz - 0.15, pz + 0.15, 0, 0.95));
    P.fill(x, s + 43, '#7fb2d8', zq(pz - 0.06, px - 0.1, px + 0.1, 0.95, 1.32));
    P.fill(x, s + 44, '#4d84b0', zq(pz - 0.155, px - 0.05, px + 0.05, 0.62, 0.68));
  }
};

/** The door wall's car face with an opening of `open` (0 closed .. 1 open): strips around the opening, the leaves slid outward. */
const paintDoorWallOpen = (x: Ctx, s: number, floor: string, open: number) => {
  const {x0, x1, h, z1} = LIFT, D = LIFT.door, Z = z1, o = Math.min(1, Math.max(0, open));
  P.fill(x, s, x.pal.doorWall, zq(Z, x0, -D.x, 0, h));
  P.fill(x, s + 1, x.pal.doorWall, zq(Z, D.x, x1, 0, h));
  P.fill(x, s + 2, x.pal.doorWall, zq(Z, -D.x, D.x, D.h, h));
  if (o < 0.995) {
    P.fill(x, s + 3, x.pal.door, zq(Z - 0.002, -D.x, -D.x * o, 0, D.h));
    P.fill(x, s + 4, x.pal.door, zq(Z - 0.002, D.x * o, D.x, 0, D.h));
    P.fill(x, s + 5, x.pal.seam, zq(Z - 0.003, -D.x * o - 0.004, -D.x * o, 0, D.h));
    P.fill(x, s + 6, x.pal.seam, zq(Z - 0.003, D.x * o, D.x * o + 0.004, 0, D.h));
  }
  P.fill(x, s + 9, x.pal.frame, zq(Z - 0.003, -D.x - 0.03, -D.x, 0, D.h + 0.03));
  P.fill(x, s + 10, x.pal.frame, zq(Z - 0.003, D.x, D.x + 0.03, 0, D.h + 0.03));
  P.fill(x, s + 11, x.pal.frame, zq(Z - 0.003, -D.x - 0.03, D.x + 0.03, D.h, D.h + 0.03));
  P.fill(x, s + 12, '#b8bcc0', yq(0.004, -D.x, D.x, Z - 0.04, Z + 0.04));
  paintIndicator(x, s + 20, floor, Z);
};

/** The lift's landing face (seen from the landing): wall with the doorway, frame, the leaves (slid), the call button. */
const paintLandingFace = (x: Ctx, s: number, open: number) => {
  const D = LIFT.door, Z = LIFT.z1 + 0.002, L = LANDING, o = Math.min(1, Math.max(0, open));
  P.fill(x, s, LAND_PAL.wall, zq(Z, L.x0, -D.x - 0.06, 0, L.h));
  P.fill(x, s + 1, LAND_PAL.wall, zq(Z, D.x + 0.06, L.x1, 0, L.h));
  P.fill(x, s + 2, LAND_PAL.wall, zq(Z, -D.x - 0.06, D.x + 0.06, D.h + 0.06, L.h));
  P.fill(x, s + 3, '#9aa3a8', zq(Z + 0.002, -D.x - 0.06, -D.x, 0, D.h + 0.06));
  P.fill(x, s + 4, '#9aa3a8', zq(Z + 0.002, D.x, D.x + 0.06, 0, D.h + 0.06));
  P.fill(x, s + 5, '#9aa3a8', zq(Z + 0.002, -D.x - 0.06, D.x + 0.06, D.h, D.h + 0.06));
  // jamb returns (the wall's thickness, 0.06 m), seen from the +x side
  P.fill(x, s + 6, '#7d878d', xq(D.x, LIFT.z1 - 0.04, Z, 0, D.h));
  if (o < 0.995) { P.fill(x, s + 7, '#b3bbc0', zq(Z + 0.001, -D.x, -D.x * o, 0, D.h)); P.fill(x, s + 8, '#b3bbc0', zq(Z + 0.001, D.x * o, D.x, 0, D.h)); }
  P.fill(x, s + 9, '#c9d0d3', zq(Z + 0.002, D.x + 0.18, D.x + 0.26, 1.0, 1.2));
  P.fill(x, s + 10, '#ffb43a', zq(Z + 0.004, D.x + 0.205, D.x + 0.235, 1.08, 1.12));
};

export type WorldOpts = {rear?: boolean; seed?: number; /** outside lenses: paint the car face of the door wall (landing lens) */ doorWall?: boolean};
/** The car and what is seen through it, without the figures (the room part). */
export const paintLiftRoom = (p: Painter, c: YCam, st: LiftState, o: WorldOpts = {}) => {
  const x = ctx(p, c, st.pal ?? LIFT_PAL_WARM, 54000 + (o.seed ?? 0)), outside = c.z > LIFT.z1;
  if (st.landing && (st.doors > 0.01 || outside)) paintLandingSet(x, st.landing, st.numeral);
  if (!outside) paintDoorWallOpen(x, 800, st.floor, st.doors);
  P.paintCeiling(x);
  P.paintFloor(x);
  if (c.x > LIFT.x0) P.paintSideWall(x, LIFT.x0, 400);
  if (c.x < LIFT.x1) { P.paintSideWall(x, LIFT.x1, 500); P.paintCop(x, 600, st.copLit ?? [9]); }
  if (o.rear) P.paintRearWall(x, 700);
  if (c.x > LIFT.x0) P.paintRail(x, LIFT.x0, 760);
  if (c.x < LIFT.x1 && !st.noRightRail) P.paintRail(x, LIFT.x1, 770);
  if (outside && o.doorWall) paintDoorWallOpen(x, 800, st.floor, st.doors); // the inside face, only where the doorway shows it (painted under the landing face)
};

export type Anchors = {tee?: FigAnchors | null; nun?: FigAnchors | null};
/** The figures, far to near (Nun's chair items sorted with her and Tee). */
export const paintLiftFigures = (p: Painter, c: YCam, st: LiftState, out: Anchors = {}, after?: DepthItem) => {
  const extra: DepthItem[] = [];
  if (st.tee) extra.push({d: camDepth(c, [st.tee.at[0], 1.0, st.tee.at[2]]), draw: (q, cc) => { out.tee = paintFig(q, cc, st.tee!); }});
  if (after) extra.push(after);
  if (st.nun) {
    const na: {a?: FigAnchors | null} = {};
    const items = nunItems(c, st.nun, na);
    paintChairScene(p, c, st.nun.chair, items.slice(0, -1), [...extra, items[items.length - 1]]);
    out.nun = na.a;
  } else extra.sort((a, b) => b.d - a.d).forEach((it) => it.draw(p, c));
  return out;
};

const GLASS = {streaks: [[0.2, 0.07, 0.24, 130], [0.31, 0.025, 0.42, 110]] as [number, number, number, number][]};
/** CAM-OTS family: room (rear wall on), the reflected world in the glass, glass cues and frame, then the real figures. */
export const paintOts = (p: Painter, c: YCam, st: LiftState, o: {streaks?: [number, number, number, number][]} = {}) => {
  const pal = st.pal ?? LIFT_PAL_WARM, refl: Anchors = {}, real: Anchors = {};
  paintLiftRoom(p, c, st, {rear: true});
  const quad = paintInMirror(p, c, MIR, {to: pal.mirTint, u: pal.mirU}, (q, mc) => {
    paintLiftRoom(q, mc, st, {seed: 2000});
    paintLiftFigures(q, mc, st, refl);
  });
  glassCues(p, quad, {tint: pal.mirTint, sheen: pal.sheen, seed: 54900, streaks: o.streaks ?? GLASS.streaks});
  const M = LIFT.mir, f = 0.02, x = ctx(p, c, pal);
  P.fill(x, 950, pal.frame, zq(LIFT.z0 + 0.003, M.x0 - f, M.x1 + f, M.y0 - f, M.y0));
  P.fill(x, 951, pal.frame, zq(LIFT.z0 + 0.003, M.x0 - f, M.x1 + f, M.y1, M.y1 + f));
  P.fill(x, 952, pal.frame, zq(LIFT.z0 + 0.003, M.x0 - f, M.x0, M.y0, M.y1));
  P.fill(x, 953, pal.frame, zq(LIFT.z0 + 0.003, M.x1, M.x1 + f, M.y0, M.y1));
  if (quad.length >= 3) inkLine(p, 54960, quad, {weight: 1.3, curve: 0, color: '#4d4232'});
  // real figures, one value step down (F1)
  const dark = tintPainter(p, '#5a4a40', 0.16, {brush: true});
  paintLiftFigures(dark, c, st, real);
  return {quad, refl, real};
};

/** Mirror-side lenses (behind the glass, looking +z): no rear wall; a soft glass-edge vignette on both sides. */
export const paintMirrorSide = (p: Painter, c: YCam, st: LiftState) => {
  paintLiftRoom(p, c, st);
  const a = paintLiftFigures(p, c, st);
  for (const [s, x0, x1] of [[1, 0, 70], [2, 1010, 1080]] as const) washAt(p, 54990 + s, '#dce8ef', 70, [[x0, 0], [x1, 0], [x1, 1920], [x0, 1920]], 0.5, 0.2);
  return a;
};

/** Landing lenses: landing, the car through the doorway, Nun's chair, the lift's landing face over it while the chair is inside. */
export const paintLanding = (p: Painter, c: YCam, st: LiftState) => {
  const x = ctx(p, c, st.pal ?? LIFT_PAL_WARM);
  paintLiftRoom(p, c, {...st, landing: null}, {doorWall: false, rear: true});
  paintLandingSet(x, st.landing ?? '9');
  paintLandingFace(x, 4000, st.doors);
  // the figures over the wall only on the doorway side of the near jamb's inner edge (the part of the chair still inside stays hidden
  // behind the near wall section; measured v2: a whole-figure switch at z 0.77 drew her through the wall at local 0)
  const j = camPoint(c, [LIFT.door.x, 1, LIFT.z1 - 0.04]), jx = j ? j[0] : 1080;
  return paintLiftFigures(clipTo(p, [[-50, -50], [jx, -50], [jx, 1970], [-50, 1970]]), c, st);
};
/** Screen point of a world point seen in the lift mirror from camera `c` (its reflection). */
export const reflectedPoint = (c: YCam, v: V3): Pt | null => camPoint(c, [v[0], v[1], 2 * MIR.z - v[2]]);
export {camPoly};
