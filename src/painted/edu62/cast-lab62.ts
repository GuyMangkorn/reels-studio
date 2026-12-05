import {armBones, type Arm, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {type ExpressionId} from '../kit/expressions';
import {paintFigureAt} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {shoulderWorld, type ReachTarget3D} from '../kit/interact-3d';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {RESEARCHER, VOLUNTEER} from './cast62';
import {armTo, gaitAt, paintClimber, swingHand, type FootStep, type Gait} from './climb62';

// EDU-EP62-SHORT lab cast in motion (Boss W5.2 batch L, 5 Dec 2026; EDU-EP62-BOARD-R4 B03-SH01..SH03, SET-LAB Oᴸ). Episode code (kit frozen).
// VOLUNTEER (`man-crop + new: lab tee, harness and bike helmet`) walks along +x on the `climb62.ts` gait engine with flat footsteps: a step
// flagged `sled` is written in the sled frame (world x with the sled at 0) and rides the sled's current travel, so a planted foot on the
// gliding sled slides 0 m against it and a foot on the fixed platform stays on its spot. Arms are 3D two-bone arms from the world shoulder
// (`armTo`, the same lean as the card), swinging opposite the legs (`swingHand`) or reaching a world target (the fake handrail).
// The lurch (B03-SH03) is P39's side body fields (lean 0.55, nod -0.1) applied through `fig` on the gait legs, so the walk runs into it
// without a card switch. RESEARCHER (`woman-pixie + doctor`, LF62-11): clipboard in the RIGHT (near) hand, tally counter in the LEFT (far).

/** The volunteer and the researcher face +x (the walking direction): profile facing screen right from the +z lenses; RIGHT is the near side. */
export const FACE_X: [number, number] = [1, 0];

/** Sled travel along +x (m) at shot-local `local`: still before `start`, the speed ramps 0 -> `v` m/s over `ramp` frames, then holds `v`. */
export const sledAt = (local: number, start: number, v = 1.0, ramp = 12) => {
  const t = local - start;
  if (t <= 0) return 0;
  return t <= ramp ? ((v / 30) * t * t) / (2 * ramp) : (v / 30) * (ramp / 2 + (t - ramp));
};

export type LabStep = FootStep & {sled?: boolean};
/** Flat footsteps `[side, land frame, x, on the sled]` at walking line `z`, floor `y`; each lift starts `dbl`·P after the previous landing. */
export const flatSteps = (list: ['r' | 'l', number, number, boolean?][], P: number, z: number, y = 0.15, dbl = 0.18, clear = 0.09): LabStep[] =>
  list.map(([side, land, x, sled]) => ({side, lift: land - P + dbl * P, land, at: [x, y, z] as V3, clear, sled}));

/** The gait at `local` with the sled at `sled` m: sled steps are moved by the sled's travel before `gaitAt` reads them. */
export const labGait = (steps: LabStep[], start: {r: V3; l: V3}, local: number, sled: number): Gait => {
  const sh = (s: LabStep): FootStep => (s.sled ? {...s, at: [s.at[0] + sled, s.at[1], s.at[2]]} : s);
  // flex 0.012: with the climbs' 0.03-0.04 the planted knee bent 28-35 deg on the flat (a crouched walk, l3 sheet)
  return gaitAt(steps.map(sh), start, local, {def: VOLUNTEER, facing: FACE_X, flex: 0.012});
};

/** Arm swing target of the walk (opposite the legs: RIGHT arm forward when the LEFT foot is forward). */
export const walkArm = (g: Gait, side: 'r' | 'l', lean: number): ReachTarget3D =>
  swingHand(VOLUNTEER, g.at, FACE_X, side, side === 'r' ? -g.fwdR : g.fwdR, 0.15, lean);

const lerpV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** Blend two reach targets (wrist and pole) by `u`; the hand state is `b`'s from u >= `switchAt`. */
export const mixReach = (a: ReachTarget3D, b: ReachTarget3D, u: number, switchAt = 1): ReachTarget3D =>
  ({to: lerpV(a.to, b.to, u), pole: lerpV(a.pole ?? [0, -1, 0], b.pole ?? [0, -1, 0], u), hand: u >= switchAt ? b.hand : a.hand});

export type VolunteerOpts = {gait: Gait; global: number; lean: number; face: ExpressionId; reachR: ReachTarget3D; reachL: ReachTarget3D;
  nod?: number; look?: [number, number]};

/**
 * The volunteer through `c`: the harness strap from the ceiling trolley to the ring between his shoulder blades (painted before him, LF62-12),
 * the figure on 3D gait legs with `fig.lean` (P39 side field), the arms from `armTo` at the same lean, the harness webbing over the shirt,
 * then the trolley. Returns the anchors, the world shoulders' reach to each target and the trolley point.
 */
export const paintVolunteer = (p: Painter, c: YCam, o: VolunteerOpts) => {
  const g = o.gait, L = o.lean, hip = g.hip, at = g.at;
  // harness ring: 0.42 m up the leaning spine from the hip, 0.12 m behind it
  const ring: V3 = [hip[0] + 0.42 * Math.sin(L) - 0.12 * Math.cos(L), hip[1] + 0.42 * Math.cos(L) + 0.12 * Math.sin(L), hip[2]];
  const troll: V3 = [ring[0] - 0.05, 2.84, 0], tq = camPoint(c, troll), rq = camPoint(c, ring), tu = camUnit(c, troll);
  if (tq && rq) inkLine(p, 64752, [tq, rq], {closed: false, weight: 0.03 * tu, color: '#e05a2a', curve: 0});
  const rArm: Arm | undefined = armTo(c, VOLUNTEER, at, FACE_X, 'r', o.reachR, L), lArm: Arm | undefined = armTo(c, VOLUNTEER, at, FACE_X, 'l', o.reachL, L);
  const r = paintClimber(p, c, {gait: g, facing: FACE_X, global: o.global, def: VOLUNTEER, flipFlops: false, bag: false, pose: 'P01', face: o.face,
    forwardLean: 0, seed: 64700, faceState: o.look ? {look: o.look} : undefined, fig: {lean: L, nod: [0, o.nod ?? 0], rArm, lArm},
    held: (q, a, u) => {
      // harness (LF-LAB): shoulder strap down the chest to the waist belt, orange webbing
      const sh = a.rShoulder, hp: Pt = [a.feet[0] + (sh[0] - a.feet[0]) * 0.38, a.feet[1] - 0.93 * u];
      inkLine(q, 64750, [[sh[0] + 0.02 * u, sh[1] - 0.01 * u], [sh[0] + 0.05 * u, sh[1] + 0.2 * u], [hp[0] + 0.05 * u, hp[1]]], {closed: false, weight: 0.035 * u, color: '#e05a2a', curve: 0.4});
      inkLine(q, 64751, [[hp[0] - 0.12 * u, hp[1] + 0.01 * u], [hp[0] + 0.13 * u, hp[1]]], {closed: false, weight: 0.04 * u, color: '#e05a2a', curve: 0.2});
    }});
  if (tq) hardFill(p, 64760, '#5f676e', [[tq[0] - 0.12 * tu, tq[1] - 0.04 * tu], [tq[0] + 0.12 * tu, tq[1] - 0.04 * tu], [tq[0] + 0.1 * tu, tq[1] + 0.05 * tu], [tq[0] - 0.1 * tu, tq[1] + 0.05 * tu]]);
  return {anchors: r.anchors, feet: r.feet, swing: r.swing, rArm, lArm};
};

/** World shoulder-to-target distance against the arm (both bones), per side: > 1 means the target is out of reach (the IK clamps it). */
export const reachRatio = (def: CastDef, at: V3, side: 'r' | 'l', to: V3, lean = 0) => {
  const sh = shoulderWorld(def, at, FACE_X, side, {}, lean), [b1, b2] = armBones(def);
  return Math.round((Math.hypot(to[0] - sh[0], to[1] - sh[1], to[2] - sh[2]) / (b1 + b2)) * 100) / 100;
};

export type ResearcherOpts = {at: V3; global: number; face?: ExpressionId; look?: [number, number];
  /** RIGHT wrist (clipboard) and LEFT wrist (counter) world targets */ rTo: V3; lTo: V3;
  /** the LEFT fist shows its thumb up (P29 thumbs-up on the LEFT, B03-SH03) */ thumbUp?: boolean};

/** The researcher's RIGHT clipboard target: in front of her chest, near side. 0.98 m, not the board's 1.1: `woman-pixie`'s shoulder is at
 *  about 1.15 m, so at 1.1 the board (drawn 0.2 m up from the fist) covered her mouth (BL-06). */
export const clipTo = (at: V3): V3 => [at[0] + 0.24, 0.98, at[2] + 0.1];
/** The researcher's LEFT counter target at the waist: in front of her belly, far side. */
export const counterTo = (at: V3): V3 => [at[0] + 0.2, 0.86, at[2] - 0.06];

/**
 * The researcher through `c` (kit card, profile facing +x): RIGHT fist holding the clipboard (brown board, white sheet, no writing), LEFT fist
 * holding the grey tally counter (window turned away: no numbers), both arms 3D two-bone from the world shoulder (`armTo`). The far LEFT
 * forearm is repainted over the torso when the hand is in front of it (`overFore`).
 */
export const paintResearcher = (p: Painter, c: YCam, o: ResearcherOpts) => {
  const S = 64600, fist = (side: 'right' | 'left') => ({fist: mittenThumbSide(side, 'back')});
  const rArm = armTo(c, RESEARCHER, o.at, FACE_X, 'r', {to: o.rTo, hand: fist('right')});
  const lA = armTo(c, RESEARCHER, o.at, FACE_X, 'l', {to: o.lTo, hand: fist('left')});
  const lArm: Arm | undefined = lA && {...lA, overFore: true};
  const a = paintFigureAt(p, c, RESEARCHER, {at: o.at, facing: FACE_X, pose: 'P01', face: o.face ?? 'neutral', t: o.global / 30 + 0.9, seed: S,
    faceState: o.look ? {look: o.look} : undefined, fig: {rArm, lArm}, held: (q, an, u) => {
      // clipboard held up by the RIGHT fist (as the LF-LAB look frame)
      const h: Pt = an.rHand, cb: Pt[] = [[h[0] - 0.03 * u, h[1] - 0.2 * u], [h[0] + 0.06 * u, h[1] - 0.19 * u], [h[0] + 0.07 * u, h[1] + 0.07 * u], [h[0] - 0.02 * u, h[1] + 0.06 * u]];
      hardFill(q, S + 50, '#a87a48', cb);
      hardFill(q, S + 51, '#fbfbf7', [[cb[0][0] + 0.012 * u, cb[0][1] + 0.03 * u], [cb[1][0] - 0.008 * u, cb[1][1] + 0.03 * u], [cb[2][0] - 0.008 * u, cb[2][1] - 0.012 * u], [cb[3][0] + 0.012 * u, cb[3][1] - 0.012 * u]]);
      inkLine(q, S + 52, cb, {closed: true, weight: 1.4, color: '#4a3520', curve: 0.1});
      // tally counter in the LEFT fist (a grey disc showing its back; the window faces away)
      const cnt: Pt = an.lHand;
      hardFill(q, S + 53, '#c9cfd4', ell(cnt[0] + 0.012 * u, cnt[1] + 0.005 * u, 0.026 * u, 0.026 * u, 12));
      inkLine(q, S + 54, ell(cnt[0] + 0.012 * u, cnt[1] + 0.005 * u, 0.026 * u, 0.026 * u, 12), {closed: true, weight: 1.2, color: '#3a4046', curve: 0.4});
      if (o.thumbUp) {
        // the LEFT thumb up out of the fist (P29 on the LEFT): a skin lobe standing on the fist's top edge, toward the lens side of the fist
        const tp: Pt = [cnt[0] + 0.004 * u, cnt[1] - 0.05 * u], th = ell(tp[0], tp[1], 0.014 * u, 0.03 * u, 12);
        hardFill(q, S + 55, RESEARCHER.head.skin, th);
        inkLine(q, S + 56, th, {closed: true, weight: 1.3, color: '#5a3a2a', curve: 0.4});
      }
    }});
  return {anchors: a as FigAnchors | null, rArm, lArm};
};
