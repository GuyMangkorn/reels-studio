// EDU-EP56-LONG C06-S05-SH04 [17375, 17452), SET04-A, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S05-SH04.md).
// Boss G13 (30 Nov 2026). L124 "ขยะของเรา มาจองที่ไว้ก่อนโจ้แล้ว": wide on the floor, the landed bubble and the bag side by side, the bag in
// the best spot: the bright centre of the lamp light on the ooze, nearer the lens than the bubble so it reads (A3: at its real distance
// beside the bubble it is about 76 px; horizon hy 440 keeps it above the caption band at 3.9 m). Truck x 2.0 -> 1.6. Jo small inside, standing, sad (P01).
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {unproject} from '../creatures-c0203';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE, SET04_A} from '../set-floor';
import {easeIO, mix, type Pic56} from '../shots56';
import {floorBack, floorFront, joInside, r2, Z6} from './C06-S03-SH01';

const N = 77;
const HY = 440;
const BAG: V3 = (() => { const c = {...SET04_A, x: 1.8, hy: HY}, d = 3.9, q = unproject(c, [1180, c.hy + (c.f * (c.y - 0.06)) / d], d); return [q[0], 0.06, q[2]]; })();

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET04_A, hy: HY, x: mix(2.0, 1.6, easeIO(local / (N - 1)))}, o = FLOOR_BUBBLE;
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    joInside(p, c, o, t, {face: 'sad', log});
    const b = paintBagAt(p, c, [BAG[0], BAG[1] + 0.01 * Math.sin(t * 0.7), BAG[2]], t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h)}});
    floorFront(p, c, o);
    return {...L, camX: r2(c.x)};
  }};
};
