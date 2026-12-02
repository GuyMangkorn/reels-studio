// EDU-EP56-LONG C04-S04-SH04 [9386, 9487), SET02-B, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S04-SH04.md).
// Boss G08 (30 Nov 2026). L071: wide; the female turns (f0-10, A5 `side` squash with the flip at mid-turn) and seven more males pop on
// along her belly one by one (A5 `malePop`: male 2 at f4, males 3-8 every 6 frames, all eight by f40; cue -a). Push z 9.0 -> 8.0. She hangs
// 1.5 -> 0.6 m from the lens beside the lamp-lit bubble (A5 note 4: within 1.3 m so the males count; 1.15 m at f40), outside the lamp pool
// (dim, lit 0.2), the lure her brightest point. Counted by pops, no text.
import {camPoint} from '../../kit/ycam';
import {LAMP, logDisc, SET02, silhouetteGap} from '../bubble';
import {malePop, paintAnglerfish} from '../creatures-c04';
import {easeIO, mix, type Pic56} from '../shots56';
import {r2, z4Back, z4Front, Z4} from './C04-S03-SH02';

const N = 101;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9.0, 8.0, easeIO(local / (N - 1)))}, turn = Math.min(1, local / 10);
  const side = Math.abs(Math.cos(turn * Math.PI)), dir = turn < 0.5 ? 1 : -1;
  const males = [1, ...Array.from({length: 7}, (_, i) => malePop(local, i + 1, 4, 6))];
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z4Back(p, c, t));
    z4Front(p, c);
    const a = paintAnglerfish(p, c, [2.4, -0.02, 7.4], 0.2, {t, dir, side, males, lit: 0.2, lampAt: camPoint(c, LAMP) ?? undefined, S: 57800});
    if (a) log({angler: {lure: a.lure.map(Math.round), males: a.males.length, px: a.px, box: a.box.map(Math.round), gap: Math.round(silhouetteGap(c, a.box))}});
    return {...L, males: males.filter((m) => m > 0.01).length, camZ: r2(c.z)};
  }};
};
