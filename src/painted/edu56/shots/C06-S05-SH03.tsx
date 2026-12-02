// EDU-EP56-LONG C06-S05-SH03 [17111, 17375), SET04-C, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S05-SH03.md).
// Boss G13 (30 Nov 2026). L123, the serious wow: the plastic bag close on the floor, handles up, drifting in the lamp light; a long hold,
// the bag swaying slowly. Bag at `floorAtYaw(c, 800, 0.9)` lifted to y 0.18 (A3: y 0.14 lets its lower edge into the caption band); the
// lens turned 35 deg left so Jo's legs are out of frame; the bubble's brass band then sat in the gauge box at the
// top right edge, so the bubble is left out (it is beside the lens, off frame; at -50/-60 its glass projects into large pale bands) (the bag is the hero object, UT02).
// Push z 2.0 -> 1.8, slow, over the whole shot.
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, type Pic56} from '../shots56';
import {floorAtYaw, floorBack, floorC, r2, Z6} from './C06-S03-SH01';

const N = 264, YAW = -35;
const BAG: V3 = (() => { const q = floorAtYaw(floorC(2.0, undefined, YAW), 800, 0.9); return [q[0], 0.18, q[2]]; })();

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorC(mix(2.0, 1.8, easeIO(local / (N - 1))), undefined, YAW), o = FLOOR_BUBBLE;
  const at: V3 = [BAG[0] + 0.02 * Math.sin(t * 0.5), BAG[1] + 0.012 * Math.sin(t * 0.7 + 1), BAG[2]];
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {n: 90, bubble: false}));
    const b = paintBagAt(p, c, at, t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h), bottom: Math.round(b.centre[1] + b.h / 2)}});
    return {...L, camZ: r2(c.z)};
  }};
};
