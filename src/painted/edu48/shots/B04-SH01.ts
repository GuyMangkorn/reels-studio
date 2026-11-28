import {paintThroat, THROAT} from '../inserts';
import {keysAt} from '../keys';
import {easeInOut, lerp, lin, shot48} from '../shot48';

// B04-SH01 (Boss W5.2; BOARD-R4): air still passes the hole. The approved soft air (fixlist R5 values, `softAir`) inside the windpipe from
// f50; pulse 1 peaks f56, pulse 2 f62-89 peaks f75, then holds 0.7; push 1.05 -> 1.30 about (420, 1000), eased f0-106.
export const airAt = (f: number) => f < 50 ? 0 : keysAt(f, [[50, 0], [56, 1], [62, 0.45], [75, 1], [89, 0.7]]);
export const pushAt = (f: number) => lerp(1.05, 1.3, easeInOut(lin(f, 0, 106)));
export const shot = shot48('B04-SH01', THROAT.ground, (p, f, sec) => {
  const air = airAt(f);
  paintThroat(p, sec, {push: pushAt(f), air: air > 0.02 ? air : false, id: 'B04-SH01'});
});
