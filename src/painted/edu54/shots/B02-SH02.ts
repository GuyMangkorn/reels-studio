import {ell, hardFill, inkLine} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {paintFig, type Fig} from '../lift-world';
import {floorShadow, paintCrowd, worker} from '../lobby-crowd';
import {CROWD, LOBBY_PAL, paintLobby} from '../set-lobby';
import {camLine, labelsAt, lens, mix, mixV, rangeOf, seg, talkOpen, type ShotFn} from '../shots54';

// B02-SH02 (boss-apply W5.2 easy, BOARD-R2): CAM-OWNER on `man-elder` at (-0.60, 0, -1.00) facing the lens, `new: quote-scroll` top in his
// LEFT hand at (-0.35, 1.20, -0.85); the paper unrolls to the floor local 53-63, RIGHT palm to his forehead local 53-56 (P24 action),
// lean back 53-60. The crowd behind (woman-pixie moved to (0.35, 0, -0.90)).
const R = rangeOf('B02-SH02');
const A = lens(-0.3, 1.45, 1.2, -8, 0, 1050, 900), B = lens(-0.35, 1.45, 0.95, -10, 0, 1050, 900);
const AT: V3 = [-0.6, 0, -1.0], TOP: V3 = [-0.35, 1.2, -0.83];

const paintScroll = (p: Painter, c: YCam, unroll: number) => {
  const y1 = TOP[1], y0 = mix(0.86, 0.02, unroll), x0 = TOP[0] - 0.07, x1 = TOP[0] + 0.1, z = TOP[2];
  const quad = (a: number, b: number, d: number, e: number, dz = 0): Pt[] => [[a, d], [b, d], [b, e], [a, e]].map(([x, y]) => camPoint(c, [x, y, z + dz])!) as Pt[];
  if (unroll > 0.98) {
    floorShadow(p, c, 55610, [TOP[0] + 0.02, 0, z + 0.05], 0.2, 90);
    const tail = [[x0, 0.006, z], [x1, 0.006, z], [x1 + 0.04, 0.006, z + 0.22], [x0 + 0.04, 0.006, z + 0.22]].map((v) => camPoint(c, v as V3)!) as Pt[];
    hardFill(p, 55611, '#e9e2d0', tail);
    inkLine(p, 55612, tail, {weight: 1.1, curve: 0});
  }
  const sheet = quad(x0, x1, y0, y1);
  hardFill(p, 55600, '#faf6ea', sheet);
  inkLine(p, 55601, sheet, {weight: 1.3, curve: 0});
  for (let i = 0; i < 20; i++) { // scribbled item lines, no readable text
    const y = y1 - 0.05 - i * 0.055;
    if (y < y0 + 0.05) break;
    const a = camPoint(c, [x0 + 0.02, y, z + 0.002]), b = camPoint(c, [x1 - 0.02 - (i % 3) * 0.025, y, z + 0.002]);
    if (a && b) inkLine(p, 55620 + i, [a, b], {closed: false, weight: 0.8, color: '#8a8276'});
  }
  const roll = camPoint(c, [TOP[0] + 0.015, y0, z + 0.01]), edge = camPoint(c, [x1 + 0.01, y0, z + 0.01]);
  if (roll && edge && unroll <= 0.98) { const w = edge[0] - roll[0], pts = ell(roll[0], roll[1], w, w * 0.28, 14); hardFill(p, 55602, '#e9e2d0', pts); inkLine(p, 55603, pts, {weight: 1.1}); }
};

export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(A, B, f, 0, 122), un = seg(f, 53, 63), slap = seg(f, 53, 56), lean = seg(f, 53, 60);
  paintLobby(p, {cam: c, crowd: false, pendantGlow: false});
  paintCrowd(p, c, CROWD.map((m, i) => worker(m.id, m.id === 'woman-pixie' ? [0.35, 0, -0.9] : m.at, [(m.at[0] < 0 ? -1.2 : 1.2) - m.at[0], -3 - m.at[2]], 55300 + i * 7, {face: 'angry'}))
    // FX54-01: `woman-curly` stood right behind his bald head (read as his hair): dropped from this lens.
    .filter((g) => g.seed !== 55300 + CROWD.findIndex((m) => m.id === 'woman-curly') * 7 && !(Math.abs(g.at[0] - AT[0]) < 0.45 && g.at[2] > -1.4)));
  const hang: V3 = [AT[0] - 0.24, 0.72, AT[2] + 0.05], brow: V3 = [AT[0] - 0.07, 1.53, AT[2] + 0.2];
  const owner: Fig = {def: worker('man-elder', AT, [0, 1], 0).def, at: AT, facing: [0, 1], seed: 55701, face: 'shock',
    faceState: {look: f < 53 ? [0.5, 0.7] : [0, -0.8], open: talkOpen(f, [[3, 109]])}, lH: [TOP[0], TOP[1], TOP[2]], ...(slap > 0 ? {rH: mixV(hang, brow, slap)} : {}), fig: {lean: -0.06 * lean}, shadow: 55};
  paintScroll(p, c, un);
  return {real: paintFig(p, c, owner)};
}});
