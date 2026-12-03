import type {Painter} from '../../kit/painter';
import {rec} from '../measure';
import {paintMouth} from '../mouth';
import {defineEp57Plate, camAt, ease, track, type CamMark} from '../plate';

// B02-SH03 [706, 835) inside: CAM-TONGUE slow push and arc; nine beads at fixed positions glow and shimmer ("ละลายในน้ำมัน"), a translucent pale blue
// wave sweeps screen left to right over them on "ไม่ละลายในน้ำ" (front x −1.4 at L 40 → +1.4 at L 78, ease in-out, covering the beads about L 59),
// beads wobble ±0.01 m under it and never move (F002); from L 79 the wave is gone, a wet sheen, the beads glow as before.
const ID = 'B02-SH03';
const A: CamMark = [0, 0.9, 1.6, 0, 1000, 820, -18], B: CamMark = [0.15, 0.85, 1.25, 4, 1000, 820, -18];
export const cam = (L: number) => camAt(A, B, ease(L, 0, 128));
export const paint = (p: Painter, L: number) => {
  const wave = L >= 40 && L < 79 ? track([[40, -1.4], [78, 1.4]], L) : undefined;
  paintMouth(p, cam(L), {wave, wet: L >= 79, t: L, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#e8788a', paint});
