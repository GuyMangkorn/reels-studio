// EDU-EP56-LONG C06-S02-SH05 [15331, 15480), SET02-B, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH05.md).
// Boss G12 (30 Nov 2026). L111: the amphipod swarm round the bubble (A6 `paintAmphipodSwarm`, back and front layers) swims away and down
// and fades by f27 (`leave` [0, 0.9] s); then the water is empty again. Jo small inside at J-STAND (kit P01), whispering f4-143 (kit
// `whisper` face, small mouth opening on the syllables). Push z 9.0 -> 8.7, inOutSine. Cue -a hush from f4.
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {paintAmphipodSwarm} from '../creatures-c0506';
import {easeIO, mix, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, LOOK6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 149;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9.0, 8.7, easeIO(local / (N - 1)))};
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    let back = 0;
    logDisc(log, z6Back(p, c, t, LOOK6, () => { back = paintAmphipodSwarm(p, c, t, {layer: 'back', len: 0.07}); }));
    figure56(p, c, {def: JO6, at: J_STAND, pose: 'P01', face: 'whisper', t, ...JO_LAMP6}, 57300, log);
    log({cup: z6Front(p, c, LOOK6)});
    const front = paintAmphipodSwarm(p, c, t, {layer: 'front', len: 0.07});
    return {...L, swarm: back + front, camZ: Math.round(c.z * 100) / 100};
  }};
};
