import {armBones, bodyFrame, shoulderPoint, type Arm} from '../../kit/cast';
import {hipAnchor, paintFigureAt} from '../../kit/figure-at';
import {type Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {BUBBLE, frayNB0403, paintBubble, thighMid} from '../bubble63';
import {JAE, lens, PAL63, PONG_GYM, paintBangle, paintHeadband, paintTrackStripes} from '../cast63';
import {ik2, jaeCycle} from '../motion63';
import {GYM_PAL, paintGym} from '../set-gym';
import type {GradedPic63} from '../grade63';
import {keysAt, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B04-SH03 [971, 1070), 99 f (Boss H4, 5 Dec 2026; EDU-EP63-BOARD-R3): day one, replay grade, side view, held camera
// CAM-GYM-SIDE-PONG (-2.20, 0.95, 0.10), yaw 90, f 1300, hy 620. Pong `right` (faces +z = screen right) at (-0.45, 0, 0), P09 hands on
// hips, `neutral`: stands to local 25, lowers squat 0 -> 0.45 to the comma (55), holds 55-61, rises 61-85 (0.8 s), stands. The magnifier
// bubble (`bubble63.ts`, VD63-11) rides 0.10 m above his near (RIGHT) thigh midpoint every frame; inside, SET-THIGH's hero bundle with five
// threads loose (B04-SH02's end) and one more popping at each fray on the lowering (local 30, 38, 46, 53; `frayNB0403`), none on the rise.
// Jae Muay behind at (0.45, 0, 0), `right`, slow squat cycle (`jaeCycle`: down 0-58, bottom 58-70, up 70-99), phone at the ear (P20).
// Grade: `replay` (grade63.tsx, batch H1): Jae Muay desaturated with the whole replay; the bubble stays at full colour (BRIEF-R1, logged `keep`).

const CAM = lens(-2.2, 0.95, 0.1, 90, 0, 1300, 620);
const r1 = (n: number) => Math.round(n);
/** Pong's squat track (shot-local): lower 25 -> 55, hold to 61, rise to 85. */
export const squatB0403 = (local: number) => keysAt(local, [[25, 0], [55, 0.45], [61, 0.45], [85, 0]]);

export const shot: ShotFn63 = (local): GradedPic63 => {
  const c = CAM, G = 971 + local, sq = squatB0403(local), sqJ = jaeCycle(local);
  // bubble centre (before paint, the grade's keep circle needs it): 0.10 m above the near thigh midpoint (hip anchor -> knee solved on the leg's
  // two equal bones, ankle 0.038 m up)
  const at: V3 = [-0.45, 0, 0], g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'right' as const, squat: sq || undefined};
  const hip = hipAnchor(PONG_GYM, g, u, body), legLen = (bodyFrame(PONG_GYM, {view: 'right'}).hip0 - 0.038) * u;
  const mid = thighMid(hip, [g[0], g[1] - 0.038 * u], legLen, 1), cen: Pt = [mid[0], mid[1] - 0.1 * u], fn = frayNB0403(local);
  // R4-09: keep circle = the rim ink's outer edge minus 1 px. The rim stroke (`outer` ring, weight `rim`) is centred on r + rim/2, so its outer edge is r + rim.
  const keepR = BUBBLE.r + BUBBLE.rim - 1;
  return {paper: GYM_PAL.paper, label: true, grade: 'replay', gradeKeep: [{kind: 'circle', cx: cen[0], cy: cen[1], r: keepR}], paint: (p) => {
    paintGym(p, c);
    const jb = {view: 'right' as const, squat: sqJ || undefined, bend: 0.33 * sqJ};
    // "squats slowly in the background, desaturated (CL05 continues)": tinted toward the wall grey so her squatting legs, mostly behind his,
    // do not read as Pong's own far leg (H4 sheet h4v3: the untinted black knee read as Pong lifting a knee)
    const j = paintFigureAt(p, c, JAE, {at: [0.45, 0, 0], view: 'right', pose: 'P20', face: 'neutral', t: G / 30 + 0.7, seed: 63600, fig: jb, tint: {to: '#c3c6cc', u: 0.5},
      held: (q, an, u) => { paintTrackStripes(q, an, u, 'right', 63610); paintHeadband(q, an, u, PAL63.headPink, 'right', 63620); paintBangle(q, an.lHand, [0.3, 1], u, 63630); }});
    // hands stay on the hips through the squat (H4 fix: the kit's P09 side targets are fixed to the ground point, so at squat 0.45 the fists
    // sat at the ribs): the standing P09 hand offsets ride on the hip anchor, arms solved two-bone from the dropped shoulders, elbows back
    const hip0 = hipAnchor(PONG_GYM, g, u, {view: 'right'}), hipN = hipAnchor(PONG_GYM, g, u, body), P9 = poseFor('P09', PONG_GYM, g, u, 'right'), [bu, bf] = armBones(PONG_GYM);
    const onHip = (side: 'r' | 'l') => { const a0 = (side === 'r' ? P9.rArm : P9.lArm) as Arm, sh = shoulderPoint(PONG_GYM, g, u, body, side);
      const s2 = ik2(sh, [a0.to[0] + hipN[0] - hip0[0], a0.to[1] + hipN[1] - hip0[1]], bu * u, bf * u, 1); return {arm: {...a0, to: s2.to, via: s2.via, exact: true} as Arm, ratio: s2.ratio}; };
    const rA = onHip('r'), lA = onHip('l');
    const a = paintFigureAt(p, c, PONG_GYM, {at, view: 'right', pose: 'P09', face: 'neutral', t: G / 30 + 0.3, seed: 63500, fig: {...body, rArm: rA.arm, lArm: lA.arm},
      held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'right', 63560)});
    paintBubble(p, cen, {frayN: fn});
    const rimBottom = cen[1] + BUBBLE.r + BUBBLE.rim / 2 + 2;
    return {pong: a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), rHand: a.rHand.map(r1), lHand: a.lHand.map(r1)},
      jae: j && {top: r1(j.top), bottom: r1(j.bottom), h: r1(j.bottom - j.top), head: j.head.map(r1)},
      squat: Math.round(sq * 100) / 100, hipY: r1(hip[1]), armRatio: Math.round(Math.max(rA.ratio, lA.ratio) * 100) / 100, rTo: rA.arm.to.map(r1), thighMid: mid.map(r1), bubble: cen.map(r1), rimBottom: r1(rimBottom), frayN: Math.round(fn * 100) / 100,
      keep: {c: cen.map(r1), r: r1(keepR)}};
  }};
};
