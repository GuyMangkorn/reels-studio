import {keysAt} from '../keys';
import {REST, faceT, paintBeamDesk, penOf, writeAt, TIP0, type BeamState} from '../beam48';
import {bump, easeOut, lin, shot48} from '../shot48';
import {C, ycam} from '../set';

// B02-SH02 (Boss W5.2 batch B; BOARD-R4): close on Beam's face. One chew on "กัด" (local 23), snap push local 35-38 (z 0.27 -> 0.38), the
// harder chew from local 56 (x1.8) with the clip bending further, face worried -> scared, eyes to the paper then wide, sweat from local 60.
// Hands are below frame (desk at about y 2200); the pen and hands are still posed so the arms hang right.
export const camAt = (f: number) => {
  const z = keysAt(f, [[0, 0.25], [34, 0.27]]) + 0.09 * easeOut(lin(f, 35, 38));
  // x 1.265 (sheet 1.30) centres the head (it leans toward screen right); drift sideways after the snap keeps the chin above the band.
  return {...ycam(1.265 - 0.012 * lin(f, 38, 85), 1.15, z, 180, 1100, 700), near: 0.05};
};
export const stateAt = (f: number): BeamState => {
  const sec = (393 - 270 + f) / 30, hard = f >= 56, w = writeAt(TIP0);
  return {t: faceT(f), face: hard ? 'scared' : 'worried', faceState: {mouth: 'clench', open: 0, look: hard ? [0, 0.05] : [0, 1], sweat: f >= 60},
    cap: {t: sec, amp: hard ? 1.8 : 1 + 0.8 * bump(f, 23, 5), bend: 1 + 3.5 * easeOut(lin(f, 56, 62))},
    r: {wrist: w.wrist, elbow: w.arm.elbow}, l: {wrist: REST.hand.wrist, elbow: REST.elbow}, pen: penOf(w), eyes: () => [0, 1]};
};
export const shot = shot48('B02-SH02', C.cream, (p, f) => paintBeamDesk(p, camAt(f), 'B02-SH02', stateAt(f)));
