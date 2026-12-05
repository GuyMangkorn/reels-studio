import type {FigAnchors} from '../../kit/cast';
import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {charBasis, solveArmIK3D, type ReachTarget3D} from '../../kit/interact-3d';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {lens, PONG_OFFICE} from '../cast63';
import {handOnBack, shoulderAt, worldArm} from '../motion63';
import {paintStairs, paintStairsNear, railDrawnAt, STAIR_PAL, treadAt} from '../set-stairs';
import {camLine, keysAt, rangeOf, seg, type ShotFn63} from '../shots63';
import {voiceOpen} from './B02-SH02';

// EDU-EP63-SHORT B03-SH03 PONG "โอ๊ย… กรดแลคติกตีกลับ!" (Boss W5.2 H3, 5 Dec 2026; EDU-EP63-BOARD-R3 incl. C5; shots/B03-SH03.md).
// CAM-STAIRS-UP: the lens floats up the flight at his eye level, looking down it (+x, yaw 90), push 6 % (x -0.25 -> -0.15, ease in-out).
// Pong `front` on tread 6 (1.485, -1.02, 0.25), crouch 0.15: LEFT fist on the near rail (screen right), RIGHT hand on his lower back (behind
// the torso) -> fist beside his head on "ตีกลับ!" (leaves the back local 49, up by 55, shakes to 71, back over 72-77), elbow out past the
// head silhouette (CP-P08). Face `ouch` (groan "โอ๊ย…" local 3-28) -> `angry` + talk, eyes up from local 49.

const N = rangeOf('B03-SH03').n, G0 = rangeOf('B03-SH03').start;
const CAM_A = lens(-0.25, 0.42, 0.25, 90, 0, 1500, 760), CAM_B = lens(-0.15, 0.42, 0.25, 90, 0, 1500, 760);
const AT: V3 = treadAt(6, 0.25), FACE: [number, number] = [-1, 0], CROUCH = 0.15;
/** Pong's L08 mouth envelope from f688 (local 3-70; scripts/mouth-envelope.mjs on the locked narration, `open`, 2 dp), R4-08. */
const ENV_L08 = [0.47,0.64,0.75,0.8,0.85,0.88,0.88,0.84,0.8,0.79,0.81,0.86,0.93,0.97,1,0.99,0.92,0.84,0.76,0.72,0.7,0.68,0.63,0.57,0.51,0.45,0.29,0.13,0,0.25,0.52,0.8,0.83,0.81,0.74,0.65,0.63,0.71,0.84,0.91,0.81,0.51,0.21,0.24,0.52,0.82,0.82,0.64,0.35,0.13,0.11,0.32,0.58,0.74,0.76,0.72,0.61,0.6,0.7,0.89,0.99,1,0.99,0.93,0.76,0.55,0.32,0.17];
/** Chin up on "ตีกลับ!" (R4-08): `headPitch` 0 -> -0.18 over 49-55, held to 71, back by 77; the irises go up with it (look y -1.8, the B05-SH03 clamp). */
const pitchK = (local: number) => keysAt(local, [[49, 0], [55, -0.18], [71, -0.18], [77, 0]]);
const lookY = (local: number) => keysAt(local, [[49, 0], [55, -1.8], [71, -1.8], [77, 0]]);
const r1 = (n: number) => Math.round(n);
const fig = (a: FigAnchors | null) => a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin), lHand: a.lHand.map(r1), rHand: a.rHand.map(r1)};
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const lerp = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

/** LEFT fist on the rail as drawn (`railDrawnAt`, z 0.60), 0.10 m up-flight of the pelvis. From this lens the K0 `railGrip` point (the look
 *  pass's -0.63 slope, z 0.56) sat about 40 px left of and 45 px above the rail bar; the wrist goes 0.08 m inside the bar (z 0.52, toward his
 *  body) at its height so the fist, which reaches about 0.1 m past the wrist along the forearm, closes over it (v2: wrist under it, fist below). */
const RAIL: ReachTarget3D = (() => { const r = railDrawnAt(AT[0] - 0.1); return {to: [r[0], r[1] - 0.01, 0.52], pole: [0.1, -0.8, 0.5], hand: {fist: mittenThumbSide('left', 'back')}}; })();
/** Near geometry starts here: nearer than about 1 m the rail and upstand at z +0.6 are right of the frame. */
const STAIRS_O = {x0: 0.45, endWall: true};
/** Fist raise: 0 on the back, 1 beside the head (ease in-out between keys). */
const raiseK = (local: number) => keysAt(local, [[49, 0], [55, 1], [71, 1], [77, 0]]);
/** RIGHT arm world target: hand on the lower back (k 0) -> fist beside the head (k 1) along an arc out to his right side (so the hand leaves
 *  the back sideways past the hip instead of through the body); the shake is a 0.035 m vertical tremor at 5 Hz while held (local 55-71). */
