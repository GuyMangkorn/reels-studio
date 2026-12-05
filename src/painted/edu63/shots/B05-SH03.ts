import type {FaceState} from '../../kit/head';
import type {V3} from '../../kit/space';
import type {Pt} from '../../kit/painter';
import {lens} from '../cast63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import {jaeCycle} from '../motion63';
import {camLine, mix, seg, type Pic63, type ShotFn63} from '../shots63';
import {fig, jaeFront, JAE_AT, pongFront, PONG_AT} from './B02-SH01';
import {JAE_KEYS} from './B05-SH02';

// EDU-EP63-SHORT B05-SH03 (Boss H2 GYM, 5 Dec 2026; EDU-EP63-BOARD-R3 shot file, K0-3 hy 520). [1578, 1636), 58 f, the last shot.
// NARR L17 "ซึ่ง… ก็ยังไม่ใช่กรดแลคติกอยู่ดี" (f1581-1635). Close on Jae Muay at the bottom of her squat (crouch 0.90 held), phone at her
// RIGHT ear, LEFT arm out; Pong's pointing arm and hip at the left edge. Still on "ซึ่ง…"; on "ก็ยัง" (local 11) her eyes roll: they
// sweep aside and up under lowering lids and stay rolled up from local 32 to the last frame (57). Cut on "อยู่ดี", no hold.

/** CAM-GYM-MIRROR-JAE: pos (0.35, 1.05, 1.75) -> (0.37, 1.05, 1.70) (R4-02: x +0.15, was 0.20 -> 0.22), f 1500, hy 520 (K0-3), 3 % push over the shot. */
/** BOARD-R4a: Pong stands at x -0.60 here (was -0.45) so no hair, face or arm shows at the left edge; the camera stays (Jae's framing unchanged). */
const PONG_AT_B0503: V3 = [-0.6, 0, 0];
const cam = (local: number) => camLine(lens(0.35, 1.05, 1.75, 0, 0, 1500, 520), lens(0.37, 1.05, 1.7, 0, 0, 1500, 520), local, 0, 57);

/** R4-03: the crouch continues from B05-SH02's last frame (`jaeCycle` at SH02 local 163: value and slope per frame), a cubic Hermite ease to 0.90 with zero slope at local 10, held. */
const V0 = jaeCycle(163, JAE_KEYS), M0 = (V0 - jaeCycle(162, JAE_KEYS)) * 10;
export const jaeCrouchB0503 = (local: number) => {
  const t = Math.min(1, Math.max(0, local / 10)), t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * V0 + (t3 - 2 * t2 + t) * M0 + (-2 * t3 + 3 * t2) * 0.9;
};

/**
 * Eye-roll (H2 fix of K0 "reads as looks up"): an eye-roll differs from looking up in three cues, all kept here: (1) the pupils travel on
 * an arc, out to the side first and then up (not straight up); (2) the iris goes past the top of the eye (look y -2.6: the kit's `look` eye
 * moves the iris 0.04 head units per unit and clamps it between the lids, so the top of the iris is cut off by the upper lid with white
 * showing below it, the eye-roll picture; H2 v2 at look y -1 moved it only 0.04 and read as eyes ahead) under a lid lowered by squint 0.25,
 * a bored lid, never shut (K0 v1: `half` lids under her glasses read as shut); (3) the head does not lift: it tips a little down and
 * aside (`nod`, `headCock`) against the eyes, mouth flat and pulled aside (`smirk`-side flat), brow flat. Held from `b`.
 */
export const eyeRollFace = (local: number, a = 11, b = 32): {face: Partial<FaceState>; nod: Pt; cock: number} => {
  const u = seg(local, a, b);
  if (u <= 0) return {face: {look: [0.1, 0.2], eyes: 'dot', mouth: 'flat', brow: 'flat'}, nod: [0, 0], cock: 0};
  const side = Math.sin(Math.PI * Math.min(1, u * 1.25));
  return {face: {look: [mix(0.1, 0.5, u) + 1.1 * side, mix(0.2, -2.6, u)], eyes: 'dot', squint: 0.25 * u, mouth: 'flat', brow: 'flat'},
    nod: [0, 0.05 * u], cock: -0.07 * u};
};

export const shot: ShotFn63 = (local: number): Pic63 => {
  const c = cam(local), G = 1578 + local, er = eyeRollFace(local);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    // Pong keeps B05-SH02's held end pose (open mittens on the thighs, chest out, chin up); his hand and head are out of frame (R4-02)
    const b = pongFront(p, c, PONG_AT_B0503, 0, G, {point: 1, face: 'smug', rise: 0.03, headPitch: -0.22, faceState: {eyes: 'dot'}});
    const cj = jaeCrouchB0503(local), j = jaeFront(p, c, JAE_AT, cj, G, er.face, 'neutral', {nod: er.nod, headCock: er.cock}, 0.17);
    paintGymNear(p, c);
    return {jae: fig(j.a), pong: fig(b.a), crouchJ: Math.round(cj * 1000) / 1000, look: er.face.look?.map((v) => Math.round(v * 100) / 100), squint: Math.round((er.face.squint ?? 0) * 100) / 100};
  }};
};
