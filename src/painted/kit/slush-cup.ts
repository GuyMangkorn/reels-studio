// Copied from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026); the episode keeps src/painted/edu41/ unchanged and does not import this file.
import {forwardFor, LANDMARKS, specHand} from './hand-place';
import {handFacing} from './hand-gestures';
import {MACRO_TONES, type HandMacro} from './hands';
import type {V3} from './space';
import type {YCam} from './ycam';

// SP41-1 `new: slush-cup` (EDU-EP41 B01-SH01 and every Pao close; Boss W3.1, 27 Nov 2026). React-free spec (the measure runs headless); the
// meshes are in hand41.tsx. Clear jumbo plastic cup 0.26 m (Ø 0.12 top, Ø 0.075 base; fix r1 F-10, was 0.20 / 0.10 / 0.065), clear dome lid, white straw, red slush #e8243a with ice
// flecks at `level` 0..1 (1 = heaped dome under the lid), white "20.-" price sticker, small yellow snowflake-cup icon. YAI's small cup: 0.12 m,
// pale green. Held in PAO's RIGHT five-finger `Hands3D` grip (wrap on the cup body, thumb along the cup axis, back toward the lens).
// Hand line: `PAO RIGHT hand, five-finger wrap grip on the cup body, shows back, fingers screen right` (front view; thumb on the upper edge).

const n3 = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const PAO_TONE = {...MACRO_TONES.generic, skin: '#d4a073', shade: '#b5835a', sleeve: '#d4a073', sleeveShade: '#b5835a'};

export type CupSize = {h: number; rTop: number; rBase: number; slush: string; slushLit: string};
export const CUP_BIG: CupSize = {h: 0.26, rTop: 0.06, rBase: 0.0375, slush: '#e8243a', slushLit: '#ff5a6a'};
export const CUP_SMALL: CupSize = {h: 0.12, rTop: 0.038, rBase: 0.027, slush: '#a8d8a0', slushLit: '#c8ecc0'};
/** Cup radius at height `y` above the base. */
export const cupR = (s: CupSize, y: number) => s.rBase + (s.rTop - s.rBase) * Math.min(1, Math.max(0, y / s.h));

/** `face`: turn of the sticker and icon about the cup axis, radians from the local +z (F-10: toward the lens). */
export type CupSpec = {size: CupSize; base: V3; axis: V3; level: number; lips: V3; grip: V3; hand: HandMacro; wrist: V3; elbow: V3; face: number; crushed?: number;
  /** W5.2 batch B: slush surface tilt (radians about the cup's local x, the slosh) and a straw kink at the lid (radians, fast sucking). */
  surfTilt?: number; strawBend?: number;
  /** W5.4 F-37: world height (m) of a level slush surface in a tipped cup: the slush fills the inside below it (clipped, no cap). */
  surfY?: number;
  /** W5.2 easy batch: vertical shiver of the slush surface or dome, metres (B01-SH01 suck pulls). */
  shiver?: number};
/** Cup standing on `base` along `axis`, straw to `lips`; the RIGHT hand grips the body at `gripAt` (fraction of h) with its back toward `back`. */
export const cupSpec = (size: CupSize, base: V3, axis: V3, lips: V3, o: {back: V3; elbow: V3; gripAt?: number; level?: number; handSize?: number; face?: number; crushed?: number}): CupSpec => {
  // W5.2 batch B: a crushed cup (SP41-1) closes the grip onto the pinched waist (hand41 `pinch`: 0.55 of the radius at 0.5 h).
  const cr = Math.max(0, Math.min(1, o.crushed ?? 0)), ga = o.gripAt ?? 0.45, a = n3(axis), gy = ga * size.h * (1 - 0.08 * cr), grip = add(base, a, gy), r = cupR(size, gy) * (1 - cr * 0.55 * Math.exp(-(((ga - 0.5) / 0.2) ** 2)));
  const {forward, back} = forwardFor('right', a, o.back);
  const hand = specHand({gesture: 'grip', side: 'right', forward, back, put: {landmark: (sk) => LANDMARKS.grip(sk, r), at: grip}, tone: PAO_TONE, base: 4100, size: o.handSize ?? 0.8});
  return {size, base, axis: a, level: o.level ?? 1, lips, grip, hand, wrist: hand.wrist, elbow: add(hand.wrist, o.elbow), face: o.face ?? 0, crushed: cr || undefined};
};
export const cupFacing = (c: YCam, s: CupSpec) => handFacing(c, s.hand);

// ------------------------------------------------------------------------------------------------------------------- W5.2 (Boss, 27 Nov 2026)
/** A world point on the cup wall at height fraction `k`, turned `da` from the sticker side (`face`): the same local frame as `cupGroup` in
 *  hand41.tsx (y the axis, z toward world +z squared). The sticker centre is `cupWallPt(s, 0.74, -0.12)` (B01-SH04's index tap). */
export const cupWallPt = (s: CupSpec, k: number, da: number, out = 0.004): V3 => {
  const y = s.axis, z0: V3 = [0, 0, 1], cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const x = n3(cr(y, z0)), z = n3(cr(x, y)), a = s.face + da, r = cupR(s.size, k * s.size.h) + out;
  return add(add(add(s.base, y, k * s.size.h), x, Math.sin(a) * r), z, Math.cos(a) * r);
};
/** SP41-1 levels (BOARD-R2 cast table, VD41-07): the cup level at a composition frame is the shot's own keyed value; this is the shared list. */
export const LEVELS = {B01SH03: 0.98, B01SH04: 0.97, B02SH01: [0.97, 0.85], B02SH02: 0.85, B03SH01: 0.85, B03SH02: [0.85, 0.55], B03SH03: [0.55, 0.45], B03SH04: [0.45, 0.4],
  B04SH01: 0.38, B04SH02: [0.38, 0.35], B04SH03: 0.35, B05SH01: 0.33, B05SH03: 0.3, B06SH01: [0.3, 0]} as const;
/** The cup spec with another level, or crushed 0..1 (SP41-1 3D crushed state, B06-SH01 end and B06-SH04). */
export const withLevel = (s: CupSpec, level: number, crushed = 0): CupSpec => ({...s, level, crushed});
