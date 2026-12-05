import {inkLine} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, paintAutoGait} from '../auto';
import {AUTO_ALPHA, AUTO_GLOW, figLog, lens} from '../cast62';
import {gaitAt, paintClimber, standGait, type FootStep} from '../climb62';
import {MALL_PAL, nosingY, paintMall, railGrip, signWords} from '../set-mall';
import {bump, easeOut, mix, mixV, seg, type Pic62} from '../shots62';
import {mixYCam} from '../../kit/ycam';

// EDU-EP62-SHORT B04-SH06 (Boss W5.2 batch A, 5 Dec 2026; EDU-EP62-BOARD-R4): "ตัวเหมือนรอบันไดพา… แต่ไม่มีใครพา เลยวูบ", [1200, 1324), 124 f.
// CAM-FLIGHT-LOW3Q tighter (-0.90, 0.60, 2.60) -> (-0.88, 0.60, 2.50), yaw 10, pitch 14, f 1100, hy 860, ease-out local 0-63 to a stop on
// "แต่ไม่มีใครพา", then a 0.02 m jolt (up) local 108-112 on "วูบ". AUTO-WAIT (layer, back view, tinted kit shoes K0-06): `new: rider-wait`
// on incline step 3, ground (-0.10, 0.705, -1.80) (board x 0.00; the RIGHT rail is 0.55 m from its RIGHT shoulder, out of reach, so it is
// mirrored: LEFT open hand resting on the LEFT rail, RIGHT fist on its hip; open item A-05), weight back (chin up), eyes shut; a dotted pale cyan outline of its tread
// (1.00 x 0.40) that never moves; local 66 it "opens one eye": head turns a little toward its rail and drops (the eye is not visible from
// behind, open item A-06). MILD-INC1 back three-quarter, both hands on the rail at her hip (B04-SH03 exit); "วูบ" local 106-110: the RIGHT
// foot half a step forward (0.08 m), head drop (the back-view lean, KIT-EP62-03), both hands clamp forward along the rail. AUTO retracts into
// her local 110-116 (ground and opacity to her). SIGN-RAIL words left of AUTO; SIGN-STAND words skipped (caption band).
export const FRAMES = 124;
const G0 = 1200, BAGDIR = 1;
const FACE_UP: [number, number] = [0, -1];
const CA = lens(-0.9, 0.6, 2.6, 10, 14, 1100, 860), CB = lens(-0.88, 0.6, 2.5, 10, 14, 1100, 860);
export const camAt = (l: number): YCam => { const c = mixYCam(CA, CB, seg(l, 0, 63, easeOut)); return {...c, f: c.f * (1 + (1190 / 1100 - 1) * seg(l, 104, 112)), y: c.y + 0.02 * bump(l, 110, 2)}; }; // F2-06 (coordinator): f 1100 -> 1190 over local 104-112, held, keeps the lead >= 480 on the lurch
const AUTO_AT: V3 = [-0.1, 0.705, -1.8];
const autoStand = standGait([AUTO_AT[0] + 0.1, AUTO_AT[1], AUTO_AT[2]], [AUTO_AT[0] - 0.1, AUTO_AT[1], AUTO_AT[2]], FACE_UP);
const lurch: FootStep[] = [{side: 'r', lift: 106, land: 110, at: [0.35, 0.235, -1.08], clear: 0.04}];
const MILD_START = {r: [0.35, 0.235, -1.0] as V3, l: [0.15, 0.235, -1.0] as V3};
/** Dashed outline of AUTO's tread (step 3: z -1.6 .. -2.0), 1.00 m wide centred on AUTO. */
const TREAD: V3[] = [[AUTO_AT[0] - 0.5, 0.71, -1.6], [AUTO_AT[0] + 0.5, 0.71, -1.6], [AUTO_AT[0] + 0.5, 0.71, -2.0], [AUTO_AT[0] - 0.5, 0.71, -2.0]];
const paintTreadOutline = (p: Painter, c: YCam) => {
  for (let e = 0; e < 4; e++) {
    const a = TREAD[e], b = TREAD[(e + 1) % 4], n = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.06);
    for (let k = 0; k < n; k += 2) {
      const q0 = camPoint(c, mixV(a, b, k / n)), q1 = camPoint(c, mixV(a, b, (k + 1) / n));
      if (q0 && q1) inkLine(p, 62980 + e * 40 + k, [q0, q1] as Pt[], {closed: false, weight: 4.5, color: AUTO_GLOW, curve: 0});
    }
  }
};

