// EDU-EP56-LONG C06-S04-SH02 [16543, 16635), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S04-SH02.md).
// Boss G13 (30 Nov 2026). L118 "ถึงแล้ว! ผมคือคนแรกในโลก!": Jo leaps up with his arms in a V (P08), laughing. f0-5 dip (knees bend, arms
// swing up from P01 to P08 through `poseMix`), f5-21 the leap (feet 0.22 m off the glass floor), f21-27 the landing dip, then a second
// smaller hop f30-42 and P08 held to the end (f46 accept). Push z 3.40 -> 3.25. Landed bubble, silt ring.
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {figure56} from '../cast56';
import {FLOOR_BUBBLE} from '../set-floor';
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';
import {add, floorBack, floorFront, joAt, JO6, r2, Z6} from './C06-S03-SH01';
import {floorB, SHEEN_B} from './C06-S03-SH03';

const N = 92;
/** Feet height of a hop between frames a and b (parabola, peak `h` m). */
const hop = (local: number, a: number, b: number, h: number) => { const u = (local - a) / (b - a); return u > 0 && u < 1 ? 4 * h * u * (1 - u) : 0; };

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.25, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const lift = hop(local, 5, 21, 0.22) + hop(local, 30, 42, 0.1);
  const dip = 0.28 * bump(local, 3, 4) + 0.22 * bump(local, 23, 4) + 0.12 * bump(local, 29, 3) + 0.12 * bump(local, 43, 3);
  const at = add(joAt(o, -0.4, 0.15), [0, lift, 0]), arms = seg(local, 0, 6);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const g = camPoint(c, at), u = camUnit(c, at);
    const m = g && arms < 1 ? poseMix('P01', 'P08', arms, JO6, g, u, 'front') : {};
    figure56(p, c, {def: JO6, at, pose: 'P08', face: 'laugh', t, shadow: lift > 0.02 ? undefined : '#2a241c', tint: {to: '#3a2414', u: 0.08},
      fig: {...m, crouch: dip, rise: lift > 0 ? 0.02 : 0}}, 57900, log);
    floorFront(p, c, o, SHEEN_B);
    return {...L, camZ: r2(c.z), lift: r2(lift), arms: r2(arms)};
  }};
};
