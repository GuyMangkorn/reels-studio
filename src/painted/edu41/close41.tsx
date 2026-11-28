import type {CastDef, FigAnchors, FigPose} from '../kit/cast';
import {ell} from '../kit/draw';
import type {FaceState} from '../kit/head';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {elbowIK, LANDMARKS, specHand, forwardFor} from '../kit/hand-place';
import type {GestureId} from '../kit/hand-gestures';
import type {Hand3DArm} from '../kit/hand3d';
import type {HandMacro} from '../kit/hands';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camUnit, type YCam} from '../kit/ycam';
import {CUP_BIG, cupSpec, PAO_TONE, type CupSpec} from './cup41';
import {CupLayer} from './hand41';
import {anchorsOf, faceDecals, mitten, rec} from './looks';
import {cheekRim, PAO_BONE, paoShoulder, frameAt, sweatMore} from './pao41';
import {C, PAO, W, sunShadow} from './set';
import {frameOf} from './shot41';
import {washAt} from './wash';

// EDU-EP41 W5.2 close-shot layer (Boss, 27 Nov 2026): PAO front at close range with five-finger `Hands3D` hands (hand-drawing section 4,
// lens under 1.5 m) and the SP41-1 3D cup, as in LF-STOP. The painted arms end exactly on the 3D wrists (Arm.exact, section 8); the 3D
// layer is the plate's Overlay, recomputed per frame from the same functions the paint uses (Studio/render parity, no state).

export type Arm3D = {wrist: V3; elbow: V3};
type Sk = Parameters<typeof LANDMARKS.palm>[0];
/** The cup spec with its elbow re-solved from PAO's RIGHT shoulder at the bone length (AN04), bending toward `pole`. */
export const elbowFromShoulder = (P: ReturnType<typeof frameAt>['P'], s: CupSpec, pole: V3): CupSpec => ({...s, elbow: elbowIK(paoShoulder(P, 'r'), s.wrist, pole, PAO_BONE, PAO_BONE)});
/** A five-finger hand for PAO from a gesture, placed by a landmark on a world point; the elbow from the shoulder by two-bone IK. */
export const paoHand = (P: ReturnType<typeof frameAt>['P'], side: 'left' | 'right', gesture: GestureId, forward: V3, back: V3, put: {landmark: (sk: Sk) => V3; at: V3}, pole: V3, base: number): {hand: HandMacro; elbow: V3} => {
  const hand = specHand({gesture, side, forward, back, put, tone: PAO_TONE, base, size: 0.8});
  const sh = paoShoulder(P, side === 'right' ? 'r' : 'l');
  return {hand, elbow: elbowIK(sh, hand.wrist, pole, PAO_BONE, PAO_BONE)};
};
export {LANDMARKS, forwardFor};

export type CloseOpts = {at: V3; face: string; faceState?: Partial<FaceState>; seed: number; id: string; r?: Arm3D; l?: Arm3D | 'rest'; heavySweat?: boolean; headCock?: number; mouthY?: number; t?: number; fig?: Partial<FigPose>; def?: CastDef};
/** PAO front close: rest anchors first (two-pass), the arms to the 3D wrists, rim light, decals; LEFT 'rest' repaints the rig hand as the
 *  merged mitten with its thumb toward the midline (AN14). */
