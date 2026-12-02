// EDU-EP56-LONG C06-S03-SH03 [16184, 16309), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S03-SH03.md).
// Boss G13 (30 Nov 2026). L116: Jo, the bubble still hovering 0.5 m above the floor, slumped against the left glass (P01, tired): weight on
// both feet, knees a little bent, shoulders leaning into the glass, head down. Held; only camera and water move. SET04-B raised with the
// bubble (eye 1.15 + 0.5, horizon hy 400) so the 0.5 m gap shows: the glass bottom, the dark water, then the lamp's light on the ooze.
// Push z 3.40 -> 3.25. Shared with the other SET04-B shots: `floorB`.
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {SET04_B0} from '../set-floor';
import {easeIO, mix, type Pic56} from '../shots56';
import {floorBack, floorFront, HOVER, joAt, JO6, r2, Z6} from './C06-S03-SH01';
import {figure56} from '../cast56';

/** SET04-B at push position `z`; `lift` raises the lens with a hovering bubble, `hy` its horizon. */
export const floorB = (z: number, lift = 0, hy = 540): YCam => ({...SET04_B0, z, y: SET04_B0.y + lift, hy});

/** Sheen crescent at the upper right (picture degrees): the default upper-left one crossed Jo's head and raised arms. */
export const SHEEN_B: [number, number] = [292, 330];

const N = 125;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.25, easeIO(local / (N - 1))), 0.5, 400), o: V3 = HOVER;
  const breathe = Math.sin(t * 1.6) * 0.006;
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    figure56(p, c, {def: JO6, at: joAt(o, -0.62, 0.12), pose: 'P01', face: 'tired', t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08},
      fig: {crouch: 0.12, lean: -0.1, headCock: -9, nod: [0, -0.05], rise: -0.02 + breathe}}, 57900, log);
    floorFront(p, c, o, SHEEN_B);
    return {...L, camZ: r2(c.z)};
  }};
};
