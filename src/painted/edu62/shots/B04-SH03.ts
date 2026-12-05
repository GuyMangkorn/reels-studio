import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, paintAutoGait} from '../auto';
import {figLog, lens, MILD} from '../cast62';
import {armBones} from '../../kit/cast';
import {shoulderWorld, solveArmIK3D} from '../../kit/interact-3d';
import {armTo, gaitAt, levelPt, paintClimber, STOP62, swingHand, type FootStep} from '../climb62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeIO, mix, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH03 (Boss W5.2 batch A, 5 Dec 2026; EDU-EP62-BOARD-R4): AUTO "บันไดเลื่อน! โน้มตัว! ก้าวไว!", [945, 1041), 96 f.
// From the K0-SURGE-YANK proof (k0-proof.ts). CAM-FLIGHT-LOW (LF62-07) (-0.35, 0.70, 2.30) -> (-0.35, 0.75, 2.10), yaw 6, pitch 16 -> 18,
// f 1000, hy 800, ease in-out local 0-95. AUTO (layer, back view, tinted kit shoes K0-06): march-surge from flat step 2 (0.15, 0, -0.70),
// lifts local 3, 32, 58, 76, lands (K0-01) on incline step 1 at local 9 (x -> -0.15, the 0.30 m drift), step 3 at 38, step 5 at 64, step 6
// at 82; the trailing foot joins 1-7 f after; RIGHT hand brings the whistle to its mouth on each command (local 3-12, 32-41, 58-67), LEFT arm
// pumps. MILD back three-quarter on MILD-STEP1: RIGHT fist on the rail at z -0.35, LEFT arm at rest local 0-57 (K0-07: swingHand 'l', 0, 0);
// the yank (K0-04): head drops local 58-62 (kit back view: `nod` y > 0 lifts the head, so the drop is nod y 0.10 -> -0.35) (2 f settle to 64), RIGHT foot flat step 1 -> incline step 1 (lift 58, land 66), LEFT follows
// 66-74, both hands slide up the rail 58-70: RIGHT to beside her hip at z -1.00, LEFT across her body to (0.55, 1.12, -1.12) behind the torso.
// SIGN-RAIL on the LEFT handrail (words left of AUTO), SIGN-STAND words skipped (they fall in the caption band from this lens).
export const FRAMES = 96;
const G0 = 945;
const FACE_UP: [number, number] = [0, -1];
export const camAt = (l: number): YCam => camLine(lens(-0.35, 0.7, 2.3, 6, 16, 1000, 800), lens(-0.35, 0.75, 2.1, 6, 18, 1000, 800), l, 0, 95, easeIO);
/** AUTO's surge (K0-01): [lift, land, lead side, incline step]; one riser to step 1, two to steps 3 and 5, one to step 6. */
const SURGE = [[3, 9, 'r', 1], [32, 38, 'l', 3], [58, 64, 'r', 5], [76, 82, 'l', 6]] as const;
const surge: FootStep[] = SURGE.flatMap(([a, b, s, k], i) => {
  const o: 'r' | 'l' = s === 'r' ? 'l' : 'r', x = (q: 'r' | 'l') => -0.15 + (q === 'r' ? 0.1 : -0.1);
  const rise = k - (i === 0 ? 0 : SURGE[i - 1][3]); // risers climbed by this command
  return [{side: s, lift: a, land: b, at: levelPt(STOP62, k, x(s)), clear: 0.3 + 0.12 * rise, march: true},
    {side: o, lift: b + 1, land: b + 7, at: levelPt(STOP62, k, x(o)), clear: 0.24 + 0.1 * rise, march: true}];
});
const surgeStart = {r: [0.25, 0, -0.7] as V3, l: [0.05, 0, -0.7] as V3};
const yank: FootStep[] = [{side: 'r', lift: 58, land: 66, at: levelPt(STOP62, 1, 0.35), clear: 0.1}, {side: 'l', lift: 66, land: 74, at: levelPt(STOP62, 1, 0.15), clear: 0.1}];
const yankStart = {r: [0.35, 0, -0.2] as V3, l: [0.15, 0, -0.2] as V3};
const WHISTLE: [number, number][] = [[3, 12], [32, 41], [58, 67]];
/** Head drop of the yank (K0-04): 0 before local 58, full at 62, settling to 0.8 by 64. */
const dropAt = (l: number) => (l < 58 ? 0 : l < 62 ? seg(l, 58, 62) : mix(1, 0.8, seg(l, 62, 64)));

