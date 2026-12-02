// EDU-EP56-LONG C05-S03-SH09 [13808, 13892), SET03-C, Z5, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH09.md).
// Boss G11 (30 Nov 2026). L100 "อีกแล้ว! ทะเลลึกนี่ผู้ชายลำบากทุกบ้านเลยเหรอ": the SH02 plate (SET03-C over the skull); Jo at the glass,
// kit P24 facepalm, sad, from f0 and held to the end; mouth moves f4-80. Dolly z -1.60 -> -1.45.
import {paintPosed56} from '../poses56';
import {SET03_C} from '../set-slope';
import {easeIO, mix, type Pic56} from '../shots56';
import {J_C3, slopeC, talkOf} from './C05-S03-SH02';
import {JO5, JO5_LAMP, r2, Z5} from './C05-S03-SH03';

const N = 84;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET03_C, z: mix(-1.6, -1.45, easeIO(local / (N - 1)))};
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    slopeC(p, c, t, log, (q) => {
      paintPosed56(q, {c, def: JO5, at: J_C3}, {pose: 'P24', view: 'front', fig: {}, faceState: {mouth: 'talk', open: talkOf(local, 4, 80)}, arms: {}, marks: {}},
        {face: 'sad', S: 57600, t, ...JO5_LAMP}, log);
    });
    return {...L, camZ: r2(c.z)};
  }};
};
