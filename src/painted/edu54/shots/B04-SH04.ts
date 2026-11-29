import {MID_POLE, type MidHand} from '../../kit/mid-hands';
import {makePainter, type Painter} from '../../kit/painter';
import {figHands3D, paintMirrorSide, type Fig} from '../lift-world';
import {CAM, easeOut, HANDS, labelsAt, lens, mix, mixHand, mixV, mixYCam, nudge, PAPER, rangeOf, seg, talkOpen, TEE, TEE_D, TO_MIRROR, type ShotFn} from '../shots54';

// B04-SH04 (FX54-R3a, BOARD-R4, 118 f; ending r3i, user 29 Nov 2026): TEE "เฮ้ย! เลยชั้นแล้ว!". Smooths his hair on the crown to the Muzak
// (strokes local 2-10, 12-20, head bob 6-10, 16-20), freezes on the scratch (24-27 = the local 23 pose), eyes up-left to the indicator's
// `10` (28-32), jolts on "เฮ้ย!" (40-43: RIGHT `claw` in the hair, LEFT hand arcs out to the LEFT side of his head, 40-47), sags 72-80.
// r3i ending, no return to smug: BOTH hands stay on his head; eyes sink 80-85; IND `10` -> `11` at local 88 (the ding), eyes up to it
// 88-91; deflates 90-104 (shoulders and head drop, hands sag with them, eyes half and down, frown); holds, breathing, to 117. Snap push
// 40-45 then a drift to the R2 end lens. Hands are three.js (`figHands3D`). No watch tap (R2's callback is gone with the old L19).
const R = rangeOf('B04-SH04');
// FX54-R3a D-R3a-1 (coordinator): the push also moves cam x 0.12 -> 0.06 and adds +3 deg yaw (Tee about 100 px further left), so the
// raised LEFT elbow stays in the frame. Local 0-39 keeps CAM.MED0.
const PUSH = lens(0.06, 1.4, -0.97, 185, 6, 820, 874);
const END = lens(0.06, 1.4, -0.95, 186, 6, 820, 870);
// R1 G2b (kept): the hand ON the crown inside reach at this lens, and the loose hanging LEFT fist
const CROWN: MidHand = {...HANDS.crown, w: [-0.06, 0.5, 0.1]};
const CLAW: MidHand = {...CROWN, gesture: 'claw', w: [-0.06, 0.49, 0.1]};
const REST: MidHand = {...HANDS.hang, gesture: 'fist'};
// `new: head-clamp` (kit MID_ACTIONS['hands-on-head'] LEFT hand moved to the upper LEFT side of the head): palm on the outside of the head
// in the hair, fingers up and in toward the crown (clear of the forehead and the eye), thumb edge toward the lens; elbow out to his LEFT
// and down. The elbow stays in the frame only with the re-framed push (PUSH / END above, D-R3a-1 closed).
const HEAD_L: MidHand = {gesture: 'relaxed', w: [0.14, 0.408, 0.0], f: [-0.38, 0.92, 0], b: [0.95, 0.15, 0.25], pole: [0.6, -1, -0.3]};
// the arc between hang and head (AN12, outside the face): up in front of his LEFT chest, then beside the jaw outside the face edge
const OUT_L: MidHand = {gesture: 'relaxed', w: [0.02, -0.2, 0.2], f: [0, 0.97, 0.2], b: [0.9, -0.1, 0.4], pole: [0.4, -0.6, -0.7]};
const SIDE_L: MidHand = {gesture: 'relaxed', w: [0.16, 0.18, 0.06], f: [-0.2, 0.97, 0.1], b: [0.9, 0.2, 0.4], pole: [0, -0.4, -1]};
// `mixHand` (shots54) drops `pole`, so the elbow pole is eased here
const mixP = (a: MidHand, b: MidHand, u: number): MidHand => ({...mixHand(a, b, u), pole: mixV(a.pole ?? MID_POLE, b.pole ?? MID_POLE, u)});
const arcL = (u: number): MidHand => (u <= 0 ? REST : u < 0.35 ? {...mixP(REST, OUT_L, u / 0.35), gesture: u > 0.05 ? 'relaxed' : 'fist'} : u < 0.7 ? mixP(OUT_L, SIDE_L, (u - 0.35) / 0.35) : mixP(SIDE_L, HEAD_L, (u - 0.7) / 0.3));
/** One smoothing stroke over [a, b]: 0.03 m back over the crown and forward again. */
const stroke = (f: number, a: number, b: number) => (f > a && f < b ? Math.sin(Math.PI * (f - a) / (b - a)) : 0);
/** The freeze also holds the ink boil: frames 24-27 paint with the boil step of local 23 (same options as `shots-index.tsx` and
 *  `src/videos/edu-ep54/chrome.tsx`: seedBase 54000, fade PAPER), so only the chrome grain can differ from local 23. */
