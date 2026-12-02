import {hardFill, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circlePts, h01, H56, paintHalo, paintRamp, W56} from './cast56';

// SET02 COLUMN water per light-arc zone (Film W3.1, 30 Nov 2026; EDU-EP56-BRIEF-R1 "Light arc per depth zone", B56-05 start point).
// The water is a flat vertical ramp in the zone's keys, a few soft haze washes, world-space particles that drift up past the bubble at the
// descent speed (+0.25 m/s; seek-safe: position = f(t)), sun shafts in Z1-Z2, living lights in Z3+. Particles are washes, never textured
// fills (DF-20261031-paint-seed-defer cost budget, SP56-2).
// Boss A0 (W5.2, 30 Nov 2026; EDU-EP56-BOARD-R2): hardened in place, owner A0 only. The creatures moved to creatures-c0203.ts (A4);
// `paintGlow` stays here as the shared living light. B56-05 zone grade: `Z0` (the boat, for the bubble on deck), `zoneAt` (gauge depth ->
// zone), the reef colour drain `REEF`/`drained` (L031, three steps) and `gradeTo` (any key pulled toward the zone's water).

export type ZoneId = 'Z0' | 'Z1' | 'Z2' | 'Z3' | 'Z4' | 'Z5' | 'Z6';
export type Zone = {top: string; bottom: string; via?: string; haze: string; particle: string; partOp: number; shafts?: number; glass: string; glassOp: number; rim: string; brass: string};
export const ZONES: Record<ZoneId, Zone> = {
  // Z0 boat (A0, `estimated` from the brief's light arc: sky #f6c98a -> #7fa7c9, sea #1f5c8c): the bubble on deck in low sun (C01-S02-SH05 on)
  Z0: {top: '#f6c98a', via: '#7fa7c9', bottom: '#1f5c8c', haze: '#fbe6c4', particle: '#ffffff', partOp: 0, glass: '#eef8fb', glassOp: 28, rim: '#ffffff', brass: '#d4a44a'},
  Z1: {top: '#7fd0dc', via: '#4fb0cc', bottom: '#2f8fb8', haze: '#bdeef0', particle: '#e9fbff', partOp: 150, shafts: 1, glass: '#d8f6f6', glassOp: 40, rim: '#e9fdff', brass: '#c9973f'},
  Z2: {top: '#3f8fbf', bottom: '#1d3f66', haze: '#6fb2d6', particle: '#cfe8f6', partOp: 110, shafts: 0.5, glass: '#9cc9e2', glassOp: 35, rim: '#cfe8f6', brass: '#8f8a6a'},
  Z3: {top: '#141d3a', bottom: '#0b1024', haze: '#1f2c52', particle: '#5f7fb0', partOp: 90, glass: '#2a3c6a', glassOp: 60, rim: '#6f8fc8', brass: '#5a5a5a'},
  Z4: {top: '#0e1626', via: '#070a12', bottom: '#05070c', haze: '#14203a', particle: '#f3e6c8', partOp: 120, glass: '#3a3428', glassOp: 50, rim: '#e9d6b0', brass: '#c9973f'},
  Z5: {top: '#0a1a1e', via: '#061012', bottom: '#04060a', haze: '#123034', particle: '#d8d4c8', partOp: 150, glass: '#3a3428', glassOp: 50, rim: '#e3d3b2', brass: '#c9973f'},
  Z6: {top: '#05070e', bottom: '#030409', haze: '#0b1020', particle: '#d8d4c8', partOp: 120, glass: '#3a3428', glassOp: 50, rim: '#e3d3b2', brass: '#c9973f'},
};

/** Water zone by gauge depth in metres (brief "Light arc per depth zone": Z1 0-30, Z2 30-200, Z3 200-1,000, Z4 1-4 km, Z5 4-6 km,
 *  Z6 6-10.9 km). The gauge reads 0 in every C01 shot, under water too, so `Z0` is chosen by the set (SET01), never by depth. */
