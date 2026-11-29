import type {Painter} from '../../kit/painter';
import type {ArmM} from '../jay';
import {camOf, keyed, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {ARMS_B01} from './B01-SH01';
import {mixArms, paintSofaFrame} from '../sofa51';

// B01-SH02 (Boss W5.2 G1, 28 Nov 2026; BOARD-R3): close on Jay, card gone. 0-12 wincing with eyes open on the phone (half lids, looking down
// screen left). 12: the twinge: knees snap together (kit `kneesIn` 0 -> 1 over 12-15), a 0.03 m seat hop (12-15 up, 15-20 down), head sinks
// into raised shoulders (`nod` [0, 0.10] over 12-16), eyes squeezed (`ouch`), the bowl wobbles 5 deg in the LEFT mitten (damped, 13-22), steam
// shivers (12-24); held to the cut. Picture jolt 12-15: +8, -6, +3 px vertical (horizon row), then 0. No hand moves toward his stomach.
const ID = 'B01-SH02';
// Round 9: eye 0.85 -> 1.25 m, pitch 0 -> -14 deg (Round 8) so the knees and their clamp read from above; yaw, r, pivot and f as the board
const A: Orbit = {pivot: [0.30, 0.80, -0.20], r: 1.75, yaw: 8, eye: 1.25, f: 1250, pitch: -14};
const B: Orbit = {...A, r: 1.60, yaw: 4};
const JOLT: Record<number, number> = {13: 20, 14: -14, 15: 8, 16: -3};

// Round 4 E1 (Film): the flinch made readable at phone size. 0-11 alert, not wincing: brows up, eyes wide on the phone, mouth flat (B01-SH01's
// wince relaxes across the cut into tense watching). 12-15 the snap: knees swing in from the side to the middle (swing 0.20 -> 0.08) and up
// 0.07 m over the crotch while the feet stay planted with toes turned in and heels up; shoulders rise 0.09 m (elbows lift with them, hands ride up
// 0.06 m with the bowl and phone), head sinks; face to a full wince (eyes shut, teeth clenched, brows down, squint). Held to the cut.
// Round 6 W2 (Film, 29 Nov 2026; user chose waist-up, so the knees are out of frame): the flinch is carried by the upper body. 0-11 alert as
// R4. 12-14 the hit: shoulders snap up 0.11 m (settle 0.09), head sinks (`nod` 0.18, settle 0.16) into them, full wince; both elbows clamp to
// the ribs and the mittens jolt inward to the middle in front of his belly (phone and bowl together, overshoot 1.12 at 14, settle 20); the
// bowl wobbles; a hit-shake: body roll +4/-3/+2/-1 deg (13-16) and a picture jolt 20/-14/8/-3 px vertical and -12/9/-5 px horizontal (13-16).
const JOLT_X: Record<number, number> = {13: -12, 14: 9, 15: -5};
const SHAKE: Record<number, number> = {13: 4, 14: -3, 15: 2, 16: -1};
const pt = (x: number, y: number): [number, number] => [x, y];
/** Clutch: elbows under the shoulders at the ribs, mittens in front of the belly at about 0.67 m (pulled up off the lap); `via` given for the unrisen shoulder plus the rise. */
const CLUTCH = (rise: number): {r: ArmM; l: ArmM} => ({r: {via: pt(0.02, -0.20 + rise), to: pt(-0.06, -0.29)}, l: {via: pt(-0.04, -0.20 + rise), to: pt(-0.17, -0.29)}});
const paint = (p: Painter, f: number) => {
  const o = orbitMix(A, B, smooth(span(f, 0, 57))), cam = camOf({...o, hy: (o.hy ?? 760) + (JOLT[f] ?? 0), cx: (o.cx ?? 0) + (JOLT_X[f] ?? 0)});
  const tw = f >= 12, wob = f >= 13 && f <= 22 ? (6 * Math.PI / 180) * Math.sin(((f - 13) * Math.PI) / 3) * (1 - span(f, 13, 22)) : 0;
  const k = keyed(f, [[12, 0], [14, 1.12], [17, 0.96], [20, 1]]), rise = keyed(f, [[12, 0], [14, 0.11], [18, 0.09]]);
  paintSofaFrame(p, cam, {
    face: tw ? 'ouch' : 'worried',
    faceState: tw ? {mouth: 'clench', squint: 1, sweat: f >= 16} : {brow: 'up', eyes: 'wide', mouth: 'flat', look: [-0.35, 0.55]},
    arms: mixArms(ARMS_B01, CLUTCH(rise), k),
    // Round 9 (restored R4 beat on the 3D legs): the knees clamp together with the hit (kneesIn follows the clutch, 12-14, settles 20)
    fig: {kneesIn: Math.min(1, k), lift: keyed(f, [[12, 0], [14, 0.03], [19, 0]]), rise, nod: [0, keyed(f, [[12, 0], [15, 0.18], [19, 0.16]])]},
    roll: SHAKE[f] ?? 0,
    bowl: {rot: wob, steam: {t: f / 30, frame: f, shiver: f >= 12 && f <= 24 ? 1 - span(f, 12, 24) : 0}},
  });
};
export const shot = shot51(ID, '#e9dcc4', (p, f) => paint(p, f));
