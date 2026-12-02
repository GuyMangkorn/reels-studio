// EDU-EP56-LONG C05-S01-SH08 [11554, 11660), SET02-A, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH08.md).
// Boss G10 (30 Nov 2026). L085 "ผมขอถอนคำว่าสวย": Jo at J-LEAN raises his RIGHT hand beside his head, palm out (kit P07, held: no wave),
// neutral, a flat formal "I take it back". The arm rises over f0-10 (kit `poseMix` P01 -> P07) and holds; he speaks f4-97 (talk mouth).
// No green left from SH06 (F16). Snow drifts outside (A6 field `A`). Tiny cup.
// Truck x 0.30 -> 0.20, inOutSine.
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {J_LEAN} from './C03-S02-SH01';
import {JO5, JO_LAMP5, kitPose56, LOOK5A, talkOpen56, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 106;
const SNOW: Snow5 = {field: SNOW_FIELD.A, n: 160, S: 61200};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, x: mix(0.3, 0.2, easeIO(local / (N - 1)))};
  const up = seg(local, 0, 10), open = talkOpen56(local, 4, 97);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5A);
    logDisc(log, b.disc);
    const g = camPoint(c, J_LEAN)!, u = camUnit(c, J_LEAN), body = poseMix('P01', 'P07', up, JO5, g, u, 'front');
    paintPosed56(p, {c, def: JO5, at: J_LEAN}, kitPose56('P07', 'front', {rArm: body.rArm, lArm: body.lArm}, {mouth: open > 0 ? 'talk' : 'flat', open}),
      {face: 'neutral', S: 56090, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, [SNOW], LOOK5A);
    return {...L, cup: fr.cup, snow: b.snow, up: Math.round(up * 100) / 100, camX: Math.round(c.x * 100) / 100};
  }};
};
