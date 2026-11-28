import {Hands3D} from '../../kit/hand3d';
import {toneFromSkin, specHand} from '../../kit/hand-place';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {BEAM} from '../cast48';
import {faceT, paintBeamDesk, type BeamState} from '../beam48';
import type {Arm48} from '../hands48';
import {bump, easeInOut, frameOf, lerp, lerp3, lin, shot48} from '../shot48';
import {C, add, ycam} from '../set';

// B03-SH02 (Boss W5.2 batch C; BOARD-R4): "แค่ก ๆ… ครูครับ… ผมกลืนฝาปากกา". Beam front, `scared`, two light coughs into his RIGHT fist (local
// 0-15, on the acted track), LEFT hand already raised, open palm toward the front, a small shake; the fist comes down to his chin by local 23 so his mouth shows
// for the words; chin down on "กลืน" (local 82). The rows behind look at him (eye dashes swap from the desk to Beam, local 52-64). Camera
// 1.2 -> 1.05 m: five-finger Hands3D for both hands (hand-drawing section 4). The neighbours at row 0.8 sit outside this frame (Film note).
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 125));
  return {...ycam(lerp(1.3, 1.19, u), 1.15, lerp(-0.4, -0.245, u), lerp(180, 174, u), 950, 700), near: 0.05};
};
const tone = toneFromSkin(BEAM.head.skin, '#f4f1ea');
// Shoulders unprojected from the rig anchors at the start camera (R 459,883 / L 650,890 px at 1.2 m); bone 0.24 m (armScale 0.92).
export const SHOULDER_R: V3 = [1.4, 0.905, 0.8], SHOULDER_L: V3 = [1.16, 0.91, 0.8], BONE = 0.24;
/** Fist over the mouth (mouth unprojected at 1.273, 1.088, 0.72); the wrist sits 4 cm behind the fist centre along the fingers. */
export const FIST_AT: V3 = [1.313, 1.072, 0.68];
/** Raised hand: wrist at 1.36 m (shoulder 0.91 + 2 x 0.24 less a slight bend), fingertips about 1.54 m. */
export const RAISE_AT: V3 = [1.11, 1.36, 0.79];
/** Two-bone elbow: the point at bone length from both ends, pushed toward `pole` (hand-drawing section 8 rule 3, one chain each frame). */
export const elbowOf = (s: V3, w: V3, pole: V3, bone = BONE): V3 => {
  const d: V3 = [w[0] - s[0], w[1] - s[1], w[2] - s[2]], L = Math.min(Math.hypot(...d), 2 * bone * 0.999), n = d.map((x) => x / Math.hypot(...d)) as V3;
  const m: V3 = [s[0] + n[0] * L / 2, s[1] + n[1] * L / 2, s[2] + n[2] * L / 2], k = pole[0] * n[0] + pole[1] * n[1] + pole[2] * n[2];
  const q: V3 = [pole[0] - k * n[0], pole[1] - k * n[1], pole[2] - k * n[2]], ql = Math.hypot(...q), h = Math.sqrt(bone * bone - L * L / 4);
  return [m[0] + q[0] / ql * h, m[1] + q[1] / ql * h, m[2] + q[2] / ql * h];
};
/** Cough bob 0..1 (two coughs, light). */
export const cough = (f: number) => Math.max(bump(f, 1, 5), 0.8 * bump(f, 10, 5)); // L08 VOICE-R2 coughs (composition f685-688, f695-698)
export const handsAt = (f: number): {r: Arm48; l: Arm48} => {
  const sec = f / 30, b = cough(f), down = easeInOut(lin(f, 14, 23));
  const fw = add(lerp3(FIST_AT, add(FIST_AT, [0.005, -0.075, -0.015]), down), [0, -0.012 * b, -0.006 * b]);
  const lw = add(RAISE_AT, [0.006 * Math.sin(2 * Math.PI * 4.5 * sec), 0.004 * Math.sin(2 * Math.PI * 9 * sec + 1), 0]);
  return {
    r: {hand: specHand({gesture: 'fist', side: 'right', forward: [-1, 0.35, 0], back: [0, 0.15, -1], wrist: fw, size: 0.95, tone, base: 5520}), elbow: elbowOf(SHOULDER_R, fw, [0.3, -0.8, -0.5]), sleeve: BEAM.head.skin},
    l: {hand: specHand({gesture: 'stop', side: 'left', forward: [0.05, 1, 0], back: [0, 0, 1], wrist: lw, size: 0.95, tone, base: 5760}), elbow: elbowOf(SHOULDER_L, lw, [-0.8, 0, -0.2]), sleeve: BEAM.head.skin},
  };
};
/** Rows behind: eyes on the desk, then on Beam (x 0 is screen right of him, x 2.6 screen left). */
const eyesAt = (f: number) => (x: number, row: number): Pt | undefined => {
  if (row < 1.5) return [0, 1];
  const u = easeInOut(lin(f, 52, 64)), to = x < 1.3 ? -1 : x > 1.3 ? 1 : 0;
  return [lerp(0, to, u), lerp(1, 0.1, u)];
};
/** Mouth open spans on L08's voiced runs (VOICE-R2 envelope, shot-local; Editor lip fit, 28 Nov 2026). */
const L08_VOICED = [[24, 30], [39, 46], [48, 64], [74, 80], [82, 90], [92, 101], [104, 116]] as const;
const talk = (f: number) => L08_VOICED.some(([a, b]) => f >= a && f < b);
export const stateAt = (f: number): BeamState => {
  const {r, l} = handsAt(f), b = cough(f), chin = easeInOut(lin(f, 78, 86)), sec = f / 30;
  const open = talk(f) ? 0.25 + 0.45 * Math.abs(Math.sin(2 * Math.PI * 3.2 * sec)) : 0;
  return {t: faceT(f), face: 'scared', faceState: {mouth: talk(f) ? 'talk' : f < 22 ? 'o' : 'frown', open, look: [lerp(-0.4, -0.3, chin), lerp(0, 0.35, chin)]},
    cap: null, feet: true, nod: [0, 0.05 * b + 0.07 * chin], rise: 0.008 * b, lean: 0.04,
    r: {wrist: r.hand.wrist, elbow: r.elbow}, l: {wrist: l.hand.wrist, elbow: l.elbow}, hands: [r, l], eyes: eyesAt(f)};
};
export const shot = shot48('B03-SH02', C.cream, (p, f) => paintBeamDesk(p, camAt(f), 'B03-SH02', stateAt(f)), {
  Overlay: ({tl}) => { const f = frameOf('B03-SH02', tl), {r, l} = handsAt(f); return <Hands3D cam={camAt(f)} arms={[{...r, handOnly: true}, {...l, handOnly: true}]} />; },
});
