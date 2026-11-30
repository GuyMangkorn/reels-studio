import {type Arm, type FigAnchors} from '../../kit/cast';
import {type ExpressionId} from '../../kit/expressions';
import {paintFigureAt} from '../../kit/figure-at';
import {type Hand3DArm} from '../../kit/hand3d';
import {handFacing, type GestureId, type HandSide} from '../../kit/hand-gestures';
import {LANDMARKS, dist3, elbowIK, norm3, specHand, toneFromSkin} from '../../kit/hand-place';
import {armBones} from '../../kit/cast';
import {MID_HAND_SIZE} from '../../kit/mid-hands';
import type {Painter} from '../../kit/painter';
import {shoulderAnchors} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, mixYCam, type YCam} from '../../kit/ycam';
import {OPERATOR_HS, paintHeadset} from '../cast-operator55';
import {BRAIN_PAL_DARK, BRAIN_PAPER, BTN, BUTTON_TRAVEL, CAM_BUTTON_A, CAM_BUTTON_B, OP_CONSOLE, OP_SLAM, PANEL_OCCLUDER, fitPlate, paintBrainReverse, plateText, type BrainShotFn} from '../set-brain';

// B03-SH03 (Boss W5.2 batch B, EDU-EP55-BOARD-R2): [759, 822), 63 f; shot-local = global - 759. CAM-BUTTON front close from the monitor
// wall: push linear local 0-62, follow pan yaw 196 -> 180 eased local 10-32. OPERATOR_HS faces -z (front view to this lens):
//   local 0-3   LEFT hand rises into the point, 3-14 points at the lens with two jabs (5, 10), 14-24 comes down onto the console edge;
//   local 12-28 two steps from OP_CONSOLE to OP_SLAM (RIGHT foot lands 19, LEFT 27; the console hides the feet, the hips dip on each contact);
//   local 26-33 RIGHT arm rises (elbow up), 33-35 slams down, palm on the button top at 35, the cap depresses 0.02 m over 35-37 and stays;
//   the body leans toward the button (12 deg toward screen left) over 26-35; beacon sweep from 36 (1 turn / 24 f), gauge wobble from 36.
// Hands: five-finger three.js hands (`Hands3D`, camera about 1.1 m), the painted arms end at the wrists (`noHand`, `exact`).
// B06-SH03 reuses `opSlam` with its own clock (s = local + 30).
export const RANGE = {start: 759, end: 822} as const;
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const easeIO = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const seg = (s: number, a: number, b: number) => easeIO((s - a) / (b - a));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const mixV = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
const deg = (d: number) => (d * Math.PI) / 180;

const DEF = OPERATOR_HS, TONE = toneFromSkin(DEF.head.skin), [L1, L2] = armBones(DEF), SH = shoulderAnchors(DEF);
const HIP_Y = 0.8;

/** Pelvis ground point on the step clock `s` (B03-SH03 local): two steps OP_CONSOLE -> OP_SLAM over 12-28. */
export const bodyAt = (s: number): V3 => {
  const x = s < 20 ? mix(OP_CONSOLE[0], -0.2, seg(s, 12, 20)) : mix(-0.2, OP_SLAM[0], seg(s, 20, 28));
  return [x, 0, mix(OP_CONSOLE[2], OP_SLAM[2], seg(s, 12, 28))];
};
const bump = (s: number, c: number, w = 3) => Math.max(0, 1 - Math.abs(s - c) / w);
/** Lean toward the button (front view: negative = toward screen left, rad). */
export const leanAt = (s: number) => -deg(12) * seg(s, 26, 35) - 0.06 * bump(s, 16, 5) + 0.05 * bump(s, 24, 4);
/** World shoulder of `side` with the lean (the card leans about the hips in the picture plane; screen left = +x for this lens). */
const shoulder = (at: V3, side: HandSide, lean: number): V3 => {
  const dx = (side === 'right' ? 1 : -1) * Math.abs(SH.r[0]), dy = SH.r[1] - HIP_Y, th = -lean;
  return [at[0] + dx * Math.cos(th) + dy * Math.sin(th), HIP_Y - dx * Math.sin(th) + dy * Math.cos(th), at[2]];
};

type HandKey = {palm?: V3; wrist?: V3; fwd: V3; back: V3; pole: V3};
const keyMix = (a: HandKey, b: HandKey, u: number): HandKey => ({
  ...(a.palm && b.palm ? {palm: mixV(a.palm, b.palm, u)} : {}), ...(a.wrist && b.wrist ? {wrist: mixV(a.wrist, b.wrist, u)} : {}),
  fwd: norm3(mixV(a.fwd, b.fwd, u)), back: norm3(mixV(a.back, b.back, u)), pole: norm3(mixV(a.pole, b.pole, u))});