const held = (p: Painter, f: number): Painter => (f >= 24 && f <= 27 ? makePainter(p.brush, {t: p.t, frame: p.frame - (f - 23), alpha: p.alpha, seedBase: 54000, fade: PAPER}) : p);
// L19 flaps local 40-80 (`talkOpen`): `shout` 40-53, then `talk` 54-79 over the `worried` brows and eyes (its `wavy` mouth ignores `open`).
// r3i: `sad` (worry brows, half eyes, frown) from 96, the swap under a blink.
const faceAt = (f: number): Fig['face'] => (f < 30 ? 'happy' : f < 33 ? 'neutral' : f < 54 ? 'surprised' : f < 96 ? 'worried' : 'sad');

export const shot: ShotFn = (f) => {
  const b = f >= 24 && f <= 27 ? 23 : f; // the freeze: every part holds the local 23 pose
  const st = stroke(b, 2, 10) + stroke(b, 12, 20);
  const bob = 0.04 * (stroke(b, 6, 10) + stroke(b, 16, 20));
  // r3i: the slump 90-104, then a slow breath (0.004 m) on the hold
  const slump = seg(b, 90, 104), breath = b > 104 ? 0.004 * Math.sin(Math.PI * (b - 104) / 13) : 0;
  const rise = b < 40 ? 0 : b < 44 ? mix(0, 0.02, seg(b, 40, 43, easeOut)) : b < 72 ? mix(0.02, 0.012, seg(b, 44, 48)) : b < 90 ? mix(0.012, -0.008, seg(b, 72, 80)) : mix(-0.008, -0.045, slump) + breath;
  const droop = 0.09 * slump; // head units, down; the hands follow it (0.015 m)
  const r = b >= 40 ? CLAW : CROWN;
  const l = b < 40 ? REST : arcL(seg(b, 40, 47));
  // eyes: up at the `10` 28-32, sink 80-85, up at the `11` 88-91, sink again 96-104
  const up = seg(b, 28, 32) * (1 - seg(b, 80, 85)) + seg(b, 88, 91) * (1 - seg(b, 96, 104));
  const down: [number, number] = [0, 0.5 * seg(b, 80, 85)];
  const blink = (b >= 95 && b < 97) || (b >= 111 && b < 113);
  const tee: Fig = {def: TEE, at: TEE_D, facing: TO_MIRROR, face: faceAt(b), seed: 54100, tee: {watch: true}, three: true,
    faceState: {look: [mix(down[0], -0.35, up), mix(down[1], -1, up)], open: talkOpen(b, [[40, 80]]), squint: blink ? 1 : 0.4 * slump, bags: 0.4 * slump, ...(b >= 33 && b < 40 ? {mouth: 'flat' as const} : b >= 40 && b < 54 ? {mouth: 'shout' as const} : b >= 54 && b < 80 ? {mouth: 'talk' as const} : b >= 93 ? {mouth: 'frown' as const} : {})}, fig: {rise, nod: [0, bob + droop]},
    mid: {r: nudge(r, [0, -0.01 * st + rise - 0.015 * slump, -0.03 * st]), l: nudge(l, [0, b >= 40 ? rise - 0.015 * slump : 0, 0])}};
  const c = b < 40 ? CAM.MED0 : b < 45 ? mixYCam(CAM.MED0, PUSH, seg(b, 40, 45, easeOut)) : mixYCam(PUSH, END, seg(b, 45, 117));
  return {paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintMirrorSide(held(p, f), c, {floor: f < 88 ? '10' : '11', doors: 0, tee}), hands3d: {cam: c, arms: figHands3D(c, tee)}};
};
