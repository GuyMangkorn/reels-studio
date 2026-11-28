import type {Item} from '../../kit/world';
import {heatShimmer, paintMinibus} from '../bus41';
import {rec} from '../looks';
import {painStar, paoFigure} from '../pao41';
import {C, PAO_AT, paintStop} from '../set';
import {camMove, easeOut, keyed, shot41, span, type CamLine} from '../shot41';

// B03-SH04 (Boss W5.2, 27 Nov 2026; BOARD-R2): STOP EAST medium, slow hold-drift. PAO at P-A facing +x, front view, LEFT palm on the
// forehead from local 0 (P24 facepalm, LEFT), RIGHT mitten with the cup at the lips, sucks between words (local 14, 48), S stars Ø 70 on
// each "ไม่ทิ้ง" (local 34, 60), eyes watering from 40; faces ouch -> talk -> sad. The bus brakes at screen left, front x -8 -> +1.0
// (ease-out), a 1.5 deg nod of its front end local 72-82, on the road side (never between the lens and PAO). Level 0.45 -> 0.40.
const ID = 'B03-SH04';
const A: CamLine = [4.0, 1.4, 0.1, -96.8, 1100, 700], B: CamLine = [3.8, 1.4, 0.1, -97.0, 1155, 700];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, f / 91), front = -8 + 9 * easeOut(f / 82), pitch = f < 72 ? 0 : 1.5 * Math.sin(Math.PI * span(f, 72, 82));
  const suck = (f >= 14 && f < 24) || (f >= 48 && f < 56) ? 1 : 0;
  const face = f < 28 ? 'ouch' : f < 72 ? 'talk' : 'sad';
  const items: Item[] = [
    {at: PAO_AT, draw: (q, cc) => {
      const r = paoFigure(q, cc, {at: PAO_AT, face, faceState: {...(suck ? {mouth: 'flat' as const, suck} : {}), ...(f >= 40 ? {tears: Math.min(1, (f - 40) / 10)} : {}), look: [0, 0]}, level: keyed(f, [[0, 0.45], [24, 0.43], [56, 0.4]]), seed: 4101, id: ID, cup: 'sip', left: 'forehead', heavySweat: true});
      if (!r) return;
      const hp = r.a.chin - r.a.headTop, at: [number, number] = [r.a.head[0] + hp * 0.45, r.a.headTop + hp * 0.1];
      for (const s of [34, 60]) painStar(q, 7400 + s, at, 70, f >= s && f < s + 12 ? 1 - (f - s) / 12 : 0);
    }},
  ];
  paintStop(p, c, {soft: 0.1, noYai: true, extra: items, road: (q) => {
    heatShimmer(q, 7300, f, {x0: 0, x1: 500, y0: c.hy - 25, y1: c.hy + 35}, 0.6);
    const b = paintMinibus(q, c, {front, pitch, roll: front + 8}, 6100);
    rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(b.x0)}..${Math.round(b.x1)}`, [`f${f} bus y0..y1`]: `${Math.round(b.y0)}..${Math.round(b.y1)}`});
  }});
});
