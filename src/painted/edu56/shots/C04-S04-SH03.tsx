// EDU-EP56-LONG C04-S04-SH03 [9305, 9386), SET02-A, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S04-SH03.md).
// Boss G08 (30 Nov 2026). L070: Jo at J-STAND, both hands at his mouth (kit P12), disgusted; from f54 a small head shake (head cock
// +-5 deg, three swings, easing out by f75). Push z 3.40 -> 3.30.
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, JO_LAMP, r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 81;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const shake = local < 54 ? 0 : 5 * Math.sin(((local - 54) / 7) * Math.PI) * (1 - seg(local, 54, 76));
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    figure56(p, c, {def: JO4, at: J_STAND, pose: 'P12', face: 'disgusted', t, fig: {headCock: shake}, ...JO_LAMP}, 56040, log);
    log({cup: z4Front(p, c)});
    return {...L, headCock: r2(shake), camZ: r2(c.z)};
  }};
};
