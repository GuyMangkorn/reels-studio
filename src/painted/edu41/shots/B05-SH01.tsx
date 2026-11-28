import type {Item} from '../../kit/world';
import {rec} from '../looks';
import {paoFigure, tongueUp, yaiSeated, YAI_TONGUE_K} from '../pao41';
import {C, PAO_AT, YAI_AT, paintStop} from '../set';
import {camMove, easeInOut, shot41, span, type CamLine} from '../shot41';

// B05-SH01 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "ยายที่ป้ายรถ เอาลิ้นแปะเพดานปากให้ดู". STOP BENCH, arc 1.1 deg, push 5 %. YAI seated
// in the shade left of centre, front view: mouth open with the tongue curled up to the roof (SP41-2 `new: tongue-up-open`) and her RIGHT
// mitten index pointing at it from local 0 (`new: tongue-show-point`), LEFT mitten keeps her small cup on her lap; leans forward local 0-10,
// nods once local 64-74. PAO in the foreground at frame right, LEFT palm on the forehead, RIGHT cup at the chest, eyes on her. Level 0.33.
const ID = 'B05-SH01';
const A: CamLine = [0.95, 1.05, 1.3, -26.0, 1080, 640], B: CamLine = [0.85, 1.05, 1.2, -24.9, 1080, 640];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 79)), lean = 0.03 * easeInOut(span(f, 0, 10)), nod = 0.08 * Math.sin(Math.PI * span(f, 64, 74));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    paoFigure(q, cc, {at: PAO_AT, face: 'ouch', faceState: {look: [-0.9, 0.15]}, level: 0.33, seed: 4101, id: ID, cup: 'hold', cupLift: -1.5, left: 'forehead', heavySweat: true, headTurn: -0.08});
  }}];
  paintStop(p, c, {soft: 0.1, extra: items, yaiDraw: (q, cc) => {
    const y = yaiSeated(q, cc, YAI_AT, 0, 4600, ID, {face: 'neutral', faceState: {mouth: 'flat', open: 0, look: [0.7, -0.1]}, point: 1, nod: [0, lean * 1.2 + nod]});
    if (y) { tongueUp(q, 4690, y.a, YAI_TONGUE_K); rec(ID, {'yai mouth y': Math.round(y.a.chin - (y.a.chin - y.a.headTop) * 0.22)}); }
  }});
});
