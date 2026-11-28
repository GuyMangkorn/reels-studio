import {paintThroat, THROAT} from '../inserts';
import {keysAt} from '../keys';
import {lerp, lin, shot48} from '../shot48';

// B02-SH05 (Boss W5.2; BOARD-R4): the cap in the windpipe. The solid cap settles with a 4 px bounce f0-8, one soft windpipe glow f4-30, push
// 1.00 -> 1.05 about (420, 1000) over f0-50; no air.
export const bounceAt = (f: number) => keysAt(f, [[0, -4], [3, 4], [5, -2], [8, 0]]);
export const glowAt = (f: number) => Math.sin(Math.PI * lin(f, 4, 30));
export const shot = shot48('B02-SH05', THROAT.ground, (p, f, sec) => {
  paintThroat(p, sec, {push: lerp(1, 1.05, lin(f, 0, 50)), capDy: bounceAt(f), glowPipe: glowAt(f), id: 'B02-SH05'});
});
