// EDU-EP56-LONG C06-S06-SH08 [18507, 18855), SET04-B, Z6, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH08.md).
// Boss G14 (30 Nov 2026). L133 "สิบเอ็ดกิโล… ถุงพลาสติกยังมาถึง… แต่เน็ตไม่มา", the ending, approved look LF56-06 followed: Jo kneels side-on
// (A1 `kneelPhone56`, P34 profile, head to the lens, tired), near (RIGHT) hand holds the phone out with the crossed-signal icon (the painted
// icon of LF56-06; `ไม่มีสัญญาณ` words are not legible at this size, A7), far hand on the thigh; front glass sheen 198-236 and the silt ring
// as the look frame; the thin bag at the right (`BAG_B`, LF56-06's (1560, 520) 330 px at the push end). Camera: SET04-B eye 1.15, hy 430,
// f 1300, push z 3.40 -> 3.10 over the line (f0-258, in-out), then held. f55 on the bag sways; from f258 Jo is frozen (no breath) for
// the 3.0 s hold, only the water moves.
import {logDisc} from '../bubble';
import {kneelPhone56, paintPosed56} from '../poses56';
import {paintBagAt} from '../props-floor';
import {FLOOR_BUBBLE, SET04_B} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, JO6, r2, Z6} from './C06-S03-SH01';
import {BAG_B, JO_KNEEL} from './C06-S06-SH02';

const LINE_END = 258; // shot length 348 frames

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET04_B, z: mix(3.4, 3.1, seg(local, 0, LINE_END, easeIO))}, o = FLOOR_BUBBLE;
  const held = local >= LINE_END, breathe = held ? 0 : Math.sin(t * 1.4) * 0.004;
  const sway = seg(local, 55, 85), ts = t - 55 / 30;
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const pl = {c, def: JO6, at: JO_KNEEL}, kp = kneelPhone56(pl);
    paintPosed56(p, pl, {...kp, fig: {...kp.fig, rise: breathe}}, {face: 'tired', S: 57900, t: 0 /* no blink: the deadpan stare of LF56-06 */, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}}, log);
    floorFront(p, c, o, [198, 236]);
    const b = paintBagAt(p, c, [BAG_B[0] + sway * 0.05 * Math.sin(ts * 0.9), BAG_B[1] + 0.015 * Math.sin(t * 0.6) + sway * 0.02 * Math.sin(ts * 1.3 + 0.5), BAG_B[2]], t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h)}});
    return {...L, camZ: r2(c.z), held};
  }};
};
