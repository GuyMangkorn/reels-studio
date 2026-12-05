import type {FigAnchors} from '../../kit/cast';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {paintClimber, swingHand} from '../../edu62/climb62';
import {JAE, lens, PAL63, PONG_OFFICE, paintBangle, paintHeadband, paintTrackStripes} from '../cast63';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {ReachTarget3D} from '../../kit/interact-3d';
import {handOnBack, JAE_TROT_B0302, PONG_BACK_B0302, walkAt, worldArm} from '../motion63';
import {paintStairs, paintStairsNear, railDrawnAt, STAIR_PAL, UPSTAND_H} from '../set-stairs';
import {camLine, rangeOf, talkOpen, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B03-SH02 "วันที่สาม เดินถอยหลังลงบันได" (Boss W5.2 H3, 5 Dec 2026; EDU-EP63-BOARD-R3 incl. C1, C5; shots/B03-SH02.md).
// CAM-STAIRS-SIDE truck +x (1.20 -> 1.55, ease in-out over the shot). Pong (office) backs down tread 3 -> 6 facing up the flight (-x), LEFT fist
// on the rail, RIGHT hand on his lower back (`PONG_BACK_B0302`, one step per 21 f); Jae Muay trots down from the top landing edge on frame 0 to
// tread 8 at 10 f a step (`JAE_TROT_B0302`, C1), phone at her ear (P20, RIGHT, near), passing behind him (z -0.20 behind his +0.25). The 0.45 m
// upstand (`paintStairsNear`) hides his feet; her shoe tops show over it at the end (approved look; fallback z -0.05, not taken).

const N = rangeOf('B03-SH02').n, G0 = rangeOf('B03-SH02').start;
const CAM_A = lens(1.2, 1.3, 3.2, 0, -10, 1250, 700), CAM_B = lens(1.55, 1.3, 3.2, 0, -10, 1250, 700);
const r1 = (n: number) => Math.round(n);
const ft = (v: V3) => v.map((x) => Math.round(x * 1000) / 1000);
const fig = (a: FigAnchors | null) => a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin), lHand: a.lHand.map(r1), rHand: a.rHand.map(r1)};
const jaeHeld = (q: Painter, an: FigAnchors, u: number) => {
  paintTrackStripes(q, an, u, 'right', 64610); paintHeadband(q, an, u, PAL63.headPink, 'right', 64620); paintBangle(q, an.lHand, [0.3, 1], u, 64630); };
/** Upstand top (world) at horizontal x on the near face z +0.62 (nosing line + `UPSTAND_H`). */
const upTop = (x: number): V3 => [x, (x <= 0 ? 0 : x >= 2.97 ? -2.04 : -0.6869 * x) + UPSTAND_H, 0.62];

/** LEFT fist on the rail as drawn, 0.10 m up-flight of the pelvis: the wrist 0.04 m above the bar so the fist (0.1 m past the wrist, down the
 *  forearm) closes round it. K0 `railGrip` (the -0.63 slope + 0.035) left the fist about 30 px above the bar from this lens. */
const railFist = (pelvisX: number): ReachTarget3D => { const r = railDrawnAt(pelvisX - 0.1);
  return {to: [r[0], r[1] + 0.04, 0.56], pole: [0.1, -0.8, 0.5], hand: {fist: mittenThumbSide('left', 'back')}}; };

export const shot: ShotFn63 = (local) => {
  const c = camLine(CAM_A, CAM_B, local, 0, N - 1), G = G0 + local;
  return {paper: STAIR_PAL.paper, label: true, paint: (p) => {
    paintStairs(p, c);
    const gJ = walkAt(JAE_TROT_B0302, local, JAE), gP = walkAt(PONG_BACK_B0302, local, PONG_OFFICE, 0.07);
    // Jae Muay first (behind him): bouncy trot, the free LEFT arm swinging a little wider than her gym walk (1.3 x the stride phase)
    const j = paintClimber(p, c, {gait: gJ, facing: [1, 0], global: G, def: JAE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P20', face: 'happy',
      faceState: {open: talkOpen(local, [[0, N]], 0.35, 0.1)}, reachL: swingHand(JAE, gJ.at, [1, 0], 'l', Math.max(-1, Math.min(1, 1.3 * gJ.fwdR)), 0.2), seed: 64600, held: jaeHeld});
    // Pong: both arms solved from the world shoulder of the leaning body (`worldArm`), one chain per frame; the back hand sits 0.15 m behind
    // the pelvis (K0's lean term put it 0.21 m back, a gap behind the jacket at 540 px)
    const lArm = worldArm(c, PONG_OFFICE, gP.at, [-1, 0], 'l', railFist(gP.at[0]), {}, 0.25);
    const rArm = worldArm(c, PONG_OFFICE, gP.at, [-1, 0], 'r', handOnBack(PONG_OFFICE, gP.at, [-1, 0], 'r'), {}, 0.25);
    const pr = paintClimber(p, c, {gait: gP, facing: [-1, 0], global: G, def: PONG_OFFICE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P01', face: 'ouch',
      forwardLean: 0.25, fig: {lArm, rArm}, seed: 64100});
    paintStairsNear(p, c);
    const jr = camPoint(c, j.feet.r), jl = camPoint(c, j.feet.l), pf = camPoint(c, pr.feet.r), pl = camPoint(c, pr.feet.l);
    const upJ = camPoint(c, upTop(Math.max(j.feet.r[0], j.feet.l[0]))), upP = camPoint(c, upTop(pr.feet.r[0]));
    return {cam: r1(c.x * 1000) / 1000, pong: fig(pr.anchors), jae: fig(j.anchors), headDx: pr.anchors && j.anchors ? r1(j.anchors.head[0] - pr.anchors.head[0]) : null,
      pongFeet: {r: ft(pr.feet.r), l: ft(pr.feet.l), sw: [pr.swing.r, pr.swing.l].map((s) => Math.round(s * 100) / 100)},
      jaeFeet: {r: ft(j.feet.r), l: ft(j.feet.l), sw: [j.swing.r, j.swing.l].map((s) => Math.round(s * 100) / 100)},
      jaeShoeY: [jr?.[1], jl?.[1]].map((v) => v && r1(v)), upTopAtJae: upJ && r1(upJ[1]), pongFootY: [pf?.[1], pl?.[1]].map((v) => v && r1(v)), upTopAtPong: upP && r1(upP[1]),
      rail: lArm && lArm.to.map(r1), railBar: camPoint(c, railDrawnAt(gP.at[0] - 0.1))?.map(r1)};
  }};
};
