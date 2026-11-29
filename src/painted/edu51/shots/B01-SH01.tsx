import {ClipBall} from '../clip-ball';
import {PhoneCardOn} from '../card51';
import {SEAT_ARMS} from '../jay';
import {camOf, frameOf, jitter, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {jayHandPx, paintSofaFrame} from '../sofa51';

// B01-SH01 (Boss W5.2 G1, 28 Nov 2026; BOARD-R3): frame 0 = LF-SOFA. Card left (CLIP-BALL freeze, trembling ±2 px on a 2 f period), Jay right,
// slouched, `ouch` + clench, eyes on the phone, three steam wisps drifting to screen right. Camera push 0-55: yaw -14 -> -10, r 1.95 -> 1.70.
// The card's lower-right corner rides the projected RIGHT mitten, scaled by the push ratio.
const ID = 'B01-SH01';
// Round 9 (Film, 29 Nov 2026; user: the 3D seated legs in the original framing): the board's push, bowl and phone on the lap (`phoneBowl`),
// eye 1.02 -> 1.30 m and pitch -4 -> -10 deg (Round 8) so the camera looks down onto the thighs that aim at the lens.
export const B01_A: Orbit = {pivot: [0.0, 0.95, -0.30], r: 1.95, yaw: -14, eye: 1.30, f: 1150, pitch: -10};
export const B01_B: Orbit = {...B01_A, r: 1.70, yaw: -10};
export const ARMS_B01 = SEAT_ARMS.phoneBowl;
export const orbitB01 = (f: number) => orbitMix(B01_A, B01_B, smooth(span(f, 0, 55)));
/** Wince as the locked LF-SOFA (kit `ouch`: eyes shut, clench). The board's "eyes on the phone" conflicts with the locked frame; local 0 wins. */
export const WINCE = {face: 'ouch' as const, faceState: {mouth: 'clench' as const}};
const tremble = (f: number): [number, number] => { const k = Math.floor(f / 2); return [Math.round(2 * jitter(k, 1)), Math.round(2 * jitter(k, 2))]; };

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  paintSofaFrame(p, camOf(orbitB01(f)), {...WINCE, arms: ARMS_B01, bowl: {steam: {t: f / 30, frame: f}}});
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl), o = orbitB01(f), hand = jayHandPx(camOf(o), ARMS_B01);
    return hand && <PhoneCardOn hand={hand} k={B01_A.r / o.r}><ClipBall state="freeze" shake={tremble(f)} /></PhoneCardOn>;
  },
});
