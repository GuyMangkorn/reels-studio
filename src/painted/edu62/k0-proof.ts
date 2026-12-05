import {mittenThumbSide} from '../kit/hand-gestures';
import {type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {autoLayer, ghostAlpha, paintAutoGait} from './auto';
import {figLog, lens, MILD} from './cast62';
import {armTo, carryV, climbSteps, gaitAt, levelPt, m0For, paintClimber, RUN62, standGait, STOP62, swingHand, type FootStep, type Gait} from './climb62';
import {MALL_PAL, paintMall, railGrip, runPhase, signWords} from './set-mall';
import {camLine, easeIO, mix, seg, talkOpen, type Pic62} from './shots62';

// EDU-EP62-SHORT K0 kit proof plates (Boss W5.2, 4 Dec 2026; EDU-EP62-BOARD-R3 batch K0, D1–D4). Each proof runs a board shot's camera, range
// and staging so batches R and A start from it, but it is NOT the shot file (those belong to R and A): only the movement, the AUTO layer,
// the RUN flight and the flip-flops are proved here. Registered in `k0-index.tsx` (`EDU62K-<id>`), shot-local frames.
//   K0-CLIMB-TRACK  -> B01-SH05 (CAM-RUN-TRACK, [222, 268)): stair-climb walk up the running flight, front three-quarter, flip-flops.
//   K0-CLIMB-PROF   -> B04-SH01 (CAM-RUN-PROFILE, [808, 892)): the same walk in profile, GHOST layer at the ghostAlpha schedule.
//   K0-SURGE-YANK   -> B04-SH03 (CAM-FLIGHT-LOW, [945, 1041)): AUTO march-surge from behind (layer), Mild's one-step yank, back view.
//   K0-MARCH-SPOT   -> B04-SH04 (CAM-PROFILE-WIDE, [1041, 1126)): AUTO marching on the spot in profile (layer), Mild standing on 3D legs.

const FACE_UP: [number, number] = [0, -1];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** Distance (m) from a planted foot to the nearest RUN riser at world time t (> 0.05 = the whole foot on one tread). */
const treadMargin = (z: number, t: number) => { const ph = runPhase(t), k = (z - 4.8 + ph) / 0.4, fr = k - Math.floor(k); return Math.round(Math.min(fr, 1 - fr) * 0.4 * 100) / 100; };
const lg = (a: Parameters<typeof figLog>[0], c: YCam, at: V3) => figLog(a, camUnit(c, at));

// ---- K0-CLIMB-TRACK (B01-SH05) ----
const A0 = 222, AP = 10.8, AF0 = 4, tA = (l: number) => (A0 + l) / 30;
const climbA = climbSteps(RUN62, {x: 0.25, m0: m0For(RUN62, 6.82, 23, AF0, AP, tA(23)), f0: AF0, P: AP, first: 'r', k0: -2, k1: 6});
const camA = (l: number): YCam => lens(1.9, -0.12 + ((l - 23) / 30) * 0.89, 5.02 - ((l - 23) / 30) * 1.54, -130 + (8 * l) / 45, -4, 900, 900);

const climbFrame = (p: Painter, c: YCam, g: Gait, t: number, global: number, lean: number, face: 'happy' | 'neutral', open?: number) => {
  const cv = carryV(RUN62, t), atW = add(g.at, cv);
  const m = paintMall(p, {cam: c, t, deferRunNear: true});
  const r = paintClimber(p, c, {gait: g, carry: cv, facing: FACE_UP, global, forwardLean: lean, pose: 'P01', face, faceState: open !== undefined ? {open} : undefined,
    reachR: swingHand(MILD, atW, FACE_UP, 'r', -g.fwdR, 0.15, lean), reachL: swingHand(MILD, atW, FACE_UP, 'l', g.fwdR, 0.15, lean)});
  m.runNear?.();
  const planted = (k: 'r' | 'l') => (r.swing[k] < 0 ? treadMargin(r.feet[k][2], t) : null);
  return {mild: lg(r.anchors, c, atW), tread: {r: planted('r'), l: planted('l')}, drop: Math.round(r.drop * 100) / 100, fwdR: Math.round(g.fwdR * 100) / 100,
    footR: camPoint(c, r.feet.r)?.map(Math.round), footL: camPoint(c, r.feet.l)?.map(Math.round), stepFrameR: g.r.map((v) => Math.round(v * 100) / 100)};
};
const climbTrack = (local: number): Pic62 => {
  const c = camA(local), g = gaitAt(climbA.steps, climbA.start, local, {facing: FACE_UP});
  return {paper: MALL_PAL.paper, label: true, paint: (p) => climbFrame(p, c, g, tA(local), A0 + local, 0.105, 'happy', talkOpen(local, [[3, 41]]))};
};

// ---- K0-CLIMB-PROF (B04-SH01) with the GHOST layer ----
const B0 = 808, BP = 10.83, BF0 = 9, tB = (l: number) => (B0 + l) / 30;
const climbB = climbSteps(RUN62, {x: 0.25, m0: m0For(RUN62, 7.0, 42, BF0, BP, tB(42)), f0: BF0, P: BP, first: 'l', k0: -2, k1: 8});
const camB = (l: number): YCam => lens(2.4, -0.32 + ((l - 42) / 30) * 0.89, 7.0 - ((l - 42) / 30) * 1.54, -90 + (8 * l) / 83, 0, 820, 900);
const climbProf = (local: number): Pic62 => {
  const c = camB(local), g = gaitAt(climbB.steps, climbB.start, local, {facing: FACE_UP}), t = tB(local), lean = mix(0.105, 0.14, seg(local, 0, 63)), ga = ghostAlpha(local);
  const ghost = (p: Painter) => {
    climbFrame(p, c, g, t, B0 + local, lean, 'neutral');
    const cv = carryV(RUN62, t), atW = add(g.at, cv);
    paintAutoGait(p, c, {gait: g, carry: cv, facing: FACE_UP, global: B0 + local, forwardLean: lean, pose: 'P01', face: 'neutral', hat: false, halo: false, bag: false, seed: 62860,
      reachR: swingHand(MILD, atW, FACE_UP, 'r', -g.fwdR, 0.15, lean), reachL: swingHand(MILD, atW, FACE_UP, 'l', g.fwdR, 0.15, lean)});
  };
  return {paper: MALL_PAL.paper, label: true, layer: ga > 0 ? autoLayer(ghost, ga) : undefined,
    paint: (p) => ({...climbFrame(p, c, g, t, B0 + local, lean, 'neutral'), ghost: Math.round(ga * 100) / 100})};
};

// ---- K0-SURGE-YANK (B04-SH03) ----
const C0 = 945;
const camC = (l: number) => camLine(lens(-0.35, 0.7, 2.3, 6, 16, 1000, 800), lens(-0.35, 0.75, 2.1, 6, 18, 1000, 800), l, 0, 95, easeIO);
/** AUTO surges: lead foot up on each command (lift 3/32/58/76 -> land 9/38/64/82, thigh to about horizontal), the trailing foot joins 6 f later. */
const surge: FootStep[] = ([[3, 9, 'r', 3], [32, 38, 'l', 4], [58, 64, 'r', 5], [76, 82, 'l', 6]] as const).flatMap(([a, b, s, k]) => {
  const o: 'r' | 'l' = s === 'r' ? 'l' : 'r', x = (q: 'r' | 'l') => -0.15 + (q === 'r' ? 0.1 : -0.1);
  return [{side: s, lift: a, land: b, at: levelPt(STOP62, k, x(s)), clear: 0.36 + (k === 3 ? 0.2 : 0), march: true},
    {side: o, lift: b + 1, land: b + 7, at: levelPt(STOP62, k, x(o)), clear: 0.3, march: true}];
});
const surgeStart = {r: [0.25, 0, -0.7] as V3, l: [0.05, 0, -0.7] as V3};
/** Mild's yank: RIGHT foot flat step 1 -> incline step 1 (lift 58, land 66), LEFT follows (66 -> 74); card point MILD-INC1 from 74. */
const yank: FootStep[] = [{side: 'r', lift: 58, land: 66, at: levelPt(STOP62, 1, 0.35), clear: 0.1}, {side: 'l', lift: 66, land: 74, at: levelPt(STOP62, 1, 0.15), clear: 0.1}];
const yankStart = {r: [0.35, 0, -0.2] as V3, l: [0.15, 0, -0.2] as V3};
const WHISTLE: [number, number][] = [[3, 12], [32, 41], [58, 67]];
const surgeYank = (local: number): Pic62 => {
  const c = camC(local), gA = gaitAt(surge, surgeStart, local, {facing: FACE_UP, flex: 0.05}), gM = gaitAt(yank, yankStart, local, {facing: FACE_UP, ramp: 4});
  const leanM = local < 58 ? 0.14 : local < 62 ? mix(0.14, 0.35, seg(local, 58, 62)) : mix(0.35, 0.3, seg(local, 62, 64));
  const zR = mix(-0.35, -1.0, seg(local, 58, 70)), rR = camPoint(c, railGrip(zR, 1, 0.035))!;
  const lTo = camPoint(c, local < 58 ? [0.05, 0.62, -0.2] : [mix(0.05, 0.55, seg(local, 58, 64)), mix(0.62, 1.12, seg(local, 58, 64)), mix(-0.2, -1.12, seg(local, 58, 64))])!;
  const mouth = WHISTLE.some(([a, b]) => local >= a && local < b);
  const frame = (p: Painter, auto: boolean) => {
    paintMall(p, {cam: c});
    let A = null;
    if (auto) {
      const at = gA.at;
      A = paintAutoGait(p, c, {gait: gA, facing: FACE_UP, global: C0 + local, back: true, forwardLean: 0.4, pose: 'P01', face: 'happy', whistleAt: mouth ? 'mouth' : 'hand', seed: 62800,
        faceState: {open: talkOpen(local, WHISTLE) ?? 0.1},
        reachR: mouth ? {to: [at[0] + 0.02, at[1] + 1.36, at[2] - 0.14], pole: [0.45, -0.8, 0.1], hand: {fist: mittenThumbSide('right', 'back')}} : swingHand(MILD, at, FACE_UP, 'r', -gA.fwdR, 0.8, 0.4),
        reachL: swingHand(MILD, at, FACE_UP, 'l', gA.fwdR, 0.8, 0.4)});
    }
    const M = paintClimber(p, c, {gait: gM, facing: FACE_UP, global: C0 + local, back: true, forwardLean: leanM, pose: 'P01', face: 'scared',
      fig: {nod: [0.04, 0.1 + 0.35 * (local < 58 ? 0 : local < 62 ? seg(local, 58, 62) : mix(1, 0.8, seg(local, 62, 64)))], rArm: {to: rR, exact: true, fist: mittenThumbSide('right', 'back')},
        lArm: local < 58 ? {to: lTo, exact: true, open: mittenThumbSide('left', 'back')} : {to: lTo, exact: true, fist: mittenThumbSide('left', 'back'), behind: 'all'}}});
    return {M, A};
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c, ['stand']), layer: autoLayer((p) => frame(p, true)),
    paint: (p) => { const {M} = frame(p, false); return {mild: lg(M.anchors, c, [0.25, 0.1, -0.6]), feetM: {r: gM.r.map((v) => Math.round(v * 100) / 100), l: gM.l.map((v) => Math.round(v * 100) / 100)},
      autoFeet: {r: gA.r.map((v) => Math.round(v * 100) / 100), l: gA.l.map((v) => Math.round(v * 100) / 100)}, autoGround: camPoint(c, gA.at)?.map(Math.round), leanM: Math.round(leanM * 100) / 100}; }};
};

