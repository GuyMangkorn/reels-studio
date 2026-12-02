// EDU-EP56-LONG C06-S05-SH02 [16975, 17111), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S05-SH02.md).
// Boss G13 (30 Nov 2026). L122 "มือถือ!? …ไม่ใช่ นี่มัน… ถุงพลาสติก": Jo points out through the front glass at the white thing on the floor
// near the lens (surprised) f0-40, then the arm drops (`pointDown56` k 1 -> 0, f40-52) and he sags: knees give a little, shoulders
// and head drop (P01, sad from f46). Push z 3.40 -> 3.25. Pose: the sheet's P14 (point at viewer, fist end-on at the chest) read as a hand on
// the chest at 640 px, so A1 `pointDown56` aims the RIGHT arm down-out at the thing (AIM). Hand line: JO RIGHT hand, pointing mitten, shows
// back, finger toward AIM (screen down-left); LEFT arm hangs.
import type {V3} from '../../kit/space';
import {logDisc} from '../bubble';
import {pointDown56, paintPosed56} from '../poses56';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, joAt, JO6, r2, Z6} from './C06-S03-SH01';
import {floorB, SHEEN_B} from './C06-S03-SH03';

/** Where the white thing lies from Jo's side: outside the front glass, low, to his right (screen left), toward the lens. */
const AIM: V3 = [-1.05, 0.15, 1.7];
const N = 136;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.25, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const drop = seg(local, 40, 52), sag = seg(local, 44, 62), at = joAt(o, -0.35, 0.2);
  const lean = 0.04 * Math.sin(t * 5) * (1 - drop); // eager bob while pointing
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const pl = {c, def: JO6, at}, pd = pointDown56(pl, {k: 1 - drop, aim: AIM});
    const posed = {...pd, fig: {...pd.fig, lean, crouch: 0.12 * sag, nod: [0, -0.07 * sag] as [number, number], rise: -0.03 * sag}};
    paintPosed56(p, pl, posed, {face: local < 46 ? 'surprised' : 'sad', S: 57900, t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}}, log);
    if (drop < 1) posed.over?.(p);
    floorFront(p, c, o, SHEEN_B);
    return {...L, camZ: r2(c.z), drop: r2(drop), sag: r2(sag)};
  }};
};