export const paoClose = (q: Painter, cc: YCam, o: CloseOpts): FigAnchors | null => {
  sunShadow(q, cc, o.seed + 80, o.at, 1.55);
  const base: FigureAtOpts = {at: o.at, view: 'front', pose: 'P01', face: o.face as FigureAtOpts['face'], faceState: o.faceState, t: o.t ?? 0, seed: o.seed, fig: {headCock: o.headCock ?? 0, ...o.fig}};
  const arm = (x?: Arm3D) => (x ? {to: W(cc, x.wrist), via: W(cc, x.elbow), exact: true, noHand: true} : undefined);
  const first = {...base, fig: {...base.fig, ...(o.r ? {rArm: arm(o.r)} : {}), ...(o.l && o.l !== 'rest' ? {lArm: arm(o.l)} : {})}};
  const a0 = anchorsOf(cc, PAO, first);
  if (!a0) return null;
  const lRest = !o.l || o.l === 'rest';
  const a = paintFigureAt(q, cc, o.def ?? PAO, lRest ? {...first, fig: {...first.fig, lArm: {to: a0.lHand, exact: true, noHand: true}}} : first);
  if (!a) return null;
  const hp = a.chin - a.headTop, u = camUnit(cc, [o.at[0], 1.2, o.at[2]]);
  washAt(q, o.seed + 85, '#c9d2d8', 0.22, ell(a.head[0] + hp * 0.15, a.chin + hp * 0.75, hp * 0.3, hp * 0.22, 16), 0.3, 0.4);
  cheekRim(q, o.seed + 90, a);
  faceDecals(q, a, {cheeks: (o.faceState?.suck ?? 0) > 0.3, sweat: true, seed: o.seed + 100, mouthY: o.mouthY});
  if (o.heavySweat) sweatMore(q, o.seed + 170, a);
  if (lRest) { const lw = a.lHand, le = a.lUpper; mitten(q, o.seed + 160, lw, [lw[0] - le[0], lw[1] - le[1]] as Pt, u, mittenThumbSide('left', 'back'), {merged: true}); }
  rec(o.id, {'pao head top y': Math.round(a.headTop), 'pao chin y': Math.round(a.chin), 'pao head px': Math.round(hp), 'pao head x': Math.round(a.head[0]), 'pao lead px': Math.round(Math.min(a.bottom, 1920) - Math.max(0, a.top))});
  void C;
  return a;
};
/** Arm ratio (max segment / bone) of a 3D arm against PAO's shoulder (AN04 measure). */
export const armRatio = (P: ReturnType<typeof frameAt>['P'], side: 'r' | 'l', x: Arm3D) => {
  const s = paoShoulder(P, side), d = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  return +(Math.max(d(s, x.elbow), d(x.elbow, x.wrist)) / PAO_BONE).toFixed(2);
};

/** One frame of a close shot's 3D layer. */
export type Close3D = {cam: YCam; s: CupSpec; hands?: Hand3DArm[]};
/** The plate Overlay of a close shot: the frame from the plate clock, the same `at(f)` the paint uses. */
export const closeOverlay = (shot: string, at: (f: number) => Close3D) => ({tl}: {tl: number}) => {
  const d = at(frameOf(shot, tl));
  return <CupLayer cam={d.cam} s={d.s} hands={d.hands} />;
};
/** The cup in PAO's RIGHT hand for a close: `cupSpec` with the episode defaults (grip at 0.3 h, hand 0.9). */
export const paoCup = (base: V3, axis: V3, lips: V3, back: V3, elbow: V3, level: number, face = -0.3, gripAt = 0.3, crushed = 0) =>
  cupSpec(CUP_BIG, base, axis, lips, {back, elbow, gripAt, handSize: 0.9, face, level, crushed});

/** The RIGHT-hand cup on PAO's frame (`frameAt`): base at P(fwd, right, y), axis up leaning `lean` toward the lens, straw to `lips` (world;
 *  absent = the straw straight up out of the lid), back of the hand to the lens and his right; elbow re-solved from the shoulder (AN04). */
export const cupOnFrame = (c: YCam, at: V3, o: {fwd: number; right: number; y: number; lean?: number; level: number; face?: number; lips?: V3; gripAt?: number; crushed?: number; surfTilt?: number; strawBend?: number; back?: V3; pole?: V3;
  /** W5.4 F-37: a world base point and axis instead of P(fwd, right, y) and the upright lean (the tipped drain); `surfY` the level slush. */
  baseW?: V3; axis?: V3; surfY?: number}): CupSpec => {
  const F = frameAt(c, at), fw: V3 = [F.fw[0], 0, F.fw[1]], sr: V3 = [F.sr[0], 0, F.sr[1]], comb = (a: V3, ka: number, b: V3, kb: number, y: number): V3 => [a[0] * ka + b[0] * kb, y, a[2] * ka + b[2] * kb];
  const base = o.baseW ?? F.P(o.fwd, o.right, o.y), axis = o.axis ?? comb(fw, o.lean ?? 0.06, sr, 0.02, 1);
  const lips = o.lips ?? [base[0] + axis[0] * 0.36, base[1] + axis[1] * 0.36, base[2] + axis[2] * 0.36]; // W5.4: along the axis (a tipped cup's straw no longer points up)
  const s = paoCup(base, axis, lips, o.back ?? comb(sr, -0.75, fw, 0.66, -0.05), [0, -0.1, 0], o.level, o.face ?? -0.3, o.gripAt ?? 0.3, o.crushed ?? 0);
  return {...elbowFromShoulder(F.P, s, o.pole ?? comb(sr, -1, fw, -0.3, -1)), surfTilt: o.surfTilt, strawBend: o.strawBend, surfY: o.surfY};
};
/** PAO's lips on frame P (face plane 0.06 m in front of the card, mouth 1.264 m; LF-STOP `PAO_LIPS`). */
export const lipsOf = (c: YCam, at: V3, dy = 0): V3 => frameAt(c, at).P(0.06, 0, 1.264 + dy);
