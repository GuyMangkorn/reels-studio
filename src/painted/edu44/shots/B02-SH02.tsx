import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, chew, ease, snapIn} from '../plate';
import {C} from '../set';
import {lekItem, slice, speak, tent} from '../cast44';

// B02-SH02 [351, 408) "ลูกสอง… จี๊ด!": chew (L 0–22), freeze and suck air (ouch, L 23–31), tongue pops out on "จี๊ด" (L 32), held; picture-stage
// snap-in 1.00 → 1.02 over L 32–36. LEFT hand grips the table's back edge (the sheet's z -0.02 front edge is out of reach from the stool).
const ID = 'B02-SH02';
export const cam = camMove([-0.68, 1.17, 0.55, 0, 1500, 585], [-0.66, 1.17, 0.5, 0, 1500, 585], 57);
const held: V3 = [-0.7, 1.0, -0.9];
export const paint = (p: Painter, L: number) => {
  const talk = speak(L, 3, 22, 4491, 0.6);
  const face = L >= 32 ? {face: 'neutral' as const, faceState: {...TONGUE_FACES.lek, look: [0, 0.35] as [number, number]}, tongue: 'lek' as const}
    : L >= 23 ? {face: 'ouch' as const, faceState: {mouth: 'clench' as const}} : {face: 'happy' as const, faceState: {mouth: talk > 0.02 ? 'talk' as const : 'flat' as const, open: talk || chew(L, 0, 23, 8, 0.25)}};
  tent(p, cam(L), ID, [lekItem(ID, {...face, rArm: {to: held, via: [-0.82, 0.84, -0.98], fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.36, 0.76, -0.73], fist: mittenThumbSide('left', 'back')},
    held: (q, cc) => slice(q, cc, 4495, [held[0], held[1] + 0.03, held[2] + 0.02])})], {lekCounts: [0, 4, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint, picture: (L) => snapIn(1 + 0.02 * ease(L, 32, 36))});
