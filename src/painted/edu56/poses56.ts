// EDU-EP56-LONG poses, B56-04 (Boss W5.2 batch A1, 30 Nov 2026; EDU-EP56-BOARD-R2 "Boss batches", EDU-EP56-BRIEF-R2 "Cast" action lines).
// Owner: batch A1 only; G batches import, never edit (return a change request). Every pose is a pure function of its inputs (shot-local
// progress `k` 0..1 included), so a frame seeks on its own.
//
// Shape of every pose: `xxx56(place, opts) -> Posed56` = the kit pose id, the view, the `FigPose` fields (arms as `exact` picture points,
// body fields), an optional face override, a `held` painter (hands and held things, drawn with the figure: same tint, same squash), an
// optional `over` painter (what goes over a front occluder the shot paints after the figure: the rail grip, the glass contact), the
// measured arm check and named picture marks. Paint it with `paintPosed56`; it logs the same anchors as `figure56` plus the arm ratios.
//
// Arms: the 3D poses solve the arm in world metres on the cast's own bones (`armBones(def)`, AN04) from the shoulder the rig draws
// (`shoulderPoint`, lifted to world at the shoulder's depth), so a world contact (eyelet, glass, hem) is hit exactly and the chain starts
// on the drawn shoulder. `ratio` = the longest segment's picture length over its bone at that depth (<= 1.0 = no stretch; < 1 = foreshortened).
// The two approved look frames (LF56-01 open-reach, LF56-03 face-squash side, LF56-06 kneel with the phone) keep Film's picture-space
// numbers at their end state (k = 1); only the motion toward them is new.
//
// Hands follow UT14 (figure scale, mittens): every hand here is a mitten; the thumb side comes from `mittenThumbSide` (hand-drawing s.2).
//
// Index (shots from EDU-EP56-BOARD-R2):
//   openReach56     C01-S01-SH03 SET01-C  JO front: LEFT grips the rail, RIGHT open palm thrown out beside the face (LF56-01)
//   selfie56        C01-S01-SH05 SET01-C  JO front: RIGHT phone up at arm's length (k 0) -> P10 thumb-typing at the chest (k 1)
//   pointDown56     C01-S02-SH02 SET01-C  JO front: RIGHT arm points down-forward over the rail at the water
//   tieKnot56       C01-S02-SH07 SET01-A  TOM profile: both hands at the band eyelet (1.2 m), leaning in 10 deg, knot pull
//   palmGlass56     C01-S02-SH07 SET01-A  JO front inside: RIGHT palm flat on the glass (brief `face-squash` one-palm variant)
//   faceSquash56    C03-S01-SH04 SET02-G  JO profile right: face and both flat palms on the glass wall (LF56-03), cheek pushed
//   holdHem56       C02-S02-SH02 (C) / SH03 (A)  JO front: both hands pinch the hem at 0.95 m and pull it 0.15 m forward, looks down
//   hugShirt56      C04-S01-SH05 SET02-C  JO front: P42 + crying (LF56-04, approved as is), `k` tightens the hug
//   kneelDrop56     C02-S02-SH04 (A), C06-S05-SH05 (SET04-B)  JO profile: stand -> P34 kneel, head down
//   floorHug56      C04-S01-SH03/04, C05-S02-SH01/02, C06-S01-SH03  JO profile floor sit hugging the knees (+ pocket pat)
//   kneelPhone56    C06-S06-SH08 SET04-B  JO P34 profile, head to the lens, near hand holds the phone out (LF56-06)
//   pointBack56     C03-S01-SH03 SET02-E  JO back view: RIGHT arm points at the one glow outside (the kit P05 points with the LEFT arm)
import {armBones, bodyFrame, shoulderPoint, type Arm, type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {fistParts, hardFill, INK, inkLine, openHandParts, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {cardSquash, paintFigureAt} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {FaceState} from '../kit/head';
import {localToWorld, shoulderWorld, solveArmIK3D} from '../kit/interact-3d';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {poseFor, poseMix, type AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {camPoint, camSpace, camUnit, type YCam} from '../kit/ycam';
import {circlePts, jo} from './cast56';
import {J_STAND} from './bubble';

export type View56 = 'front' | 'back' | 'left' | 'right';
/** Where the figure stands: camera, cast and the feet point in world metres. */
export type Place56 = {c: YCam; def: CastDef; at: V3};
/** One arm's measured check (picture px): shoulder, elbow, wrist and the stretch ratio (AN04: <= 1.05 passes). */
export type ArmCheck56 = {sh: Pt; via: Pt; to: Pt; ratio: number};
export type Posed56 = {
  pose: AnyPoseId; view: View56; fig: Partial<FigPose>; faceState?: Partial<FaceState>;
  /** Drawn right after the figure, inside its tint and squash (`q`); `p` is the untinted painter. */
  held?: (q: Painter, p: Painter, a: FigAnchors, u: number) => void;
  /** Call after the shot's front occluder (rail, glass front): repaints the parts that sit over it. */
  over?: (p: Painter) => void;
  arms: {r?: ArmCheck56; l?: ArmCheck56};
  /** Named picture points for the shot (hand centres, phone, contact points). */
  marks: Record<string, Pt>;
  /** World points of the solved arms (for a `Hands3D` hand if a shot needs five fingers: wrist and elbow per side). */
  world?: Record<string, V3>;
};

// ------------------------------------------------------------------------------------------------ geometry

const r0 = (n: number) => Math.round(n);
const rp = (q: Pt): Pt => [r0(q[0]), r0(q[1])];
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lerpP = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const norm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Smoothstep 0..1. */
export const ease56 = (k: number) => { const x = clamp01(k); return x * x * (3 - 2 * x); };

/** Horizontal facing [x, z] from the feet toward the camera (a front figure squared to the lens). */
export const faceCam56 = (c: YCam, at: V3): [number, number] => [c.x - at[0], c.z - at[2]];
/** Horizontal facing [x, z] from the feet toward a world point. */
export const faceTo56 = (at: V3, to: V3): [number, number] => [to[0] - at[0], to[2] - at[2]];
/** A character-local point [right, up from the feet, forward] in world metres. */
export const local56 = (at: V3, facing: [number, number], v: V3): V3 => localToWorld(at, facing, v);
/** The resting wrist of the 4-head card (CP-L: wrist at the crotch, beside the hip), character-local. */
export const REST56 = (side: 'r' | 'l'): V3 => [(side === 'r' ? 1 : -1) * 0.175, 0.7, 0.04];
/** Tee hem height above the feet on the card: just above the hip joint. */
export const HEM56 = (def: CastDef) => bodyFrame(def, {view: 'front'}).hipV + 0.06;
const dir56 = (facing: [number, number], v: V3): V3 => sub3(localToWorld([0, 0, 0], facing, v), [0, 0, 0]);
/** Where the ray from `p` (inside the sphere) along `dir` meets the sphere (centre `o`, radius `R`): a contact on the bubble glass. */
export const sphereHit56 = (o: V3, R: number, p: V3, dir: V3): V3 => {
  const d = norm3(dir), w = sub3(p, o), b = w[0] * d[0] + w[1] * d[1] + w[2] * d[2], cc = w[0] ** 2 + w[1] ** 2 + w[2] ** 2 - R * R;
  return add3(p, mul3(d, -b + Math.sqrt(Math.max(0, b * b - cc))));
};

/** World point at picture `q` and camera depth `d` (inverse of `camSpace` + `camToPicture`; no `c.body`). */
const unproject = (c: YCam, [x, y]: Pt, d: number): V3 => {
  const r = ((x - 540 - (c.cx ?? 0)) * d) / c.f, u1 = ((c.hy - y) * d) / c.f;
  let u = u1, dd = d;
  if (c.pitch) { const cs = Math.cos(c.pitch), sn = Math.sin(c.pitch); u = u1 * cs + d * sn; dd = d * cs - u1 * sn; }
  const s = Math.sin(c.yaw), co = Math.cos(c.yaw);
  return [c.x + r * co + dd * s, c.y + u, c.z + r * s - dd * co];
};

type Frame = {g: Pt; u: number; sy: number};
const frameOf = ({c, def, at}: Place56): Frame | null => {
  const g = camPoint(c, at);
  if (!g) return null;
  const u = camUnit(c, at);
  return {g, u, sy: cardSquash(c, at, def.height, g, u)};
};
const sq = (F: Frame, q: Pt): Pt => [q[0], F.g[1] + (q[1] - F.g[1]) * F.sy];
const unsq = (F: Frame, q: Pt): Pt => [q[0], F.g[1] + (q[1] - F.g[1]) / F.sy];
type Body = Pick<FigPose, 'lean' | 'rise' | 'crouch' | 'kneel' | 'nod' | 'bend' | 'squat' | 'floorSit' | 'sit' | 'lift'>;
/** The shoulder the rig draws from (pre-squash picture px). Back view: the front point mirrored (the character's right is screen right). */
const shoulderPic = ({def}: Place56, F: Frame, view: View56, body: Body, side: 'r' | 'l'): Pt => {
  if (view === 'back') { const q = shoulderPoint(def, F.g, F.u, {view: 'front', ...body}, side); return [2 * F.g[0] - q[0], q[1]]; }
  return shoulderPoint(def, F.g, F.u, {view, ...body}, side);
};

/** The drawn shoulder lifted to world metres at the depth of the cast's 3D shoulder (`shoulderWorld`). */
const shoulder3 = (pl: Place56, F: Frame, view: View56, body: Body, facing: [number, number], side: 'r' | 'l', lean = 0): V3 =>
  unproject(pl.c, sq(F, shoulderPic(pl, F, view, body, side)), camSpace(pl.c, shoulderWorld(pl.def, pl.at, facing, side, {}, lean)).d);
type Solved = {arm: Arm; check: ArmCheck56; wrist: V3; elbow: V3; shoulder: V3};
/**
 * Two-bone arm in world metres from the drawn shoulder to `target` (wrist), the elbow bent toward the world direction `pole`; the
 * cast's own bones. `reach` < 1 shortens a straight arm to that fraction of the full reach (a pointing arm keeps a soft elbow).
 */
const solve = (pl: Place56, F: Frame, view: View56, body: Body, facing: [number, number], side: 'r' | 'l', target: V3, pole: V3,
  hand: Partial<Arm> = {}, lean = 0): Solved | null => {
  const {c, def} = pl, S = shoulder3(pl, F, view, body, facing, side, lean), bones = armBones(def);
  const ik = solveArmIK3D(S, target, pole, bones);
  const W = camPoint(c, ik.wrist), E = camPoint(c, ik.elbow), Sp = camPoint(c, S);
  if (!W || !E || !Sp) return null;
  const seg = (a: V3, b: V3, l: number) => {
    const pa = camPoint(c, a)!, pb = camPoint(c, b)!;
    return dist(pa, pb) / (l * camUnit(c, lerp3(a, b, 0.5)));
  };
  const ratio = Math.max(seg(S, ik.elbow, bones[0]), seg(ik.elbow, ik.wrist, bones[1]));
  return {arm: {to: unsq(F, W), via: unsq(F, E), exact: true, ...hand}, wrist: ik.wrist, elbow: ik.elbow, shoulder: S,
    check: {sh: rp(Sp), via: rp(E), to: rp(W), ratio: Math.round(ratio * 1000) / 1000}};
};
/** Picture-space arm check against the cast's bones at the feet's scale (the approved look-frame arms). */
const check2 = (def: CastDef, F: Frame, sh: Pt, via: Pt, to: Pt): ArmCheck56 => {
  const [l1, l2] = armBones(def);
  const ratio = Math.max(dist(sh, via) / (l1 * F.u), dist(via, to) / (l2 * F.u));
  return {sh: rp(sh), via: rp(via), to: rp(to), ratio: Math.round(ratio * 1000) / 1000};
};

/**
 * Picture-plane two-bone fit on the cast's bones (AN04) for the look-frame arms authored in picture px: an arm with a segment longer than its
 * bone keeps `to` (pulled in to 0.985 of the reach when out of reach) and re-solves the elbow on the side of the authored `via`, so both
 * segments are exactly one bone; an arm within its bones is returned as authored (its shorter segments read as foreshortening).
 */
const fit2 = (def: CastDef, F: Frame, sh: Pt, via: Pt, to: Pt): {via: Pt; to: Pt} => {
  const [b1, b2] = armBones(def), l1 = b1 * F.u, l2 = b2 * F.u, max = (l1 + l2) * 0.985;
  if (dist(sh, via) <= l1 && dist(via, to) <= l2) return {via, to}; // not stretched: the authored (foreshortened) arm stays
  let d = dist(sh, to), t = to;
  if (d > max) { t = [sh[0] + ((to[0] - sh[0]) * max) / d, sh[1] + ((to[1] - sh[1]) * max) / d]; d = max; }
  const ux = (t[0] - sh[0]) / d, uy = (t[1] - sh[1]) / d, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const side = Math.sign(ux * (via[1] - sh[1]) - uy * (via[0] - sh[0])) || 1;
  return {via: [sh[0] + ux * a - side * uy * h, sh[1] + uy * a + side * ux * h], to: t};
};

// ------------------------------------------------------------------------------------------------ mitten hands (UT14)

const HAND_INK = '#4a2a1a';
/** Open mitten (LF56-01 language): wrist `o`, fingers along `ang`, `k` px per metre (1.3 x u = Film's thrown palm), thumb `side`. */
export const paintOpenHand56 = (p: Painter, S: number, o: Pt, ang: number, k: number, side: 1 | -1, skin: string, ink = HAND_INK) => {
  const h = openHandParts(o, ang, k, side);
  hardFill(p, S, skin, h.palm); inkLine(p, S + 1, h.palm, {weight: 2.5, color: ink, curve: 0.1, still: true});
  [...h.creases, h.thumbCrease].forEach((q, i) => inkLine(p, S + 2 + i, q, {closed: false, weight: 2, color: ink, curve: 0.2, still: true}));
  return h;
};
/** Pointing mitten: the kit fist with the index finger out along `ang` on the thumb's edge. `o` the wrist. */
export const paintPointHand56 = (p: Painter, S: number, o: Pt, ang: number, k: number, side: 1 | -1, skin: string, ink = INK) => {
  const c = Math.cos(ang), s = Math.sin(ang), P = (a: number, b: number): Pt => [o[0] + (a * c - b * side * s) * k, o[1] + (a * s + b * side * c) * k];
  const finger: Pt[] = [P(0.06, 0.004), P(0.1, 0.006), P(0.142, 0.008), P(0.152, 0.016), P(0.148, 0.026), P(0.1, 0.028), P(0.06, 0.03)];
  const F = fistParts(o, ang, k, side);
  hardFill(p, S, skin, F.back); inkLine(p, S + 1, F.back, {weight: 2, color: ink, curve: 0.2, still: true});
  hardFill(p, S + 2, skin, finger); inkLine(p, S + 3, finger, {weight: 2, color: ink, curve: 0.3, still: true});
  inkLine(p, S + 4, F.thumbCrease, {closed: false, weight: 1.6, color: ink, curve: 0.4, still: true});
  return {tip: P(0.15, 0.017)};
};
/** A phone seen from its back (screen toward the holder): `c` centre, `ang` the long axis, `w`/`h` px. A shot may pass A2's magic case. */
export type PhonePainter56 = (p: Painter, S: number, c: Pt, ang: number, w: number, h: number) => void;
export const phoneBack56: PhonePainter56 = (p, S, [x, y], ang, w, h) => {
  const ca = Math.cos(ang), sa = Math.sin(ang), P = (a: number, b: number): Pt => [x + a * ca - b * sa, y + a * sa + b * ca];
  const box = (k: number): Pt[] => [P(-h / 2 * k, -w / 2 * k), P(h / 2 * k, -w / 2 * k), P(h / 2 * k, w / 2 * k), P(-h / 2 * k, w / 2 * k)];
  hardFill(p, S, '#1f2326', box(1)); inkLine(p, S + 1, box(1), {weight: 2, color: '#0e1012', curve: 0.15, still: true});
  hardFill(p, S + 2, '#3a4048', circlePts(...P(-h * 0.33, -w * 0.2), w * 0.13, w * 0.13, 12));
};

// ------------------------------------------------------------------------------------------------ painter

/** Paint a posed figure (any pose below) and log `{[name]: {top, bottom, h, headTop, chin, face, head, rHand, lHand, arms}}`. */
export const paintPosed56 = (p: Painter, pl: Place56, posed: Posed56, o: {face: ExpressionId; S: number; t?: number; tint?: {to: string; u: number};
  shadow?: string | false; scale?: number}, log: (x: object) => void = () => undefined, name = 'jo'): FigAnchors | null => {
  const a = paintFigureAt(p, pl.c, pl.def, {at: pl.at, view: posed.view, pose: posed.pose, face: o.face, faceState: posed.faceState, t: o.t ?? 0,
    seed: o.S, scale: o.scale, tint: o.tint, shadow: o.shadow ? {color: o.shadow, op: 60} : false, fig: posed.fig,
    held: posed.held ? (q, an, u) => posed.held!(q, p, an, u) : undefined});
  if (a) log({[name]: {top: r0(a.top), bottom: r0(a.bottom), h: r0(a.bottom - a.top), headTop: r0(a.headTop), chin: r0(a.chin), face: r0(a.chin - a.headTop),
    head: rp(a.head), rHand: rp(a.rHand), lHand: rp(a.lHand), rShoulder: rp(a.rShoulder), lShoulder: rp(a.lShoulder),
    arms: Object.fromEntries(Object.entries(posed.arms).map(([s, v]) => [s, v])), marks: Object.fromEntries(Object.entries(posed.marks).map(([k, v]) => [k, rp(v)]))}});
  return a;
};

// ------------------------------------------------------------------------------------------------ poses

/**
 * `new: open-reach` (C01-S01-SH03, LF56-01): JO front. `k` 0 = leaning on the rail, both hands gripping it (f0); 1 = the approved frame:
 * RIGHT arm out low-elbowed, open palm thrown out beside the face (fingers up, palm to the lens, thumb toward the midline), LEFT fist
 * on the rail top. `railY` = picture y of the rail top. Call `over` after the rail.
 * Hand lines: JO RIGHT hand, open mitten (1.3x), shows palm, fingers up-left; JO LEFT hand, fist on the rail, shows back.
 */
export const openReach56 = (pl: Place56, o: {k?: number; railY: number}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), u = F.u, body: Body = {};
  const sr = shoulderPic(pl, F, 'front', body, 'r'), sl = shoulderPic(pl, F, 'front', body, 'l');
  const fl = fit2(pl.def, F, sl, [sl[0] + 0.17 * u, sl[1] + 0.22 * u], [sl[0] + 0.17 * u, o.railY]), lTo = fl.to, lVia = fl.via;
  const rTo0: Pt = [sr[0] - 0.17 * u, o.railY], rVia0: Pt = [sr[0] - 0.17 * u, sr[1] + 0.22 * u];
  const rTo1: Pt = [sr[0] - 0.4 * u, sr[1] - 0.07 * u], rVia1: Pt = [sr[0] - 0.22 * u, sr[1] + 0.13 * u];
  // the hand leaves the rail first (the elbow lifts out), then the forearm swings up: the elbow leads by 0.15
  const ke = ease56(k * 1.15), fr = fit2(pl.def, F, sr, lerpP(rVia0, rVia1, ke), lerpP(rTo0, rTo1, k)), rTo = fr.to, rVia = fr.via;
  const open = k >= 0.35;
  const grips: ((q: Painter) => void)[] = [];
  const rArm: Arm = open ? {to: rTo, via: rVia, noHand: true, exact: true} : {to: rTo, via: rVia, fist: mittenThumbSide('right', 'back'), flatFist: true, exact: true, onFlatFist: (f) => { grips.push(f); }};
  const lArm: Arm = {to: lTo, via: lVia, fist: mittenThumbSide('left', 'back'), flatFist: true, exact: true, onFlatFist: (f) => { grips.push(f); }};
  const dir = Math.atan2(rTo[1] - rVia[1], rTo[0] - rVia[0]);
  return {pose: 'P01', view: 'front', fig: {rArm, lArm},
    held: open ? (q, _p, _a, uu) => { paintOpenHand56(q, 57020, rTo, dir, uu * 1.3, mittenThumbSide('right', 'palm'), pl.def.head.skin); } : undefined,
    over: (p) => grips.forEach((g) => g(p)),
    arms: {r: check2(pl.def, F, sr, rVia, rTo), l: check2(pl.def, F, sl, lVia, lTo)}, marks: {rHand: rTo, lGrip: lTo}};
};

/**
 * `new: selfie-arm` -> P10 (C01-S01-SH05): JO front, `k` 0 = RIGHT hand holds the phone up at arm's length beside and above the head
 * (screen toward his face: we see the phone's back), LEFT arm at rest; 1 = P10, both hands hold the phone at the chest (1.25 m), thumb
 * typing. The phone is painted by `phone` (default `phoneBack56`; A2's magic case can be passed in) under the RIGHT fist.
 * Hand lines: JO RIGHT hand, fist round the phone, shows back, fingers up (k 0) / toward the midline (k 1); JO LEFT hand, rest mitten (k 0)
 * -> fist on the phone's lower edge, shows back (k 1).
 */
export const selfie56 = (pl: Place56, o: {k?: number; phone?: PhonePainter56} = {}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 0), body: Body = {}, fc = faceCam56(pl.c, pl.at), L = (v: V3) => local56(pl.at, fc, v);
  const rT = lerp3([0.36, 1.58, 0.2], [0.04, 1.08, 0.26], k), lT = lerp3(REST56('l'), [-0.05, 1.05, 0.25], k);
  const rP = dir56(fc, lerp3([1, -0.5, -0.3], [0.4, -1, -0.5], k)), lP = dir56(fc, lerp3([-0.3, 0, -1], [-0.4, -1, -0.5], k));
  const rFist: ((q: Painter) => void)[] = [];
  const R = solve(pl, F, 'front', body, fc, 'r', L(rT), rP, {fist: mittenThumbSide('right', 'back'), flatFist: true, onFlatFist: (f) => { rFist.push(f); }})!;
  const Lh = solve(pl, F, 'front', body, fc, 'l', L(lT), lP, k > 0.5 ? {fist: mittenThumbSide('left', 'back'), flatFist: true} : {})!;
  const ang = Math.atan2(R.arm.to[1] - R.arm.via![1], R.arm.to[0] - R.arm.via![0]);
  // the phone's long axis: upright in the selfie, tipped toward him at the chest; centre a palm past the wrist
  const pAng = -Math.PI / 2 + (1 - k) * 0.25 * (ang + Math.PI / 2) + k * 0.15;
  const pc: Pt = [R.arm.to[0] + Math.cos(ang) * 0.06 * F.u, R.arm.to[1] + Math.sin(ang) * 0.06 * F.u];
  return {pose: 'P01', view: 'front', fig: {rArm: R.arm, lArm: Lh.arm},
    held: (q, _p, _a, uu) => { (o.phone ?? phoneBack56)(q, 57040, pc, pAng, 0.075 * uu, 0.15 * uu); rFist.forEach((f) => f(q)); },
    arms: {r: R.check, l: Lh.check}, marks: {phone: pc, rHand: R.arm.to, lHand: Lh.arm.to},
    world: {rWrist: R.wrist, rElbow: R.elbow, lWrist: Lh.wrist, lElbow: Lh.elbow}};
};

/**
 * `new: point-down` (C01-S02-SH02): JO front, `k` 0 = arms at rest (turned to Tom, furious), 1 = RIGHT arm points down and forward
 * out over the rail at the water (`aim`, world; 1.3 m ahead, 1.1 m to his right, 0.35 m above the deck: the arm
 * runs down-out-forward about 27 deg and the hand ends at the rail top), elbow soft. LEFT arm at rest. The pointing hand is painted by
 * `over`, after the shot's rail, so it reads as reaching over it.
 * Hand line: JO RIGHT hand, pointing mitten, shows back, finger toward `aim` (screen down-left).
 */
export const pointDown56 = (pl: Place56, o: {k?: number; aim?: V3} = {}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), body: Body = {}, fc = faceCam56(pl.c, pl.at), L = (v: V3) => local56(pl.at, fc, v);
  const aim = o.aim ?? L([1.1, 0.35, 1.3]);
  const est = shoulder3(pl, F, 'front', body, fc, 'r'), [l1, l2] = armBones(pl.def);
  const pointT = add3(est, mul3(norm3(sub3(aim, est)), (l1 + l2) * 0.96));
  const R = solve(pl, F, 'front', body, fc, 'r', lerp3(L(REST56('r')), pointT, k), dir56(fc, lerp3([0.3, 0, -1], [0.6, -0.3, -0.4], k)), k > 0.5 ? {noHand: true} : {})!;
  const ang = Math.atan2(R.arm.to[1] - R.arm.via![1], R.arm.to[0] - R.arm.via![0]);
  return {pose: 'P01', view: 'front', fig: {rArm: R.arm},
    over: (p) => { if (k > 0.5) paintPointHand56(p, 57050, R.arm.to, ang, F.u * 1.05, mittenThumbSide('right', 'back'), pl.def.head.skin); },
    arms: {r: R.check}, marks: {rHand: R.arm.to, aim: camPoint(pl.c, aim) ?? [0, 0]}, world: {rWrist: R.wrist, rElbow: R.elbow}};
};

