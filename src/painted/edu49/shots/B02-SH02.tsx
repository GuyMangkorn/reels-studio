import {syllableOpen} from '../../kit/activity-mouths';
import {paintFogBank} from '../../kit/fog';
import type {MidHand} from '../../kit/mid-hands';
import {dot3, norm3} from '../../kit/hand-place';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {MidHands, midShot, paintMidFigure} from '../hands49';
import {paintForestBack} from '../set-forest';
import {easeInOut, frameOf, lerp, lin, orbit, shot49} from '../shot49';

// B02-SH02 (Boss W5.2 hard; BOARD-R2; 86 f; FS01 C fixes): Kong thigh-up at 1.3 m, front three-quarter right (55 deg; was 65, fix R1 F-04), smug, talking
// "เชื่อดิ… เซนส์เราตรงกว่าจีพีเอส" (f5-80). On "เซนส์" (f27-35, rising on a forward arc) his RIGHT (near) arm rises and points ahead into the mist toward screen
// right: 3D `point` hand, back of the hand up, index on top and extended, curled fingers below. LEFT (far) arm hangs relaxed just behind
// his back, hidden by the torso (fix R1 F-04). Mist is painted behind him only. Departures: f 1300 and the orbit aimed 0.24 m right of him (board f 950 frames him full length at 1.3 m; FS01 asks thigh-up).
// Casting: man-spiky, P05 / mid point (new: point ahead, quarter right), smug.
export const KONG_AT: V3 = [-1.6, 0, 1.8];
export const DEG = 55;
/** The orbit aims 0.24 m to Kong's screen right, so he stands left of centre and the pointing hand stays inside the frame. */
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 85)), az = lerp(18, 24, u), a = (az * Math.PI) / 180;
  return orbit([KONG_AT[0] + Math.cos(a) * 0.24, 0, KONG_AT[2] - Math.sin(a) * 0.24], az, lerp(1.35, 1.25, u), 1.4, 1300, 720);
};
const HANG_R: MidHand = {gesture: 'relaxed', w: [0.05, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]};
/** Fix R1 F-04 (AN03): the far LEFT arm hangs just behind his own back (wrist under the shoulder, 9 cm back), so the torso hides the
 *  forearm and the hand and nothing past the upper arm shows (it was a thin forearm sliver with a detached hand tip). The turn is 55 deg:
 *  at 60-75 deg the kit late-turn cloth (`quarterLate`) pulls the far jacket half to a strip detached from the shirt (dev-findings). */
const HANG_L: MidHand = {gesture: 'relaxed', w: [-0.03, -0.5, -0.09], f: [0, -1, -0.06], b: [0.85, 0, -0.3]};
/** The point: world direction screen right, a little up and away into the mist, written in the turned body frame (x their right). */
export const handsAt = (f: number) => {
  const c = camAt(f), yaw = c.yaw, R: V3 = [Math.cos(yaw), 0, Math.sin(yaw)], away: V3 = [Math.sin(yaw), 0, -Math.cos(yaw)];
  const d = norm3([R[0] * 0.85 + away[0] * 0.2, 0.12, R[2] * 0.85 + away[2] * 0.2]);
  const probe = midShot(c, KONG, KONG_AT, DEG, HANG_R, HANG_L, 5000, 'smug').cell.body;
  const db: V3 = [dot3(d, probe.x), dot3(d, probe.y), dot3(d, probe.z)];
  const u = easeInOut(lin(f, 27, 35)), arc = 0.14 * Math.sin(Math.PI * u);
  const r: MidHand = f < 27 ? HANG_R : {gesture: 'point',
    w: [lerp(0.05, db[0] * 0.42, u), lerp(-0.53, db[1] * 0.42 - 0.04, u), lerp(0.03, db[2] * 0.42, u) + arc],
    f: [lerp(0, db[0], u), lerp(-1, db[1], u), lerp(0.06, db[2], u)], b: [lerp(0.85, 0, u), u, lerp(0.5, 0, u)]};
  return midShot(c, KONG, KONG_AT, DEG, r, HANG_L, 5000, 'smug');
};
const Overlay = ({tl}: {tl: number}) => <MidHands m={handsAt(frameOf('B02-SH02', tl))} />;
export const shot = shot49('B02-SH02', C.skyTop, (p, f) => {
  const c = camAt(f), t = 10.87 + f / 30;
  paintForestBack(p, c, {t, boulder: false, bush: false});
  paintFogBank(p, {y: 760, height: 360, width: 1080, color: C.mistLight, density: 0.4, t, seed: 4200});
  const talking = f >= 5 && f <= 80;
  paintMidFigure(p, handsAt(f), {
    face: 'smug', faceState: {look: [0.7, 0.05], ...(talking ? {mouth: 'talk' as const, open: 0.2 + 0.7 * syllableOpen(t, KONG.seed)} : {})},
  });
}, {Overlay});
