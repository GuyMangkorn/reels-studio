import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {defineEp44Plate, camMove, chew, track3} from '../plate';
import {C} from '../set';
import {lekItem, tent} from '../cast44';
import {BiteLayer, biteHand, wristOf} from '../hand44';

// B01-SH02 [24, 60) the bite on "กำลัง": eye-level close; Lek's RIGHT five-finger hand (Hands3D, VD44-14) pinches the slice rim upright at the
// teeth, mouth wide open L 0–16, bite closes L 17 (one notch out of the top rim), chew L 18–35, eyes to the camera L 24. Bow left of his face.
const ID = 'B01-SH02';
const move = camMove([-0.8, 1.18, 0.1, 0, 1150, 560], [-0.78, 1.18, 0.02, 0, 1150, 560], 36);
export const cam = (L: number) => ({...move(L), near: 0.05}); // the tray stacks sit 0.3 m from the lens: keep them through the push
export const ctrAt = (L: number): V3 => track3([[0, [-0.6, 1.09, -0.96]], [17, [-0.6, 1.11, -0.97]], [26, [-0.63, 1.02, -0.94]]], L);
export const bite = (L: number) => biteHand(ctrAt(L), [0, 0, 1], {bite: L >= 17});
export const paint = (p: Painter, L: number) => {
  const b = bite(L), open = L < 17 ? 0.85 : chew(L, 18, 36, 6, 0.3);
  tent(p, cam(L), ID, [lekItem(ID, {face: 'happy', faceState: {mouth: L < 17 ? 'gape' : 'smile', open, look: L >= 24 ? [0, 0] : [0, 0.6], eyes: L < 17 ? 'wide' : 'dot'},
    rArm: {to: wristOf(b), via: b.elbow, noHand: true}, lArm: {to: [-0.4, 0.78, -0.72], via: [-0.42, 0.84, -0.92], fist: -1}})], {lekCounts: [8, 8, 8, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint, overlay: (L) => <BiteLayer cam={cam(L)} b={bite(L)} />});