/**
 * `new: tie-knot` (C01-S02-SH07, TOM): profile toward the knot (`view` 'right' or 'left' = the screen side he faces), leaning in 10 deg,
 * both hands at the band eyelet `knot` (world; 1.20 m above his feet per the brief), fists a hand apart with the string between them;
 * `k` 0..1 the pull (f7): the near hand pulls up 5 cm, the far one down. Marks `rHand`, `lHand` for the string.
 * Hand lines: TOM RIGHT (near when facing right) fist, thumb up, shows back; LEFT (far) fist, thumb up, mostly hidden by the near one.
 */
export const tieKnot56 = (pl: Place56, o: {knot: V3; view?: 'left' | 'right'; k?: number}): Posed56 => {
  const F = frameOf(pl)!, view = o.view ?? 'right', d = view === 'right' ? 1 : -1, lean = 0.175, body: Body = {lean: d * lean};
  const fc = faceTo56(pl.at, o.knot), pull = Math.sin(Math.PI * clamp01(o.k ?? 0)) * 0.05;
  const toR = local56(o.knot, fc, [0.035, pull, -0.05]), toL = local56(o.knot, fc, [-0.035, -pull, -0.05]);
  const R = solve(pl, F, view, body, fc, 'r', toR, dir56(fc, [0.5, -0.8, -0.3]), {fist: d * mittenThumbSide('right', 'back') as 1 | -1, flatFist: true}, lean)!;
  const Lh = solve(pl, F, view, body, fc, 'l', toL, dir56(fc, [-0.5, -0.8, -0.3]), {fist: d * mittenThumbSide('left', 'back') as 1 | -1, flatFist: true}, lean)!;
  const near = view === 'right' ? R : Lh, far = view === 'right' ? Lh : R;
  return {pose: 'P01', view, fig: {...body, rArm: R.arm, lArm: Lh.arm, farArmUnder: true},
    arms: {r: R.check, l: Lh.check}, marks: {rHand: R.arm.to, lHand: Lh.arm.to, knot: camPoint(pl.c, o.knot) ?? [0, 0], near: near.arm.to, far: far.arm.to},
    world: {rWrist: R.wrist, lWrist: Lh.wrist}};
};

