import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, track3} from '../plate';
import {C} from '../set';
import {lekItem, slice, speak, tent} from '../cast44';

// B01-SH04 [130, 204) "มอไซค์เป็นของลุง!": Lek, cheeks full, points his RIGHT arm (slice in the fist) out to his right and back at the scooter
// (P05 point_side as world targets): out L 8–16, held to L 60 (eyes to the scooter L 30–44), back L 60–70. LEFT hand flat on the table at
// (-0.40, 0.76, -0.62): the sheet's z -0.25 is 0.8 m in front of the seat, past his reach.
const ID = 'B01-SH04';
void TONGUE_FACES;
export const cam = camMove([-0.95, 1.2, 0.75, 0, 1400, 600], [-0.92, 1.2, 0.6, 0, 1400, 600], 74);
const mouth: V3 = [-0.64, 1.07, -0.9], point: V3 = [-1.15, 1.05, -1.25], chest: V3 = [-0.66, 0.95, -0.9];
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  const hand = track3([[8, mouth], [16, point], [60, point], [70, chest]], L);
  const via = track3([[8, [-0.8, 0.86, -0.98]], [16, [-0.97, 1.03, -1.15]], [60, [-0.97, 1.03, -1.15]], [70, [-0.82, 0.82, -0.98]]], L);
  const talk = speak(L, 12, 70, 4461, 0.55), look: [number, number] = L >= 30 && L < 44 ? [-0.85, 0] : [0, 0];
  tent(p, c, ID, [lekItem(ID, {face: 'happy', faceState: {look, mouth: talk > 0.02 ? 'talk' : 'flat', open: talk, brow: 'up'},
    rArm: {to: hand, via, fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.4, 0.76, -0.62], open: mittenThumbSide('left', 'back')},
    held: (q, cc) => slice(q, cc, 4465, [hand[0], hand[1] + 0.035, hand[2] + 0.02])})], {lekCounts: [7, 8, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
