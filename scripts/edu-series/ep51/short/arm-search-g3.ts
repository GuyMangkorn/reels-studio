// EDU-EP51 W5.2 G3 (Boss): grid search for seated front arm targets (offsets from the seated shoulder, m) that keep both bones within 1.05 x
// BONE as the kit paints them (same ratio as measure-g3.ts). Prints the best candidates for each wanted hand target.
//   node --import tsx scripts/edu-series/ep51/short/arm-search-g3.ts
import {BONE} from '../../../../src/painted/kit/cast';
import type {Painter} from '../../../../src/painted/kit/painter';
import {orbit} from '../../../../src/painted/edu51/set';
import {paintSeated, SEAT_ARMS, type ArmM} from '../../../../src/painted/edu51/jay';

const stub: any = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : stub), apply: () => stub});
const cam = orbit([1.10, 0.85, -0.30], 2.40, 6, 1.05, 1100, 0);
const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ratio = (r: ArmM, l: ArmM, fig = {}) => {
  const {a, u} = paintSeated(stub as Painter, cam, {hip: [1.35, 0.45, -0.30], feetZ: 0, face: 'worried', arms: {r, l}, fig});
  const L = BONE * u, f = (sh: number[], up: number[], h: number[]) => { const e = [2 * up[0] - sh[0], 2 * up[1] - sh[1]]; return Math.max(d(sh, e), d(e, h)) / L; };
  return {r: f(a!.rShoulder, a!.rUpper, a!.rHand), l: f(a!.lShoulder, a!.lUpper, a!.lHand), rh: (a!.feet[1] - a!.rHand[1]) / u, lh: (a!.feet[1] - a!.lHand[1]) / u};
};
console.log('raiseSheepish', ratio(SEAT_ARMS.raiseSheepish.r, SEAT_ARMS.raiseSheepish.l));
console.log('phoneThigh', ratio(SEAT_ARMS.phoneThigh.r, SEAT_ARMS.phoneThigh.l));
// RIGHT raise: hand x -0.06..-0.16, y 0.05..0.20; elbow x -0.12..-0.24, y -0.16..0.0
const R: {s: number; arm: ArmM; v: number; h: number}[] = [];
for (let tx = -0.16; tx <= -0.05; tx += 0.02) for (let ty = 0.04; ty <= 0.21; ty += 0.01) for (let vx = -0.26; vx <= -0.10; vx += 0.02) for (let vy = -0.18; vy <= 0.0; vy += 0.02) {
  const arm = {via: [vx, vy], to: [tx, ty]} as ArmM, q = ratio(arm, SEAT_ARMS.phoneThigh.l);
  if (q.r <= 1.04) R.push({s: ty - Math.abs(vy + 0.12) * 0.3, arm, v: q.r, h: q.rh});
}
R.sort((a, b) => b.s - a.s); console.log('RIGHT raise best', R.slice(0, 6).map((x) => `${JSON.stringify(x.arm)} r ${x.v.toFixed(2)} hand ${x.h.toFixed(2)}m`).join('\n'));
// LEFT lap cover: hand x -0.06..-0.16, y -0.36..-0.46
const Lc: {s: number; arm: ArmM; v: number; h: number}[] = [];
for (let tx = -0.18; tx <= -0.04; tx += 0.02) for (let ty = -0.46; ty <= -0.34; ty += 0.02) for (let vx = 0.0; vx <= 0.14; vx += 0.02) for (let vy = -0.28; vy <= -0.16; vy += 0.02) {
  const arm = {via: [vx, vy], to: [tx, ty]} as ArmM, q = ratio(SEAT_ARMS.phoneThigh.r, arm);
  if (q.l <= 1.04) Lc.push({s: -tx - Math.abs(ty + 0.44), arm, v: q.l, h: q.lh});
}
Lc.sort((a, b) => b.s - a.s); console.log('LEFT lap best', Lc.slice(0, 6).map((x) => `${JSON.stringify(x.arm)} l ${x.v.toFixed(2)} hand ${x.h.toFixed(2)}m`).join('\n'));