/**
 * `new: face-squash` one-palm variant (C01-S02-SH07, JO inside the bubble, front): RIGHT palm flat on the glass in front of him at
 * shoulder height (the glass ahead of him, palm centre 0.3 m to his right and 0.22 m above
 * the shoulder, so the hand shows beside the head and not over the face), fingers up, palm to the lens; LEFT arm at rest. `bubble` =
 * the sphere centre and radius in world metres (A2 places the bubble on deck); out of reach (> 0.5 m ahead) the arm stops at full reach. `k` 0..1 brings the hand from rest to the glass (f0 is already on it: k 1). Call `over` after the glass front: a palm
 * print and the pressed edge glint.
 * Hand line: JO RIGHT hand, open mitten, shows palm, fingers up (thumb screen right, toward the midline).
 */
export const palmGlass56 = (pl: Place56, o: {bubble: {o: V3; R: number}; k?: number}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), body: Body = {}, fc = faceCam56(pl.c, pl.at), L = (v: V3) => local56(pl.at, fc, v);
  const shY = shoulderWorld(pl.def, pl.at, fc, 'r')[1] - pl.at[1];
  const fwd = dir56(fc, [0, 0, 1]), palmC = sphereHit56(o.bubble.o, o.bubble.R, L([0.3, shY + 0.22, 0]), fwd);
  const wrist = add3(add3(palmC, [0, -0.075, 0]), mul3(fwd, -0.02)); // the wrist sits just behind the glass; the palm lies on it
  const R = solve(pl, F, 'front', body, fc, 'r', lerp3(L(REST56('r')), wrist, k), dir56(fc, [0.6, -0.8, -0.2]), {noHand: true})!;
  const palm = camPoint(pl.c, palmC) ?? R.arm.to;
  const ang = Math.atan2(palm[1] - R.arm.to[1], palm[0] - R.arm.to[0]);
  return {pose: 'P01', view: 'front', fig: {rArm: R.arm},
    held: (q, _p, _a, uu) => { paintOpenHand56(q, 57060, R.arm.to, k > 0.8 ? -Math.PI / 2 : ang, uu * 1.05, mittenThumbSide('right', 'palm'), pl.def.head.skin); },
    over: (p) => { if (k > 0.8) washAt(p, 57068, '#e8f8ff', 55, circlePts(palm[0], palm[1] - 0.02 * F.u, 0.07 * F.u, 0.09 * F.u, 14), 0.1, 0.1); },
    arms: {r: R.check}, marks: {palm, rHand: R.arm.to}, world: {rWrist: R.wrist, rElbow: R.elbow, palm: palmC}};
};

