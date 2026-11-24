import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {LEK, seated} from '../looks';
import {defineEp44Plate, camMove, chew, ease, snapIn, track3} from '../plate';
import {C} from '../set';
import {lekItem, tent} from '../cast44';
import {BiteLayer, biteHand, wristOf} from '../hand44';

// B02-SH04 [551, 590) the pineapple bites back (LOW, pitch +15, pitchCue): Lek leans in over the tray (stool card 0.1 m forward), bites L 2,
// chews L 3–20, winces on "กินลุงกลับ" L 21 (ouch, eyes shut, flushed) held; snap-in 1.00 → 1.03 over L 21–25. RIGHT five-finger pinch (Hands3D).
const ID = 'B02-SH04';
const move = camMove([-0.62, 0.9, -0.18, 0, 1000, 800, 15], [-0.62, 0.9, -0.22, 0, 1000, 800, 15], 39);
export const cam = (L: number) => ({...move(L), near: 0.05});
const SEAT: V3 = [-0.6, 0, -0.95];
export const ctrAt = (L: number): V3 => track3([[0, [-0.6, 1.08, -0.86]], [2, [-0.6, 1.1, -0.87]], [10, [-0.63, 1.04, -0.84]]], L);
export const bite = (L: number) => biteHand(ctrAt(L), [0, -0.26, 0.97], {bite: L >= 2});
export const paint = (p: Painter, L: number) => {
  const b = bite(L), wince = L >= 21;
  tent(p, cam(L), ID, [lekItem(ID, {face: wince ? 'ouch' : 'happy', faceState: wince ? {mouth: 'clench'} : {mouth: L < 2 ? 'gape' : 'flat', open: L < 2 ? 0.7 : chew(L, 3, 21, 6, 0.3)},
    opts: {at: seated(LEK, SEAT), pitchCue: true}, fig: {warm: wince ? 0.6 : 0},
    rArm: {to: wristOf(b), via: b.elbow, noHand: true}, lArm: {to: [-0.4, 0.78, -0.7], via: [-0.42, 0.84, -0.86], fist: -1}})], {lekCounts: [0, 0, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint, picture: (L) => snapIn(1 + 0.03 * ease(L, 21, 25)), overlay: (L) => <BiteLayer cam={cam(L)} b={bite(L)} />});
