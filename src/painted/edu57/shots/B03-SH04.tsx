import type {Painter} from '../../kit/painter';
import {syllableOpen} from '../../kit/activity-mouths';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import {mikeItem, yaiItem} from '../figs';
import {rec} from '../measure';
import {D_REST, D_REST_H, dipperTrack, heatFlush, paintDipperHeld, sweatBeads, trackN, trackV, type DKey} from '../motions';
import {defineEp57Plate, camAt, chew, span, type CamMark} from '../plate';
import {paintRingSet} from '../set';
import {camPoint, camUnit} from '../../kit/ycam';
import {ell, hardFill, inkLine} from '../../kit/draw';

// B03-SH04 [1157, 1284) MIKE "ยาย! เอาน้ำผมมั้ย?": CAM-TWO linear push. Mike leans 20° toward Yai (L 4–28) and holds a full dipper out in his LEFT hand (L 10–28), grip at 1.28 m behind the bucket's back edge (the sheet's (0.10, 1.10, −0.62) is inside the 0.73 m bucket), the handle and the bowl show in the gap between the bucket and Yai; RIGHT hand flat on the table; water slops at L 40. Yai keeps eating a rice ball, deadpan, not looking. Level 0.50.
const ID = 'B03-SH04';
const A: CamMark = [-0.05, 1.3, 1.7, 0, 1000, 880, -3], B: CamMark = [-0.05, 1.3, 1.5, 2, 1000, 880, -3];
export const cam = (L: number) => camAt(A, B, span(L, 0, 126));
const OFFER: V3 = [0.06, 1.28, -0.7], OFFER_H: V3 = [1, -0.05, 0];
const KEYS: DKey[] = [[0, D_REST, D_REST_H, 0, 0.9], [10, D_REST, D_REST_H, 0, 0.9], [28, OFFER, OFFER_H, -0.7, 0.95], [126, OFFER, OFFER_H, -0.7, 0.95]];
export const paint = (p: Painter, L: number) => {
  const c = cam(L), d = dipperTrack(KEYS, L), lean = trackN([[0, 0], [4, 0], [28, 0.35], [126, 0.35]], L);
  const talk = (L >= 4 && L < 34) || (L >= 32 && L < 116) ? syllableOpen((L - 4) / 30, 5714) : 0, slop = L >= 40 && L < 52;
  const ball: V3 = trackV([[0, [0.37, 0.9, -0.52]], [20, [0.37, 0.9, -0.52]], [34, [0.6, 1.05, -0.69]], [56, [0.6, 1.05, -0.69]], [70, [0.4, 0.9, -0.52]], [126, [0.4, 0.9, -0.52]]], L);
  const jaw = chew(L, 36, 126, 14, 0.2);
  const items = [
    mikeItem(ID, {face: 'neutral', faceState: {brow: 'up', eyes: 'dot', mouth: L < 100 ? 'talk' : 'smile', open: 0.1 + 0.4 * talk, look: [0.9, 0.1]}, tint: {to: '#ff6a4a', u: 0.06 + 0.14 * 0.9}, fig: {lean, headCock: 4},
      rArm: {to: [-0.95, 0.78, -0.58], open: mittenThumbSide('right', 'back')}, lArm: {to: d.grip, fist: mittenThumbSide('left', 'back')},
      held: (q, cc, an) => { heatFlush(q, an, 0.9); sweatBeads(q, an, 4); paintDipperHeld(q, cc, 7100, d.grip, {h: d.h, tilt: d.tilt, water: d.water, drips: slop ? ((L - 40) % 12) / 12 : undefined}); }}),
    yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', open: jaw, chew: Math.min(1, jaw * 3.5), look: [0.1, 0.9]}, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: ball, fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.76, 0.76, -0.45], fist: mittenThumbSide('left', 'back')},
      held: (q, cc, an) => {
        sweatBeads(q, an, 3, 5810);
        const b = camPoint(cc, [ball[0] - 0.01, ball[1] + 0.035, ball[2] + 0.03]), u = camUnit(cc, ball);
        if (b && L < 56) { hardFill(q, 5760, '#f4efe0', ell(b[0], b[1], 0.03 * u, 0.026 * u, 14)); inkLine(q, 5761, ell(b[0], b[1], 0.03 * u, 0.026 * u, 14), {weight: 0.9, color: '#a89c80'}); }
      }}),
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.65, crowd: false, dipper: false, mikeChillies: 6, yaiChillies: 6, water: {level: 0.5, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