/**
 * `new: face-squash` side (C03-S01-SH04, LF56-03 approved staging): JO view right at the glass wall, leaning in, both flat palms on the
 * wall at shoulder height either side of the face, face to the glass, the near cheek pushed (`chew`). `wall(y)` = the wall's picture x at
 * picture y (the bubble disc edge). `k` 0..1 the press (1 = the approved frame; breath fog and cheek with it). Paint the figure, then the
 * shot's bubble front, then `over`: the bright wall line at the contact, breath fog, both palms seen edge-on (A1 keeps Film's numbers).
 * Hand lines: JO RIGHT (near) and LEFT (far) hands, flat palms edge-on against the glass, fingers up, thumbs back toward him.
 */
export const faceSquash56 = (pl: Place56, o: {wall: (y: number) => number; k?: number; ink?: string}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), u = F.u, body: Body = {lean: 0.2 * (0.6 + 0.4 * k)};
  const sr = shoulderPic(pl, F, 'right', body, 'r');
  const palm = (dy: number): Pt => { const y = sr[1] + dy * u; return [o.wall(y) - 0.045 * u, y]; };
  const near = palm(0.1), far = palm(-0.08);
  const nVia = fit2(pl.def, F, sr, [(sr[0] + near[0]) / 2 - 0.05 * u, sr[1] + 0.2 * u], near).via, fVia = fit2(pl.def, F, sr, [(sr[0] + far[0]) / 2, sr[1] + 0.12 * u], far).via;
  let A: FigAnchors | undefined;
  const ink = o.ink ?? '#3a2014', skin = pl.def.head.skin;
  return {pose: 'P01', view: 'right', fig: {...body, rArm: {to: near, via: nVia, noHand: true, exact: true}, lArm: {to: far, via: fVia, noHand: true, exact: true}},
    faceState: {chew: 0.9 * k},
    held: (_q, _p, a) => { A = a; },
    over: (p) => {
      if (!A) return;
      const fh = A.chin - A.headTop;
      const edge: Pt[] = Array.from({length: 24}, (_, i): Pt => { const y = A!.headTop - 40 + (i / 23) * (sr[1] + 0.28 * u - A!.headTop + 40); return [o.wall(y), y]; });
      inkLine(p, 56081, edge, {closed: false, weight: 9, color: '#bfe6ff', curve: 0.3, still: true});
      const mouthY = A.chin - fh * 0.24;
      washAt(p, 56082, '#e8f8ff', 80 * k, circlePts(o.wall(mouthY) - 8, mouthY, fh * 0.07, fh * 0.17, 16), 0.1, 0.1);
      // the cheek flattened on the glass: a pale pressed patch along the wall from the brow to the chin
      const cy0 = A.headTop + fh * 0.45, cy1 = A.chin - fh * 0.08;
      const patch: Pt[] = [...Array.from({length: 8}, (_, i): Pt => { const y = cy0 + (i / 7) * (cy1 - cy0); return [o.wall(y) - 2, y]; }),
        ...Array.from({length: 8}, (_, i): Pt => { const y = cy1 - (i / 7) * (cy1 - cy0), e = Math.sin((i / 7) * Math.PI); return [o.wall(y) - 2 - fh * 0.07 * e * k, y]; })];
      washAt(p, 56083, '#ffd9c4', 70 * k, patch, 0.05, 0.1);
      // flat palms seen edge-on against the wall: heel at the wrist, straight fingers up along the glass, thumb back toward him
      for (const [i, h] of [far, near].entries()) {
        const x = o.wall(h[1] - 0.08 * u) - 2, y = h[1], H = (dx: number, dy: number): Pt => [x + dx * u, y + dy * u];
        const thumb = [H(-0.045, -0.005), H(-0.085, -0.055), H(-0.082, -0.078), H(-0.064, -0.08), H(-0.025, -0.045)];
        const pal = [H(-0.04, 0.025), H(-0.046, -0.04), H(-0.026, -0.1), H(-0.016, -0.165), H(0, -0.172), H(0.008, -0.155), H(0.01, -0.05), H(0.004, 0.02), H(-0.016, 0.036)];
        for (const [m, q] of [thumb, pal].entries()) { hardFill(p, 56090 + i * 6 + m * 2, skin, q); inkLine(p, 56091 + i * 6 + m * 2, q, {weight: 2.5, color: ink, curve: 0.3, still: true}); }
        washAt(p, 56110 + i, '#dff4ff', 70, circlePts(x + 10, y - 0.08 * u, 9, 0.1 * u, 14), 0.1, 0.1);
      }
    },
    arms: {r: check2(pl.def, F, sr, nVia, near), l: check2(pl.def, F, sr, fVia, far)}, marks: {near, far, shoulder: sr}};
};

