import type {V3} from '../../kit/space';
import type {Item} from '../../kit/world';
import type {YCam} from '../../kit/ycam';
import {armRatio, closeOverlay, cupOnFrame, lipsOf, paoClose, type Close3D} from '../close41';
import {rec} from '../looks';
import {frameAt, painStar} from '../pao41';
import {C, PAO_AT, W, paintStop} from '../set';
import {camOf, easeOut, shake, shot41, span, type CamLine} from '../shot41';
import {washAt} from '../wash';

// B04-SH03 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "มีรอบสอง". STOP FRONT extreme close, face only. Local 0-3 the grin with the straw
// (hard silence); local 4 (f1339) the XL star (Ø 320) at the forehead, eyes pop `terrified`, snap push f 1100 -> 1265 over local 4-8 with a
// picture-stage shake local 4-9 (±14 px), the cool blue flash local 4-9 (#9fc7ff, 6 frames); the straw drops from the lips local 6-14 (2D
// straw, the cup is below frame). The bowl-cut jump (0.03 m) is approximated by a head nod up 0.03 head units local 4-8, settling by 14.
// W5.4 F-36 (BOARD-R2.1, VD41-07): the RIGHT five-finger hand holds the SP41-1 3D cup (level 0.35) in front of the chest, lid top about
// 1.15 m and in frame, LEFT at rest; the straw leaves the lips local 6-14 and settles upright in the lid (the 3D straw, nothing below the lid).
const ID = 'B04-SH03';
const A: CamLine = [0.55, 1.42, 0.45, 0, 1100, 520];
const camAt = (f: number): YCam => { const [sx, sy] = shake(f, 4, 9, 14), c0 = camOf(A); return {...c0, f: 1100 + 165 * easeOut(span(f, 4, 8)), cx: (c0.cx ?? 0) + sx, hy: c0.hy + sy}; };
const d3 = (f: number): Close3D => {
  const c = camAt(f), d = easeOut(span(f, 6, 14)), lp = lipsOf(c, PAO_AT), F = frameAt(c, PAO_AT), up: V3 = F.P(0.2, 0.01, 0.88 + 0.33);
  const lips: V3 = [lp[0] + (up[0] - lp[0]) * d, lp[1] + (up[1] - lp[1]) * d, lp[2] + (up[2] - lp[2]) * d];
  return {cam: c, s: cupOnFrame(c, PAO_AT, {fwd: 0.2, right: 0, y: 0.88, level: 0.35, lips})};
};
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camAt(f), s = d3(f).s;
  const jump = f < 4 ? 0 : f < 8 ? -0.03 * span(f, 4, 8) : -0.03 * (1 - span(f, 8, 14));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    const a = paoClose(q, cc, {at: PAO_AT, face: f < 4 ? 'happy' : 'terrified', faceState: f < 4 ? {suck: 0.5, mouth: 'flat'} : {eyes: 'wide'}, seed: 4101, id: ID, r: {wrist: s.wrist, elbow: s.elbow}, l: 'rest', heavySweat: true, fig: {nod: [0, jump]}});
    if (!a) return;
    const hp = a.chin - a.headTop;
    rec(ID, {[`f${f} cup lid top y`]: Math.round(W(cc, [s.base[0], s.base[1] + 0.26 + 0.04, s.base[2]])[1]), [`f${f} straw tip y`]: Math.round(W(cc, s.lips)[1]), [`f${f} R arm / bone`]: armRatio(frameAt(cc, PAO_AT).P, 'r', s)});
    painStar(q, 7440, [a.head[0] + hp * 0.04, a.headTop + hp * 0.22], 320, f >= 4 && f < 16 ? 1 - Math.max(0, f - 8) / 8 : 0);
  }}];
  paintStop(p, c, {soft: 0.4, shade: 1, noYai: true, extra: items});
  if (f >= 4 && f <= 9) washAt(p, 7450, '#9fc7ff', 0.45, [[-20, -20], [1100, -20], [1100, 1940], [-20, 1940]], 0, 0);
}, {Overlay: closeOverlay(ID, d3)});
