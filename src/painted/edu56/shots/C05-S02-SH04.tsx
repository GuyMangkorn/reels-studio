// EDU-EP56-LONG C05-S02-SH04 [12088, 12145), SET02-B, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S02-SH04.md).
// Boss G10 (30 Nov 2026). L089 "นั่นไง เริ่มคุยกับแก้วแล้ว": wide, the bubble small in the black (SH01's dark plate and snow), Jo's tiny figure
// at J-CUP in right profile, bent toward the tiny cup outside (kit `poseMix` P01 -> P35 at 0.7 for the arms, half its crouch, torso `bend` 0.45
// toward the cup; v2 with the crouch alone read upright at this size), a small nod as he talks to it. Truck x 2.20 -> 2.40, inOutSine.
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {J_CUP, logDisc, SET02} from '../bubble';
import {paintPosed56} from '../poses56';
import {easeIO, mix, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, kitPose56, LOOK5, Z5, z5Back, z5Front} from './C05-S01-SH02';
import {SNOW_B5} from './C05-S02-SH01';

const N = 57;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, x: mix(2.2, 2.4, easeIO(local / (N - 1)))};
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, SNOW_B5, LOOK5, 95, 0.6);
    logDisc(log, b.disc);
    const g = camPoint(c, J_CUP)!, u = camUnit(c, J_CUP), body = poseMix('P01', 'P35', 0.7, JO5, g, u, 'right');
    paintPosed56(p, {c, def: JO5, at: J_CUP}, kitPose56('P01', 'right', {crouch: 0.5 * (body.crouch ?? 0), bend: 0.45, rArm: body.rArm, lArm: body.lArm, nod: [0, -0.12 + 0.04 * Math.sin(t * 6)]}),
      {face: 'happy', S: 56040, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, SNOW_B5, LOOK5);
    return {...L, cup: fr.cup, camX: Math.round(c.x * 100) / 100};
  }};
};
