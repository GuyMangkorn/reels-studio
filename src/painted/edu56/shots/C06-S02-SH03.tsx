// EDU-EP56-LONG C06-S02-SH03 [15039, 15256), SET02-D, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH03.md).
// Boss G12 (30 Nov 2026). L109: one amphipod on a sunken twig drifting by just outside the glass, near the lens (A6 bench `AMPH-D3`:
// `paintTwig` 760 px, the amphipod 130 px at the notch via `amphipodAt`); it chews from f100 (jaws working, the notch deepens; cue -a at
// f107). Behind the glass Jo stands at J-STAND (kit P01, surprised -> happy), looking at it. Push 0.08 m along the view, inOutSine.
// Decision (recorded in build-notes/boss-g12.md): the sheet's scale cue "sized against Jo's hand behind the glass" cannot be met at
// SET02-D: no standing mark puts his palm on the glass toward this lens with his head in frame, and an amphipod at the glass would be
// about 40 px (jaws unreadable at 640). The twig (a known size, about 6x the animal) carries the "a few cm" read instead.
import type {YCam} from '../../kit/ycam';
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {amphipodAt, paintAmphipodPx} from '../creatures-c0506';
import {paintTwig} from '../props-floor';
import {easeIO, seg, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, LOOK6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 217, CHEW = 100;
/** Move the camera `m` metres along its view direction. */
const push = (c: YCam, m: number): YCam => ({...c, x: c.x + Math.sin(c.yaw) * m, z: c.z - Math.cos(c.yaw) * m});

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = push(SET02.D, 0.08 * easeIO(local / (N - 1)));
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t, LOOK6));
    figure56(p, c, {def: JO6, at: J_STAND, pose: 'P01', face: local < 60 ? 'surprised' : 'happy', t, ...JO_LAMP6}, 57300, log);
    log({cup: z6Front(p, c, LOOK6)});
    const tw = paintTwig(p, [1180 + 40 * Math.sin(t * 0.3), 470 + 10 * Math.sin(t * 0.5)], 760, -0.12, seg(local, CHEW, N - 1, (x) => x));
    const lenPx = 130, at = amphipodAt(tw.chew, lenPx, -1, 0.15);
    const a = paintAmphipodPx(p, at, lenPx, {dir: -1, ang: 0.15, t, chew: local >= CHEW ? 1 : 0, step: 0.6});
    return {...L, amph: {at: a.at.map(Math.round), mouth: a.mouth.map(Math.round)}, chew: local >= CHEW};
  }};
};
