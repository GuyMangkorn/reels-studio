import type {V3} from './space';

// Seated eating motions for the fair-contest kit (Boss, EDU-EP44-SHORT W5.2, 24 Nov 2026; proposed until kit intake). World-space hand paths a shot
// feeds into `rArm` / `lArm` (`exact: true`, the elbow `via` from `elbowFor`), so the painted arm stays one chain each frame.
//
// A04 fan-tongue: the open back-of-hand mitten flaps in front of the mouth, elbow down at the ribs (hand-drawing AN13: palm toward the face =
//   elbow down), 0.10–0.15 m in front of the mouth, down-strokes every `period` frames. Not a cover: the hand stays below and in front of the lips.
// A05 salt-dip: hand cycle saucer → mouth on a fixed period: dip contact (slice edge in the salt), lift, bite at the mouth, slow chew with the slice
//   held at the chest, back down. The mitten and the five-finger version share the path; the five-finger one adds `saltDipHandDir`.

const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const sm = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const lerp3 = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];

export type FanTongue = {
  /** World mouth point (lip centre) of the figure. */
  mouth: V3;
  /** Unit world direction the face looks (toward the camera for a front-view card). */
  forward: V3;
  /** Unit world direction to the figure's own side of the fanning hand (right hand: the character's right). */
  side: V3;
  /** Frames of the down-strokes: the first stroke and the step (default 10 f = 3 flaps/s). */
  first: number; period?: number;
  /** Last frame fanning (inclusive); the hand eases to `rest` over `blend` frames before `first` and after `last`. */
  last: number;
  /** Hand position before and after the fan (world); default: the fan hold itself. */
  rest?: V3; blend?: number;
  /** In-front distance (m, default 0.12) and flap height (m, default 0.035). */
  gap?: number; amp?: number;
  /** Offset toward the hand's side (m, default 0.08): keeps the tongue and lips clear. */
  aside?: number;
};

/** A04 fan-tongue: the wrist-end hand point at frame f, and how much of the fan is on (0 rest, 1 fanning). */
export const fanTongue = (o: FanTongue, f: number): {hand: V3; elbow: V3; on: number} => {
  const per = o.period ?? 10, blend = o.blend ?? 5, gap = o.gap ?? 0.12, amp = o.amp ?? 0.035;
  const hold = add(add(add(o.mouth, o.forward, gap), o.side, o.aside ?? 0.08), [0, 0.005, 0]); // in front of and beside the lips (r1 at 0.02 read as a hand over the mouth)
  const on = sm((f - (o.first - blend)) / blend) * (1 - sm((f - o.last) / blend));
  const ph = Math.cos((2 * Math.PI * (f - o.first)) / per); // 1 on each down-stroke
  const flap = add(hold, [0, -amp * ph, 0]);
  const swing = add(flap, o.side, 0.02 * Math.sin((2 * Math.PI * (f - o.first)) / per));
  const hand = lerp3(o.rest ?? hold, swing, on);
  // elbow down at the ribs: a forearm below the hand, out to the hand's side and back toward the body (LF-FACE v6 key)
  const elbow = add(add(add(hand, [0, -0.165, 0]), o.side, 0.13), o.forward, -0.06);
  return {hand, elbow, on};
};

export type SaltDip = {
  /** World points: the saucer's salt surface, the mouth, and the chew hold (slice at the chest). */
  saucer: V3; mouth: V3; chest: V3;
  /** Frame of the first dip contact; cycle length (default 72 f); the bite lands `toBite` frames after the dip (default 24). */
  dip: number; period?: number; toBite?: number;
};
export type SaltDipKey = 'down' | 'dip' | 'lift' | 'bite' | 'chew';

/** A05 salt-dip: the held slice's world point at frame f, the phase name and the cycle position 0..1 (cyclic in both directions). */
export const saltDip = (o: SaltDip, f: number): {at: V3; key: SaltDipKey; u: number; bite: boolean; contact: boolean} => {
  const P = o.period ?? 72, tb = o.toBite ?? 24;
  const c = ((((f - o.dip) % P) + P) % P); // 0 = dip contact
  const above = add(o.saucer, [0, 0.07, 0.02]), atMouth = add(o.mouth, [0, -0.015, 0.05]);
  let at: V3, key: SaltDipKey;
  if (c < 6) { at = lerp3(o.saucer, above, sm(c / 6)); key = 'dip'; }
  else if (c < tb) { at = lerp3(above, atMouth, sm((c - 6) / (tb - 6))); key = 'lift'; }
  else if (c < tb + 6) { at = atMouth; key = 'bite'; }
  else if (c < P - 14) { at = lerp3(atMouth, o.chest, sm((c - tb - 6) / 10)); key = 'chew'; }
  else { at = lerp3(o.chest, o.saucer, sm((c - (P - 14)) / 14)); key = 'down'; }
  return {at, key, u: c / P, bite: c >= tb && c < tb + 2, contact: c < 2};
};

/** Five-finger A05: the pinch's finger direction (forward) and back-of-hand direction for a slice held edge-down at the saucer and edge-up at
 *  the mouth (`Hands3D` + `specHand({gesture: 'pinch', ...})`). `lift` 0 at the saucer, 1 at the mouth. */
export const saltDipHandDir = (side: 'right' | 'left', lift: number): {forward: V3; back: V3} => {
  const s = side === 'right' ? -1 : 1; // the character's right is world -x for a figure facing +z
  return {forward: [mix(-0.2 * s, 0.1 * s, lift), mix(-0.75, 0.5, lift), mix(0.6, 0.6, lift)], back: [s * 0.9, mix(0.4, 0, lift), mix(-0.2, 0.3, lift)]};
};
