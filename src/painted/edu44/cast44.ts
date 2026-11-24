import type {Arm, FigAnchors, FigPose} from '../kit/cast';
import {inkLine, hardFill, ell} from '../kit/draw';
import type {FaceState} from '../kit/head';
import {paintPineappleSlice, paintSaltSaucer} from '../kit/fair-props';
import type {FigureAtOpts} from '../kit/figure-at';
import type {ExpressionId} from '../kit/expressions';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {TongueVariant} from '../kit/tongue-out';
import type {YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {add, fig, heldSlice, LEK, MC, seated, W, YAI} from './looks';
import {rec} from './measure';
import {C, MC_AT, SEAT_LEK, SEAT_YAI, paintFairTent, type TentOpts} from './set';
import {syllableOpen} from './plate';

// EDU-EP44 W5.2 plate cast helpers (Boss, 2026-11-24): the three seated/standing figures as depth-sorted tent items with world-point arms
// (`exact`, one solved chain per frame: hand-drawing section 8), the held props drawn after the figure, and the speech/chew mouth.

export type ArmW = {to: V3; via?: V3; fist?: 1 | -1; open?: 1 | -1; noHand?: boolean};
const armPx = (c: YCam, a?: ArmW): Arm | undefined => a && {to: W(c, a.to), via: a.via && W(c, a.via), exact: true, fist: a.fist, open: a.open, noHand: a.noHand};

export type Actor = {
  face?: ExpressionId; faceState?: Partial<FaceState>; rArm?: ArmW; lArm?: ArmW; tongue?: TongueVariant;
  /** Props after the figure (world). */
  held?: (p: Painter, c: YCam, a: FigAnchors, u: number) => void;
  fig?: Partial<FigPose>; opts?: Partial<FigureAtOpts>; seed?: number;
  /** Depth-sort point override (e.g. a hand that closes over another figure's wrist); table cut override for the visible lead. */
  sort?: V3; cut?: V3;
};

/** Speech mouth for a line [from, to) in shot frames: the kit syllable envelope (k scales it). */
export const speak = (L: number, from: number, to: number, seed: number, k = 1) => (L < from || L >= to ? 0 : k * syllableOpen((L - from) / 30, seed));

const mk = (id: string, key: string, def: typeof LEK, at: V3, cut: V3 | undefined, base: Partial<FigureAtOpts>, a: Actor, seed: number): Item => ({
  at: a.sort ?? add(at, [0, 0, 0.01]),
  draw: (q, cc) => fig(q, cc, def, {at: base.at!, view: 'front', pose: 'P31', face: a.face ?? 'neutral', faceState: a.faceState, t: 0, seed, tint: {to: C.glow, u: 0.05}, ...base, ...a.opts,
    fig: {rArm: armPx(cc, a.rArm), lArm: armPx(cc, a.lArm), ...a.fig}}, id, key, {cut: a.cut ?? cut, tongue: a.tongue, held: (pp, an, u) => a.held?.(pp, cc, an, u)}),
});
export const lekItem = (id: string, a: Actor): Item => mk(id, 'lek', LEK, SEAT_LEK, [-0.6, 0.75, -0.75], {at: seated(LEK, SEAT_LEK)}, a, a.seed ?? 4410);
export const yaiItem = (id: string, a: Actor): Item => mk(id, 'yai', YAI, SEAT_YAI, [0.6, 0.75, -0.75], {at: seated(YAI, SEAT_YAI)}, a, a.seed ?? 4420);
export const mcItem = (id: string, at: V3, a: Actor): Item => mk(id, 'mc', MC, at, undefined, {at, pose: 'P08', tint: {to: C.sun, u: 0.05}}, a, a.seed ?? 4430);

/** MC's corded handheld mic in his LEFT fist at `micAt` (as LF-TENT v6): handle, grille at the lip corner, cord to the floor. */
export const paintMic = (p: Painter, c: YCam, micAt: V3, standAt: V3, u: number) => {
  const m = W(c, micAt), g = W(c, add(micAt, [-0.05, 0.085, 0.02]));
  inkLine(p, 4436, [m, g], {closed: false, weight: 0.03 * u / 2.2, color: '#1e1c1e'});
  hardFill(p, 4437, '#8a8e92', ell(g[0], g[1], 0.022 * u, 0.026 * u, 10));
  inkLine(p, 4438, [m, W(c, [standAt[0] + 0.15, 0.6, standAt[2] + 0.05]), W(c, [standAt[0] + 0.3, 0.0, standAt[2] - 0.2])], {closed: false, weight: 0.6, color: '#1e1c1e', curve: 0.6});
};
export const MC_MIC = (at: V3): V3 => [at[0] + 0.06, 1.33, at[2] + 0.2];
export {MC_AT};

/** A held slice (mitten rim grip) and the saucer, world centre. */
export const slice = (p: Painter, c: YCam, seed: number, at: V3, bitten = false) => {
  heldSlice(p, c, seed, at);
  if (bitten) { const q = W(c, add(at, [0.0, 0.05, 0.0])); hardFill(p, seed + 50, C.sky, ell(q[0], q[1], 9, 7, 10)); }
};
export const saucer = (p: Painter, c: YCam, seed: number, at: V3) => paintSaltSaucer(p, c, seed, at);
export const sliceFlat = (p: Painter, c: YCam, seed: number, at: V3) => paintPineappleSlice(p, c, seed, at, {stand: 'edge', lean: 25});

/** The tent with shot figures; `id` keys the measures. */
export const tent = (p: Painter, c: YCam, id: string, items: Item[], o: TentOpts = {}) => paintFairTent(p, c, {extra: items, ...o, rec: (kv) => rec(id, kv)});
export {SEAT_LEK, SEAT_YAI};
