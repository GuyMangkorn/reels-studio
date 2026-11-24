import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, track3, chew} from '../plate';
import {C} from '../set';
import {lekItem, slice, speak, tent} from '../cast44';

// B02-SH01 [289, 351) "ลูกแรก… หวาน!": Lek beams and raises the slice from the mouth to a toast (L 20–28, top on "หวาน"); four stacks.
const ID = 'B02-SH01';
void TONGUE_FACES;
export const cam = camMove([-0.75, 1.15, 0.65, 0, 1400, 600], [-0.72, 1.15, 0.55, 0, 1400, 600], 62);
const mouth: V3 = [-0.66, 1.06, -0.9], toast: V3 = [-0.82, 1.25, -0.92];
export const paint = (p: Painter, L: number) => {
  const hand = track3([[20, mouth], [28, toast]], L), via = track3([[20, [-0.82, 0.86, -0.98]], [28, [-0.9, 1.02, -1.0]]], L);
  const talk = speak(L, 3, 58, 4481, 0.7);
  tent(p, cam(L), ID, [lekItem(ID, {face: 'happy', faceState: {mouth: talk > 0.02 ? 'talk' : 'smile', open: talk || chew(L, 0, 3, 6, 0.2)},
    rArm: {to: hand, via, fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.38, 0.78, -0.62], open: mittenThumbSide('left', 'back')},
    held: (q, cc) => slice(q, cc, 4485, [hand[0], hand[1] + 0.035, hand[2] + 0.02])})], {lekCounts: [0, 8, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
