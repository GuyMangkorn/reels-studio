import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {kid, kidRubLegs} from '../cast-items';
import {add} from '../figs67';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, scrub, span, syllableOpen, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B05-SH03 [1404, 1470) KID "ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!": CAM-KID-FRONT rides from s_ref 8.87 (Bank's eye) + push 0.1 m. The kid's
// child brush-rub (sole flat, flip-flop 5.6 cm from the gap, never sliding: O05) with `point-up`: LEFT arm 60 deg up-slope, full at f 9.
const ID = 'B05-SH03';
// pitch -24 -> -27 so the rubbing foot stays above y 1060 (Shared: captions; measured 1099 at -24)
const M: CamMark = [0.12, 5.63, -9.23, 180, -27, 900, 620];
export const paint = (p: Painter, L: number) => {
  const s = sAt(7.48, L), c = camAt(M, M, 0, {push: 0.1 * (L / 65), ride: L / 60}), at = groundAt(s, 0.26), k = span(L, 0, 9);
  const lArm = {to: add(at, [-0.16 - 0.07 * k, 0.55 + 0.68 * k, -0.02 - 0.16 * k]), via: add(at, [-0.19 - 0.02 * k, 0.74 + 0.34 * k, 0.0 - 0.07 * k]), open: mittenThumbSide('left', 'back')};
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [kid(ID, at, {legs: kidRubLegs(scrub(L, 0.02)), lArm, face: 'smug',
    faceState: {mouth: 'talk', open: syllableOpen(L / 30, 6705), look: [0, -0.6]}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
