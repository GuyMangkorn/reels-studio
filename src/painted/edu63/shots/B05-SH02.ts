import {armBones, shoulderPoint, type Arm} from '../../kit/cast';
import type {Pt} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {camPoint, camUnit} from '../../kit/ycam';
import {PONG_GYM} from '../cast63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import {ik2, jaeCycle, pointOwnLegs, pongBob} from '../motion63';
import {keysAt, seg, type Pic63, type ShotFn63} from '../shots63';
import {camMirror, fig, jaeArmRatio, jaeFront, JAE_AT, murmur, pongFront, PONG_AT, r1} from './B02-SH01';
import {voiceOpen} from './B02-SH02';

// EDU-EP63-SHORT B05-SH02 (Boss H2 GYM, 5 Dec 2026; EDU-EP63-BOARD-R3 shot file, K0-4 hy 610). [1414, 1578), 164 f. NARR L15
// "อาทิตย์ต่อมา…" (f1417-1443) + PONG L16 "ร้อยทีไม่ปวดเลย! กรดแลคติกกลัวผมแล้ว!" (f1453-1571). Exactly the B02-SH01 frame a week later
// (VD63-13: the same camera line, set and staging). Pong bobs (bottoms 8, 23, 38), bounces up from 38 and lands `new: point-own-legs` on
// "ไม่ปวด" (local 58); R4-01: two thigh slaps instead of the held point (see `slapK`/`slapArms`); chest out from "กรดแลคติก" (101), chin up on "กลัวผม" (118). Jae Muay still sinks deeper and slower, phone
// at her ear, mid-squat going down at the cut. Her mouth murmurs under the narrator only and stays shut while Pong speaks (speaker rule).

/** Pong's L16 mouth envelope from f1453 (scripts/mouth-envelope.mjs on the locked narration, `open`, 2 dp). */
const ENV_L16 = [0.69,0.81,0.91,0.97,0.96,0.92,0.91,0.9,0.87,0.81,0.69,0.59,0.62,0.73,0.84,0.83,0.79,0.75,0.75,0.78,0.82,0.81,0.6,0.33,0.34,0.58,0.88,0.93,0.89,0.69,0.39,0.12,0,0.2,0.44,0.7,0.81,0.9,0.97,0.92,0.79,0.71,0.73,0.83,0.86,0.88,0.89,0.93,0.95,0.96,0.95,0.92,0.76,0.45,0.16,0,0.01,0.01,0.01,0,0.13,0.4,0.71,0.86,0.82,0.62,0.53,0.55,0.77,0.9,0.93,0.7,0.37,0.09,0,0.3,0.63,0.94,0.84,0.6,0.29,0.1,0,0,0.14,0.37,0.66,0.82,0.88,0.92,0.96,0.99,0.96,0.9,0.88,0.86,0.82,0.77,0.74,0.8,0.86,0.9,0.89,0.89,0.92,0.94,0.94,0.9,0.88,0.87,0.9,0.92,0.94,0.95,0.94,0.88,0.79,0.57,0.3];
/** Jae Muay's slow cycle: bottom 40-60, up to standing by 110, rest, then going down again at the cut (0.6 at local 164). */
export const JAE_KEYS = [[0, 0.3], [40, 0.9], [60, 0.9], [110, 0], [125, 0], [164, 0.6]] as const;

/** R4-01 approach: hands on the hips (k 0) to the built `point-own-legs` end pose (k 1, open mittens on the thigh fronts) = the contact pose, reached at local 58. */
export const slapK = (local: number) => keysAt(local, [[46, 0], [58, 1]]);
/** R4-01 lift between the slaps: 0 on the thighs (contact 58 and 76), 1 at the peak (66), eased up 58-66 and down 66-76, then held at 0 to the cut. */
export const slapLift = (local: number) => (local < 58 || local >= 76 ? 0 : local < 66 ? seg(local, 58, 66) : 1 - seg(local, 66, 76));
/** Lift height in metres at the peak (hands rise off the thighs about 0.10 m, elbows stay out). */
const SLAP_H = 0.1;
/** Arms: the `point-own-legs` pose at k (contact pose at k 1), the wrists raised by `lift` x 0.10 m and 0.02 m outward, re-solved two-bone in px from the kit shoulder on `armBones`
 *  (the chain keeps its length on every frame; `ratio` = drawn length over bone). Mittens show the back (`mittenThumbSide(side, 'back')`). */
export const slapArms = (g: Pt, u: number, body: {crouch: number}, k: number, lift: number): {rArm: Arm; lArm: Arm; ratio: number} => {
  const base = pointOwnLegs(PONG_GYM, g, u, body, k), [bu, bf] = armBones(PONG_GYM);
  if (lift <= 0) return base;
  const one = (side: 'r' | 'l', a: Arm): {a: Arm; ratio: number} => {
    const sd = side === 'r' ? -1 : 1, sh = shoulderPoint(PONG_GYM, g, u, {view: 'front', crouch: body.crouch}, side);
    const s = ik2(sh, [a.to[0] + sd * 0.02 * u * lift, a.to[1] - SLAP_H * u * lift], bu * u, bf * u, sd > 0 ? -1 : 1);
    return {a: {...a, to: s.to, via: s.via, exact: true, open: mittenThumbSide(side === 'r' ? 'right' : 'left', 'back')}, ratio: s.ratio};
  };
  const r = one('r', base.rArm), l = one('l', base.lArm);
  return {rArm: r.a, lArm: l.a, ratio: Math.max(r.ratio, l.ratio)};
};

export const shot: ShotFn63 = (local: number): Pic63 => {
  const c = camMirror(local, 164), G = 1414 + local;
  const crouch = local < 38 ? pongBob(local) : keysAt(local, [[38, pongBob(38)], [46, 0]]), k = slapK(local), lift = slapLift(local);
  const pc = camPoint(c, PONG_AT)!, arms = slapArms(pc, camUnit(c, PONG_AT), {crouch}, k, lift);
  const lv = local - 39, talking = lv >= 0 && lv < ENV_L16.length, open = voiceOpen(ENV_L16, lv);
  const chest = seg(local, 101, 112), chin = seg(local, 118, 128);
  const cj = jaeCycle(local, JAE_KEYS);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const b = pongFront(p, c, PONG_AT, crouch, G, {rArm: arms.rArm, lArm: arms.lArm, pose: 'P01', face: local >= 58 ? 'smug' : 'happy', rise: 0.03 * chest, headPitch: -0.22 * chin,
      faceState: {eyes: 'dot', ...(talking && open > 0 ? {mouth: 'talk', open} : {})}});
    const j = jaeFront(p, c, JAE_AT, cj, G, {mouth: local < 39 ? 'talk' : 'flat', open: local < 39 ? murmur(local, 7) : 0, eyes: 'half'}, 'neutral');
    paintGymNear(p, c);
    return {pong: fig(b.a), jae: fig(j.a), k: Math.round(k * 100) / 100, lift: Math.round(lift * 100) / 100, armRatio: Math.round(arms.ratio * 100) / 100, crouchJ: Math.round(cj * 100) / 100,
      armL: jaeArmRatio(j), open: Math.round(open * 100) / 100, gP: r1(b.u)};
  }};
};