export const shot = (local: number): Pic62 => {
  const c = camAt(local), gM = gaitAt(lurch, MILD_START, local, {facing: FACE_UP, ramp: 3});
  const hit = seg(local, 106, 110), drop = local < 106 ? 0 : local < 110 ? hit : mix(1, 0.8, seg(local, 110, 113));
  const zR = mix(-1.0, -1.12, hit), lJoin = mixV([0.55, 1.12, -1.12], [0.55, 1.16, -1.2], hit);
  const back = seg(local, 110, 116), opacity = AUTO_ALPHA * (1 - back), notice = seg(local, 66, 70);
  const cv: V3 = [(gM.at[0] - AUTO_AT[0]) * back, (gM.at[1] - AUTO_AT[1]) * back, (gM.at[2] - AUTO_AT[2]) * back];
  const rail = railGrip(AUTO_AT[2], -1, 0.03);
  const frame = (p: Painter, auto: boolean) => {
    paintMall(p, {cam: c});
    if (auto) {
      paintTreadOutline(p, c);
      const A = (v: V3): V3 => [v[0] + cv[0], v[1] + cv[1], v[2] + cv[2]], g = AUTO_AT;
      const rTo = camPoint(c, A(rail)), hTo = camPoint(c, A([g[0] + 0.19, g[1] + 0.68, g[2] + 0.02])), hVia = camPoint(c, A([g[0] + 0.36, g[1] + 0.88, g[2] + 0.04]));
      paintAutoGait(p, c, {gait: autoStand, carry: cv, facing: FACE_UP, global: G0 + local, back: true, forwardLean: mix(-0.15, 0.05, notice), pose: 'P01', face: 'happy', seed: 62800,
        whistleAt: 'chest', faceState: {eyes: notice > 0.5 ? 'half' : 'shut'},
        fig: {headYaw: -0.3 * notice, lArm: rTo ? {to: rTo, exact: true, open: mittenThumbSide('left', 'back')} : undefined,
          rArm: hTo && hVia ? {to: hTo, via: hVia, exact: true, fist: mittenThumbSide('right', 'back')} : undefined}});
    }
    // F2-06: lean 0.45 alone dropped the head 39 px (< 45) and rolled her 90 px sideways, so (coordinator) the 2.5D torso squash goes in: back card `rise` -0.12 m (Film's scaleY 0.94 gave 17 px)
    // with lean 0.25 over local 104-112 (held to 123), head drop 59 px; the literal lean 0.45 + rise -0.06 build is kept in build-notes (d5). The bag swings 0.15 m with it
    const lean = 0.25 * seg(local, 104, 112);
    return paintClimber(p, c, {gait: gM, facing: FACE_UP, global: G0 + local, back: true, forwardLean: mix(0.3, 0.35, hit), pose: 'P01', face: 'scared', bagSwing: BAGDIR * 0.15 * seg(local, 104, 112),
      fig: {lean, rise: -0.12 * seg(local, 104, 112), nod: [0.04, -0.26 - 0.25 * drop], rArm: {to: camPoint(c, railGrip(zR, 1, 0.035))!, exact: true, fist: mittenThumbSide('right', 'back')},
        lArm: {to: camPoint(c, lJoin)!, exact: true, fist: mittenThumbSide('left', 'back'), behind: 'all'}}});
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c, ['stand']), layer: opacity > 0.01 ? autoLayer((p) => frame(p, true), opacity) : undefined,
    paint: (p) => {
      const M = frame(p, false), a = M.anchors;
      return {mild: figLog(a, camUnit(c, [0.25, 1.3, -1.0])), lean: Math.round(0.45 * seg(local, 104, 112) * 100), headY: a ? Math.round(a.head[1]) : null, neck: a ? Math.round((a.rShoulder[1] + a.lShoulder[1]) / 2 - a.head[1]) : null, autoGround: camPoint(c, [AUTO_AT[0] + cv[0], AUTO_AT[1] + cv[1], AUTO_AT[2] + cv[2]])?.map(Math.round),
        autoRailTop: Math.round((nosingY(AUTO_AT[2]) + 0.95) * 100), opacity100: Math.round(opacity * 100), camY100: Math.round(c.y * 100)};
    }};
};
