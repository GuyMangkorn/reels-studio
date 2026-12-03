import type {Arm, FigAnchors, FigPose} from '../kit/cast';
import type {CastDef} from '../kit/cast';
import {seatedGround} from '../kit/car-seat';
import {hardFill, inkLine, ell} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import type {FaceState} from '../kit/head';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {MC, MIKE, YAI} from './cast57';
import {rec} from './measure';
import {handGap, reachRatio} from './motions';
import {blinking} from '../kit/head';
import {MC_AT, SEAT_MIKE, SEAT_YAI, C} from './set';

// EDU-EP57 seated and standing figure helpers (Boss W3.1, 3 Dec 2026), from the EP44 pattern (`edu44/cast44.ts`): depth-sorted set items with
// world-point arms (`exact`, one solved chain per frame, hand-drawing section 8) and the figures' measured anchors.

export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];
/** The plates paint at a fixed clock, so a figure whose seed blinks at t = 0 would have its eyes shut on every frame (Mike, seed 5710): take the first calm clock value. */
const calm = (seed: number) => [0, 0.3, 0.7, 1.1, 1.5, 1.9, 2.3].find((t) => [0, 1, 2, 3, 4].every((d) => !blinking(t, seed + d))) ?? 1;
/** Hip joint just above the 0.45 stool seat (as EDU-EP44). */
const SEAT_Y = 0.47;
export const seated = (def: CastDef, seat: V3, lift = 0): V3 => seatedGround(def, [seat[0], SEAT_Y + lift, seat[2]], 'front');

export type ArmW = {to: V3; via?: V3; /** elbow side, -1 screen-left, +1 screen-right (kit `Arm.out`) */ out?: number; fist?: 1 | -1; open?: 1 | -1; noHand?: boolean};
const armPx = (c: YCam, a?: ArmW): Arm | undefined => a && {to: W(c, a.to), via: a.via && W(c, a.via), exact: true, out: a.out, fist: a.fist, open: a.open, noHand: a.noHand};

export type Actor = {
  face?: ExpressionId; faceState?: Partial<FaceState>; rArm?: ArmW; lArm?: ArmW;
  held?: (p: Painter, c: YCam, a: FigAnchors, u: number) => void;
  tint?: {to: string; u: number}; seed?: number; def?: CastDef; opts?: Partial<FigureAtOpts>; /** FigPose extras (lean toward screen right in rad, headPitch, headCock). */ fig?: Partial<FigPose>; /** Shift of the whole card in metres (shoulders shaking). */ off?: V3;
};

/** Paint one figure and record its measured anchors under `id` / `key` (lead px, head top, chin, shoulders, arm bone ratios). */
const draw = (p: Painter, c: YCam, def: CastDef, at: V3, a: Actor, o: {id: string; key: string; pose: 'P31' | 'P08'; seed: number}) => {
  const an = paintFigureAt(p, c, def, {at: a.off ? add(at, a.off) : at, view: 'front', pose: o.pose, face: a.face ?? 'neutral', faceState: a.faceState, t: calm(a.seed ?? o.seed), seed: a.seed ?? o.seed, tint: a.tint,
    fig: {rArm: armPx(c, a.rArm), lArm: armPx(c, a.lArm), ...(o.key === 'yai' ? {softNeck: true} : {}), ...a.fig}, held: (q, anc, u) => a.held?.(q, c, anc, u), ...a.opts});
  if (an) {
    const k = o.key, d = (x: Pt, y: Pt) => Math.hypot(x[0] - y[0], x[1] - y[1]);
    rec(o.id, {[`${k} lead px`]: Math.round(an.bottom - an.top), [`${k} head top y`]: Math.round(an.top), [`${k} chin y`]: Math.round(an.chin), [`${k} head x`]: Math.round(an.head[0]),
      [`${k} shoulder span px`]: Math.round(d(an.rShoulder, an.lShoulder))});
    for (const [s, arm] of [['r', a.rArm], ['l', a.lArm]] as const) if (arm && !arm.noHand) rec(o.id, {[`${k} ${s.toUpperCase()} arm x bone`]: +reachRatio(c, def, an, s, arm.to, at).toFixed(2), [`${k} ${s.toUpperCase()} wrist gap px`]: Math.round(handGap(c, an, s, arm.to))});
  }
  return an;
};

export const mikeItem = (id: string, a: Actor): Item => ({at: add(SEAT_MIKE, [0, 0, -0.04]), draw: (p, c) => { draw(p, c, a.def ?? MIKE, seated(a.def ?? MIKE, SEAT_MIKE), a, {id, key: 'mike', pose: 'P31', seed: 5710}); }});
export const yaiItem = (id: string, a: Actor): Item => ({at: add(SEAT_YAI, [0, 0, -0.04]), draw: (p, c) => { draw(p, c, YAI, seated(YAI, SEAT_YAI, 0.05), a, {id, key: 'yai', pose: 'P31', seed: 5720}); }});
export const mcItem = (id: string, a: Actor, at: V3 = MC_AT): Item => ({at, draw: (p, c) => { draw(p, c, MC, at, a, {id, key: 'mc', pose: 'P08', seed: 5730}); }});

/** Cordless handheld mic in the LEFT fist at `micAt`: dark handle, grey grille at the lip corner, no cord. */
export const paintMic = (p: Painter, c: YCam, micAt: V3) => {
  const m = W(c, micAt), g = W(c, add(micAt, [-0.05, 0.085, 0.02])), u = camUnit(c, micAt);
  inkLine(p, 5736, [m, g], {closed: false, weight: 0.03 * u / 2.2, color: '#1e1c1e'});
  hardFill(p, 5737, '#8a8e92', ell(g[0], g[1], 0.022 * u, 0.026 * u, 10));
  hardFill(p, 5738, '#c8cacc', ell(g[0] - 0.006 * u, g[1] - 0.008 * u, 0.008 * u, 0.008 * u, 8));
};
export {C};

/** PROBE: Mike standing in front of his stool (head top 1.95 m, the cooler's height), seat empty. */
export const mikeStandItem = (id: string, a: Actor): Item => ({at: add(SEAT_MIKE, [0, 0, -0.04]), draw: (p, c) => { draw(p, c, a.def ?? MIKE, SEAT_MIKE, a, {id, key: 'mike', pose: 'P08', seed: 5710}); }});