/** Body-relative point (x his right = +x, y up, z his forward = -z) to world. */
const rel = (at: V3, [x, y, z]: V3): V3 => [at[0] + x, y, at[2] - z];

/** The RIGHT hand key on clock `s` (`press` 0..1 lowers the palm with the cap). */
const rightKey = (s: number, at: V3, press: number): HandKey => {
  const rest: HandKey = {palm: [OP_CONSOLE[0] + 0.2, 0.872, -0.56], fwd: [0.1, -0.05, -1], back: [0, 1, 0], pole: [0.6, -1, 0.35]};
  const carry: HandKey = {palm: rel(at, [0.24, 1.0, 0.2]), fwd: [0.25, -0.3, -0.9], back: [0, 1, -0.3], pole: [0.6, -1, 0.35]};
  // wind-up beside the head on the button side (screen left of the face), so the slam's arc never crosses the face
  const wind: HandKey = {palm: [0.62, 1.52, -0.62], fwd: [0.35, -0.1, -0.93], back: [0, 1, 0.1], pole: [0.8, 0.6, 0.3]};
  const hit: HandKey = {palm: [BTN.x, BTN.top + 0.014 - BUTTON_TRAVEL * press, BTN.z + 0.005], fwd: [0.3, -0.3, -0.9], back: [0, 1, -0.15], pole: [0.75, 0.55, 0.35]};
  if (s < 12) return rest;
  if (s < 24) return keyMix(rest, carry, seg(s, 12, 22));
  if (s < 26) return carry;
  if (s < 33) return keyMix(carry, wind, seg(s, 26, 33));
  if (s < 35) return keyMix(wind, hit, clamp01((s - 33) / 2) ** 1.6);
  return hit;
};
/** The LEFT hand key on clock `s`: point at the lens (jabs at 5 and 10), then braced flat on the console edge from 24. */
const leftKey = (s: number, at: V3, cam: YCam): {k: HandKey; g: GestureId} => {
  const jab = 0.09 * (bump(s, 5, 2) + bump(s, 10, 2));
  // the forearm reaches from his LEFT shoulder along the line to the lens (the lens is about 40 deg to his right), the jab pushes along it
  // (the kit `point-camera` shape turned to the lens: wrist 0.08 m under the shoulder, fingers to the lens and a little up)
  const SL = shoulder(at, 'left', 0), toCam = norm3([cam.x - SL[0], 0, cam.z - SL[2]]), L = 0.4 + jab;
  const w0: V3 = [SL[0] + toCam[0] * L + 0.03, SL[1] - 0.08, SL[2] + toCam[2] * L], lensDir = norm3([cam.x - w0[0], cam.y + 0.1 - w0[1], cam.z - w0[2]]);
  const low: HandKey = {wrist: rel(at, [-0.2, 1.0, 0.16]), fwd: [-0.1, 0.4, -0.9], back: [0, 0.5, 0.85], pole: [-0.6, -1, 0.2]};
  const point: HandKey = {wrist: w0, fwd: lensDir, back: [0, 1, 0], pole: [-0.7, -1, 0.1]};
  const brace: HandKey = {palm: [-0.04, 0.872, -0.56], fwd: [-0.15, -0.05, -1], back: [0, 1, 0], pole: [-0.6, -1, 0.35]};
  if (s < 3) return {k: keyMix(low, point, seg(s, 0, 3)), g: 'point'};
  if (s < 14) return {k: point, g: 'point'};
  // 14-24: the hand travels from the point to the brace; its wrist is mixed through the brace's wrist (solved once below)
  const bw = specHand({gesture: 'stop', side: 'left', forward: norm3(brace.fwd), back: norm3(brace.back), base: 0, size: MID_HAND_SIZE, put: {landmark: LANDMARKS.palm, at: brace.palm!}}).wrist;
  const b2: HandKey = {...brace, wrist: bw, palm: undefined};
  if (s < 24) return {k: keyMix(point, b2, seg(s, 14, 24)), g: s < 18 ? 'point' : 'stop'};
  return {k: brace, g: 'stop'};
};

