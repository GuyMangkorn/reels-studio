import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {DEADPAN} from '../../kit/faces-edu41';
import type {V3} from '../../kit/space';
import {mcItem, mikeStandItem, paintMic, yaiItem} from '../figs';
import {rec} from '../measure';
import {trackV} from '../motions';
import {defineEp57Plate, camAt, span, type CamMark} from '../plate';
import {MC_AT, paintRingSet} from '../set';

// B01-SH03 [94, 230) "พริกสิบเม็ด หมดจานก่อนได้ทอง… เริ่ม!": CAM-WIDE linear push; the MC at MC_AT, mic in his LEFT fist at the mouth, RIGHT arm: low, open palm to the gold on
// "ทอง" (L 61–80), raised beside the head (L 85–102), chop down toward the table on "เริ่ม!" (L 105), then low. Mike STANDS beside the cooler (look lock 3 Dec 2026), arms low;
// Yai seated, RIGHT on the basket lid, LEFT by the box, deadpan. Crowd heads along the bottom. Red flood 0.25.
const ID = 'B01-SH03';
const A: CamMark = [0.4, 1.55, 4.2, -2, 900, 940], B: CamMark = [0.4, 1.52, 3.9, 0, 900, 940];
export const cam = (L: number) => camAt(A, B, span(L, 0, 135));
const mic: V3 = [MC_AT[0] + 0.06, 1.33, MC_AT[2] + 0.2];
const R_LOW: V3 = [MC_AT[0] - 0.22, 0.88, MC_AT[2] + 0.04], R_GOLD: V3 = [MC_AT[0] + 0.07, 1.22, MC_AT[2] + 0.17], R_UP: V3 = [MC_AT[0] - 0.45, 1.6, MC_AT[2] + 0.02], R_CHOP: V3 = [MC_AT[0] - 0.4, 1.0, MC_AT[2] - 0.33];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), t = trackV, shows = L < 58 ? 'back' : L < 104 ? 'palm' : 'palm';
  const right = t([[0, R_LOW], [56, R_LOW], [64, R_GOLD], [80, R_GOLD], [96, R_UP], [102, R_UP], [108, R_CHOP], [126, R_CHOP], [135, R_LOW]], L);
  const talk = L >= 4 && L < 130 ? syllableOpen((L - 4) / 30, 5731) : 0;
  const items = [
    mikeStandItem(ID, {face: 'happy', faceState: {look: [0.3, 0.45]}, tint: {to: '#ff6a4a', u: 0.1}}),
    yaiItem(ID, {face: 'neutral', faceState: DEADPAN, tint: {to: '#7a86d8', u: 0.1}, rArm: {to: [0.33, 0.9, -0.46], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.74, 0.76, -0.42], fist: mittenThumbSide('left', 'back')}}),
    mcItem(ID, {face: 'laugh', faceState: {mouth: 'shout', open: 0.15 + 0.6 * talk, eyes: 'dot', look: [0, 0.1]}, tint: {to: '#ffb878', u: 0.06},
      lArm: {to: mic, via: [MC_AT[0] + 0.2, 1.08, MC_AT[2] + 0.12], fist: mittenThumbSide('left', 'back')}, rArm: {to: right, open: mittenThumbSide('right', shows)},
      held: (pp, cc) => paintMic(pp, cc, mic)}),
  ];
  paintRingSet(p, c, {extra: items, red: 0.25, water: {level: 0.9, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
