import type {CastDef} from '../kit/cast';
import type {Hand3DArm} from '../kit/hand3d';
import type {MidHand} from '../kit/mid-hands';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {mixYCam, type YCam} from '../kit/ycam';
import {TEE} from './cast54';
import {type Fig} from './lift-world';
import {lens, LIFT_PAL_WARM, TEE_M} from './set-lift';

// EDU-EP54-SHORT W5.2 shared shot interface (Boss hard batch, 29 Nov 2026; EDU-EP54-BOARD-R2, VOICE-R1, 1795 frames). The easy batch
// (boss-apply) imports this module, `lift-world.ts`, `set-lobby.ts` and `poses54` below, and adds its own `shots/<ID>.ts` files (one shot,
// one file); it never edits the hard shot files. A shot is a pure function of its local frame returning a `Pic`, so every frame is
// direct-seekable; `shots-index.tsx` renders it (compositions `EDU54S-<shot>`).

export const SHOTS54 = [
  ['B01-SH01', 0, 47], ['B01-SH02', 47, 72], ['B01-SH03', 72, 139], ['B01-SH04', 139, 221], ['B01-SH05', 221, 323], ['B02-SH01', 323, 469],
  ['B02-SH02', 469, 592], ['B02-SH03', 592, 668], ['B02-SH04', 668, 719], ['B02-SH05', 719, 857], ['B02-SH06', 857, 948], ['B03-SH01', 948, 1063],
  ['B03-SH02', 1063, 1114], ['B03-SH03', 1114, 1172], ['B03-SH04', 1172, 1244], ['B03-SH05', 1244, 1399], ['B03-SH06', 1399, 1437],
  ['B03-SH07', 1437, 1486], ['B04-SH01', 1486, 1574], ['B04-SH02', 1574, 1602], ['B04-SH03', 1602, 1674], ['B04-SH04', 1674, 1792],
] as const;
export type Shot54 = (typeof SHOTS54)[number][0];
export const HARD54: Shot54[] = ['B01-SH01', 'B01-SH02', 'B01-SH03', 'B01-SH04', 'B02-SH05', 'B03-SH02', 'B03-SH03', 'B03-SH04', 'B03-SH05', 'B03-SH06', 'B04-SH01', 'B04-SH04'];
export const EASY54: Shot54[] = ['B01-SH05', 'B02-SH01', 'B02-SH02', 'B02-SH03', 'B02-SH04', 'B02-SH06', 'B03-SH01', 'B03-SH07', 'B04-SH02', 'B04-SH03'];
export const rangeOf = (shot: Shot54) => { const [, start, end] = SHOTS54.find(([id]) => id === shot)!; return {start, end, n: end - start}; };

/** The picture of one frame: paper colour, the `เรื่องสมมุติ` / `เรื่องเล่า` labels, the paint call, an optional SVG sight line (B03-SH05). */
export type Pic = {paper: string; label: boolean; tale?: boolean; paint: (p: Painter) => void;
  /** R1 G2: three.js hands laid over the canvas through the shot camera (kit `Hands3D`; `figHands3D` in lift-world.ts). */
  hands3d?: {cam: YCam; arms: Hand3DArm[]; ink?: number};
  line?: {a: Pt; b: Pt; draw: number; op: number; clip?: Pt[]}; log?: () => Record<string, unknown>};
export type ShotFn = (local: number) => Pic;
/** `เรื่องสมมุติ` off [0, 72), on [72, 1795); `เรื่องเล่า` on [323, 948) (BOARD-R2 Cast and continuity, Labels). */
export const labelsAt = (global: number) => ({label: global >= 72, tale: global >= 323 && global < 948});
export const PAPER = LIFT_PAL_WARM.wall;

// ------------------------------------------------------------------ clocks
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const easeIO = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const easeOut = (t: number) => 1 - (1 - clamp01(t)) ** 2;
export const easeIn = (t: number) => clamp01(t) ** 2;
export const seg = (local: number, a: number, b: number, e: (t: number) => number = easeIO) => e((local - a) / (b - a || 1));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mixV = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
export const mixP = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/** A bump 0 -> 1 -> 0 centred on `at`, `w` frames each side. */
export const bump = (local: number, at: number, w: number) => Math.max(0, 1 - Math.abs(local - at) / w);
/** Talk flap: mouth open on alternate 3-frame beats inside the VO spans (shot-local). */
export const talkOpen = (local: number, spans: [number, number][]) => spans.some(([a, b]) => local >= a && local < b) ? (Math.floor(local / 3) % 2 ? 0.15 : 0.55) : undefined;
/** Camera line `start -> end` eased in-out over [a, b] (whole shot by default). */
export const camLine = (A: YCam, B: YCam, local: number, a: number, b: number) => mixYCam(A, B, seg(local, a, b));

