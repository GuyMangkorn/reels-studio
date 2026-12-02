// EDU-EP56-LONG C06-S01-SH04 [14255, 14337), SET02-B, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH04.md).
// Boss G12 (30 Nov 2026). L103: the bubble keeps going down: the lamp pool in the black, specks rising past it (the bubble sinks), Jo small
// inside at J-STAND (kit P01, sad, head bowed a little) after "can I go home?". The gauge rolls (Hud56). Dolly z 9.0 -> 8.6, inOutSine.
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {easeIO, mix, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, LOOK6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 82;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9.0, 8.6, easeIO(local / (N - 1)))};
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t, LOOK6));
    figure56(p, c, {def: JO6, at: J_STAND, pose: 'P01', face: 'sad', t, fig: {nod: [0, 0.05]}, ...JO_LAMP6}, 57300, log);
    log({cup: z6Front(p, c, LOOK6)});
    return {...L, camZ: Math.round(c.z * 100) / 100};
  }};
};
