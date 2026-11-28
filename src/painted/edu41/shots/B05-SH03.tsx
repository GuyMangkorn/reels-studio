import type {Item} from '../../kit/world';
import {heatShimmer, paintMinibus} from '../bus41';
import {rec} from '../looks';
import {paoFigure, yaiSeated} from '../pao41';
import {C, PAO_AT, YAI_AT, paintStop} from '../set';
import {camMove, easeInOut, keyed, shot41, span, type CamLine} from '../shot41';

// B05-SH03 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "แต่เปานึกว่ายายทำหน้าล้อ". STOP OTS-YAI, push 6 %. YAI's head and shoulder soft at
// frame left (back three-quarter through `facing`, view cues on), still, tongue back in. PAO front view at centre right: squints at her local
// 4-14 (`suspicious`), chin up and head away toward his left local 26-36 (`smug`), LEFT mitten drops from the forehead local 26-40 (AN14), the
// cup comes up and the straw goes back in local 36-42, eyes slide back to her at 46. The stopped bus (SP41-4, front x +9.40, door open) shows
// its upper kerb side above YAI's head. Level 0.30.
const ID = 'B05-SH03';
// Camera (Boss restage, measured): the board's eye (-1.30, 1.15, -1.36) yaw 118.4 put YAI's head at x 642, over PAO's face (head x 585);
// searched eye/yaw (out/tmp/cam-b0503.ts) with YAI's head left, PAO centre right and a clear gap between the heads.
const A: CamLine = [-1.9, 1.15, -1.0, 103, 1000, 620], B: CamLine = [-1.85, 1.15, -0.97, 103, 1050, 620];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 55)), lift = keyed(f, [[36, -1.5], [40, 0]]), turn = easeInOut(span(f, 26, 36));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    const look: [number, number] = f < 26 ? [-0.8, 0] : f < 46 ? [0.6, -0.2] : [-0.8, 0];
    paoFigure(q, cc, {at: PAO_AT, face: f < 26 ? 'suspicious' : 'smug', faceState: {look, ...(f >= 40 ? {suck: 0.6, mouth: 'flat' as const} : {}), ...(f >= 4 && f < 26 ? {squint: 0.5 * easeInOut(span(f, 4, 14))} : {})},
      level: 0.3, seed: 4101, id: ID, cup: f < 40 ? 'hold' : 'sip', cupLift: lift, left: 'forehead', leftU: easeInOut(span(f, 26, 40)), heavySweat: true, headTurn: 0.12 * turn, fig: {nod: [0.02 * turn, -0.04 * turn]}});
  }}];
  paintStop(p, c, {soft: 0.08, extra: items, road: (q) => {
    heatShimmer(q, 7300, f, {x0: 0, x1: 1080, y0: c.hy - 25, y1: c.hy + 35}, 0.4);
    const b = paintMinibus(q, c, {front: 9.4, door: 1}, 6100);
    rec(ID, {[`f${f} bus x0..x1`]: `${Math.round(b.x0)}..${Math.round(b.x1)}`, [`f${f} bus y0..y1`]: `${Math.round(b.y0)}..${Math.round(b.y1)}`});
  }, yaiDraw: (q, cc) => { yaiSeated(q, cc, YAI_AT, 0, 4600, ID, {face: 'neutral'}); }});
});