/**
 * `new: hold-hem` (C02-S02-SH02 close on SET02-C, C02-S02-SH03 on SET02-A): JO front, both hands pinch the tee hem (`HEM56`: the rig's waist, 0.78 m
 * on Jo's 4-head card; the brief's 0.95 m is a real-body number), 0.11 m either side of the centre, and pull it forward `0.15 * k` m
 * (k 0 = hands resting on the hem), elbows at the waist; `lift` raises the pinch (SH03 "as evidence": up to 0.12; SET02-C SH02 needs
 * 0.25 so the hands are in the close frame, A1 note); the head nods down and the eyes look at the shirt. `tee` = the tee colour of the shot (teeOf). The pulled
 * cloth is a stretched panel from the belly to the fists with two pull folds, painted under the fists.
 * Hand lines: JO RIGHT and LEFT hands, pinch fists on the hem, show back (knuckles to the lens), fingers toward the midline.
 */
export const holdHem56 = (pl: Place56, o: {k?: number; lift?: number; tee: string}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), lift = o.lift ?? 0, body: Body = {nod: [0, -0.07]}, fc = faceCam56(pl.c, pl.at), L = (v: V3) => local56(pl.at, fc, v);
  const hem = HEM56(pl.def), pinch = (s: 1 | -1): V3 => [s * 0.11, hem + lift - 0.02 * k, 0.12 + 0.15 * k];
  const fists: ((q: Painter) => void)[] = [];
  const R = solve(pl, F, 'front', body, fc, 'r', L(pinch(1)), dir56(fc, [0.35, -1, -0.45]), {fist: mittenThumbSide('right', 'back'), flatFist: true, onFlatFist: (f) => { fists.push(f); }})!;
  const Lh = solve(pl, F, 'front', body, fc, 'l', L(pinch(-1)), dir56(fc, [-0.35, -1, -0.45]), {fist: mittenThumbSide('left', 'back'), flatFist: true, onFlatFist: (f) => { fists.push(f); }})!;
  const P = (v: V3) => { const q = camPoint(pl.c, L(v)); return q ? unsq(F, q) : ([0, 0] as Pt); };
  return {pose: 'P01', view: 'front', fig: {...body, rArm: R.arm, lArm: Lh.arm}, faceState: {look: [0, 1]},
    held: (q) => {
      if (k < 0.05) { fists.forEach((f) => f(q)); return; }
      // the pulled cloth: a lit panel from the chest to the fists, the dark gap under its edge, two pull folds from each fist up its own side
      const pr = P(pinch(1)), pl2 = P(pinch(-1)), d = 0.04 * k * F.u;
      const sag = P([0, hem + lift - 0.04 * k, 0.1 + 0.15 * k]), top = hem + 0.2;
      hardFill(q, 57069, mixColor(o.tee, '#000000', 0.45), [pl2, sag, pr, [pr[0], pr[1] + d], [sag[0], sag[1] + d * 1.3], [pl2[0], pl2[1] + d]]);
      const panel: Pt[] = [P([0.17, top, 0.1]), pr, sag, pl2, P([-0.17, top, 0.1]), P([0, top + 0.06, 0.12])];
      hardFill(q, 57070, mixColor(o.tee, '#ffffff', 0.1), panel);
      inkLine(q, 57071, [pr, sag, pl2], {closed: false, weight: 2.5, color: INK, curve: 0.4, still: true});
      inkLine(q, 57072, [pr, P([0.07, top, 0.11])], {closed: false, weight: 1.6, color: INK, curve: 0.3, still: true});
      inkLine(q, 57073, [pl2, P([-0.07, top, 0.11])], {closed: false, weight: 1.6, color: INK, curve: 0.3, still: true});
      fists.forEach((f) => f(q));
    },
    arms: {r: R.check, l: Lh.check}, marks: {rHand: R.arm.to, lHand: Lh.arm.to}, world: {rWrist: R.wrist, rElbow: R.elbow, lWrist: Lh.wrist, lElbow: Lh.elbow}};
};

