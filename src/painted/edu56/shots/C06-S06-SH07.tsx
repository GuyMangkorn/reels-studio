// EDU-EP56-LONG C06-S06-SH07 [18404, 18507), SET04-A, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH07.md).
// Boss G14 (30 Nov 2026). L132 "ก็คลื่นมือถือแทบไม่ผ่านน้ำทะเลนี่นา": wide, the landed bubble on the floor, Jo small inside, kneeling side-on with
// the phone held out (SH08's pose, A1 `kneelPhone56`), a tiny cold screen glow in his hand; the bag drifts by in front, right to left,
// above the ooze. SET04-A (yaw -10, A3) dolly z 6.5 -> 7.0 (in-out, f0-102). No character action: held.
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {paintHalo} from '../cast56';
import {kneelPhone56, paintPosed56} from '../poses56';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE, SET04_A} from '../set-floor';
import {easeIO, mix, type Pic56} from '../shots56';
import {floorBack, floorFront, JO6, r2, Z6} from './C06-S03-SH01';
import {JO_KNEEL} from './C06-S06-SH02';

const N = 103;

export const shot = (local: number): Pic56 => {
  const t = local / 30, u = local / (N - 1), c = {...SET04_A, z: mix(6.5, 7.0, easeIO(u))}, o = FLOOR_BUBBLE;
  const bag: V3 = [mix(2.6, 1.5, u), 0.55 + 0.04 * Math.sin(t * 0.9), 3.2 + 0.05 * Math.sin(t * 0.6)];
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const pl = {c, def: JO6, at: JO_KNEEL}, kp = kneelPhone56(pl);
    paintPosed56(p, pl, kp, {face: 'tired', S: 57900, t: 0, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}}, log);
    const ph = kp.marks.phone;
    if (ph) paintHalo(p, 61900, ph, 26, '#cfe4ff', 110, 4); // the tiny screen glow, readable at 640 px
    floorFront(p, c, o);
    const b = paintBagAt(p, c, bag, t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h), bottom: Math.round(b.centre[1] + b.h / 2)}});
    return {...L, camZ: r2(c.z), phone: ph?.map(Math.round)};
  }};
};
