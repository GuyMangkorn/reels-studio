import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {bank, kid, kidRubLegs, lung, standLegs} from '../cast-items';
import {add, type ArmW} from '../figs67';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, scrub, span, syllableOpen, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B05-SH02 [1316, 1404) BANK "ไอ้หนู! เอาเท้าออกจากแปรง!" at the kid: CAM-KID-BACK-LOW rides from s_ref 7.27 + push 0.1 m. Bank turned
// to face down (+z), `whistle-blow`: whistle in the teeth f 0 -> 10 (blast f 1 -> 9), RIGHT arm points down at the kid's foot f 36 -> 42,
// talk f 10 -> 79, tired. The kid (back view) child brush-rub (D6 scaled) with blue flip-flops, scrub +-0.02 m; Lung Chai P44 far at the top.
const ID = 'B05-SH02';
const M: CamMark = [-0.1, 4.49, -3.99, 0, 8, 960, 760];
export const paint = (p: Painter, L: number) => {
  const s = sAt(7.27, L), c = camAt(M, M, 0, {push: 0.1 * (L / 87), ride: L / 60}), at = groundAt(s, 0.0), ka = groundAt(sAt(5.88, L), 0.26);
  // Bank faces +z: his RIGHT is -x (screen left from this camera). Whistle at the lips f 0-10, then the hand drops and rises into the point.
  const k = span(L, 36, 42), drop = span(L, 10, 16);
  const rArm: ArmW = L < 10 ? {to: add(at, [-0.03, 1.27, 0.13]), via: add(at, [-0.2, 1.0, 0.06]), fist: mittenThumbSide('right', 'back')}
    : L < 30 ? {to: add(at, [-0.03 - 0.17 * drop, 1.27 - 0.62 * drop, 0.13 - 0.1 * drop]), via: add(at, [-0.2, 0.98, 0.05]), fist: mittenThumbSide('right', 'back')}
    : {to: add(at, [-0.2 - 0.08 * k, 0.66 + 0.3 * k, 0.03 + 0.34 * k]), via: add(at, [-0.21, 0.98, 0.05 + 0.12 * k]), open: mittenThumbSide('right', 'back')};
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [
    lung(ID, {faceState: {look: [0, 0.4]}}),
    bank(ID, at, {facing: [0, 1], legs: standLegs(-0.08, 0.08, 'sneaker'), backpack: true, rArm, face: 'tired', whistle: {cord: '#c8302a', inMouth: L < 10},
      faceState: L >= 10 && L < 79 ? {mouth: 'talk', open: syllableOpen((L - 10) / 30, 6701), look: [0.1, 0.6]} : {look: [0.1, 0.6]}}),
    kid(ID, ka, {facing: [0, -1], legs: kidRubLegs(scrub(L, 0.02)), face: 'smug', faceState: {look: [0.3, 0.6]}}),
  ]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
