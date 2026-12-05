import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {figLog, lens, MILD, RIDER1, RIDER2} from '../cast62';
import {carryV, climbSteps, gaitAt, m0For, paintClimber, paintRider, riderAt, riderLevel, RUN62, swingHand} from '../climb62';
import {MALL_PAL, paintMall, runPhase, runRailYAt, signWords} from '../set-mall';
import {mix, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B01-SH05 (Boss W5.2 batch R, 5 Dec 2026; EDU-EP62-BOARD-R4): MILD "ตัวล่างวิ่งยังไม่เซ…", [222, 268), 46 f, memory insert.
// From the K0-CLIMB-TRACK proof (k0-proof.ts). MILD-RUN: stair-climb walk up the running flight (`climbSteps`, x 0.25, footfalls local 4, 15,
// 26, 37, first foot RIGHT, z 8.0 -> about 5.6, K0-03), lean 6 deg, arms swinging opposite, face happy, talk on L04 a (f225-263 = local 3-41).
// CAM-RUN-TRACK (K0-02): (1.00, y_M + 1.97, z_M - 1.30) trucking with her (start (1.00, 0.12, 6.70), end (1.00, 1.48, 4.35)), yaw -153 -> -147
// linear, pitch -22, f 900, hy 780. RIDER-1 (woman-long + commuter, z 6.35 at local 0) and RIDER-2 (man-parted + office, z 7.55) at x -0.25,
// P01 still on their treads, carried by `carryV(RUN62, t)` (K0-09). World time t = global / 30 for the RUN flight. Memory grade (D6).
export const FRAMES = 46;
const G0 = 222, P = 10.8, F0 = 4, tW = (l: number) => (G0 + l) / 30;
const FACE_UP: [number, number] = [0, -1], LEAN = 0.105;
const climb = climbSteps(RUN62, {x: 0.25, m0: m0For(RUN62, 6.82, 23, F0, P, tW(23)), f0: F0, P, first: 'r', k0: -2, k1: 6});
export const camAt = (l: number): YCam => lens(1.0, 0.12 + (0.905 * l) / 30, 6.7 - (1.567 * l) / 30, mix(-153, -147, l / 45), -22, 900, 780);
const RX = [-0.4, -0.25] as const; // F2-01: RIDER-1 x -0.25 -> -0.40, z 6.50 -> 5.90 at local 0 (cut-off head at the right edge)
const RIDERS = [{def: RIDER1, m: riderLevel(RUN62, 5.75, tW(0)), seed: 62700}, {def: RIDER2, m: riderLevel(RUN62, 7.55, tW(0)), seed: 62750}] as const;
/** Distance (m) from a planted foot to the nearest RUN riser (> 0.05 = the whole foot on one tread). */
const treadMargin = (z: number, t: number) => { const k = (z - 4.8 + runPhase(t)) / 0.4, fr = k - Math.floor(k); return Math.round(Math.min(fr, 1 - fr) * 40); }; // cm
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const shot = (local: number): Pic62 => {
  const c = camAt(local), t = tW(local), g = gaitAt(climb.steps, climb.start, local, {facing: FACE_UP}), cv = carryV(RUN62, t), atW = add(g.at, cv);
  const open = talkOpen(local, [[3, 41]]);
  return {
    paper: MALL_PAL.paper, label: true, grade: 'memory', signs: signWords(c),
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, t, deferRunNear: true});
      const riders = RIDERS.map((r, i) => ({...r, at: riderAt(RUN62, r.m, RX[i], t)}));
      const dist = (v: V3) => Math.hypot(v[0] - c.x, v[2] - c.z);
      type Item = {d: number; draw: () => unknown};
      const rh: (number[] | undefined)[] = [];
      const items: Item[] = riders.map((r, i) => ({d: dist(r.at), draw: () => { rh[i] = [Math.round(paintRider(p, c, r.def, r.at, G0 + local, r.seed)?.top ?? -1)]; }}));
      let mild: ReturnType<typeof paintClimber> | null = null;
      items.push({d: dist(atW), draw: () => (mild = paintClimber(p, c, {gait: g, carry: cv, facing: FACE_UP, global: G0 + local, forwardLean: LEAN, pose: 'P01', face: 'happy',
        faceState: {look: [0, -0.2], ...(open !== undefined ? {open} : {})},
        reachR: swingHand(MILD, atW, FACE_UP, 'r', -g.fwdR, 0.15, LEAN), reachL: swingHand(MILD, atW, FACE_UP, 'l', g.fwdR, 0.15, LEAN)}))});
      items.sort((a, b) => b.d - a.d).forEach((it) => it.draw());
      m.runNear?.();
      const M = mild as ReturnType<typeof paintClimber> | null, a = M?.anchors ?? null;
      const sh = a ? Math.min(a.rShoulder[1], a.lShoulder[1]) : 0, railY = a ? runRailYAt(c, a.head[0]) : null;
      const planted = (k: 'r' | 'l') => (M && M.swing[k] < 0 ? treadMargin(M.feet[k][2], t) : null);
      return {mild: figLog(a, camUnit(c, add(atW, [0, 1.3, 0]))), tread: {r: planted('r'), l: planted('l')}, railBelowShoulder: railY === null ? null : Math.round(railY - sh),
        riders: riders.map((r, i) => ({zcm: Math.round(r.at[2] * 100), head: rh[i], feet: camPoint(c, r.at)?.map(Math.round)})),
        zMcm: Math.round(atW[2] * 100)};
    },
  };
};
