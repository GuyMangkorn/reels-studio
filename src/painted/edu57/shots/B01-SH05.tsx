import type {Painter} from '../../kit/painter';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {yaiItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, camAt, chew, ease, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B01-SH05 [322, 426) "ฝั่งขวา ยายทอง ตัวเท่าถังน้ำของไมค์": CAM-RIM-LINE, the lens at 1.45 m (the head top and the rim lie on one row at every depth), hy 600
// (coordinator 3 Dec 2026, so the chin clears the caption band). Starts tight on Yai chewing (eat-chew, one chew per 20 f), holds to L 56, then
// ease-in-out pull-back and truck left over L 56–103 to the bucket beside her, its rim on the line of her head top. Mike is out of frame left
// (sitting down): not drawn, his stool is just outside the frame at the end. Yai: RIGHT hand rests on the rice basket lid at 0.88 m, LEFT beside the box.
const ID = 'B01-SH05';
const A: CamMark = [0.7, 1.45, 0.35, 0, 1300, 600], B: CamMark = [0.3, 1.45, 1.0, 0, 1300, 600];
export const cam = (L: number) => camAt(A, B, ease(L, 56, 103));
export const paint = (p: Painter, L: number) => {
  const c = cam(L), jaw = chew(L, 0, 104, 20, 0.3);
  const items = [yaiItem(ID, {face: 'neutral', faceState: {...DEADPAN, mouth: 'flat', open: jaw, chew: Math.min(1, jaw * 3), look: [0, 0.9]}, tint: {to: '#7a86d8', u: 0.1},
    rArm: {to: [0.37, 0.9, -0.52], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.76, 0.76, -0.45], fist: mittenThumbSide('left', 'back')}})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.25, crowd: false, water: {level: 0.9, t: L}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
