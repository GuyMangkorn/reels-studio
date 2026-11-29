import type {Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import type {Look} from './look';
import {mirrorFace} from './mirror';
import {CAM_FRONT_LEAN, type CabLens, camFront, camFrontWu, type NonLook} from './set-taxi';
import {LEGS_RELAX, LEGS_SIT, LEGS_TENSE, mixLegs, type SeatedLegPose, TRIAL_LENS} from './legs-trial';
import {camStreet, TAXI_AT, taxiDoorPoint} from './set-street';
import {NON} from './cast52';
import {
  boxInsert, cabLook, clamp01, easeIn, easeOut, GAZE, gutLook, keysV, labelOn, leanEnd, lens, mirrorLook, mix, mixP, mixV, NON_LEAN, NON_OK, NON_PALE0,
  NON_SIT, rangeOf, seg, type Shot52, type ShotFn, talking,
} from './shots52';

// EDU-EP52-SHORT W5.2 hard batch (Boss, 29 Nov 2026; EDU-EP52-BOARD-R6 shot blocks, rulings D52-R6-01–05; VOICE-R2). One function per
// shot, local frame → Look. Values come from each block's Staging and Camera lines; deviations are commented `dev:` and listed in build-notes.
// The easy batch reuses the exported builders: `nonFrontSit` / `b02sh03Lean` (lean rig and lens), `b02sh04Pattern` (insert, then cut),
// `b02sh05aMirror` (eye slides), `b01sh02Cup` (cup insert), `b03Gut` (board clock).

const g0 = (s: Shot52) => rangeOf(s).start;
/** A face state merged onto a look. */
const face = (n: NonLook, fs: NonLook['faceState'], o: Partial<NonLook> = {}): NonLook => ({...n, ...o, faceState: {...n.faceState, ...fs}});

// ------------------------------------------------------------------ B01-SH01 (frame 0, CAM-FRONT-WU short push)
export const b01sh01: ShotFn = (l) => {
  const down = seg(l, 33, 39), nod = seg(l, 33, 41);
  const n = face(NON_PALE0, {look: mixP([-0.2, 0], GAZE.belly, down)}, {rise: 0.03 * seg(l, 31, 37, easeOut), nod: [0, 0.07 * nod]});
  return cabLook(camFrontWu(l / 52, 'short'), l, n);
};

// ------------------------------------------------------------------ B01-SH02 (cup insert, squeeze on "อึก")
/** EP52 R3 CAM-LAP (user "bring the legs back, new drawing method"; replaces CAM-CUP in B01-SH02 / B02-SH02): the cup shot pulled back and
 *  up to chin-to-shoes on the front family (yaw -78, the near-square front that held LEGS_RELAX in B04-SH03), so the cup, the belly hand
 *  and the 3D seated legs read together; the chin stays just above the frame top (no face, as the insert). Small push r 1.05 → 1.00. */
// r2: raised from eye 1.22 / pitch -26 (r1: thighs foreshortened to ~80 px, the legs read as standing) to eye 1.5 / pitch -40, so the
// thighs show their length on the near-square front (belt → knee ~170 px)
export const CAM_LAP: CabLens = {start: {pivot: [0.2, 0.62, -0.34], yaw: -78, r: 1.05, eye: 1.5, pitch: -40, f: 2300, hy: 790}, end: {yaw: -76, r: 1.0, hy: 775}};
/** The cup shot: CAM-LAP over `n` frames with the 3D legs in `legs`, straw wobble ±3° damped from `wob` (local), `rig` overrides. Reused
 *  by B02-SH02. */
export const b01sh02Cup = (l: number, n: number, global: number, non: NonLook, rig: Parameters<typeof cabLook>[3] = {}, wob = -1, legs: SeatedLegPose = LEGS_TENSE): Look => {
  const w = wob >= 0 && l >= wob && l <= wob + 10 ? 3 * Math.sin(((l - wob) / 5) * 2 * Math.PI) * Math.exp(-(l - wob) / 5) : 0;
  return cabLook(lens(CAM_LAP, l / (n - 1)), global, non, {cupLevel: 0.88, wobble: w, legs3d: legs, ...rig});
};
export const b01sh02: ShotFn = (l) => b01sh02Cup(l, 41, g0('B01-SH02') + l, face(NON_PALE0, {look: GAZE.cup}), {}, 17, LEGS_TENSE);

// ------------------------------------------------------------------ B02-SH01 (street: walk, door, duck in)
const STREET_CAM = {pivot: [-23.6, 0.95, -2.4] as V3, yaw: 104, r: 4.3, eye: 1.4, pitch: -3, f: 1350, hy: 860};
const WALK_KEYS: [number, V3][] = [[0, [-22.4, 0.15, -3.9]], [20, [-23.0, 0.15, -2.6]], [45, [-23.5, 0.15, -2.2]]];
const walkAt = (l: number): {at: V3; dist: number} => {
  // linear in time along each span (a walk keeps its pace), decelerating over the last 8 frames into the stop
  const [[a0, A], [a1, B], [a2, C]] = WALK_KEYS, d1 = Math.hypot(B[0] - A[0], B[2] - A[2]), d2 = Math.hypot(C[0] - B[0], C[2] - B[2]);
  if (l <= a1) { const u = Math.max(0, l - a0) / (a1 - a0); return {at: mixV(A, B, u), dist: d1 * u}; }
  const u = Math.min(1, (l - a1) / (a2 - a1)), uu = u < 0.7 ? u : 0.7 + 0.3 * easeOut((u - 0.7) / 0.3);
  return {at: mixV(B, C, uu), dist: d1 + d2 * uu};
};
/** EP52 legs pass (draft fault: at local 64 the lower leg, shoe and ground shadow went in one frame): the in-door dividing line starts
 *  430 px under the window-top line (below his shadow) and rises 12 px a frame to 300 (the door's bottom edge) by local 72, so the shin,
 *  shoe and shadow go behind the door over about 6 frames as he sinks, then eases onto the window-top line by 76 (the old clip). */
// EP52 R3: the line no longer rises through his legs (that left a flat-cut trouser stub at 65–67): whole figure to 65 while he steps, then
// from 66 the open door's bottom edge (`inDoorFloor`), then the window-top line from 76 (the old clip)
const inDoorDrop = (l: number) => (l < 66 ? 430 : l < 76 ? 300 : 0);
export const b02sh01: ShotFn = (l) => {
  const u = seg(l, 0, 92), cam = camStreet({...STREET_CAM, yaw: mix(104, 102, u), r: mix(4.3, 4.0, u)});
  void cam;
  // EP52 R3: rolls in to the moved kerb stop (TAXI_AT.kerb, its rear door at the board's door), same 30-frame ease-out from -26.0
  const kx = TAXI_AT.kerb[0], tx = l < 30 ? -26.0 + (kx + 26.0) * (1 - (1 - l / 30) ** 2) : kx;
  const {at, dist} = walkAt(l), d20 = walkAt(20).dist;
  const stride = 0.9 * (1 - seg(l, 38, 45));
  const reach = Math.min(seg(l, 45, 50), 1 - seg(l, 64, 70));
  const door = l < 84 ? 60 * seg(l, 50, 62) : 60 * (1 - seg(l, 84, 88));
  // EP52 R3 hand to handle: the LEFT mitten takes the rear door's handle (kit R x -0.70 → door a 0.31, y 0.90, just off the outer skin)
  // while shut, then rides the door's rear edge on its inner side at the belt (a 0.85, y 1.0) as it swings open toward him
  const hold = seg(l, 50, 56), handle = taxiDoorPoint(door, 0.31 + 0.54 * hold, 0.9 + 0.1 * hold, 0.04 * (1 - hold) - 0.04 * hold);
  const duck = seg(l, 64, 84);
  // EP52 R3 (trouser stub at 65–67: the clip line rose through a planted leg, leaving a flat-cut trouser with no shoe): one step into the car
  // over 58–68 (half a walk cycle, stride up and down again), so the near foot lifts off the kerb and goes up behind the door's bottom edge
  // while the dividing line rises after it
  const stepIn = 0.5 * seg(l, 58, 68), stepStride = 0.8 * Math.sin(Math.PI * seg(l, 58, 68));
  // dev: the figure keeps the profile view (`view: 'right'`) through the duck; it sinks 0.55 m and steps 0.5 m toward the opening, clipped
  // to the opening from local 64 and gone from 84 (behind the closing door)
  const non = l >= 84 ? null : {def: NON, at: mixV(at, [-23.45, 0.15, -1.7], duck), facing: [-0.35, 0.94] as [number, number], view: 'right' as const,
    walk: 0.25 + (dist - d20) / 1.4 + stepIn, stride: Math.max(stride, stepStride), face: 'happy' as const, faceState: {mouth: 'flat' as const}, lReach: handle, lReachU: reach, sink: 0.55 * duck};
  return {paper: '#cfe0ea', label: labelOn(g0('B02-SH01') + l), street: {cam: {...STREET_CAM, yaw: mix(104, 102, u), r: mix(4.3, 4.0, u)}, taxi: [tx, -0.95], non, door, inDoor: l >= 61, inDoorDrop: inDoorDrop(l), inDoorFloor: l >= 66 && l < 76}};
};

// ------------------------------------------------------------------ B02-SH01a (bag off the shoulder, sit back, street slides)
export const b02sh01a: ShotFn = (l) => {
  const G = g0('B02-SH01a') + l;
  // LEFT hand on the strap: shoulder → across low → down out of frame (released at 14), then flat on the thigh, out of frame (EP52 F01)
  // EP52 R3 (wide open, 3D legs): the swing passes over the lap (above the thighs) instead of under the old waist-up frame
  const grip = keysV(l, [[0, [0.05, 1.0, -0.5]], [4, [0.17, 0.9, -0.42]], [8, [0.22, 0.8, -0.3]], [12, [0.2, 0.76, -0.17]]]);
  // then the palm flat on the top of his LEFT thigh (LEGS_SIT thigh at u 0.6: centre (0.20, 0.626, -0.464), radius 0.0625)
  const thigh = keysV(l, [[13, [0.2, 0.74, -0.3]], [20, [0.21, 0.695, -0.462]]]); // eased from a flat-palm point within reach, no one-frame jump
  // dev (F01): the listed local-12 point (0.15, 0.55, -0.14) is 2.29 bones from the LEFT shoulder (forearm 1.29 x); (0.15, 0.58, -0.23)
  // keeps the hand below the frame at 2.02 bones. The bag hangs low on its strap at 0 and 4 (as before), its centre 0.10 m under the
  // fist from local 8, then drops onto the seat after the release
  // EP52 R3: released over the lap at 14, the bag flies in a short arc onto the seat beside him (the seat bag's place) by 19
  const under: V3 = [grip[0], grip[1] - 0.12, grip[2]];
  const bagAt = l >= 14 ? keysV(l, [[14, under], [16, [0.06, 0.72, 0.0]], [19, [-0.25, 0.71, 0.17]]]) : l >= 8 ? under
    : keysV(l, [[0, [0.02, 0.6, -0.56]], [4, [0.2, 0.74, -0.4]], [8, [0.22, 0.68, -0.3]]]);
  const turn = Math.min(seg(l, 3, 9), 1 - seg(l, 28, 34)), back = seg(l, 31, 43, easeOut), nodDip = Math.sin(Math.PI * seg(l, 40, 48, clamp01));
  const talk = talking(l, [[5, 27], [31, 59]]);
  const n = face(NON_OK, {look: mixP(GAZE.lens, GAZE.driver, turn), mouth: talk ? 'talk' : 'smile'}, {nod: [-0.06 * turn, -0.02 * back + 0.04 * nodDip], face: back > 0.5 ? 'smug' : 'happy'});
  // dev: the lift stops at 0.835 m (board 0.84): at 0.84 the straw tip reached y 1336, inside the caption band (r2)
  const cupGrip = mixV(NON_SIT.cupGrip, [0.21, 0.835, -0.26], seg(l, 39, 47));
  const rig = l < 14 ? {cupGrip, lGrip: grip, lOver: true} : {cupGrip, lThigh: thigh};
  // EP52 R3 (user "bring the legs back"): open on CAM-FRONT-WIDE with the 3D legs (LEGS_SIT) for the bag business, hold to 20, push in
  // eased to the CAM-FRONT-WU short-push end (r 0.69, hy 1053) by 52 for "ประชุมเก้าโมง"; the hand bag lands on the seat at 19 and
  // stays there
  const cam = l < B02_SH01A_PUSH[0] ? lens(B02_SH01A_LENS, 0) : lens(B02_SH01A_LENS, (l - B02_SH01A_PUSH[0]) / (B02_SH01A_PUSH[1] - B02_SH01A_PUSH[0]));
  // r2: the hand bag stays drawn where it landed (the seat bag's flat shape popped in at 19); the seat bag shows from B02-SH03 on
  return cabLook(cam, G, n, {rig, slide: 1.5 * easeIn(l / 63), bag: false, legs3d: LEGS_SIT,
    handBag: {at: bagAt, fist: l < 14 ? grip : undefined, strapOff: l >= 4, loose: l >= 14, rest: l >= 19}});
};

/** B02-SH01a push (EP52 R3): local span, and CAM-FRONT-WIDE → CAM-FRONT-WU short-push end. */
export const B02_SH01A_PUSH = [20, 52] as const;
export const B02_SH01A_LENS: CabLens = {start: {pivot: [0.05, 1.0, -0.36], ...TRIAL_LENS.front}, end: {yaw: -68, r: 0.69, eye: 1.12, pitch: -6, f: 1440, hy: 1053}};

// ------------------------------------------------------------------ B02-SH02 (cup insert: two sips out of the top, the clutch)
export const b02sh02: ShotFn = (l) => {
  const G = g0('B02-SH02') + l;
  // dev (the block's Fallback): the 0.12 m lift failed AN03 on the local-8 still (r1: the hand rose to the frame top with no forearm under
  // it, out/edu52/shots/r1/sh02-l8.png), so the cup lifts 0.03 m twice and `B02-SH02-sips` carries the sips
  const grip = keysV(l, [[0, [0.21, 0.8, -0.26]], [4, [0.21, 0.8, -0.26]], [8, [0.215, 0.83, -0.262]], [13, [0.215, 0.83, -0.262]], [16, [0.21, 0.8, -0.26]],
    [19, [0.215, 0.83, -0.262]], [22, [0.215, 0.83, -0.262]], [32, [0.21, 0.8, -0.26]], [36, [0.21, 0.8, -0.26]], [38, [0.198, 0.788, -0.26]]]);
  const press = seg(l, 36, 42);
  const belly: V3 = [0.13 - 0.03 * press, 0.78 - 0.045 * press, -0.45];
  // hands keep the normal skin of B02-SH01a (the face, off screen, drains; B02-SH03 opens pale)
  // EP52 R3: legs easy (LEGS_SIT), drawn in to LEGS_TENSE with the clutch (knees in, feet back, heels up), eased over local 36–46
  return b01sh02Cup(l, 88, G, face(NON_OK, {look: GAZE.cup}), {rig: {cupGrip: grip, belly}}, -1, {...mixLegs(LEGS_SIT, LEGS_TENSE, seg(l, 36, 46)), lit: false});
};

// ------------------------------------------------------------------ B02-SH03 (SIT → LEAN, CAM-FRONT-LEAN, eyes to the driver)
/** CAM-FRONT-LEAN following the lean over 0–40, then the drift r −0.02 m to the end (B02-SH03, B05-SH01a). */
export const b02sh03Lens = (l: number, n: number) => (l <= 40 ? lens(CAM_FRONT_LEAN, l / 40) : leanEnd({r: 0.86 - 0.02 * seg(l, 40, n - 1)}));
/** The lean rig at blend `u` (0 SIT … 1 LEAN, eased by the caller). */
export const b02sh03Lean = (u: number) => ({lean: u});
export const b02sh03: ShotFn = (l) => {
  const talk = talking(l, [[4, 14], [20, 56]]), eyes = seg(l, 4, 8);
  const n = face(NON_PALE0, {look: mixP(GAZE.lens, GAZE.driver, eyes), mouth: talk ? 'talk' : 'wavy', brow: 'up'});
  return cabLook(b02sh03Lens(l, 61), g0('B02-SH03') + l, n, {rig: b02sh03Lean(seg(l, 0, 26))});
};

// ------------------------------------------------------------------ B02-SH04 (BOX insert, in-shot cut at 27 to the LEAN end)
/** The box-insert-then-cut pattern (B02-SH04 day 1 cut 27; B05-SH02 day 2 cut 20): before `cut` the BOX insert at its clock, after it
 *  `after(local)` (Non on the LEAN end values). */
export const b02sh04Pattern = (l: number, global: number, day: 1 | 2, cut: number, after: (l: number) => Look): Look => (l < cut ? boxInsert(global, day) : after(l));
export const b02sh04: ShotFn = (l) => {
  const G = g0('B02-SH04') + l;
  return b02sh04Pattern(l, G, 1, 27, (k) => {
    const wide = k >= 33, wob = k >= 45;
    const n = face(NON_PALE0, {look: GAZE.driver, eyes: wide ? 'wide' : 'dot', mouth: wob ? 'wavy' : k >= 40 ? 'flat' : 'o', brow: 'up'});
    const tremble = k >= 40 ? 0.001 * Math.sin(((k - 40) / 30) * 8 * 2 * Math.PI) : 0;
    const cupGrip: V3 = [NON_LEAN.cupGrip[0], NON_LEAN.cupGrip[1] + tremble, NON_LEAN.cupGrip[2]];
    return cabLook(leanEnd(), G, n, {rig: {lean: 1, cupGrip}});
  });
};

// ------------------------------------------------------------------ B02-SH05a (mirror: road → us → road)
/** Eye slides in the mirror: road → us over [a0, a1], back over [b0, b1]. */
export const b02sh05aMirror = (shot: Parameters<typeof mirrorLook>[0], l: number, n: number, global: number, a0: number, a1: number, b0: number, b1: number): Look => {
  const up = seg(l, a0, a1), down = seg(l, b0, b1);
  return l < b0 ? mirrorLook(shot, l / (n - 1), global, 'road', 'us', up) : mirrorLook(shot, l / (n - 1), global, 'us', 'road', down);
};
export const b02sh05a: ShotFn = (l) => b02sh05aMirror('B02-SH05a', l, 58, g0('B02-SH05a') + l, 5, 11, 37, 43);
void mirrorFace;

// ------------------------------------------------------------------ B03-SH02 (dispatcher: jolt, puff, splash, lever)
export const b03Gut = (global: number, st: Parameters<typeof gutLook>[1]) => gutLook(global, st);
export const b03sh02: ShotFn = (l) => {
  const lever = mix(30, -20, seg(l, 26, 32));
  // dev: colonLit 1 (the B03 board look, LF-GUT); the brief's dim colon before B03 is B01-SH03's
  return b03Gut(g0('B03-SH02') + l, {win: {cx: 700, cy: 340, zoom: mix(2.6, 2.8, seg(l, 0, 36))}, colonLit: 1, lever, dispatcher: l >= 28 ? 'yank' : 'idle',
    jolt: 6 * Math.sin(Math.PI * seg(l, 4, 10, clamp01)), puff: l >= 10 && l < 17 ? (l - 10) / 7 : undefined, splash: l >= 16 ? Math.min(1, (l - 16) / 16) : undefined});
};

// ------------------------------------------------------------------ B04-SH03 (day 2: toast + wink, eyes down, two pats)
export const b04sh03: ShotFn = (l) => {
  const G = g0('B04-SH03') + l;
  // EP52 legs pass (user pick "one shot, front", delivery record "One wide shot with 3D legs"): open on TRIAL-FRONT with the 3D legs
  // (LEGS_RELAX) and push in, eased in-out, to the shot's CAM-FRONT-LEAN start by local B04_SH03_PUSH (before the toast at 56 and the
  // wink at 66); from there the old lens, and once the legs leave the frame the look paints its old waist-up path (`trialLegsVisible`)
  const pushing = l < B04_SH03_PUSH;
  const cam = pushing ? lens(B04_SH03_PUSH_LENS, l / B04_SH03_PUSH) : l <= 104 ? lens(CAM_FRONT_LEAN, 0) : camFront({...CAM_FRONT_LEAN.start, f: mix(1800, 1900, seg(l, 104, 169))});
  const up = Math.min(seg(l, 56, 68), 1 - seg(l, 100, 112));
  const cupGrip = mixV(NON_SIT.cupGrip, [0.25, 0.86, -0.26], up), tip = 10 * up * Math.PI / 180;
  const pat = (a: number) => Math.sin(Math.PI * seg(l, a, a + 8, clamp01)); // clamped: an unclamped ramp kept the sine swinging outside the pat
  // contact on local 130 and 142, with the cue (EP52 F09); the hand lifts for the 8 frames before
  const p = Math.max(pat(122), pat(134));
  const belly: V3 = [NON_SIT.belly[0] + 0.05 * p, NON_SIT.belly[1] + 0.05 * p, NON_SIT.belly[2]];
  const eyesUp = Math.min(seg(l, 60, 66), 1 - seg(l, 96, 102)), eyesDown = seg(l, 104, 112);
  const look: Pt = eyesDown > 0 ? mixP(GAZE.lens, GAZE.belly, eyesDown) : mixP(GAZE.lens, GAZE.mirror, eyesUp);
  const talk = talking(l, [[5, 40], [58, 90], [104, 165]]);
  const n = face(NON_OK, {look, mouth: l >= 157 ? 'smirk' : talk ? 'talk' : 'smile'}, {face: l < 104 ? 'smug' : 'happy', wink: l >= 66 && l < 72});
  return cabLook(cam, G, n, {decaf: true, rig: {cupGrip, cupAxis: [0, Math.cos(tip), Math.sin(tip)], belly, lTip: 20 * p * Math.PI / 180}, ...(pushing ? {legs3d: LEGS_RELAX} : {})});
};
/** B04-SH03 push: TRIAL-FRONT (yaw -80, r 1.75, eye 1.3, pitch -16, f 1800, hy 860, pivot the camFront default) to CAM-FRONT-LEAN start. */
export const B04_SH03_PUSH = 44;
export const B04_SH03_PUSH_LENS: CabLens = {start: {pivot: [0.05, 1.0, -0.36], ...TRIAL_LENS.front}, end: CAM_FRONT_LEAN.start};

// ------------------------------------------------------------------ B04-SH04a (thrust the DECAF cup at the lens)
/** Thrust target (D52-R6-05): the board's (+0.48, 1.06, −0.16), or Film's proposed (+0.48, 1.12, −0.16) when the sticker lands in the band. */
// dev (D52-R6-05): at the board's (0.48, 1.06, -0.16) the sticker's lower edge sat at y ≈ 1105 (band, r1); Film's (0.48, 1.12, -0.16) put the
// cup over his mouth (r2); taken: 0.04 m further to his right (screen left) and 1.10 m, beside and below the face
export const THRUST: V3 = [0.48, 1.1, -0.135];
export const b04sh04a: ShotFn = (l) => {
  const G = g0('B04-SH04a') + l;
  const cam = lens({start: CAM_FRONT_LEAN.start, end: {r: 0.97}}, l / 76);
  const th = seg(l, 34, 44, easeOut), settle = seg(l, 44, 50);
  const cupGrip = mixV(NON_SIT.cupGrip, [THRUST[0] - 0.01 * settle, THRUST[1] - 0.01 * settle, THRUST[2]], th);
  const rPole = mixV(NON_SIT.rPole, [0.1, -1, 0.25], th);
  const headDown = Math.min(seg(l, 5, 11), 1 - seg(l, 38, 44));
  const talk = talking(l, [[5, 20], [37, 73]]);
  const n = face(NON_PALE0, {look: mixP(GAZE.lens, GAZE.cup, headDown), mouth: talk ? 'talk' : 'o', brow: 'up'}, {nod: [0, 0.1 * headDown]});
  return cabLook(cam, G, n, {decaf: true, rig: {lean: 0.22 * th, cupGrip, rPole}});
};

export const hardShots: Partial<Record<Shot52, ShotFn>> = {
  'B01-SH01': b01sh01, 'B01-SH02': b01sh02, 'B02-SH01': b02sh01, 'B02-SH01a': b02sh01a, 'B02-SH02': b02sh02, 'B02-SH03': b02sh03,
  'B02-SH04': b02sh04, 'B02-SH05a': b02sh05a, 'B03-SH02': b03sh02, 'B04-SH03': b04sh03, 'B04-SH04a': b04sh04a,
};
