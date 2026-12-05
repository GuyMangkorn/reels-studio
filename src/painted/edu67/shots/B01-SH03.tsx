import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {lung} from '../cast-items';
import {add, type ArmW} from '../figs67';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, span, syllableOpen, track, type CamMark} from '../plate';
import {paintEscSet, POST_LUNG} from '../set';

// B01-SH03 [81, 169) LUNG CHAI "ไอ้หนู! เอาเท้าออกจากแปรง!": CAM-LUNG-LOW fixed to the building, linear f 0 -> 87. `new: whistle-blow`:
// whistle in the teeth f 0-8 (RIGHT pinch at the lips, AN16 bite), released f 6, hanging by f 12; talk f 9-78; LEFT arm points down the
// escalator, screen right-down, f 36 -> 42, held. The steps and handrail move up-slope at 0.5 m/s (D8, phase from the clock).
const ID = 'B01-SH03';
const A: CamMark = [0.7, 7.1, -10.75, 0, 6, 900, 820], B: CamMark = [0.75, 7.1, -11.0, 0, 6, 900, 820];
const at = POST_LUNG;
export const paint = (p: Painter, L: number) => {
  const c = camAt(A, B, L / 87), s = 4.0 + L / 60;
  // RIGHT hand (screen left): at the lips -> falls to the side (f 6 -> 12); elbow down and out
  const u = span(L, 6, 12);
  const rTo = add(at, [-0.03 - 0.17 * u, 1.27 - 0.62 * u, 0.13 - 0.1 * u]), rVia = add(at, [-0.2, 1.0 - 0.06 * u, 0.06]);
  const rArm: ArmW = u < 1 ? {to: rTo, via: rVia, fist: mittenThumbSide('right', 'back')} : {to: add(at, [-0.2, 0.65, 0.03]), open: mittenThumbSide('right', 'back')};
  const k = span(L, 36, 42), lArm: ArmW | undefined = L >= 30 ? {to: add(at, [0.2 + 0.22 * k, 0.66 + 0.36 * k, 0.03 + 0.2 * k]), via: add(at, [0.22 + 0.06 * k, 0.98 - 0.0 * k, 0.04 + 0.08 * k]), open: mittenThumbSide('left', 'back')} : undefined;
  const talk = L >= 9 && L < 78 ? syllableOpen((L - 9) / 30, 6702) : 0;
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [lung(ID, {rArm, lArm, face: L < 9 ? 'angry' : 'tired', whistle: {cord: '#24345a', inMouth: L < 7},
    faceState: L >= 9 ? {mouth: 'talk', open: talk, look: [-0.2, 0.35]} : {look: [-0.2, 0.35]}})]});
  void groundAt; void track;
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
