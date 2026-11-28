import {Hands3D} from '../../kit/hand3d';
import {BAY_HAND, lfBay} from '../looks';
import {bump, easeInOut, frameOf, lerp, lin, shot48} from '../shot48';
import {ycam} from '../set';

// B04-SH05 (Boss W5.2 batch F; BOARD-R4): LF-BAY at local 0, then a slow eased push (x 0 -> 0.03, z 1.65 -> 1.50); the doctor tilts the
// forceps 3 deg toward screen left on "คีบ" (local 30, eased over 26-34) and the cap glints once (local 30-36); Beam blinks once (local 50-52).
// The pinch hand (Hands3D) stays on the grip, the tilt turns the shanks and cap about it.
export const camAt = (f: number) => { const u = easeInOut(lin(f, 0, 72)); return ycam(lerp(0, 0.03, u), 1.38, lerp(1.65, 1.5, u), 0, 1000, 700); };
export const stateAt = (f: number) => ({tilt: 3 * easeInOut(lin(f, 26, 34)), glint: bump(f, 32, 4), eyes: f >= 50 && f < 53 ? 'shut' as const : undefined});
export const shot = shot48('B04-SH05', '#e9e4d8', (p, f) => {
  const s = stateAt(f);
  lfBay(camAt(f), f / 30, {tilt: s.tilt, glint: s.glint, beamEyes: s.eyes, id: 'B04-SH05'}).paint(p);
}, {Overlay: ({tl}) => <Hands3D cam={camAt(frameOf('B04-SH05', tl))} arms={[{...BAY_HAND.arm, handOnly: true}]} />});
