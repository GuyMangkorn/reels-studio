import {Hands3D} from '../../kit/hand3d';
import {REST, faceT, paintBeamDesk, penOf, strokeTip, writeAt, type BeamState} from '../beam48';
import {easeInOut, frameOf, lerp, lin, shot48} from '../shot48';
import {C, ycam} from '../set';

// B02-SH01 (Boss W5.2 batch B; BOARD-R4): Beam writes, the chewed cap in his teeth (chew from local 0, VD48-11), eyes down at the paper.
// LF-HALL at local 0; the camera eases to (1.40, 1.20, -0.19) yaw 186. The flat students get eye dashes looking down (blank-face note).
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 122));
  return {...ycam(lerp(1.3, 1.4, u), 1.2, lerp(-0.3, -0.19, u), lerp(180, 186, u), 1000, 600, -8), near: 0.05};
};
export const stateAt = (f: number) => {
  const sec = f / 30, w = writeAt(strokeTip(sec));
  const s: BeamState = {t: faceT(f), face: 'worried', faceState: {mouth: 'clench', open: 0, look: [0, 1]}, cap: {t: sec},
    r: {wrist: w.wrist, elbow: w.arm.elbow}, l: {wrist: REST.hand.wrist, elbow: REST.elbow}, pen: penOf(w), hands: [w.arm, REST],
    eyes: () => [0, 1]};
  return {s, w};
};
export const shot = shot48('B02-SH01', C.cream, (p, f) => paintBeamDesk(p, camAt(f), 'B02-SH01', stateAt(f).s), {
  Overlay: ({tl}) => { const f = frameOf('B02-SH01', tl), {w} = stateAt(f); return <Hands3D cam={camAt(f)} arms={[{...w.arm, handOnly: true}, {...REST, handOnly: true}]} />; },
});
