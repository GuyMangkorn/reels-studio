import type {Item} from '../../kit/world';
import {heatShimmer} from '../bus41';
import {paintInset, ruleInset} from '../inset41';
import {rec} from '../looks';
import {paoFigure, yaiSeated, yaiSip} from '../pao41';
import {C, PAO_AT, YAI_AT, paintStop} from '../set';
import {camMove, easeInOut, keyed, shot41, type CamLine} from '../shot41';

// B01-SH03 (Boss W5.2, 27 Nov 2026; BOARD-R2): the game board. FRONT-WIDE push A -> B over local 0-116 (ease-in-out); the shop "เย็นใจ"
// with the wall clock (second hand one tick per 30 frames), YAI seated on the bench in the shade sipping her small cup on her own clock,
// PAO at P-A in full sun sucking (a pull every 20 frames), a glance at the clock local 8-20 (head turn toward -x, back by 30); the road
// strip empty, its far end shimmering off the left edge (ENV-HEAT). Rule inset centre (330, 400) Ø 480, pop-in local 66, pop-out 111.
const ID = 'B01-SH03';
const A: CamLine = [1.45, 1.35, 3.0, -32.4, 1050, 680], B: CamLine = [1.25, 1.35, 2.8, -31.8, 1050, 680];
const cam = (f: number) => camMove(A, B, easeInOut(f / 116));
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = cam(f), suck = f % 20 < 8 ? 1 : 0.6, turn = keyed(f, [[8, 0], [14, -4], [20, -4], [30, 0]]);
  const items: Item[] = [
    {at: PAO_AT, draw: (q, cc) => { paoFigure(q, cc, {at: PAO_AT, face: 'relieved', faceState: {mouth: 'flat', eyes: f >= 8 && f < 30 ? 'dot' : 'shut', look: [-0.8, -0.6], suck}, level: 0.98, seed: 4101, id: ID, cup: 'sip', headTurn: turn}); }},
  ];
  paintStop(p, c, {soft: 0.12, clockSec: Math.floor(f / 30) + 50, extra: items,
    road: (q) => heatShimmer(q, 7300, f, {x0: -20, x1: 260, y0: c.hy - 30, y1: c.hy + 40}, 0.9),
    yaiDraw: (q, cc) => { const y = yaiSeated(q, cc, YAI_AT, yaiSip(f), 4600, ID, {face: 'neutral'}); void y; }});
  paintInset(p, 7000, f, 330, 400, 480, 66, 111, ruleInset);
  rec(ID, {frame: f});
});
