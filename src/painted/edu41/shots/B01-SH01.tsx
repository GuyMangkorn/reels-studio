import {mixYCam} from '../../kit/ycam';
import {closeOverlay, type Close3D} from '../close41';
import {CUP_STOP, LF_STOP_CAM, LF_STOP_F0_CAM, lfStop, rec} from '../looks';
import {cheekRim} from '../pao41';
import {C, W} from '../set';
import {easeOut, shot41, span} from '../shot41';

// B01-SH01 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): frame 0 hook. The approved looks LF-STOP-F0 -> LF-STOP: the camera pulls back from
// local 0 to 33 (cubic ease-out), then pushes f 1000 -> 1050 over 33-62. Suck pull every 14 frames (peak at local 0, 14, 28, 42, 56:
// suck 0.7 .. 1.0, so frame 0 equals the approved F0), the slush dome shivers (±1 mm, about 2 px). M1 feathered cheek rim.
const ID = 'B01-SH01';
const camAt = (f: number) => {
  const c = mixYCam(LF_STOP_F0_CAM, LF_STOP_CAM, easeOut(f / 33));
  return f <= 33 ? c : {...c, f: LF_STOP_CAM.f * (1 + 0.05 * span(f, 33, 62))};
};
const suckAt = (f: number) => 0.85 + 0.15 * Math.cos((f / 14) * Math.PI * 2);
const cupAt = (f: number) => ({...CUP_STOP, shiver: 0.001 * Math.sin(f * 2.1) * suckAt(f)});
const d3 = (f: number): Close3D => ({cam: camAt(f), s: cupAt(f)});
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camAt(f), s = cupAt(f);
  lfStop(c, s, ID, {faceState: {suck: suckAt(f)}, rim: (q, a) => cheekRim(q, 4290, a), after: (_q, a) => {
    const hp = a.chin - a.headTop;
    rec(ID, {[`f${f} head top y`]: Math.round(a.headTop), [`f${f} chin y`]: Math.round(a.chin), [`f${f} head px`]: Math.round(hp), [`f${f} lips y`]: Math.round(W(c, s.lips)[1]), [`f${f} lid y`]: Math.round(W(c, [s.base[0], s.base[1] + s.size.h, s.base[2]])[1]), [`f${f} base y`]: Math.round(W(c, s.base)[1])});
  }}).paint(p);
}, {Overlay: closeOverlay(ID, d3)});
