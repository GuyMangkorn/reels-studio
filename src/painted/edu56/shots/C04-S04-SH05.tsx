// EDU-EP56-LONG C04-S04-SH05 [9487, 9610), SET02-A, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S04-SH05.md).
// Boss G08 (30 Nov 2026). L072: Jo at J-STAND, chin in hand (kit P02), suspicious, seriously wondering; the head tips a little toward the
// hand as he thinks (head cock 0 -> 4 deg by f60), then holds on the face to f115 (cue -a). Push z 3.40 -> 3.30.
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 123;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))}, cock = -4 * seg(local, 10, 60);
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    figure56(p, c, {def: JO4, at: J_STAND, pose: 'P02', face: 'suspicious', t, fig: {headCock: cock}, ...JO_LAMP}, 56040, log);
    log({cup: z4Front(p, c)});
    return {...L, headCock: r2(cock), camZ: r2(c.z)};
  }};
};
