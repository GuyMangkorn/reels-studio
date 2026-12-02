// EDU-EP56-LONG C05-S01-SH03 [10805, 10865), SET02-B, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH03.md).
// Boss G10 (30 Nov 2026). L080: the snow starts. The lamp pool in black is empty at f0; from f14 the first flakes appear and by f34 slow pale
// flakes drift down through the pool (A6 `paintSnow`, field `B` for the dark water plus `B_POOL` for the pool, enlarged x3 with a 5 px floor so the flakes read in the pale pool at 640 px, `density` ramped 0 -> 1 over
// f14-34; "drift down" as the sheet, A6 finding 3). Jo stands small inside at J-STAND (P01, neutral, eyes up to the flakes from f30). Tiny
// cup on its string. Truck x 2.20 -> 1.90, inOutSine.
import {J_STAND, logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, kitPose56, LOOK5, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 60;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, x: mix(2.2, 1.9, easeIO(local / (N - 1)))};
  const dens = seg(local, 14, 34);
  const far: Snow5 = {field: SNOW_FIELD.B, density: 0.6 * dens, n: 150, S: 61200};
  const pool: Snow5 = {field: SNOW_FIELD.B_POOL, density: dens, n: 110, S: 61900, size: 3, minPx: 5};
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [far, pool], LOOK5);
    logDisc(log, b.disc);
    const up = seg(local, 30, 42);
    paintPosed56(p, {c, def: JO5, at: J_STAND}, kitPose56('P01', 'front', {}, {look: [0.1, -0.7 * up]}), {face: 'neutral', S: 56040, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, [far, pool], LOOK5);
    return {...L, cup: fr.cup, snowBack: b.snow, snowFront: fr.snowFront, dens: Math.round(dens * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
