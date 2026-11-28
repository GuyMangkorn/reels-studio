import type {Item} from '../../kit/world';
import {paoFigure, yaiSeated, yaiSip} from '../pao41';
import {C, PAO_AT, YAI_AT, paintStop} from '../set';
import {camMove, easeInOut, shot41, span, type CamLine} from '../shot41';
import {washAt} from '../wash';

// B04-SH01 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "ข่าวดีคือ แป๊บเดียวก็หาย". STOP FRONT close, push 10 %, arc 0.7 deg. PAO at P-A,
// front view: face ouch -> relieved (unknots 10-24), warm wash +4 % local 4-20, LEFT mitten lowers from
// the forehead to his side local 18-40 (ends AN14), a careful breath local 40-50 (shoulders up 0.015 m and down). RIGHT mitten holds the
// cup at chest height (no straw at the lips). The bus is off frame (heard only). Level 0.38.
// W5.5: the fading forehead mark is removed (draft viewer check D1-C1: it landed on the hair and read as a bald patch).
const ID = 'B04-SH01';
const A: CamLine = [-0.15, 1.4, 1.05, 28.3, 1000, 560], B: CamLine = [-0.05, 1.4, 0.9, 27.6, 1000, 560];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 58)), lU = easeInOut(span(f, 18, 40)), rise = 0.015 * Math.sin(Math.PI * span(f, 40, 50));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    paoFigure(q, cc, {at: PAO_AT, face: f < 17 ? 'ouch' : 'relieved', faceState: {look: f < 17 ? [0, 0] : [0.45, -0.45]}, level: 0.38, seed: 4101, id: ID, cup: 'hold', cupLift: -1.5, left: 'forehead', leftU: lU, heavySweat: true, fig: {rise}});
  }}];
  paintStop(p, c, {soft: 0.12, extra: items, yaiDraw: (q, cc) => { yaiSeated(q, cc, YAI_AT, yaiSip(f), 4600, ID); }});
  const w = 0.04 * easeInOut(span(f, 4, 20));
  if (w > 0) washAt(p, 7420, '#ffb45a', w * 2.5, [[-20, -20], [1100, -20], [1100, 1940], [-20, 1940]], 0, 0);
});