/**
 * `new: hug-shirt` (C04-S01-SH05, LF56-04 approved as is): the kit P42 hug, front. `k` 0..1 the hug tightening at f141: the hands slide
 * 2 cm further round the shoulders and the head sinks 4 cm (the approved frame is k 0). Face: `crying` (the shot's tears of joy).
 * Hand lines: JO RIGHT hand on his LEFT shoulder, LEFT hand on his RIGHT shoulder, rig mittens, show back.
 */
export const hugShirt56 = (pl: Place56, o: {k?: number} = {}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 0), base = poseFor('P42', pl.def, F.g, F.u, 'front');
  const sh = (s: 'r' | 'l') => shoulderPic(pl, F, 'front', {rise: -0.02, nod: [0, -0.1]}, s);
  const slide = (a: Arm | undefined, dx: number): Arm | undefined => a && {...a, to: [a.to[0] + dx * F.u, a.to[1] + 0.01 * k * F.u]};
  const rArm = slide(base.rArm, 0.02 * k), lArm = slide(base.lArm, -0.02 * k);
  return {pose: 'P42', view: 'front', fig: {nod: [0, -0.1 - 0.04 * k], rArm, lArm},
    arms: {r: rArm && rArm.via ? check2(pl.def, F, sh('r'), rArm.via, rArm.to) : undefined, l: lArm && lArm.via ? check2(pl.def, F, sh('l'), lArm.via, lArm.to) : undefined},
    marks: {rHand: rArm?.to ?? [0, 0], lHand: lArm?.to ?? [0, 0]}};
};

/**
 * Stand -> P34 kneel (C02-S02-SH04 mourning, C06-S05-SH05 collapse): `k` 0 standing (P01), 1 kneeling upright with the hands on the
 * thighs (P34), the kit's own `poseMix` (bones kept). `slump` 0..1 bows the head. Profile (fix R1 F01/F02, 30 Nov 2026): the front kneel
 * read as a short man with no knees and its in-between cut a leg off, so the drop is side-on (the LF56-06 pose); the kit's profile
 * kneel-down (`kneelSolution`: lunge, second knee, settle) keeps both legs whole on every `k`. `side` = the way he faces (default right).
 * Hand lines: JO RIGHT and LEFT hands, rig mittens resting on the thighs, show back.
 */
export const kneelDrop56 = (pl: Place56, o: {k?: number; slump?: number; side?: 'left' | 'right'} = {}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), s = clamp01(o.slump ?? 0), view = o.side ?? 'right', d = view === 'right' ? 1 : -1;
  const m = poseMix('P01', 'P34', k, pl.def, F.g, F.u, view);
  // head down: positive nod y lowers the head, x moves it forward over the knees
  return {pose: 'P01', view, fig: {kneel: 0, ...m, nod: [0.07 * d * s, 0.075 * s], view}, arms: {}, marks: {}};
};

