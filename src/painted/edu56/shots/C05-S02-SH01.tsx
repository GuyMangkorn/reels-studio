// EDU-EP56-LONG C05-S02-SH01 [11660, 11787), SET02-B, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S02-SH01.md).
// Boss G10 (30 Nov 2026). L086 "...ความเบื่อ": the small lit bubble alone in black, snow falling, nothing happens (the boredom is the
// joke). The open water past the pool is pushed darker than SH03 (`z5Back` dim 0.6: a black veil over the ramp before the pool, the pool a little weaker), the snow
// (A6 `B` + `B_POOL`, full density) is the only motion. Jo sits small inside at J-SIT (fix R1 F04: `floorHug56`, profile facing screen right, tired), still: the hold into SH02.
// Tiny cup. Push z 9.0 -> 8.6, slow inOutSine.
import {J_SIT, logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {floorHug56, paintPosed56} from '../poses56';
import {easeIO, mix, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, LOOK5, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 127;
export const SNOW_B5: Snow5[] = [{field: SNOW_FIELD.B, n: 150, S: 61200, density: 0.7}, {field: SNOW_FIELD.B_POOL, n: 70, S: 61900}];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9.0, 8.6, easeIO(local / (N - 1)))};
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, SNOW_B5, LOOK5, 95, 0.6);
    logDisc(log, b.disc);
    paintPosed56(p, {c, def: JO5, at: J_SIT}, floorHug56({c, def: JO5, at: J_SIT}), {face: 'tired', S: 56040, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, SNOW_B5, LOOK5);
    return {...L, cup: fr.cup, snow: b.snow, snowFront: fr.snowFront, camZ: Math.round(c.z * 100) / 100};
  }};
};
