import type {ExpressionId} from '../../kit/expressions';
import {armBones, shoulderPoint} from '../../kit/cast';
import {handFacing, mittenThumbSide} from '../../kit/hand-gestures';
import {LANDMARKS, specHand, toneFromSkin} from '../../kit/hand-place';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, MILD, paintMild, SKIN_MILD} from '../cast62';
import {unproject} from '../pose62';
import {MALL_PAL, paintMall, railGrip, signWords} from '../set-mall';
import {camLine, easeOut, mix, mixV, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B03-SH04 (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4): MILD "เดี๋ยว…", [734, 750), 16 f. Match cut from B03-SH03
// (VD62-08): Mild in the volunteer's lurch on the same screen spot (his head at the cut x622 y704; board target for her x606 y697), back in
// the mall. MILD-STEP1 (0.25, 0, -0.20) facing -z (screen right), P39 lean 0.55 -> 0.35 over local 0-15 (ease-out), RIGHT (near: the lens is on
// her right) fist on the RIGHT rail at (0.62, 0.95 + lift, -0.35); LEFT (far) hand flies from out-back to her mouth over local 2-8 and holds:
// a five-finger `Hands3D` `cupped` hand (UT14, close shot 1.05 m), palm on the mouth, fingers up over the near cheek; the painted far arm runs to
// its wrist (`noHand`, `over` the torso). Face surprised (eyes snap, local 0-2) -> shock from local 2, pupils small.
// CAM-PROFILE-CU as boarded in x, y, yaw and the move; f 950 -> 1150 (C-02: at f 950 and 1.05 m she is 1390 px, full figure with her feet in
// frame, not the boarded thigh-up close); picture shift cx -52, hy 716 for the match. As boarded ((1.30 -> 1.25), yaw -90 -> -86, ease-out 0-15), but z -0.68 -> Z_CAM (C-01):
// from z -0.68 she sits at the left edge (x ~ 110 px); the lens is moved along the rail so her head lands on the B03-SH03 head spot.
export const FRAMES = 16;
const G0 = 734, Z_CAM = -0.36;
// picture shift (no perspective change) to land the head on the volunteer's (x622 y704) at local 0
const CX = -52, HY = 716, F = 1150;
export const camAt = (l: number): YCam => camLine({...lens(1.3, 1.3, Z_CAM, -90, 0, F, HY), cx: CX}, {...lens(1.25, 1.3, Z_CAM, -86, 0, F, HY), cx: CX}, l, 0, 15, easeOut);
const AT: V3 = [0.25, 0, -0.2], GRIP: V3 = railGrip(-0.35, 1, 0.065);
const [B1, B2] = armBones(MILD);
const TONE = toneFromSkin(SKIN_MILD, MILD.outfit.shirt);
/** Head centre and chin of the P39 profile card as (anchor - ground) / u at lean 0.55 and 0.35 (measured on c1 stills, kit card). */
const HEAD_K = {l55: [0.27, -1.31, -1.09], l35: [0.19, -1.38, -1.16]} as const; // [dx, head dy, chin dy]
const headAt = (g: Pt, u: number, lean: number) => {
  const k = (lean - 0.35) / 0.2, [dx, hy, cy] = HEAD_K.l55.map((v, i) => mix(HEAD_K.l35[i], v, k));
  return {head: [g[0] + dx * u, g[1] + hy * u] as Pt, chin: g[1] + cy * u};
};
/** 2D two-bone elbow (screen) from shoulder `S` to wrist `W`, bones a, b (px), bent to the side `side` (+1 = clockwise from S->W). */
const elbow2 = (S: Pt, W: Pt, a: number, b: number, side: 1 | -1): Pt => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d = Math.min(Math.hypot(dx, dy), (a + b) * 0.999), ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
  const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x));
  return [S[0] + ux * x - side * uy * h, S[1] + uy * x + side * ux * h];
};

const rig = (local: number) => {
  const c = camAt(local), lean = mix(0.55, 0.35, seg(local, 0, 15, easeOut)), up = seg(local, 2, 8, easeOut);
  const g = camPoint(c, AT)!, u = camUnit(c, AT), {head, chin} = headAt(g, u, lean), hr = (chin - head[1]);
  const sl = shoulderPoint(MILD, g, u, {view: 'right', run: 0.3, lean}, 'l');
  // the mouth: forward of the head centre (screen right) and 60 % of the way down to the chin; the palm sits on it, 0.95 m deep
  const mouth: Pt = [head[0] + 0.62 * hr, head[1] + 0.62 * hr];
  const d = camDepth(c, [AT[0], 1.3, AT[2]]) - 0.04;
  const palm3 = unproject(c, mouth, d);
  // at the mouth: fingers up and a little toward the lens over the near cheek, back of the hand forward (-z) and a little out
  const F1: V3 = [0.35, 0.85, -0.25], B1v: V3 = [0.25, -0.05, -1], F0: V3 = [0.1, -0.9, 0.35], B0v: V3 = [0.9, 0, 0.2];
  const end = specHand({gesture: 'cupped', side: 'left', forward: F1, back: B1v, put: {landmark: LANDMARKS.palm, at: palm3}, size: 1.1, tone: TONE, base: 62500});
  // out back for balance (the lurch, local 0-2) -> the palm on the mouth (local 8); one 3D hand throughout, no mitten swap
  const L = 0.93 * (B1 + B2) * u, th = -1.0;
  const W0: Pt = [sl[0] + L * Math.sin(th), sl[1] + L * Math.cos(th)], wrist0 = unproject(c, W0, d);
  const nrm = (v: V3): V3 => { const n = Math.hypot(...v) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };
  const hand = up >= 1 ? end : specHand({gesture: 'cupped', side: 'left', forward: nrm(mixV(F0, F1, up)), back: nrm(mixV(B0v, B1v, up)), wrist: mixV(wrist0, end.wrist, up), size: 1.1, tone: TONE, base: 62500});
  const W = camPoint(c, hand.wrist)!;
  // elbow down and forward of the chest (forearm rises to the mouth, AN05/AN13: the hand stays on her own side of the face)
  const E = elbow2(sl, W, B1 * u, B2 * u, 1);
  return {c, lean, up, g, u, head, chin, hand, W, E, sl, d};
};

export const shot = (local: number): Pic62 => {
  const R = rig(local), {c} = R, face: ExpressionId = local < 2 ? 'surprised' : 'shock', atMouth = R.up > 0.6;
  const elbow3 = unproject(c, R.E, R.d);
  const hf = handFacing(c, R.hand);
  return {
    paper: MALL_PAL.paper, label: true, signs: signWords(c),
    hands3d: {cam: c, arms: [{hand: R.hand, elbow: elbow3, handOnly: true}]},
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, deferNear: 'all'});
      const rp = camPoint(c, GRIP)!;
      const lArm = {to: R.W, via: R.E, exact: true, noHand: true, over: R.up > 0.3};
      const a = paintMild(p, c, {global: G0 + local, at: AT, facing: [0, -1], pose: 'P39', face,
        fig: {lean: R.lean, rArm: {to: rp, exact: true, fist: mittenThumbSide('right', 'back')}, lArm}});
      m.nearRail?.();
      return {mild: figLog(a, R.u), lean100: Math.round(R.lean * 100), grip: rp.map(Math.round), mouthWrist: R.W.map(Math.round), hand: hf,
        headK: a ? [(a.head[0] - R.g[0]) / R.u, (a.head[1] - R.g[1]) / R.u, (a.chin - R.g[1]) / R.u].map((v) => Math.round(v * 100)) : null};
    },
  };
};