/** Metres the near foot of the profile floor sit lies ahead of the figure's ground point at `a` (0 standing .. 1 seated). */
export const floorFoot56 = (def: CastDef, a: number) => bodyFrame(def, {view: 'right', floorSit: a}).mode?.legs[1]?.ankle[0] ?? 0;

/**
 * Profile floor sit hugging the knees (kit P33 side, facing screen right; fix R1 F03-F05: the front P33 read as a red wedge with no
 * thighs). `head: 'front'` turns the face to the lens (C06-S01-SH03). `pat` (C05-S02-SH02): the near (RIGHT) hand leaves the shins for
 * the hip pocket, `reach` 0..1 the travel there, `lift` 0..1 the hand raised off the pocket (0.135 m of wrist travel), two bones exact,
 * elbow back. Hand lines: JO RIGHT and LEFT hands, rig mittens round the shins; patting, the RIGHT mitten on the pocket, shows back.
 */
export const floorHug56 = (pl: Place56, o: {head?: 'front'; nod?: Pt; rise?: number; pat?: {reach: number; lift: number}} = {}): Posed56 => {
  const F = frameOf(pl)!, u = F.u, base = poseFor('P33', pl.def, F.g, u, 'right');
  const body: Body = {floorSit: 1, rise: o.rise};
  const sr = shoulderPic(pl, F, 'right', body, 'r'), sl = shoulderPic(pl, F, 'right', body, 'l');
  const dr = (o.rise ?? 0) * u, move = (a: Arm): Arm => ({...a, to: [a.to[0], a.to[1] - dr], via: a.via && [a.via[0], a.via[1] - dr]});
  let rArm = move(base.rArm!);
  const lArm = move(base.lArm!), reach = ease56(o.pat?.reach ?? 0);
  if (o.pat && reach > 0) {
    const lift = clamp01(o.pat.lift), [b1, b2] = armBones(pl.def);
    // the near hip pocket, then up and a little forward when lifted
    const target: Pt = [F.g[0] + (-0.01 + 0.035 * lift) * u, F.g[1] - (0.13 + 0.13 * lift) * u];
    const w = lerpP(rArm.to, target, reach), l1 = b1 * u, l2 = b2 * u;
    const d = Math.min(dist(sr, w), (l1 + l2) * 0.985), ux = (w[0] - sr[0]) / dist(sr, w), uy = (w[1] - sr[1]) / dist(sr, w);
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const e1: Pt = [sr[0] + ux * a - uy * h, sr[1] + uy * a + ux * h], e2: Pt = [sr[0] + ux * a + uy * h, sr[1] + uy * a - ux * h];
    const elbow = e1[0] < e2[0] ? e1 : e2, bl = ease56(reach / 0.5), from = rArm.via ?? elbow;
    rArm = {...rArm, to: [sr[0] + ux * d, sr[1] + uy * d], via: lerpP(from, elbow, bl), exact: true};
  }
  return {pose: 'P33', view: 'right', fig: {floorSit: 1, farArmUnder: true, rArm, lArm, rise: o.rise, nod: o.nod, head: o.head},
    arms: {r: rArm.via ? check2(pl.def, F, sr, rArm.via, rArm.to) : undefined, l: lArm.via ? check2(pl.def, F, sl, lArm.via, lArm.to) : undefined},
    marks: {rHand: rArm.to, lHand: lArm.to}};
};

/**
 * P34 profile kneel holding the phone out (C06-S06-SH08, LF56-06 approved staging): kneeling, view right, head turned to the lens,
 * the near (RIGHT) hand holds the phone forward with its screen to the lens (`screen` paints its face: default the no-signal look),
 * the far (LEFT) hand rests on the thigh. Painted untinted right after the figure, as the look frame did.
 * Hand lines: JO RIGHT hand, three finger pads under the phone's lower edge, shows palm side; LEFT hand, rig mitten on the thigh.
 */
export const kneelPhone56 = (pl: Place56, o: {screen?: (p: Painter, c: Pt, w: number, h: number) => void} = {}): Posed56 => {
  const F = frameOf(pl)!, u = F.u, body: Body = {kneel: 1};
  const sr = shoulderPic(pl, F, 'right', body, 'r');
  const fr = fit2(pl.def, F, sr, [sr[0] + 0.12 * u, sr[1] + 0.26 * u], [sr[0] + 0.4 * u, sr[1] + 0.14 * u]), hand = fr.to, rVia = fr.via;
  const fl = fit2(pl.def, F, sr, [sr[0] - 0.02 * u, sr[1] + 0.26 * u], [sr[0] + 0.12 * u, sr[1] + 0.5 * u]), lTo = fl.to, lVia = fl.via;
  const mx = hand[0] + 0.05 * u, my = hand[1] - 0.07 * u;
  const skin = pl.def.head.skin;
  return {pose: 'P34', view: 'right', fig: {kneel: 1, head: 'front', rArm: {to: hand, via: rVia, exact: true}, lArm: {to: lTo, via: lVia, exact: true}},
    held: (_q, p) => {
      const box = (w: number, h: number): Pt[] => [[mx - w * u, my - h * u], [mx + w * u, my - h * u], [mx + w * u, my + h * u], [mx - w * u, my + h * u]];
      washAt(p, 57950, '#e8f4ff', 80, circlePts(mx, my, 0.22 * u, 0.22 * u, 24), 0.1, 0.1);
      hardFill(p, 57960, '#1c1f24', box(0.062, 0.105)); hardFill(p, 57961, '#e8f4ff', box(0.05, 0.09));
      if (o.screen) o.screen(p, [mx, my], 0.1 * u, 0.18 * u);
      else {
        for (let i = 0; i < 4; i++) hardFill(p, 57962 + i, '#9aa4b0', [[mx - 0.033 * u + i * 0.019 * u, my + 0.012 * u], [mx - 0.021 * u + i * 0.019 * u, my + 0.012 * u], [mx - 0.021 * u + i * 0.019 * u, my - 0.008 * u - i * 0.011 * u], [mx - 0.033 * u + i * 0.019 * u, my - 0.008 * u - i * 0.011 * u]]);
        inkLine(p, 57968, [[mx - 0.036 * u, my - 0.045 * u], [mx + 0.036 * u, my + 0.024 * u]], {closed: false, weight: 5, color: '#d8382c', curve: 0, still: true});
      }
      for (let i = 0; i < 3; i++) { const f = circlePts(mx - 0.03 * u + i * 0.028 * u, my + 0.095 * u, 0.014 * u, 0.026 * u, 12); hardFill(p, 57970 + i, skin, f); inkLine(p, 57980 + i, f, {weight: 1.5, color: HAND_INK, curve: 0.2, still: true}); }
    },
    arms: {r: check2(pl.def, F, sr, rVia, hand), l: check2(pl.def, F, sr, lVia, lTo)}, marks: {phone: [mx, my], phoneSize: [0.124 * u, 0.21 * u]}};
};

