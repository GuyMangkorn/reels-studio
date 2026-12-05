import type {Painter} from '../../kit/painter';
import {bank, lung, standLegs, strapArm} from '../cast-items';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, syllableOpen, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B04-SH02 [1128, 1252) LUNG CHAI "เอ็งถูมันทุกเช้า… นึกว่าข้าเชียร์เหรอ": CAM-TOP-TWO fixed (push linear f 0 -> 123). Lung Chai close at
// screen left, P44, facing the camera, never looking at Bank, talk f 0 -> 114, tired. Bank rides up the centre (s 10.06 -> 12.13), P01,
// worried, RIGHT fist on the strap, mint clogs, cuffed jeans (D4): the steps carry him up (D8).
const ID = 'B04-SH02';
const A: CamMark = [0.4, 7.25, -15.2, 180, -9, 850, 800], B: CamMark = [0.4, 7.25, -15.0, 180, -9, 850, 800];
export const paint = (p: Painter, L: number) => {
  const s = sAt(10.06, L), c = camAt(A, B, L / 123), at = groundAt(s, 0.0);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [
    bank(ID, at, {legs: standLegs(0.085, -0.085, 'clog', {cuff: true}), strapHold: true, rArm: strapArm(at), face: 'worried', faceState: {look: [0.4, -0.3]}}),
    lung(ID, {facing: [0, -1], face: 'tired', faceState: L < 114 ? {mouth: 'talk', open: syllableOpen(L / 30, 6702), look: [0, 0]} : {look: [0, 0]}}),
  ]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
