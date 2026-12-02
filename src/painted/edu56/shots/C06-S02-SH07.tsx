// EDU-EP56-LONG C06-S02-SH07 [15712, 15847), SET02-A, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH07.md).
// Boss G12 (30 Nov 2026). L113 (narrator): Jo at J-STAND, arms crossed (kit P03 front), suspicious and unimpressed, looks round at the
// black: eyes and a small head turn go left (f10-40), right (f55-85), then back to the lens with a flat look (f100-120). Empty water
// outside. Push z 3.40 -> 3.30, inOutSine. Cue -a (collage tails) needs no picture.
import {J_STAND, logDisc, SET02} from '../bubble';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, kit6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 135;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  // look: 0 -> -1 (his right, screen left) -> +1 (screen right) -> 0.3 (back toward the lens, still doubtful)
  const look = mix(mix(mix(0, -1, seg(local, 10, 40)), 1, seg(local, 55, 85)), 0.3, seg(local, 100, 120));
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t));
    paintPosed56(p, {c, def: JO6, at: J_STAND}, kit6('P03', {nod: [0.03 * look, 0]}, {brow: 'quirk', eyes: 'half', look: [0.9 * look, -0.1], mouth: 'flat', squint: 0.3}),
      {face: 'suspicious', S: 57100, t, ...JO_LAMP6}, log);
    log({cup: z6Front(p, c)});
    return {...L, look: Math.round(look * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