/**
 * Back-view point (C03-S01-SH03, SET02-E over the shoulder; the board's "P05 back view"): JO seen from behind, the RIGHT arm (screen
 * right) rises from rest to point at `aim` (world: the one rectangular glow outside), elbow soft; LEFT arm at rest. `k` 0..1 the raise.
 * The kit P05 points with the LEFT arm (the sheet's `point_side`), so a RIGHT point from behind is this pose, not P05.
 * Hand line: JO RIGHT hand, pointing mitten seen from behind, shows back, finger toward `aim`.
 */
export const pointBack56 = (pl: Place56, o: {aim: V3; k?: number}): Posed56 => {
  const F = frameOf(pl)!, k = ease56(o.k ?? 1), body: Body = {}, fc: [number, number] = [pl.at[0] - pl.c.x, pl.at[2] - pl.c.z];
  const L = (v: V3) => local56(pl.at, fc, v);
  const est = shoulder3(pl, F, 'back', body, fc, 'r'), [l1, l2] = armBones(pl.def);
  const pointT = add3(est, mul3(norm3(sub3(o.aim, est)), (l1 + l2) * 0.95));
  const R = solve(pl, F, 'back', body, fc, 'r', lerp3(L(REST56('r')), pointT, k), dir56(fc, lerp3([0.3, 0, -1], [0.7, -0.6, -0.2], k)), k > 0.5 ? {noHand: true} : {})!;
  const ap = camPoint(pl.c, o.aim), ang = ap && k > 0.5 ? Math.atan2(ap[1] - R.arm.to[1], ap[0] - R.arm.to[0]) : Math.atan2(R.arm.to[1] - R.arm.via![1], R.arm.to[0] - R.arm.via![0]);
  return {pose: 'P01', view: 'back', fig: {rArm: R.arm},
    held: (q, _p, _a, uu) => { if (k > 0.5) paintPointHand56(q, 57090, R.arm.to, ang, uu * 1.05, mittenThumbSide('right', 'back'), pl.def.head.skin); },
    arms: {r: R.check}, marks: {rHand: R.arm.to, aim: camPoint(pl.c, o.aim) ?? [0, 0]}, world: {rWrist: R.wrist, rElbow: R.elbow}};
};

/** Fix R2 (B2-03/05, VD56-18): Jo whole on the floor disc seen from below (SET02-HL): the kit front card squared to the lens, P01, arms
 *  close to the sides, head tipped up (`nod` < 0: look up at the light or the whale) or down (> 0, at the swarm) via the kit head pitch,
 *  soles on the disc with a contact shadow. Logs `jo` like `figure56`. */
export const standBelow56 = (p: Painter, c: YCam, o: {tee: string; face: ExpressionId; look?: Pt; nod?: number; t: number; tint?: {to: string; u: number}},
  S: number, log: (x: object) => void = () => undefined): FigAnchors | null => {
  const nod = o.nod ?? 0;
  const a = paintFigureAt(p, c, jo(o.tee), {at: J_STAND, view: 'front', pose: 'P01', face: o.face, faceState: o.look ? {look: o.look} : undefined,
    t: o.t, seed: S, scale: 0.85, tint: o.tint, shadow: {color: '#05070c', op: 150}, fig: {headPitch: nod * 0.35, nod: [0, -nod * 0.08]}});
  if (a) log({jo: {top: r0(a.top), bottom: r0(a.bottom), h: r0(a.bottom - a.top), head: rp(a.head), face: r0(a.chin - a.headTop)}});
  return a;
};

/** Fix R2 (B2-04, VD56-20): Jo in profile facing screen right recoils from the mouth: torso leans back 10 deg (onto the rear foot), both
 *  forearms up at chest height, open mittens toward the glass, fingers up. `k` 0 (arms at rest) .. 1. The far arm is overlapped. */
export const recoil56 = (pl: Place56, o: {k: number}): Posed56 => {
  const g = camPoint(pl.c, pl.at)!, u = camUnit(pl.c, pl.at), k = ease56(o.k), lean = -0.175 * k, [l1, l2] = armBones(pl.def);
  const side = {...poseFor('P01', pl.def, g, u, 'right'), view: 'right' as const, lean};
  const arm = (s: 'r' | 'l', drop: number) => {
    const sh = shoulderPoint(pl.def, g, u, side, s);
    const via = lerpP([sh[0] + 0.01 * u, sh[1] + l1 * 0.97 * u], [sh[0] + 0.07 * u, sh[1] + (l1 * 0.95 + drop) * u], k);
    const to = lerpP([via[0] + 0.01 * u, via[1] + l2 * 0.97 * u], [via[0] + l2 * 0.78 * u, via[1] - l2 * 0.6 * u], k);
    return {to, via, noHand: k > 0.5, exact: true, ratio: [Math.hypot(via[0] - sh[0], via[1] - sh[1]) / (l1 * u), Math.hypot(to[0] - via[0], to[1] - via[1]) / (l2 * u)].map((v) => Math.round(v * 100) / 100)};
  };
  const r = arm('r', 0), l = arm('l', 0.02), thumb = mittenThumbSide('right', 'palm');
  return {pose: 'P01', view: 'right', fig: {lean, rArm: r, lArm: l},
    held: (q, _p, _a, uu) => { if (k > 0.5) { paintOpenHand56(q, 57130, l.to, -Math.PI / 2, uu * 0.95, thumb, pl.def.head.skin); paintOpenHand56(q, 57140, r.to, -Math.PI / 2, uu * 1.0, thumb, pl.def.head.skin); } },
    arms: {}, marks: {rHand: r.to, lHand: l.to}, world: {ratioR: r.ratio as unknown as V3, ratioL: l.ratio as unknown as V3}};
};

/** Fix R2 (B2-06, VD56-19): `pointBack56` plus the LEFT palm flat on the back glass at `palm` (world), catching the lean; back view,
 *  fingers up, thumb screen right. */
export const pointGlass56 = (pl: Place56, o: {aim: V3; palm: V3; k?: number}): Posed56 => {
  const base = pointBack56(pl, {aim: o.aim, k: o.k}), F = frameOf(pl)!, fc: [number, number] = [pl.at[0] - pl.c.x, pl.at[2] - pl.c.z];
  const wrist: V3 = [o.palm[0], o.palm[1] - 0.075, o.palm[2]];
  const R = solve(pl, F, 'back', {}, fc, 'l', wrist, dir56(fc, [-0.7, -0.7, -0.1]), {noHand: true})!;
  return {...base, fig: {...base.fig, lArm: R.arm},
    held: (q, p, an, uu) => { base.held?.(q, p, an, uu); paintOpenHand56(q, 57110, R.arm.to, -Math.PI / 2, uu * 1.0, mittenThumbSide('left', 'back'), pl.def.head.skin); },
    arms: {...base.arms, l: R.check}, marks: {...base.marks, lHand: R.arm.to}, world: {...base.world, lWrist: R.wrist, lElbow: R.elbow}};
};
