// EDU-EP56-LONG C04-S05-SH01 [9610, 9798), SET02-B, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH01.md).
// Boss G09 (30 Nov 2026). L073: wide; the lamp-lit bubble sinks (the particles stream up past it faster than the C04-S04 drift, the only
// sinking cue at a fixed lens), the gauge 2,000 -> 3,000 is the Hud56 overlay's. Jo at J-STAND, P01 neutral, faces the lens; from f140 he
// turns toward the cup (world facing eased from the lens to +85 deg, so the kit view runs front -> front-right quarter -> right profile by
// f158: the cut-on-turn into SH02). Full-size cup on its string. Dolly z 9.0 -> 8.4, inOutSine.
// Also exports the G09 helpers for C04-S05: `sinkBack` (Z4 plate with a sinking rise), `sinkFront` (cup at a scale + bubble front),
// `joAt` (Jo under the lamp through kit `paintFigureAt`, with `facing`/`faceState`, logged like `figure56`).
import {armBones, type Arm, type FigPose} from '../../kit/cast';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {mixColor, type Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {J_STAND, LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintCup, paintLampPool, SET02, type BubbleLook} from '../bubble';
import {paintParticles, paintWater} from '../column';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {shoulder56} from '../cast56';
import {JO4, JO_LAMP, LOOK4, r2, Z4} from './C04-S03-SH02';

/** Z4 water, lamp pool, particles rising at `rise` m/s (the bubble sinking past them) and the bubble's back half; `dim` 0..1 blackens the
 *  open water under the pool (C04-S05-SH06 "into black"). */
export const sinkBack = (p: Painter, c: YCam, t: number, rise = 0.55, pool = 110, dim = 0) => {
  // `dim`: the water ramp and haze go to black (a full-frame black wash turned the warm pool teal or grey, v2/v3), the pool keeps its warmth
  const k = 0.9 * dim, W = dim > 0 ? {...Z4, top: mixColor(Z4.top, '#010103', k), via: Z4.via ? mixColor(Z4.via, '#010103', k) : undefined, bottom: mixColor(Z4.bottom, '#010103', k), haze: mixColor(Z4.haze, '#010103', k)} : Z4;
  paintWater(p, W); paintLampPool(p, c, [0, 0, 0], 3 - 0.6 * dim, '#fff0d6', pool);
  paintParticles(p, c, Z4, {n: 170, t, rise, lit: {at: LAMP, reach: 3, col: '#fff0d6'}});
  return paintBubbleBack(p, c, LOOK4);
};
/** The cup at `scale` (1 full, 0.5 the shot glass after C04-S05-SH02) and the bubble's front half. */
export const sinkFront = (p: Painter, c: YCam, scale = 1, extra: Partial<BubbleLook> = {}) => {
  paintBubbleFront(p, c, {...LOOK4, ...extra});
  const cup = paintCup(p, c, [0, 0, 0], scale, 56300, 0.12);
  return cup;
};
const r0 = (n: number) => Math.round(n);
/** AN04 measure for a front-view arm of Jo at `at`: with `via`, the longer segment over its bone; without, the reach over both bones (x 1000). */
export const armRatio56 = (c: YCam, at: V3, arm: Arm | undefined, side: 'r' | 'l', fig: Partial<FigPose> = {}) => {
  if (!arm) return null;
  const sh = shoulder56(c, JO4, at, side, 'front', fig), u = camUnit(c, at), [b1, b2] = armBones(JO4), d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const k = arm.via ? Math.max(d(arm.via, sh) / (b1 * u), d(arm.to, arm.via) / (b2 * u)) : d(arm.to, sh) / ((b1 + b2) * u);
  return {[side + 'Ratio1000']: Math.round(k * 1000)}; // the SHOT56 log rounds numbers to integers
};
/** Jo (lamp tee) at `at` under the lamp light; `o` = kit `paintFigureAt` options (pose, face, faceState, facing, fig ...). */
export const joAt = (p: Painter, c: YCam, o: Omit<FigureAtOpts, 'at'> & {at?: V3}, S: number, log: (o: object) => void, name = 'jo') => {
  const a = paintFigureAt(p, c, JO4, {at: J_STAND, seed: S, shadow: {color: JO_LAMP.shadow, op: 60}, tint: JO_LAMP.tint, ...o});
  if (a) log({[name]: {top: r0(a.top), bottom: r0(a.bottom), h: r0(a.bottom - a.top), headTop: r0(a.headTop), chin: r0(a.chin), face: r0(a.chin - a.headTop), head: a.head.map(r0), rHand: a.rHand.map(r0), lHand: a.lHand.map(r0)}});
  return a;
};

type P2 = [number, number];
const lerp2 = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
/**
 * One arm chain from kit pose arm `a0` to `a1` (front view, both with `via`) at `k`: the wrist travels the straight path between the two
 * (plus a screen-x `bow` px, largest mid-move) and the elbow is a two-bone solve on Jo's own bones (`armBones`, AN04) with the elbow on the
 * `side` (-1 screen left, +1 right). The kit poses' own elbows are blended in over the first and last 30 %, so k 0 and 1 are the poses;
 * `elbow` 'down' picks the lower of the two solves (hands rising to the face: elbows stay down, not winged out);
 * `solveEnd`: the end keeps the solved elbow on the cast's bones (the kit pose's own elbow is shorter, e.g. P12 0.84) and holds it.
 */
export const armMove56 = (c: YCam, at: V3, side: 'r' | 'l', a0: Arm, a1: Arm, k0: number, bow = 0, fig: Partial<FigPose> = {}, solveEnd = false, elbow: 'out' | 'down' = 'out'): Arm => {
  if (k0 <= 0) return a0;
  if (k0 >= 1 && !solveEnd) return a1;
  const k = Math.min(1, k0);
  const sh = shoulder56(c, JO4, at, side, 'front', fig), u = camUnit(c, at), [b1, b2] = armBones(JO4), l1 = b1 * u, l2 = b2 * u;
  const w0 = lerp2(a0.to as P2, a1.to as P2, k), w: P2 = [w0[0] + bow * Math.sin(Math.PI * k), w0[1]];
  // the wrist kept inside the reach ring: not past both bones, and not closer to the shoulder than the fold allows (a wrist path crossing
  // near the shoulder sent the elbow off to 2.4x bone, v4)
  let d = Math.max(1e-3, Math.hypot(w[0] - sh[0], w[1] - sh[1]));
  const max = (l1 + l2) * 0.985, min = Math.abs(l1 - l2) + 0.35 * Math.min(l1, l2), dc = Math.min(max, Math.max(min, d));
  const t: P2 = lerp2(sh as P2, w, dc / d); d = dc;
  const ux = (t[0] - sh[0]) / d, uy = (t[1] - sh[1]) / d, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const e1: P2 = [sh[0] + ux * a - uy * h, sh[1] + uy * a + ux * h], e2: P2 = [sh[0] + ux * a + uy * h, sh[1] + uy * a - ux * h];
  const el = elbow === 'down' ? (e1[1] > e2[1] ? e1 : e2) : (e1[0] - e2[0]) * (side === 'r' ? -1 : 1) > 0 ? e1 : e2;
  const kin = ease(k / 0.3), kout = solveEnd ? 0 : ease((k - 0.7) / 0.3);
  const via = lerp2(lerp2((a0.via ?? el) as P2, el, kin), (a1.via ?? el) as P2, kout), to = lerp2(lerp2(a0.to as P2, t, kin), a1.to as P2, kout);
  return {...a1, to, via};
};

const N = 188, TURN0 = 140, TURN1 = 158;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9.0, 8.4, easeIO(local / (N - 1)))};
  // facing: toward the lens (exact front) -> 85 deg toward +x (profile right, toward the cup)
  const f0 = Math.atan2(c.x - J_STAND[0], c.z - J_STAND[2]), turn = seg(local, TURN0, TURN1), a = f0 + turn * (85 * Math.PI) / 180;
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t));
    joAt(p, c, {pose: 'P01', face: 'neutral', t, facing: [Math.sin(a), Math.cos(a)], faceState: turn > 0 ? {look: [0.7, 0.1]} : undefined}, 56040, log);
    log({cup: sinkFront(p, c, 1)});
    return {...L, turnDeg: Math.round(turn * 85), camZ: r2(c.z)};
  }};
};