// ---- K0-MARCH-SPOT (B04-SH04): AUTO marching on the spot on step 4, 3 steps/s; Mild standing at INC1 on 3D legs with flip-flops ----
const D0 = 1041;
const camD = (l: number) => camLine(lens(2.5, 1.65, -1.4, -90, -4, 760, 900), lens(2.4, 1.65, -1.45, -84, -4, 760, 900), l, 0, 84, easeIO);
const spot: FootStep[] = Array.from({length: 9}, (_, k) => {
  const s: 'r' | 'l' = k % 2 ? 'l' : 'r';
  return {side: s, lift: 2 + k * 10, land: 8 + k * 10, at: levelPt(STOP62, 4, s === 'r' ? 0.1 : -0.1), clear: 0.32, march: true};
});
/** On the spot the feet do not move forward, so the pump follows the lifted knee: +1 = RIGHT knee up (LEFT arm forward). */
const spotSwing = (l: number) => { const k = Math.floor((l - 2) / 10), u = (l - 2 - k * 10) / 6; return u >= 0 && u <= 1 ? Math.sin(Math.PI * u) * (k % 2 ? -1 : 1) : 0; };
const spotStart = {r: levelPt(STOP62, 4, 0.1), l: levelPt(STOP62, 4, -0.1)};
const mildStand = standGait(levelPt(STOP62, 1, 0.35), levelPt(STOP62, 1, 0.15), FACE_UP);
const marchSpot = (local: number): Pic62 => {
  const c = camD(local), gA = gaitAt(spot, spotStart, local, {facing: FACE_UP, flex: 0.05});
  const frame = (p: Painter, auto: boolean) => {
    paintMall(p, {cam: c});
    let A = null;
    // AUTO is seen from a back three-quarter here (lens 0.8 m behind it): arms through `armTo`, six views (KIT-EP62-02)
    if (auto) A = paintAutoGait(p, c, {gait: gA, facing: FACE_UP, global: D0 + local, forwardLean: 0.12, pose: 'P01', face: 'happy', seed: 62800, backQuarter: false, pitchCue: false,
      fig: {rArm: armTo(c, MILD, gA.at, FACE_UP, 'r', swingHand(MILD, gA.at, FACE_UP, 'r', -spotSwing(local), 0.8, 0.12), 0.12),
        lArm: armTo(c, MILD, gA.at, FACE_UP, 'l', swingHand(MILD, gA.at, FACE_UP, 'l', spotSwing(local), 0.8, 0.12), 0.12)}});
    const M = paintClimber(p, c, {gait: mildStand, facing: FACE_UP, global: D0 + local, pose: 'P01', face: 'angry',
      reachR: {to: railGrip(-1.15, 1, 0.035), hand: {fist: mittenThumbSide('right', 'back')}}, reachL: swingHand(MILD, mildStand.at, FACE_UP, 'l', 0, 0.1)});
    return {M, A};
  };
  return {paper: MALL_PAL.paper, label: true, signs: signWords(c), layer: autoLayer((p) => frame(p, true)),
    paint: (p) => { const {M} = frame(p, false); return {mild: lg(M.anchors, c, mildStand.at), autoFeet: {r: gA.r.map((v) => Math.round(v * 100) / 100), l: gA.l.map((v) => Math.round(v * 100) / 100)}}; }};
};

export const K0_SHOTS = [
  ['K0-CLIMB-TRACK', 'B01-SH05', A0, 46, climbTrack],
  ['K0-CLIMB-PROF', 'B04-SH01', B0, 84, climbProf],
  ['K0-SURGE-YANK', 'B04-SH03', C0, 96, surgeYank],
  ['K0-MARCH-SPOT', 'B04-SH04', D0, 85, marchSpot],
] as const;
