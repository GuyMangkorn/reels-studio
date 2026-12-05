import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {autoLayer, ghostAlpha, paintAutoGait} from '../auto';
import {figLog, lens, MILD, RIDER1, RIDER2} from '../cast62';
import {carryV, climbSteps, gaitAt, m0For, paintClimber, paintClimberFeet, paintRider, riderAt, riderLevel, RUN62, swingHand} from '../climb62';
import {MALL_PAL, paintMall, runPhase, runRailYAt} from '../set-mall';
import {mix, seg, type Pic62} from '../shots62';

// EDU-EP62-SHORT B04-SH01 (Boss W5.2 batch R, 5 Dec 2026; EDU-EP62-BOARD-R4): "สมองเพิ่งจูนท่าเดินตามบันไดที่วิ่ง", [808, 892), 84 f, the replay.
// From the K0-CLIMB-PROF proof (k0-proof.ts). MILD-RUN in profile facing screen right: stair-climb walk up the running flight, footfalls local 9,
// 20, 31, 42, 52, 63, 74 (z 9.15 -> about 4.85), lean 6 -> 8 deg over local 0-63, arms swinging opposite, face neutral, no line. GHOST = the same
// gait and lean through the AUTO tint without hat or whistle, in the BrushCanvas layer at `ghostAlpha` (0.25 / 0.45 / 0.65 on local 20, 42,
// 63, each flash +0.2 for 4 f), AUTO's halo at 0.5 -> 1.0 (local 20 -> 63, no white rim), Mild's flip-flops repainted over it (masked below the
// ankles, K0-06). CAM-RUN-PROFILE (K0-02): (1.40, 0.28, 7.00) at local 42, trucking y +0.89, z -1.54 per second, yaw -90 -> -82 linear, pitch
// -12, f 650, hy 800. Riders (K0-09) at x -0.25: RIDER-1 ahead (z 6.0 at local 42), RIDER-2 behind (z 8.2), P01 still. Replay grade (D6) over
// the whole picture.
export const FRAMES = 84;
const G0 = 808, P = 10.83, F0 = 9, tW = (l: number) => (G0 + l) / 30;
const FACE_UP: [number, number] = [0, -1];
const climb = climbSteps(RUN62, {x: 0.25, m0: m0For(RUN62, 7.0, 42, F0, P, tW(42)), f0: F0, P, first: 'l', k0: -2, k1: 8});
export const camAt = (l: number): YCam => lens(1.4, 0.28 + (0.89 * (l - 42)) / 30, 7.0 - (1.54 * (l - 42)) / 30, mix(-90, -82, l / 83), -12, 650, 800);
const RIDERS = [{def: RIDER1, m: riderLevel(RUN62, 6.0, tW(42)), seed: 62700}, {def: RIDER2, m: riderLevel(RUN62, 8.2, tW(42)), seed: 62750}] as const;
const treadMargin = (z: number, t: number) => { const k = (z - 4.8 + runPhase(t)) / 0.4, fr = k - Math.floor(k); return Math.round(Math.min(fr, 1 - fr) * 40); }; // cm
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** GHOST halo strength: 0.5 from the first lock (local 20) rising to 1.0 at the third (63). */
const haloAt = (l: number) => mix(0.5, 1, seg(l, 20, 63));

export const shot = (local: number): Pic62 => {
  const c = camAt(local), t = tW(local), g = gaitAt(climb.steps, climb.start, local, {facing: FACE_UP}), cv = carryV(RUN62, t), atW = add(g.at, cv);
  const lean = mix(0.105, 0.14, seg(local, 0, 63)), ga = ghostAlpha(local);
  const reach = {reachR: swingHand(MILD, atW, FACE_UP, 'r', -g.fwdR, 0.15, lean), reachL: swingHand(MILD, atW, FACE_UP, 'l', g.fwdR, 0.15, lean)};
  const frame = (p: Painter, ghost: boolean) => {
    const m = paintMall(p, {cam: c, t, deferRunNear: true});
    const riders = RIDERS.map((r) => ({...r, at: riderAt(RUN62, r.m, -0.25, t)}));
    // riders at x -0.25 are beyond Mild (x 0.25) from the lens at x 1.40: far first
    const rh = riders.sort((a, b) => Math.hypot(b.at[0] - c.x, b.at[2] - c.z) - Math.hypot(a.at[0] - c.x, a.at[2] - c.z))
      .map((r) => ({zcm: Math.round(r.at[2] * 100), top: paintRider(p, c, r.def, r.at, G0 + local, r.seed)?.top}));
    const M = paintClimber(p, c, {gait: g, carry: cv, facing: FACE_UP, global: G0 + local, forwardLean: lean, pose: 'P01', face: 'neutral', faceState: {look: [0.3, -0.1]}, ...reach});
    if (ghost) {
      paintAutoGait(p, c, {gait: g, carry: cv, facing: FACE_UP, global: G0 + local, forwardLean: lean, pose: 'P01', face: 'neutral', faceState: {look: [0.3, -0.1]},
        hat: false, bag: false, halo: true, haloStrength: haloAt(local), seed: 62860, ...reach});
      paintClimberFeet(p, c, {gait: g, carry: cv, facing: FACE_UP});
    }
    m.runNear?.();
    return {M, rh};
  };
  return {
    paper: MALL_PAL.paper, label: true, grade: 'replay',
    layer: ga > 0 ? autoLayer((p) => frame(p, true), ga) : undefined,
    paint: (p: Painter) => {
      const {M, rh} = frame(p, false), a = M.anchors;
      const sh = a ? Math.min(a.rShoulder[1], a.lShoulder[1]) : 0, railY = a ? runRailYAt(c, a.head[0]) : null;
      const planted = (k: 'r' | 'l') => (M.swing[k] < 0 ? treadMargin(M.feet[k][2], t) : null);
      return {mild: figLog(a, camUnit(c, add(atW, [0, 1.3, 0]))), tread: {r: planted('r'), l: planted('l')}, railBelowShoulder: railY === null ? null : Math.round(railY - sh),
        ghost100: Math.round(ga * 100), halo100: Math.round(haloAt(local) * 100), riders: rh, zMcm: Math.round(atW[2] * 100), ground: camPoint(c, atW)?.map(Math.round)};
    },
  };
};
