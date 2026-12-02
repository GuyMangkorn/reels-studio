// EDU-EP56-LONG C06-S05-SH05 [17452, 17580), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S05-SH05.md).
// Boss G13 (30 Nov 2026). L125 "ผมจมมาตั้งหลายชั่วโมง… แพ้ถุงหิ้ว": Jo collapses from standing to his knees (A1 `kneelDrop56`, P01 -> P34).
// Fix R1 F01: profile facing the bag (screen right), the kit kneel-down runs f0-4 (knees on the glass at f4, cue -a), head down by f14 (sad).
// Push z 3.40 -> 3.20. Hands on the thighs (rig mittens).
import {logDisc} from '../bubble';
import {FLOOR_BUBBLE} from '../set-floor';
import {kneelDrop56, paintPosed56} from '../poses56';
import {easeIn, easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, joAt, JO6, r2, Z6} from './C06-S03-SH01';
import {floorB, SHEEN_B} from './C06-S03-SH03';

const N = 128;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.2, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const k = seg(local, 0, 4, easeIn), slump = seg(local, 3, 14), sigh = slump * Math.max(0, Math.sin(t * 2.2)) * 0.008;
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const pl = {c, def: JO6, at: joAt(o, -0.3, 0.2)}, kn = kneelDrop56(pl, {k, slump});
    paintPosed56(p, pl, {...kn, fig: {...kn.fig, rise: -sigh}}, {face: 'sad', S: 57900, t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}}, log);
    floorFront(p, c, o, SHEEN_B);
    return {...L, camZ: r2(c.z), k: r2(k), slump: r2(slump)};
  }};
};
