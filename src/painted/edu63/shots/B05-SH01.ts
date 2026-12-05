import type {FigAnchors} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {paintLegs3D} from '../../kit/interact-3d';
import {camPoint} from '../../kit/ycam';
import {paintClimber, swingHand} from '../../edu62/climb62';
import {JAE, lens, PAL63, PONG_OFFICE, paintBangle, paintHeadband, paintTrackStripes} from '../cast63';
import {handOnBack, JAE_STROLL_B0501, railGrip, walkAt, worldArm} from '../motion63';
import {paintStairs, paintStairsNear, STAIR_PAL, treadAt} from '../set-stairs';
import {bump, rangeOf, talkOpen, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B05-SH01 JAE "ครั้งแรกก็งี้แหละลูก… รอบหน้าปวดน้อยลงเยอะ" (Boss W5.2 H3, 5 Dec 2026; EDU-EP63-BOARD-R3 incl. C2 and the K0
// conflict pass K0-5; shots/B05-SH01.md). CAM-STAIRS-LOW follow camera: yaw -90 (looking up the flight), f 1900, hy 800 (R4-06: was 860; the offset stays 1.300), z 0; position = her
// gait ground point under the pelvis `walkAt(JAE_STROLL_B0501, local).at` + (1.85, 1.336), smoothed by a centred 18 f moving average (samples
// clamped to the shot), no ease. Jae Muay `front` strolls down at 18 f a step (tread 9 -> bottom landing at local 57 -> landing), phone at the
// chest (P10, RIGHT), LEFT arm swinging, talking. Pong `back` stays on tread 6: LEFT fist on the rail, RIGHT hand on his lower back, a leg
// tremor (kit `shiver` frequencies, legs only: crouch) and one knee dip on "รอบหน้า" (local 59-70), feet planted.

const N = rangeOf('B05-SH01').n, G0 = rangeOf('B05-SH01').start;
/** (1.85, 1.336) per K0-5, with y 1.300 as built (H3): with 1.336 her head averaged y 898 (847-961) and her chin reached y1192 in the caption
 *  band; 0.036 m lower centres the head on the sheet's y 860 (the gait ground point dips by the stride drop, which the knots did not have). */
const OFF: [number, number] = [1.85, 1.3], SMOOTH = 18;
const HIP_UP = 0.07;
const PONG_AT: V3 = treadAt(6, 0.25);
const r1 = (n: number) => Math.round(n);
const fig = (a: FigAnchors | null) => a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin), lHand: a.lHand.map(r1), rHand: a.rHand.map(r1)};
const jaeHeld = (q: Painter, an: FigAnchors, u: number) => {
  paintTrackStripes(q, an, u, 'front', 64610); paintHeadband(q, an, u, PAL63.headPink, 'front', 64620); paintBangle(q, an.lHand, [0.3, -1], u, 64630); };

/** Follow camera (K0-5): centred 18 f moving average of the gait ground point (local - 9 .. local + 8, each sample clamped to [0, N - 1]). */
export const camB0501 = (local: number) => {
  let x = 0, y = 0;
  for (let i = -SMOOTH / 2; i < SMOOTH / 2; i++) { const a = walkAt(JAE_STROLL_B0501, Math.min(N - 1, Math.max(0, local + i)), JAE).at; x += a[0]; y += a[1]; }
  return lens(x / SMOOTH + OFF[0], y / SMOOTH + OFF[1], 0, -90, 0, 1900, 800);
};
/** Pong's legs: the kit `shiver` tremor (6.25 and 9.4 Hz) as a small crouch change only, plus the knee dip on "รอบหน้า" (0 -> 0.09 -> 0). */
const pongCrouch = (G: number, local: number) => {
  const t = G / 30;
  return {tremor: 0.012 * Math.sin(2 * Math.PI * 6.25 * t) + 0.006 * Math.sin(2 * Math.PI * 9.375 * t + 1), dip: 0.09 * bump(local, 64, 6)};
};

export const shot: ShotFn63 = (local) => {
  const c = camB0501(local), G = G0 + local;
  return {paper: STAIR_PAL.paper, label: true, paint: (p) => {
    paintStairs(p, c);
    paintStairsNear(p, c);
    const {tremor, dip} = pongCrouch(G, local), body = {crouch: 0.15 + tremor + dip};
    const lA = worldArm(c, PONG_OFFICE, PONG_AT, [-1, 0], 'l', railGrip(PONG_AT[0]), body);
    const rA = worldArm(c, PONG_OFFICE, PONG_AT, [-1, 0], 'r', handOnBack(PONG_OFFICE, PONG_AT, [-1, 0], 'r', {drop: 0.47 * body.crouch * (PONG_OFFICE.height / 1.7)}), body);
    const b = paintFigureAt(p, c, PONG_OFFICE, {at: PONG_AT, view: 'back', pose: 'P01', face: 'ouch', t: G / 30, seed: 64100, pitchCue: false, fig: {...body, lArm: lA, rArm: rA}});
    const gJ = walkAt(JAE_STROLL_B0501, local, JAE);
    // R3 fix (user: "ดูเป้ายายมีก้อนกลม ๆ"): the kit paints a standing figure's 3D legs AFTER the torso, so the rounded thigh tops and the pelvis
    // mass sat on top of the jacket hem as lumps at the crotch. Here the legs are painted FIRST (hips raised HIP_UP m, so the tops hide under the
    // jacket) and the climber gets none (`legs: []`), so the hem overlaps them like the kit's seated order. Kit untouched (intake candidate).
    paintLegs3D(p, c, JAE, gJ.legs.map((l) => ({...l, hip: [l.hip[0], l.hip[1] + HIP_UP, l.hip[2]] as V3})), {seed: 64600});
    const j = paintClimber(p, c, {gait: {...gJ, legs: [] as unknown as typeof gJ.legs},  facing: [1, 0], global: G, def: JAE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P10', face: 'happy',
      faceState: {open: talkOpen(local, [[3, 125]], 0.35, 0.1), eyes: 'half'}, reachL: swingHand(JAE, gJ.at, [1, 0], 'l', gJ.fwdR, 0.15), seed: 64600, held: jaeHeld});
    const pf = camPoint(c, [PONG_AT[0] + 0.1, PONG_AT[1], PONG_AT[2]]);
    return {cam: [c.x, c.y].map((v) => Math.round(v * 1000) / 1000), at: gJ.at.map((v) => Math.round(v * 1000) / 1000), jae: fig(j.anchors), pong: fig(b),
      pongFoot: pf?.map(r1), crouch: Math.round(body.crouch * 1000) / 1000, jaeSwing: [j.swing.r, j.swing.l].map((s) => Math.round(s * 100) / 100)};
  }};
};
