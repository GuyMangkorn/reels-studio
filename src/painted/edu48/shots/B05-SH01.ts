import type {V3} from '../../kit/space';
import {BAG, paintBay2} from '../bay48';
import {easeInOut, lerp, lerp3, lin, shot48} from '../shot48';
import {ycam} from '../set';

// B05-SH01 (Boss W5.2 batch F; BOARD-R4): "เก็บไว้เป็นที่ระลึกไหม". SET-BAY two-shot: the doctor (`left`, `flat`) holds the zip bag out with his
// RIGHT hand (local 0-20); Beam (`right`, `happy`) reaches with his RIGHT hand (local 20-45) and pinches the bag's top at its near corner at local 45 (the doctor's pinch on the far corner) (contact,
// f1418); both hold to the cut. Camera pos (0, 1.25, 2.50) yaw 0 -> (-0.21, 1.25, 2.29) yaw 6, level (pitch 0: the sheet's measured rows, doctor head top 459 -> 438, are the level camera's).
export const camAt = (f: number) => { const u = easeInOut(lin(f, 0, 62)), x = lerp(0, -0.21, u), z = lerp(2.5, 2.29, u); return ycam(x, 1.25, z, lerp(0, 6, u), 1000, 700); };
/** Contact point (BOARD-R4): Beam's pinch on the bag's near edge; the bag's zip centre sits half a bag to the doctor's side. */
export const CONTACT: V3 = [0.06, 1.02, 0.3];
const BAG_END: V3 = [CONTACT[0] + BAG.w * 0.3, CONTACT[1], CONTACT[2]];
const BAG_START: V3 = [0.2, 0.98, 0.5];
const BEAM_REST: V3 = [-0.06, 0.9, 0.2];
export const stateAt = (f: number) => {
  const out = easeInOut(lin(f, 0, 20)), reach = easeInOut(lin(f, 20, 45)), hold = f >= 45 ? 0.004 * Math.sin((f - 45) / 30 * 2 * Math.PI * 1.5) : 0;
  const top = add(lerp3(BAG_START, BAG_END, out), [0, hold, 0]);
  // Beam's pinch: from the blanket at his hip to the bag's near edge, in an arc (rises 6 cm mid-reach).
  const hand = add(lerp3(BEAM_REST, CONTACT, reach), [0, 0.06 * Math.sin(Math.PI * reach) + (f >= 45 ? hold : 0), 0]);
  return {top, hand, doctorHand: add(top, [BAG.w * 0.3, 0, 0])};
};
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const shot = shot48('B05-SH01', '#e9e4d8', (p, f) => {
  const s = stateAt(f);
  paintBay2(p, camAt(f), {id: 'B05-SH01', t: 3 + f / 30,
    doc: {view: 'left', face: 'neutral', faceState: {look: [-0.4, 0.1], mouth: f < 50 ? 'talk' : 'flat', open: f < 50 ? 0.2 + 0.35 * Math.abs(Math.sin(f / 30 * 2 * Math.PI * 3)) : 0}, hand: s.doctorHand},
    bag: {top: s.top, cap: true},
    beam: {face: 'happy', faceState: {look: [0.6, 0.25], mouth: 'smirk', open: 0}, hand: s.hand}});
});