export const shot = (local: number): Pic62 => {
  const c = camAt(local), gA = gaitAt(surge, surgeStart, local, {facing: FACE_UP, flex: 0.05}), gM = gaitAt(yank, yankStart, local, {facing: FACE_UP, ramp: 4});
  const leanM = local < 58 ? 0.14 : local < 62 ? mix(0.14, 0.35, seg(local, 58, 62)) : mix(0.35, 0.3, seg(local, 62, 64));
  // K0-04: the hands shoot ahead along the rail first (both arms drawn straight by local 62), then the body steps up under them; arms
  // solved in 3D from the stepping shoulders (`armTo`, reach clamped to `armBones`), so a target beyond reach straightens the arm, never stretches it
  const zR = local < 62 ? mix(-0.35, -0.8, seg(local, 58, 62)) : mix(-0.8, -1.0, seg(local, 62, 70)), gripR = railGrip(zR, 1, 0.035);
  // K0-07: the LEFT arm hangs at rest (wrist at crotch height beside the hip, AN14) until the yank, then reaches across to the rail
  const rest = swingHand(MILD, gM.at, FACE_UP, 'l', 0, 0).to, join: V3 = [0.55, 1.12, -1.12], reachL: V3 = [0.5, 1.04, -0.8];
  const lTarget: V3 = local < 58 ? rest : local < 62 ? mixV(rest, reachL, seg(local, 58, 62)) : mixV(reachL, join, seg(local, 62, 70));
  const rArm = armTo(c, MILD, gM.at, FACE_UP, 'r', {to: gripR, hand: {fist: mittenThumbSide('right', 'back')}});
  const lArm = armTo(c, MILD, gM.at, FACE_UP, 'l', {to: lTarget, hand: local < 58 ? {open: mittenThumbSide('left', 'back')} : {fist: mittenThumbSide('left', 'back')}});
  /** 3D elbow angle (180 = straight) of the solved arm. */
  const elbow3 = (side: 'r' | 'l', to: V3) => { const sh = shoulderWorld(MILD, gM.at, FACE_UP, side, {}, 0), ik = solveArmIK3D(sh, to, [0, -1, 0.3], armBones(MILD));
    const a = ik.elbow.map((v, i) => sh[i] - v), b = ik.elbow.map((v, i) => ik.wrist[i] - v), dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return Math.round((Math.acos(dot / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI); };
  const mouth = WHISTLE.some(([a, b]) => local >= a && local < b);
  const frame = (p: Painter, auto: boolean) => {
    paintMall(p, {cam: c});
    if (auto) {
      const at = gA.at;
      paintAutoGait(p, c, {gait: gA, facing: FACE_UP, global: G0 + local, back: true, forwardLean: 0.4, pose: 'P01', face: 'happy', whistleAt: mouth ? 'mouth' : 'hand', seed: 62800,
        faceState: {open: talkOpen(local, WHISTLE) ?? 0.1},
        reachR: mouth ? {to: [at[0] + 0.02, at[1] + 1.36, at[2] - 0.14], pole: [0.45, -0.8, 0.1], hand: {fist: mittenThumbSide('right', 'back')}} : swingHand(MILD, at, FACE_UP, 'r', -gA.fwdR, 0.8, 0.4),
        reachL: swingHand(MILD, at, FACE_UP, 'l', gA.fwdR, 0.8, 0.4)});
    }
    return paintClimber(p, c, {gait: gM, facing: FACE_UP, global: G0 + local, back: true, forwardLean: leanM, pose: 'P01', face: 'scared',
      fig: {nod: [0.04, 0.1 - 0.45 * dropAt(local)], rArm,
        lArm: lArm && (local < 58 ? lArm : {...lArm, behind: 'all'})}});
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c, ['stand']), layer: autoLayer((p) => frame(p, true)),
    paint: (p) => {
      const M = frame(p, false), a = M.anchors, uu = camUnit(c, [gM.at[0], gM.at[1] + 1.1, gM.at[2]]);
      // elbow straightness toward the rail (K0-04): screen angle at the elbow (E = 2 x mid upper arm - shoulder), 180 = straight
      const elb = (s: number[], m: number[], h: number[]) => { const e = [2 * m[0] - s[0], 2 * m[1] - s[1]], a1 = Math.atan2(e[1] - s[1], e[0] - s[0]), a2 = Math.atan2(h[1] - e[1], h[0] - e[0]); return Math.round(180 - Math.abs(((a2 - a1 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) * 180 / Math.PI); };
      return {mild: figLog(a, uu), headY: a ? Math.round(a.head[1]) : null, neck: a ? Math.round((a.rShoulder[1] + a.lShoulder[1]) / 2 - a.head[1]) : null,
        elbow: a ? {r: elb(a.rShoulder, a.rUpper, a.rHand), l: elb(a.lShoulder, a.lUpper, a.lHand)} : null, elbow3: {r: elbow3('r', gripR), l: elbow3('l', lTarget)},
        autoFeetCm: {r: gA.r.map((v) => Math.round(v * 100)), l: gA.l.map((v) => Math.round(v * 100))}, autoGround: camPoint(c, gA.at)?.map(Math.round),
        mildFeetCm: {r: gM.r.map((v) => Math.round(v * 100)), l: gM.l.map((v) => Math.round(v * 100))}, leanM: Math.round(leanM * 100) / 100};
    }};
};