// ------------------------------------------------------------------ cast, places, cameras (BOARD-R2 Cast and continuity, camera table)
export const NUN: CastDef = PEOPLE['woman-bob'] as CastDef;
export {TEE, TEE_M, lens, mixYCam};
export const TEE_D: V3 = [-0.22, 0, -0.05];
export const TEE_NUN: V3 = [-0.3, 0, -0.42];
export const TEE_NUN2: V3 = [-0.36, 0, -0.3];
export const TEE_WALL: V3 = [-0.42, 0, -0.18];
export const NUN_IN: V3 = [0.15, 0, 0];
/** Facing the mirror (yaw 0, -z): every TEE place but TEE-WALL (+x). Mirror-side lenses see him front (decision B54-01: the board's
 *  "TEE-D facing +z" contradicts its own hand, shoulder and face lines, which all read a front card; he faces the lens and looks up). */
export const TO_MIRROR: [number, number] = [0, -1];
export const CAM = {
  OTS0: lens(-0.46, 2.1, 0.64, 22, -19, 1000, 760), OTS1: lens(-0.44, 2.08, 0.54, 22, -19, 1000, 760),
  CLOSE0: lens(0.22, 1.58, -1.05, 180, 0, 1150, 700), CLOSE1: lens(0.22, 1.58, -1.0, 180, 0, 1150, 700),
  MED0: lens(0.12, 1.4, -1.05, 180, 6, 820, 880), MED1: lens(0.12, 1.4, -0.98, 183, 6, 820, 880),
};

// ------------------------------------------------------------------ poses with no kit match (D7), five-finger hands in Tee's body frame
// Body frame of `placeMidHand`: x outward for that hand's side, y up, z forward (toward a front lens), from the shoulder.
export const HANDS = {
  hang: {gesture: 'relaxed', w: [0.03, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]} as MidHand,
  /** `new: hair-stroke` (close): RIGHT hand over the crown -> temple, fingers in and up, back of the hand to the lens. */
  crown: {gesture: 'relaxed', w: [-0.02, 0.5, -0.05], f: [-0.85, 0.5, 0], b: [0.3, 0.7, 0.6]} as MidHand,
  temple: {gesture: 'relaxed', w: [0.05, 0.4, -0.03], f: [-0.5, 0.85, 0], b: [0.6, 0.2, 0.75]} as MidHand,
  /** `new: watch-tap` (R1 G2a, three.js hands): LEFT forearm raised in front of the LEFT chest, out to the side of the tie (elbow down by the
   *  ribs, loose fist up, back of the wrist and the watch face to the lens); RIGHT forearm comes across under it, index extended onto the
   *  watch from the RIGHT side, back of the hand to the lens, thumb up. The two forearms meet only at the fingertip. */
  watchL: {gesture: 'fist', w: [-0.05, -0.13, 0.2], f: [-0.35, 0.93, 0.08], b: [0.2, 0, 1]} as MidHand,
  tapR: {gesture: 'point', w: [-0.12, -0.2, 0.21], f: [-0.97, 0.22, -0.05], b: [0, 0.25, 1]} as MidHand,
  /** `new: comb-offer`: RIGHT grip held out toward Nun at about 1.20 m (screen left of his body in a front view), thumb on top. */
  comb: {gesture: 'grip', w: [0.12, -0.24, 0.34], thumb: [0, 1, 0], b: [0.9, 0, 0.45], scale: 0.85} as MidHand,
};
const mv = (a?: V3, b?: V3, u = 0): V3 | undefined => (a && b ? mixV(a, b, u) : a ?? b);
/** Blend two mid hands (same gesture: the second's gesture from u 0.5). */
export const mixHand = (a: MidHand, b: MidHand, u: number): MidHand => ({gesture: u < 0.5 ? a.gesture : b.gesture, w: mv(a.w, b.w, u), f: mv(a.f, b.f, u), b: mv(a.b, b.b, u), ...(a.thumb || b.thumb ? {thumb: mv(a.thumb, b.thumb, u)} : {})});
export const nudge = (m: MidHand, d: V3): MidHand => { const w = m.w ?? [0, 0, 0]; return {...m, w: [w[0] + d[0], w[1] + d[1], w[2] + d[2]]}; };

/** RIGHT arm from kit pose `a` to `b` (P01 -> P04 `new: hair-smooth`), resolved per lens in `paintFig`. */
export const armBetween = (f: Fig, a: NonNullable<Fig['pose']>, b: NonNullable<Fig['pose']>, u: number): Fig => ({...f, blend: {a, b, u}});
