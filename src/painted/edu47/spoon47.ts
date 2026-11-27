import {handFacing} from '../kit/hand-gestures';
import {LANDMARKS, specHand} from '../kit/hand-place';
import {MACRO_TONES, type HandMacro} from '../kit/hands';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';

// SP47-1 (EDU-EP47 B01-SH01, B02-SH05; Boss W3.1, 26 Nov 2026): the count's RIGHT five-finger hand (`Hands3D`, hand-drawing section 4) pinching
// a large silver serving spoon (0.24 m long, bowl 0.09 x 0.06) heaped with brown powder at his lips. React-free spec (measure runs headless);
// the meshes are in hand47.tsx. Gesture `pinch` (thumb and index on the handle). The board's raised pinkie is not in the gesture kit: `ok` read as a spread palm on v1 (open item).
// Hand line: `COUNT RIGHT hand, pinch grip on the spoon handle, shows back (knuckles toward the lens), fingers screen right`.

const n3 = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const COUNT_TONE = {...MACRO_TONES.generic, skin: '#efc9a3', shade: '#d4a37e', sleeve: '#7a2333', sleeveShade: '#5a1a26'};

export type SpoonSpec = {bowl: V3; dir: V3; up: V3; pinch: V3; end: V3; hand: HandMacro; wrist: V3; elbow: V3};
/** Bowl centre `bowl`, handle direction `dir` (bowl -> grip), bowl opening `up`. */
export const spoonSpec = (bowl: V3, dir: V3, up: V3, o: {forward: V3; back: V3; elbow: V3}): SpoonSpec => {
  const d = n3(dir), pinch = add(bowl, d, 0.135), end = add(bowl, d, 0.19);
  const hand = specHand({gesture: 'pinch', side: 'right', forward: n3(o.forward), back: n3(o.back), put: {landmark: LANDMARKS.pinch, at: pinch}, tone: COUNT_TONE, base: 4700, size: 0.85});
  return {bowl, dir: d, up: n3(up), pinch, end, hand, wrist: hand.wrist, elbow: add(hand.wrist, o.elbow)};
};
/** LF-SHOP (COUNTER-REV, camera at z -0.69 looking +z; screen right = world -x): bowl at the lips, about 0.49 m from the lens. Fix r1: the bowl
 *  sits lower (its tip at the lower lip, the nose clear) on a flatter handle, and the elbow drops below the wig so the forearm (3D sleeve and
 *  white cuff, hand47.tsx) rises from the coat sleeve to the wrist; upper arm and forearm within 1.05 x bone (measure-looks prints them). */
export const SPOON_SHOP: SpoonSpec = spoonSpec([0.455, 1.486, -0.165], [0.13, -0.075, -0.04], [0.0, 0.95, -0.3], {forward: [-0.72, 0.62, -0.1], back: [0.15, 0.1, -1], elbow: [0.04, -0.235, 0.1]});
/** The count's RIGHT shoulder in LF-SHOP (count at (0.45, 0, -0.05) facing the lens; his right is world +x). */
export const SHOP_SHOULDER: V3 = [0.62, 1.4, -0.05];
export const spoonFacing = (c: YCam, s: SpoonSpec) => handFacing(c, s.hand);

/** W5.2 B02-SH05 (P19 drink_cup, five-finger): the count's RIGHT hand `grip` on the goblet stem, goblet rim at `rim`, axis `axis` (foot -> rim,
 *  tipped toward his mouth), fingers screen right (world -x in COUNTER-REV), back toward the lens. Bowl 0.09 m, stem 0.06 m, foot r 0.035. */
export type GobletSpec = {rim: V3; axis: V3; hand: HandMacro; wrist: V3; elbow: V3};
export const gobletSpec = (rim: V3, axis: V3, elbow: V3 = [0.05, -0.23, 0.11]): GobletSpec => {
  const a = n3(axis), fwd: V3 = [-1, 0, 0], back = n3([fwd[1] * a[2] - fwd[2] * a[1], fwd[2] * a[0] - fwd[0] * a[2], fwd[0] * a[1] - fwd[1] * a[0]]);
  const hand = specHand({gesture: 'grip', side: 'right', forward: fwd, back: back[2] < 0 ? back : [-back[0], -back[1], -back[2]], put: {landmark: (sk) => LANDMARKS.grip(sk, 0.006), at: add(rim, a, -0.12)}, tone: COUNT_TONE, base: 4740, size: 0.85});
  return {rim, axis: a, hand, wrist: hand.wrist, elbow: add(hand.wrist, elbow)};
};
