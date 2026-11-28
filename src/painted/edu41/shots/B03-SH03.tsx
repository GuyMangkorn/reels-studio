import type {Item} from '../../kit/world';
import {heatShimmer, paintMinibus} from '../bus41';
import {bookInset, paintInset} from '../inset41';
import {rec} from '../looks';
import {paoFigure} from '../pao41';
import {C, PAO_AT, paintStop} from '../set';
import {camMove, lerp, shot41, type CamLine} from '../shot41';

// B03-SH03 (Boss W5.2, 27 Nov 2026; BOARD-R2): STOP EAST medium, 8 % push over local 0-167. PAO at P-A facing +x (front view squared to
// the lens), full figure, sucking fast (a pull every 12 frames), level 0.55 -> 0.45; LEFT mitten under the cup base, RIGHT mitten on the
// body. The bus (SP41-4) grows at screen left, front x -24 -> -14 (near lane, never across PAO). Book inset centre (700, 360) Ø 480, pop-in
// local 5, ring drawn on local 106 (f987), pop-out local 162.
const ID = 'B03-SH03';
const A: CamLine = [3.7, 1.4, 0.15, -92.7, 1100, 700], B: CamLine = [3.4, 1.4, 0.15, -92.7, 1100, 700];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, f / 167), front = lerp(-24, -14, f / 167), suck = f % 12 < 6 ? 1 : 0.55;
  const items: Item[] = [
    {at: PAO_AT, draw: (q, cc) => { paoFigure(q, cc, {at: PAO_AT, face: 'worried', faceState: {mouth: 'flat', look: [-0.8, 0.05], suck}, level: lerp(0.55, 0.45, f / 167), seed: 4101, id: ID, cup: 'sip', left: 'base', heavySweat: true}); }},
  ];
  paintStop(p, c, {soft: 0.1, noYai: true, extra: items, road: (q) => {
    heatShimmer(q, 7300, f, {x0: 0, x1: 600, y0: c.hy - 25, y1: c.hy + 35}, 0.8);
    const b = paintMinibus(q, c, {front, roll: front + 24}, 6100);
    rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(b.x0)}..${Math.round(b.x1)}`, [`f${f} bus y0..y1`]: `${Math.round(b.y0)}..${Math.round(b.y1)}`});
  }});
  paintInset(p, 7000, f, 700, 360, 480, 5, 162, (q, cx, cy, r) => bookInset(q, cx, cy, r, f));
});