const rightTarget = (local: number): {t: ReachTarget3D; k: number} => {
  const k = raiseK(local), {fwd, right} = charBasis(FACE), sh = shoulderAt(PONG_OFFICE, AT, FACE, 'r');
  const back = handOnBack(PONG_OFFICE, AT, FACE, 'r', {drop: 0.47 * CROUCH * (PONG_OFFICE.height / 1.7)});
  const shake = local >= 55 && local <= 71 ? 0.035 * Math.sin((2 * Math.PI * (local - 55)) / 6) : 0;
  const up: V3 = add(add(add(sh, [0, 0.31 + shake, 0]), mul(right, 0.27)), mul(fwd, 0.06));
  const to = add(lerp(back.to, up, k), mul(right, 0.22 * Math.sin(Math.PI * k)));
  const pole = lerp(back.pole ?? [0, -1, 0], add(mul(right, 0.9), [0, -0.35, 0]), Math.min(1, k * 1.6));
  return {k, t: {to, pole, hand: k < 0.25 ? {open: mittenThumbSide('right', 'back')} : {fist: mittenThumbSide('right', 'back')}}};
};

export const shot: ShotFn63 = (local) => {
  const c = camLine(CAM_A, CAM_B, local, 0, N - 1), G = G0 + local, body = {crouch: CROUCH};
  const R = rightTarget(local);
  return {paper: STAIR_PAL.paper, label: true, paint: (p) => {
    paintStairs(p, c, undefined, STAIRS_O);
    const lArm = worldArm(c, PONG_OFFICE, AT, FACE, 'l', RAIL, body);
    const rA = worldArm(c, PONG_OFFICE, AT, FACE, 'r', R.t, body);
    // while the hand is on the back it is behind the torso (only the elbow and upper arm show past his side)
    const rArm = rA && (R.k < 0.25 ? {...rA, behind: 'all' as const} : rA);
    // R4-08: the mouth follows the voice envelope ENV_L08 (local 3-70) through `voiceOpen` (3 f syllable flutter), replacing the o / talk / shout
    // blocks; eyes: `ouch` shut to 28, then `angry` brows with a squint of about 0.5 to 49, open angry (iris up) from 49
    const lv = local - 3, talking = lv >= 0 && lv < ENV_L08.length, open = voiceOpen(ENV_L08, lv);
    const squint = local >= 28 ? 0.5 * (1 - seg(local, 49, 52)) : 0;
    const a = paintFigureAt(p, c, PONG_OFFICE, {at: AT, view: 'front', pose: 'P01', face: local >= 28 ? 'angry' : 'ouch', t: G / 30 + 0.3, seed: 64100,
      faceState: {...(talking && open > 0 ? {mouth: 'talk' as const, open} : {}), ...(local >= 28 ? {look: [0.1, lookY(local)] as [number, number], squint} : {})}, fig: {...body, lArm, rArm, headPitch: pitchK(local)}});
    paintStairsNear(p, c, undefined, STAIRS_O);
    const sh = shoulderAt(PONG_OFFICE, AT, FACE, 'r'), ik = solveArmIK3D(sh, R.t.to, R.t.pole ?? [0, -1, 0], armBones(PONG_OFFICE));
    const E = camPoint(c, ik.elbow), W = camPoint(c, ik.wrist);
    return {cam: r1(c.x * 1000) / 1000, open: Math.round(open * 100) / 100, pitch: Math.round(pitchK(local) * 100) / 100, k: Math.round(R.k * 100) / 100, pong: fig(a), rElbow: E?.map(r1), rWrist: W?.map(r1), rail: lArm?.to.map(r1), railBar: camPoint(c, railDrawnAt(AT[0] - 0.1))?.map(r1),
      boneR: Math.round(((Math.hypot(...ik.elbow.map((v, i) => v - sh[i]) as [number, number, number]) + Math.hypot(...ik.wrist.map((v, i) => v - ik.elbow[i]) as [number, number, number])) / (armBones(PONG_OFFICE)[0] + armBones(PONG_OFFICE)[1])) * 100) / 100};
  }};
};
