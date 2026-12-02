// EDU-EP56-LONG C06-S06-SH06 [18282, 18404), SET04-D, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH06.md).
// Boss G14 (30 Nov 2026). L131 "บนจอขึ้นว่า… ไม่มีสัญญาณ": the same phone screen, held still (no push: the text change is the action). The
// posted selfie (SH05's last frame, frozen) stays under A7's dim layer (`phoneDim56`, eased in over f0-8); the spinner and, at f70, `ไม่มีสัญญาณ` with the crossed bars
// are the Editor's `Hud56` (`PhoneStatus56`), not drawn here. The phone is still in Jo's RIGHT hand: his thumb rests where it lifted off
// the post button (SH05's last frame), under the dim.
import type {V3} from '../../kit/space';
import {add3} from '../../kit/space';
import {easeIn, easeIO, mixV, seg, type Pic56} from '../shots56';
import {phoneDim56} from '../ui56';
import {Z6} from './C06-S03-SH01';
import {paintSelfie, thumbAt, thumbLayer, thumbMarks} from './C06-S06-SH05';

export const shot = (local: number): Pic56 => {
  const t = 178 / 30, dim = seg(local, 0, 8, easeIO), rest = thumbAt(178), gone: V3 = add3(rest, [0.06, -0.055, 0.02]);
  const {h, layer} = thumbLayer(178, mixV(rest, gone, seg(local, 0, 18, easeIn)));
  return {paper: Z6.bottom, vec: [...(local < 18 ? thumbMarks(h) : []), ...phoneDim56(0.62 * dim)], hands3d: local < 18 ? layer : undefined,
    paint: (p) => { paintSelfie(p, t, 1230, 1.04); return {dim: Math.round(dim * 100) / 100}; }};
};