export type OpSlam = {at: V3; lean: number; crouch: number; arms: {side: HandSide; hand: ReturnType<typeof specHand>; S: V3; E: V3; arm: Arm}[]; ratio: number[]; bones: number[][]};
/** The operator's body and both arms on the step clock `s` through camera `cam`; `press` 0..1 is the button cap travel. */
export const opSlam = (s: number, cam: YCam, press: number): OpSlam => {
  const at = bodyAt(s), lean = leanAt(s), crouch = 0.08 * (bump(s, 19) + bump(s, 27));
  const solve = (side: HandSide, k: HandKey, g: GestureId, base: number) => {
    const S = shoulder(at, side, lean);
    const spec = {gesture: g, side, forward: norm3(k.fwd), back: norm3(k.back), base, tone: TONE, size: MID_HAND_SIZE * (DEF.armScale ?? 1)};
    let hand = k.palm ? specHand({...spec, put: {landmark: LANDMARKS.palm, at: k.palm}}) : specHand({...spec, wrist: k.wrist!});
    const reach = 0.97 * (L1 + L2), d = dist3(S, hand.wrist);
    if (d > reach) hand = specHand({...spec, wrist: [S[0] + (hand.wrist[0] - S[0]) * reach / d, S[1] + (hand.wrist[1] - S[1]) * reach / d, S[2] + (hand.wrist[2] - S[2]) * reach / d]});
    const E = elbowIK(S, hand.wrist, k.pole, L1, L2);
    const to = camPoint(cam, hand.wrist, 0.05)!, via = camPoint(cam, E, 0.05)!;
    return {side, hand, S, E, arm: {to, via, exact: true, noHand: true} as Arm, ratio: dist3(S, hand.wrist) / (L1 + L2), bones: [dist3(S, E) / L1, dist3(E, hand.wrist) / L2]};
  };
  const l = leftKey(s, at, cam);
  const arms = [solve('right', rightKey(s, at, press), 'stop', 55600), solve('left', l.k, l.g, 55840)];
  return {at, lean, crouch, arms, ratio: arms.map((a) => +a.ratio.toFixed(3)), bones: arms.map((a) => a.bones.map((b) => +b.toFixed(3)))};
};

/** Paint the operator for `opSlam` state `o` (front view, headset); `t` the head clock. */
export const paintOp = (p: Painter, cam: YCam, o: OpSlam, face: ExpressionId, t: number, faceState: Record<string, unknown> = {}): FigAnchors | null =>
  paintFigureAt(p, cam, DEF, {at: o.at, view: 'front', pose: 'P01', face, faceState, t, seed: 55500,
    fig: {lean: o.lean, crouch: o.crouch, rArm: o.arms[0].arm, lArm: o.arms[1].arm},
    held: (q, a) => paintHeadset(q, a, 'front')});
export const opHands3D = (o: OpSlam): Hand3DArm[] => o.arms.map((a) => ({hand: a.hand, elbow: a.E, handOnly: true}));
export const handLines = (cam: YCam, o: OpSlam) => o.arms.map((a) => ({side: a.side, ...handFacing(cam, a.hand)}));

/** VO L09 "ประตูบ้านมาแล้ว! เตรียมตัว!" f762-816 = local 3-57: a talk mouth on a 3-frame beat. */
const talkOpen = (s: number) => (s >= 3 && s < 57 ? (Math.floor(s / 3) % 2 ? 0.2 : 0.6) : undefined);

export const camAt = (f: number): YCam => ({...mixYCam(CAM_BUTTON_A, CAM_BUTTON_B, clamp01(f / 62)), yaw: deg(mix(196, 180, seg(f, 10, 32)))});
export const shot: BrainShotFn = (f) => {
  const cam = camAt(f), press = clamp01((f - 35) / 2), o = opSlam(f, cam, press), open = talkOpen(f);
  const face: ExpressionId = 'surprised', look = f < 16 ? [0, 0] : [-0.7, 0.45];
  // fix2 (E55-P04): the plate word pops on when "ประตูบ้านมาแล้ว! เตรียมตัว!" starts (f762 = local 3), not before
  const sign = fitPlate(plateText(cam, true));
  return {paper: BRAIN_PAPER, label: true,
    paint: (p) => paintBrainReverse(p, {cam, pal: BRAIN_PAL_DARK, press, beacon: f >= 36 ? (f - 36) / 24 : undefined, wobble: f >= 36 ? (f - 36) * 0.9 : 0,
      drawOp: (q) => paintOp(q, cam, o, face, f / 30 + 0.3, {look, ...(open !== undefined ? {open} : {})})}),
    hands3d: {cam, arms: opHands3D(o), occluders: [PANEL_OCCLUDER]}, ...(sign && f >= 3 ? {sign: {...sign, op: clamp01((f - 3) / 2)}} : {}),
    log: {ratio: o.ratio, bones: o.bones, hands: handLines(cam, o), button: camPoint(cam, [BTN.x, BTN.top, BTN.z], 0.05)}};
};
