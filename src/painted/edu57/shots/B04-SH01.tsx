import type {Painter} from '../../kit/painter';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {mikeItem, yaiItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, camAt, chew, ease, span, track3, type CamMark} from '../plate';
import {paintDipper, paintRingSet} from '../set';

// B04-SH01 [1284, 1415) silence, then YAI "ไฟน้ำมัน…": CAM-YAI-MC, close on Yai, eyes down at her plate, chewing slowly through the silence (one chew per 18 f);
// RIGHT hand lifts a small rice ball to her mouth at 1.0 m over L 40–52 and holds it there while she speaks; LEFT rests by the box. Mike's LEFT forearm
// and the dipper he still offers hang in the left of frame (hand (0.10, 1.10, −0.62)), a drop falling every 12 f. Red flood 0.80 at the left edge.
const ID = 'B04-SH01';
const A: CamMark = [0.62, 1.02, 0.85, 0, 1050, 800], B: CamMark = [0.62, 1.02, 0.78, 0, 1050, 800];
export const cam = (L: number) => camAt(A, B, span(L, 0, 130));
const HAND: V3 = [0.1, 1.1, -0.62];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), jaw = chew(L, 0, 131, 18, 0.2) * (L >= 40 && L < 90 ? 0.3 : 1);
  const rice = track3([[0, [0.37, 0.9, -0.52]], [40, [0.37, 0.9, -0.52]], [52, [0.6, 1.05, -0.69]], [130, [0.6, 1.05, -0.69]]], L);
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat'}, rArm: {to: [-0.98, 0.76, -0.42]}, lArm: {to: HAND, fist: mittenThumbSide('left', 'back')}}),
    yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', open: jaw, chew: Math.min(1, jaw * 3.5), look: [0, 0.9]}, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: rice, fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.76, 0.76, -0.45], fist: mittenThumbSide('left', 'back')},
      held: (q, cc) => { // small sticky-rice ball in the RIGHT mitten
        const b = camPoint(cc, [rice[0] - 0.01, rice[1] + 0.035, rice[2] + 0.03]), u = camUnit(cc, rice);
        if (b && L >= 36) { hardFill(q, 5760, '#f4efe0', ell(b[0], b[1], 0.03 * u, 0.026 * u, 14)); inkLine(q, 5761, ell(b[0], b[1], 0.03 * u, 0.026 * u, 14), {weight: 0.9, color: '#a89c80'}); }
      }}),
    {at: [0.3, 1.1, -0.6] as V3, draw: (q: Painter, cc: typeof c) => paintDipper(q, cc, 91500, [HAND[0] + 0.205, HAND[1] - 0.03, HAND[2] + 0.02], {dir: [-1, 0], drips: (L % 12) / 12})},
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.8, crowd: false, water: {level: 0.35}, dipper: false, rec: (kv) => rec(ID, kv)});
  void ease;
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
