import {syllableOpen} from '../../kit/activity-mouths';
import {paintFigureAt} from '../../kit/figure-at';
import {openEyesT} from '../../kit/mid-hands';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {C, FRIEND, KONG} from '../cast49';
import {SEDAN_DRIVER_HIP} from '../../kit/sedan-cabin';
import {FRIEND_HIP, paintParkingLot} from '../set-parking';
import {easeInOut, lerp, lin, orbit, shot49} from '../shot49';

// B05-SH03 (Boss W5.2 hard; BOARD-R2; 112 f; LF05 M fixes): warm reverse two-shot. Kong in the left foreground, back three-quarter toward
// the car, stunned; `sedan-red` beyond with Friend in the driver's window, arms below the sill (departure: the sill arm read as a hand under his chin), deadpan, talking
// "ก้อง… วนรอบลานจอดรถมาสี่สิบนาทีแล้วนะ" (f6-106) toward Kong. Painted bush foliage and textured sky and asphalt come from the shared
// set (LF05 M1); the caption text is L16 verbatim (captions.ts, LF05 M2). Soft car contact shadow (kit `softShadow`).
// Fix R1 F-02 (C): over-Kong's-shoulder two-shot at f 1500, 200 px picture shift left, slow push (2.45 -> 2.3 m). The driver window is rolled down (`sedan`
// `clearDriverWindow`: no glass, no streak) and Friend has this shot's own hip (`FRIEND_HIP_SH03`), leaned forward and out so his head and
// shoulders sit at the window plane, clear of the B pillar; Kong is the foreground left, back three-quarter, cut at the shins.
// Casting: man-spiky, P01, shock (back quarter); man-parted in sedan-red, neutral talking (half lids).
export const KONG_AT: V3 = [-0.7, 0, 1.45];
/** Friend leaning to the open window (car space): 40 cm forward of the kit driver hip, 32 cm out toward the door and 14 cm up (R2 U-01, with FRIEND_SCALE), so his head fits under
 *  the roof rail and his shoulders sit at the sill. */
export const FRIEND_HIP_SH03: V3 = [SEDAN_DRIVER_HIP[0] + 0.4, SEDAN_DRIVER_HIP[1] + 0.14, SEDAN_DRIVER_HIP[2] + 0.32];
/** R2 U-01: Friend's card at 0.9 (uniform) with the hip 10 cm higher, so his shoulders and upper chest clear the sill and the head stays under
 *  the roof rail (the 4-head card is 0.52 m from shoulder to crown; the open window is about 0.4 m tall). */
export const FRIEND_SCALE = 0.9;
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 111));
  return {...orbit([-0.1, 0, 0.6], lerp(-28, -32, u), lerp(2.45, 2.3, u), 1.4, 1500, 760), cx: -200};
};
/** Friend's right arm in car space: shoulder above the hip, elbow down by the door, hand on the sill (belt y 0.93, z 0.8). */
const SILL_HAND: V3 = [FRIEND_HIP[0] - 0.3, 1.0, 0.8];
const SILL_ELBOW: V3 = [FRIEND_HIP[0] - 0.36, 0.8, 0.62];
export const friendArm = (ic: YCam) => {
  const to = camPoint(ic, SILL_HAND), via = camPoint(ic, SILL_ELBOW);
  return to && via ? {rArm: {to, via, exact: true}} : {};
};
export const shot = shot49('B05-SH03', C.warmSky, (p, f) => {
  const c = camAt(f), t = 47.73 + f / 30, talking = f >= 6 && f <= 106;
  paintParkingLot(p, c, {t, friend: {
    hip: FRIEND_HIP_SH03,
    face: 'neutral',
    faceState: {look: [-0.75, -0.05], eyes: 'half', brow: 'flat', ...(talking ? {mouth: 'talk' as const, open: 0.15 + 0.6 * syllableOpen(t, FRIEND.seed)} : {})},
    // the sill arm (friendArm) put the hand under his chin through this lens (QA h/hard f60): arms stay below the sill as in B05-SH04
    // R2 U-01: seated arms (hands on the thighs, below the sill, hidden by the door) instead of the standing P01 targets
    seatedArms: true, scale: FRIEND_SCALE,
    fig: () => ({headCock: -5}),
  }});
  paintFigureAt(p, c, KONG, {
    at: KONG_AT, view: 'back', pose: 'P01', face: 'shock', t: openEyesT(KONG.seed), shadow: {color: '#2d3036', op: 90},
    fig: {headCock: 2},
  });
});
