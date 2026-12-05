import {armBones, shoulderPoint, type Arm, type CastDef, type FigAnchors, type FigPose} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {FaceState} from '../../kit/head';
import type {Painter, Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {JAE, lens, PAL63, PONG_GYM, paintBangle, paintHeadband, paintTrackStripes} from '../cast63';
import {jaeCrouchB0201, pointOwnLegs, pongBob} from '../motion63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import {camLine, type Pic63, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B02-SH01 (Boss H2 GYM, 5 Dec 2026; EDU-EP63-BOARD-R3 shot file, K0 conflict pass K0-4: hy 610). [173, 271), 98 f.
// The home frame: the camera is the mirror. Pong (screen left) bobs fast and shallow, hands on hips, grinning at the lens; Jae Muay
// (screen right) sinks slow and deep to crouch 0.90 on "หกสิบ" (local 73), phone at her RIGHT ear, LEFT arm out for balance, murmuring.
// This file also holds the mirror-frame staging B05-SH02 (same frame a week later, VD63-13) and B05-SH03 (Jae close) import.

/** CAM-GYM-MIRROR: pos (0, 1.40, 3.40) -> (0, 1.40, 3.25), f 1500, hy 610 (K0-4), push eased over `n` frames. */
export const camMirror = (local: number, n = 98): YCam => camLine(lens(0, 1.4, 3.4, 0, 0, 1500, 610), lens(0, 1.4, 3.25, 0, 0, 1500, 610), local, 0, n - 1);
export const PONG_AT: V3 = [-0.45, 0, 0];
export const JAE_AT: V3 = [0.45, 0, 0];

export const r1 = (n: number) => Math.round(n);
export const fig = (a: FigAnchors | null) => a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin), rHand: a.rHand.map(r1), lHand: a.lHand.map(r1)};

/** Jae Muay's held layers: magenta track stripes, pink headband, bangle on the LEFT wrist. */
export const jaeHeld = (view: 'front' | 'left' | 'right', S: number) => (q: Painter, an: FigAnchors, u: number) => {
  paintTrackStripes(q, an, u, view, S + 10); paintHeadband(q, an, u, PAL63.headPink, view, S + 20); paintBangle(q, an.lHand, [0.3, view === 'front' ? -1 : 1], u, S + 30); };

/**
 * Front pose arms re-hung from the crouched shoulders. The kit's standing front poses (P09, P20 ...) give targets from the STANDING shoulder,
 * so under `crouch` the hands stayed at the standing height: P09 hands rose to the chest with the elbows up, the P20 phone hand stayed above
 * her head with the arm stretched (K0 sheets, AN04/AN05 faults found in H2 v1). Each arm keeps its pose offset from its own shoulder.
 */
export const hungArms = (id: 'P09' | 'P20' | 'P22', def: CastDef, g: Pt, u: number, crouch: number): {rArm?: Arm; lArm?: Arm} => {
  const pf = poseFor(id, def, g, u, 'front');
  const arm = (side: 'r' | 'l', a?: Arm): Arm | undefined => {
    if (!a) return a;
    const s0 = shoulderPoint(def, g, u, {view: 'front', crouch: 0}, side), s1 = shoulderPoint(def, g, u, {view: 'front', crouch}, side), dx = s1[0] - s0[0], dy = s1[1] - s0[1];
    return {...a, to: [a.to[0] + dx, a.to[1] + dy], ...(a.via ? {via: [a.via[0] + dx, a.via[1] + dy] as Pt} : {})};
  };
  return {rArm: arm('r', pf.rArm), lArm: arm('l', pf.lArm)};
};

/**
 * Pong front in the mirror frame. `point` 0..1 = `new: point-own-legs` (hands on hips at 0); `arms` overrides both arms (the flex).
 * Looks at the lens (the mirror): the smug glance aside is turned to [0, 0].
 */
