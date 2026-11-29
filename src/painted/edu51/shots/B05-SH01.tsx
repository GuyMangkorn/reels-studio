import {camOf, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {paintSofaCurlFrame} from '../sofa51';

// B05-SH01 (boss-apply W5.2 G4, 28 Nov 2026; BOARD-R3; 85 f): low, close on Jay curled, back to the lens, face in the pillow, hands hidden, the
// phone face-down, the seat-edge noodle hanging. 45-51 his shoulders shake once (the hump bobs 0.015 m twice, shiver marks on); otherwise only
// breathing (0.01 m every 60 f). No chopstick on the seat.
const ID = 'B05-SH01';
const A: Orbit = {pivot: [0.25, 0.60, -0.35], r: 1.80, yaw: 20, eye: 0.75, f: 1150, pitch: -4};
const B: Orbit = {...A, r: 1.65, yaw: 26};
/** Breathing rise (m) on the clock shared with B05-SH02 (`g` = frames since this shot's start). */
export const breathB05 = (g: number) => 0.01 * (0.5 - 0.5 * Math.cos((2 * Math.PI * g) / 60));
const shakeAt = (f: number) => (f >= 45 && f < 51 ? 0.015 * Math.abs(Math.sin((Math.PI * (f - 45)) / 3)) : 0);

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  paintSofaCurlFrame(p, camOf(orbitMix(A, B, smooth(span(f, 0, 85)))), {rise: breathB05(f) + shakeAt(f), shiver: f >= 45 && f < 51, seatNoodle: {}});
});
