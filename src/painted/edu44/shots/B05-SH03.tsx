import {mittenThumbSide} from '../../kit/hand-gestures';
import {paintCanCrate} from '../../kit/fair-props';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {defineEp44Plate, camMove, track3} from '../plate';
import {C} from '../set';
import {lekItem, speak, tent} from '../cast44';

// B05-SH03 [1510, 1568) "ทำไมไม่เอาอันนี้มาแข่ง!": Lek lifts the crate off the table (L 0–2) and hugs it to his chest, both forearms round
// its front corners, elbows back at his sides (CP-P10), chin over the rim, wailing up at the sky (`crying`, small tears) L 4–57.
const ID = 'B05-SH03';
export const cam = camMove([-0.62, 1.15, 0.6, 0, 1300, 560], [-0.62, 1.15, 0.5, 0, 1300, 560], 58);
// crate bottom centre: on the table (B05-SH01 end) -> at the chest (top 1.00 = base 0.76)
export const crateAt = (L: number): V3 => track3([[0, [-0.75, 0.75, -0.6]], [2, [-0.6, 0.76, -0.82]]], L);
export const paint = (p: Painter, L: number) => {
  const b = crateAt(L), c = cam(L), wail = speak(L, 3, 54, 4631, 0.5);
  const crate = {at: [b[0], 0, b[2] + 0.17] as V3, draw: (q: Painter, cc: YCam) => { paintCanCrate(q, cc, 4635, b); }};
  tent(p, c, ID, [
    lekItem(ID, {face: 'crying', faceState: {mouth: 'gape', open: 0.55 + wail * 0.5, look: [0, -0.8], tears: 0.35},
      rArm: {to: [b[0] - 0.17, b[1] + 0.1, b[2] + 0.14], via: [-0.84, 0.9, -0.95], fist: mittenThumbSide('right', 'back')},
      lArm: {to: [b[0] + 0.17, b[1] + 0.1, b[2] + 0.14], via: [-0.36, 0.9, -0.95], fist: mittenThumbSide('left', 'back')}}),
    crate,
  ], {saucerOnTable: false, crate: false, lekCounts: [0, 0, 0, 0, 1], yaiCounts: [0, 0, 0, 0, 0]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
