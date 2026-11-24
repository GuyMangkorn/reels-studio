import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {TONGUE_FACES} from '../../kit/tongue-out';
import {defineEp44Plate, camMove, chew} from '../plate';
import {C} from '../set';
import {lekItem, slice, tent} from '../cast44';

// B01-SH05 [204, 231) "ลุงไม่รู้… สับปะรด": Lek chews blissfully, eyes closed, slice at the chin in his RIGHT mitten, LEFT forearm on the table.
const ID = 'B01-SH05';
void TONGUE_FACES;
export const cam = camMove([-0.6, 1.19, 0.75, 0, 1400, 620], [-0.6, 1.19, 0.62, 0, 1400, 620], 27);
const atChin: V3 = [-0.66, 1.0, -0.9];
export const paint = (p: Painter, L: number) => {
  tent(p, cam(L), ID, [lekItem(ID, {face: 'smug', faceState: {eyes: 'shut', mouth: 'flat', open: chew(L, 0, 27, 12, 0.22), look: [0, 0]},
    rArm: {to: atChin, via: [-0.82, 0.84, -0.98], fist: mittenThumbSide('right', 'back')}, lArm: {to: [-0.42, 0.77, -0.64], via: [-0.4, 0.8, -0.85], open: mittenThumbSide('left', 'back')},
    held: (q, cc) => slice(q, cc, 4475, [atChin[0], atChin[1] + 0.035, atChin[2] + 0.02])})], {lekCounts: [7, 8, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