export const pongFront = (p: Painter, c: YCam, at: V3, crouch: number, global: number,
  o: {point?: number; face?: string; faceState?: Partial<FaceState>; rArm?: Arm; lArm?: Arm; pose?: string; rise?: number; headPitch?: number} = {}) => {
  const g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'front' as const, crouch};
  const pt = o.point !== undefined ? pointOwnLegs(PONG_GYM, g, u, body, o.point) : undefined;
  const arms = pt ? {rArm: pt.rArm, lArm: pt.lArm} : o.rArm ? {rArm: o.rArm, lArm: o.lArm} : hungArms((o.pose ?? 'P09') as 'P09', PONG_GYM, g, u, crouch);
  const a = paintFigureAt(p, c, PONG_GYM, {at, view: 'front', pose: (pt ? 'P01' : o.pose ?? 'P09') as 'P09', face: (o.face ?? 'smug') as 'smug',
    faceState: {look: [0, 0], ...o.faceState}, t: global / 30 + 0.3, seed: 63500,
    fig: {crouch, ...arms, ...(o.rise ? {rise: o.rise} : {}), ...(o.headPitch !== undefined ? {headPitch: o.headPitch} : {})},
    held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'front', 63560, o.headPitch ?? 0)});
  return {a, ratio: pt?.ratio, u};
};

/**
 * Jae Muay front, P20 phone at the RIGHT ear, LEFT arm out to the side and a little forward at shoulder height for balance (H2 fix of
 * K0 AN14: the K0 arm toward the lens read as a hand at the chest; the wrist now sits `out` (0.27 m; 0.17 m in the B05-SH03 close, so the
 * hand stays in frame and the shorter arm reads as reaching toward the lens) out from the shoulder, 0.03 m below it,
 * elbow slightly down, the open mitten showing its back).
 */
export const jaeFront = (p: Painter, c: YCam, at: V3, crouch: number, global: number, face: Partial<FaceState> = {}, expr = 'happy', extra: Partial<FigPose> = {}, out = 0.27) => {
  const g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'front' as const, crouch}, sh = shoulderPoint(JAE, g, u, body, 'l');
  // R4-05: the arm reaches partly toward the lens and draws short (AN02), so the near hand carries a foreshortening cue. `handScale` is a shaped-arm
  // `light` option (these figures draw the plain arm), so the cue is the plain arm's own `toCam` 0.5: hand 1 + 0.3 * 0.5 = 1.15 x, the near end widens.
  const lArm: Arm = {to: [sh[0] + out * u, sh[1] + 0.03 * u], via: [sh[0] + out * 0.5 * u, sh[1] + 0.05 * u], exact: true, open: mittenThumbSide('left', 'back'), toCam: 0.5};
  const rArm = hungArms('P20', JAE, g, u, crouch).rArm!;
  const a = paintFigureAt(p, c, JAE, {at, view: 'front', pose: 'P20', face: expr as 'happy', faceState: face, t: global / 30 + 0.7, seed: 63600, fig: {crouch, rArm, lArm, ...extra}, held: jaeHeld('front', 63600)});
  return {a, sh, lArm, rArm, u};
};

/** AN04: drawn length of Jae Muay's LEFT balance arm over her bones (a front arm reaching partly toward the lens draws shorter than 1). */
export const jaeArmRatio = (j: ReturnType<typeof jaeFront>) => {
  const [bu, bf] = armBones(JAE), v = j.lArm.via!, t = j.lArm.to;
  return Math.round(((Math.hypot(v[0] - j.sh[0], v[1] - j.sh[1]) + Math.hypot(t[0] - v[0], t[1] - v[1])) / ((bu + bf) * j.u)) * 100) / 100;
};

/** Phone murmur on Jae Muay's mouth (no words heard: a small irregular flap, closed in short pauses). */
export const murmur = (local: number, seed = 0) => { const k = Math.floor((local + seed) / 4); const h = Math.sin(k * 12.9898 + seed) * 43758.5453; const v = h - Math.floor(h); return v < 0.25 ? 0 : 0.12 + 0.18 * v; };

export const shot: ShotFn63 = (local: number): Pic63 => {
  const c = camMirror(local), G = 173 + local, cj = jaeCrouchB0201(local), cp = pongBob(local);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const b = pongFront(p, c, PONG_AT, cp, G, {faceState: {eyes: 'dot'}});
    const j = jaeFront(p, c, JAE_AT, cj, G, {eyes: 'half', mouth: 'talk', open: murmur(local)});
    paintGymNear(p, c);
    return {pong: fig(b.a), jae: fig(j.a), crouchJ: Math.round(cj * 100) / 100, crouchP: Math.round(cp * 100) / 100,
      headGap: b.a && j.a ? r1(j.a.top - b.a.top) : null, armL: jaeArmRatio(j)};
  }};
};
