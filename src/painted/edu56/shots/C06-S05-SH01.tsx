// EDU-EP56-LONG C06-S05-SH01 [16884, 16975), SET04-C, Z6, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S05-SH01.md).
// Boss G13 (30 Nov 2026). L121: at the lamp's edge something white flutters on the floor, unreadable (CL02 still hidden). The bag (A3
// `paintBagAt`) lies 3.6 m out at the rim of the lamp light, right of frame centre (lens turned 35 deg left: the glass is an edge at the right, Jo out of frame), veiled by the dark and fluttering fast; it brightens from
// f0 (lamp edge) to f45 as the push brings it nearer the light's reach. Push z 3.0 -> 2.7. The landed bubble's lit glass at the right.
import {washAt} from '../../kit/draw';
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {circlePts} from '../cast56';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorC, floorFront, r2, Z6} from './C06-S03-SH01';

const N = 91;
export const BAG_FAR: V3 = [-2.3, 0.04, -0.3];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorC(mix(3.0, 2.7, easeIO(local / (N - 1))), undefined, -35), o = FLOOR_BUBBLE, seen = seg(local, 0, 45);
  const at: V3 = [BAG_FAR[0] + 0.03 * Math.sin(t * 2.3), BAG_FAR[1] + 0.05 * Math.max(0, Math.sin(t * 3.1)), BAG_FAR[2]];
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const b = paintBagAt(p, c, at, t * 7, 59600);
    if (b) { // the dark at the lamp's edge: a veil that thins as it catches the light; keeps it a white flutter, not a readable bag
      const [x, y] = b.centre, r = b.h * 0.75;
      washAt(p, 59640, '#0b0a09', Math.round(mix(120, 60, seen)), circlePts(x, y + r * 0.1, r * 1.3, r, 24), 0.35, 0.5);
      log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h)}});
    }
    floorFront(p, c, o);
    return {...L, camZ: r2(c.z), seen: r2(seen)};
  }};
};