export const zoneAt = (depthM: number): ZoneId => depthM < 30 ? 'Z1' : depthM < 200 ? 'Z2' : depthM < 1000 ? 'Z3' : depthM < 4000 ? 'Z4' : depthM < 6000 ? 'Z5' : 'Z6';
/** A colour pulled toward the zone's mid water by `k` 0..1 (shirts, props and creatures losing their colour with depth). */
export const gradeTo = (col: string, z: Zone, k: number) => mixColor(col, mixColor(z.top, z.bottom, 0.5), Math.min(1, Math.max(0, k)));
/** Reef colours of LF56-02 and the order they drain at L031 (orange first, then yellow, then green; red went with the tee at L025). */
export const REEF = {orange: '#f29a2e', yellow: '#f2d33a', green: '#5fc46a'} as const;
const DRAIN_RANK: Record<keyof typeof REEF, number> = {orange: 0, yellow: 1, green: 2};
/** B56-05 drain: `step` 0..3 (continuous; 1 = orange gone, 2 = yellow gone, 3 = green gone): the reef colour graded to Z2 blue. */
export const drained = (name: keyof typeof REEF, step: number, k = 0.85) => gradeTo(REEF[name], ZONES.Z2, k * Math.min(1, Math.max(0, step - DRAIN_RANK[name])));

export const paintWater = (p: Painter, z: Zone, S = 56500) => {
  paintRamp(p, S, z.top, z.bottom, z.via);
  for (let i = 0; i < 5; i++) {
    const x = h01(S + i) * W56, y = 120 + h01(S + 10 + i) * (H56 - 240), rx = 260 + h01(S + 20 + i) * 380;
    washAt(p, S + 40 + i, z.haze, 34, circlePts(x, y, rx, rx * 0.45, 24), 0.2, 0.2);
  }
};

/** Sun shafts from the upper left (Z1, Z2): slanted soft quads, strength `k`. */
export const paintShafts = (p: Painter, k: number, t = 0, S = 56550) => {
  for (let i = 0; i < 6; i++) {
    const x0 = -200 + i * 330 + h01(S + i) * 120, w0 = 40 + h01(S + 9 + i) * 70, sway = Math.sin(t * 0.4 + i) * 20;
    const x1 = x0 + 520 + sway, w1 = w0 * 2.6;
    washAt(p, S + 20 + i, '#f2fdff', 46 * k, [[x0, -10], [x0 + w0, -10], [x1 + w1, H56 + 10], [x1, H56 + 10]], 0.1, 0.1);
  }
};

/** World particles in a box around the bubble, drifting up at `rise` m/s; washes sized by depth. Returns the count drawn. */
export const paintParticles = (p: Painter, c: YCam, z: Zone, o: {n: number; t: number; rise?: number; box?: [V3, V3]; size?: number; col?: string; op?: number; lit?: {at: V3; reach: number; col: string}}, S = 56600) => {
  const [lo, hi] = o.box ?? [[-6, -4, -10], [6, 4, 2.6]], rise = o.rise ?? 0.25, H = hi[1] - lo[1];
  let n = 0;
  for (let i = 0; i < o.n; i++) {
    const x = lo[0] + h01(S + i * 3) * (hi[0] - lo[0]), zz = lo[2] + h01(S + i * 3 + 1) * (hi[2] - lo[2]);
    const y = lo[1] + ((((h01(S + i * 3 + 2) * H + rise * o.t) % H) + H) % H);
    const v: V3 = [x, y, zz], q = camPoint(c, v, 0.3);
    if (!q || q[0] < -20 || q[0] > W56 + 20 || q[1] < -20 || q[1] > H56 + 20) continue;
    const r = Math.max(1.2, camUnit(c, v) * (o.size ?? 0.012) * (0.6 + h01(S + i * 7) * 0.8));
    let col = o.col ?? z.particle, op = o.op ?? z.partOp;
    if (o.lit) { const dd = Math.hypot(x - o.lit.at[0], y - o.lit.at[1], zz - o.lit.at[2]); const k = Math.max(0, 1 - dd / o.lit.reach); col = mixColor(z.haze, o.lit.col, k); op = op * (0.25 + 0.75 * k); }
    washAt(p, S + 1000 + i, col, op, circlePts(q[0], q[1], r, r, 8), 0.05, 0.05);
    n++;
  }
  return n;
};

/** A living light: halo and a bright core (Z3+), radius in px. */
export const paintGlow = (p: Painter, [x, y]: Pt, r: number, col: string, S: number, core = '#f4ffff') => {
  paintHalo(p, S, [x, y], r * 3.2, col, 120, 4);
  hardFill(p, S + 9, core, circlePts(x, y, Math.max(1.5, r * 0.55), undefined, 10));
};
