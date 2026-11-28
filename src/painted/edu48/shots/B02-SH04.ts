import {keysAt} from '../keys';
import {REST, faceT, paintBeamDesk, penOf, writeAt, TIP0, type BeamState} from '../beam48';
import {easeOut, lin, shot48} from '../shot48';
import {C, ycam} from '../set';

// B02-SH04 (Boss W5.2 batch B; BOARD-R4): the gasp. Chew slows over local 0-45; on local 46 ("เฮือก") the face goes to a quick gasp, mouth
// open, eyes wide and up past the lens, the torso goes back 5 cm, and the cap is gone from his teeth on that same frame (no cap motion
// shown: safety). Snap push local 46-49 (z 0.25 -> 0.37). His hands are below frame at this push, so the pen drop is not seen (Film note).
export const GASP = 46;
export const camAt = (f: number) => {
  const z = keysAt(f, [[0, 0.23], [45, 0.25]]) + 0.12 * easeOut(lin(f, GASP, GASP + 3));
  return {...ycam(1.265, 1.15, z, 180, 1100, 700), near: 0.05}; // x 1.265 (sheet 1.30) centres the head
};
export const stateAt = (f: number): BeamState => {
  const gasp = f >= GASP, w = writeAt(TIP0);
  // Chew clock slows to half speed by local 45 (integral of the slowing rate, seek-safe).
  const base = (506 - 270) / 30, x = Math.min(f, 45) / 30, sec = base + x - x * x / 6 + Math.max(0, f - 45) / 60;
  return {t: faceT(f), face: gasp ? 'surprised' : 'worried',
    faceState: gasp ? {mouth: 'gasp', open: 0.75, eyes: 'wide', look: [0.2, -1]} : {mouth: 'clench', open: 0, look: [0.05, 0.5]},
    cap: gasp ? null : {t: sec, amp: 1 - 0.5 * lin(f, 0, 45)}, back: 0.05 * easeOut(lin(f, GASP, GASP + 4)), lean: 0.06,
    r: {wrist: w.wrist, elbow: w.arm.elbow}, l: {wrist: REST.hand.wrist, elbow: REST.elbow}, pen: penOf(w), eyes: () => [0, 1]};
};
export const shot = shot48('B02-SH04', C.cream, (p, f) => paintBeamDesk(p, camAt(f), 'B02-SH04', stateAt(f)));
