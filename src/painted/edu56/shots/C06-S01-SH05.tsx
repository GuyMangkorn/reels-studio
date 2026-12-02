// EDU-EP56-LONG C06-S01-SH05 [14337, 14554), SET02-B, Z6 lamp, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH05.md).
// Boss G12 (30 Nov 2026). L104, 8 km: the lamp pool empty at f0; a small pale hadal snailfish (A6 `paintSnailfish` on its `SNAILFISH_B`
// path, near the lens with lamp spill so it reads about 115 px) swims slowly in from the left, in by f49 (cue -a tail swish), and on
// past the bubble to the right. Jo small inside at J-STAND (kit P01) watches it: sad, surprised as it arrives (f49), then a soft smile.
// Truck x 2.20 -> 2.60 with the fish, inOutSine. Gauge `8,000 ม.` is Hud56's.
import {J_STAND, logDisc, SET02} from '../bubble';
import {figure56} from '../cast56';
import {paintSnailfish, SNAILFISH_B} from '../creatures-c0506';
import {easeIO, mix, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, LOOK6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 217;

export const shot = (local: number): Pic56 => {
  const t = local / 30, u = local / (N - 1), c = {...SET02.B, x: mix(2.2, 2.6, easeIO(u))};
  const face = local < 46 ? 'sad' : local < 110 ? 'surprised' : 'happy';
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t, LOOK6));
    figure56(p, c, {def: JO6, at: J_STAND, pose: 'P01', face, t, ...JO_LAMP6}, 57300, log);
    log({cup: z6Front(p, c, LOOK6)});
    const f = paintSnailfish(p, c, SNAILFISH_B.at(u), SNAILFISH_B.len, {t, lit: SNAILFISH_B.lit});
    return {...L, fish: f ? {snout: f.snout.map(Math.round), tail: f.tail.map(Math.round), len: Math.round(Math.hypot(f.snout[0] - f.tail[0], f.snout[1] - f.tail[1]))} : null};
  }};
};
