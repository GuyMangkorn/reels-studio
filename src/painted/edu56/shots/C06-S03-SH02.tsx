// EDU-EP56-LONG C06-S03-SH02 [15986, 16184), SET04-C, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S03-SH02.md).
// Boss G13 (30 Nov 2026). L115: push in on the mound's gritty porous shell (one cell). Eye 0.10 and the mound 1.0 -> 0.5 m from the lens
// (A6 note: "closest read at about 260 px needs eye about 0.10 and 0.5 m"); push z 2.6 -> 2.1 over f0-197 as the camera line says (the
// sheet's "f48 closest read" is read as "the shell reads by f48"; the push ends closest at f197). Own mound position (cut from SH01).
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {paintXeno} from '../creatures-c0506';
import {easeIO, mix, type Pic56} from '../shots56';
import {add, floorAtYaw, floorBack, floorC, floorFront, HOVER, joInside, r2, Z6} from './C06-S03-SH01';

const N = 198;
const MOUND = floorAtYaw(floorC(2.1, 0.1), 900, 0.5);

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorC(mix(2.6, 2.1, easeIO(local / (N - 1))), 0.1);
  const o: V3 = add(HOVER, [0, mix(0.2, 0.04, local / (N - 1)), 0]);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {mound: false}));
    joInside(p, c, o, t, {face: 'tired', tint: {to: '#2a2018', u: 0.35}, S: 57900});
    const m = paintXeno(p, c, MOUND, 0.1, {lit: 1});
    if (m) log({mound: {base: m.base.map(Math.round) as Pt, w: Math.round(m.w), h: Math.round(m.h)}});
    floorFront(p, c, o);
    return {...L, camZ: r2(c.z)};
  }};
};
