import type {Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {NON, NON_PALE} from './cast52';
import {countdownAt} from './countdown';
import {GUT_NAVY, type GutState} from './gut-board';
import type {Look, TaxiLook} from './look';
import {camMirror, type MirrorEyes} from './mirror';
import {CAB, camBox, camFront, CAM_FRONT_LEAN, type CabLens, lensAt, NON_LEAN, NON_SIT, type NonLook} from './set-taxi';

// EDU-EP52-SHORT W5.2 shared shot interface (Boss hard batch, 29 Nov 2026; EDU-EP52-BOARD-R6). The easy batch (`shots-easy.ts`,
// boss-apply) imports this module and the hard shot functions and never edits them: the shot table (BOARD-R6 shot map, VOICE-R2 1869
// frames), the clocks (eased segments, talk flaps), Non's looks per day, the cab / mirror / gut / BOX-insert look builders. A shot is a
// pure function of its local frame returning a `Look` (look.tsx), so every frame is direct-seekable; `shots-index.tsx` renders it.

export const SHOTS52 = [
  ['B01-SH01', 0, 53], ['B01-SH02', 53, 94], ['B01-SH03', 94, 167], ['B02-SH01', 167, 260], ['B02-SH01a', 260, 324], ['B02-SH02', 324, 412],
  ['B02-SH03', 412, 473], ['B02-SH04', 473, 531], ['B02-SH05', 531, 605], ['B02-SH05a', 605, 663], ['B03-SH01', 663, 779], ['B03-SH02', 779, 816],
  ['B03-SH03', 816, 914], ['B03-SH03a', 914, 990], ['B03-SH03b', 990, 1076], ['B03-SH04', 1076, 1199], ['B04-SH02', 1199, 1271],
  ['B04-SH03', 1271, 1441], ['B04-SH04', 1441, 1505], ['B04-SH04a', 1505, 1582], ['B04-SH05', 1582, 1709], ['B05-SH01a', 1709, 1747],
  ['B05-SH02', 1747, 1839], ['B05-SH02a', 1839, 1869],
] as const;
export type Shot52 = (typeof SHOTS52)[number][0];
/** BOARD-R6 "Boss batches": hard (`shots-hard.ts`, Boss) and easy (`shots-easy.ts`, boss-apply). */
export const HARD52: Shot52[] = ['B01-SH01', 'B01-SH02', 'B02-SH01', 'B02-SH01a', 'B02-SH02', 'B02-SH03', 'B02-SH04', 'B02-SH05a', 'B03-SH02', 'B04-SH03', 'B04-SH04a'];
export const EASY52: Shot52[] = ['B01-SH03', 'B02-SH05', 'B03-SH01', 'B03-SH03', 'B03-SH03a', 'B03-SH03b', 'B03-SH04', 'B04-SH02', 'B04-SH04', 'B04-SH05', 'B05-SH01a', 'B05-SH02', 'B05-SH02a'];
export const rangeOf = (shot: Shot52) => { const [, start, end] = SHOTS52.find(([id]) => id === shot)!; return {start, end, n: end - start}; };
/** A shot: its local frame (0 … n-1) → the picture. */
export type ShotFn = (local: number) => Look;

// ------------------------------------------------------------------ clocks
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const easeIO = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
export const easeOut = (t: number) => 1 - (1 - clamp01(t)) ** 2;
export const easeIn = (t: number) => clamp01(t) ** 2;
/** Eased progress of `local` through [a, b] (in-out by default). */
export const seg = (local: number, a: number, b: number, e: (t: number) => number = easeIO) => e((local - a) / (b - a || 1));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mixV = (a: V3, b: V3, u: number): V3 => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
export const mixP = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
/** Piecewise path through keyed values [[local, value], …], eased in-out per span, held outside. */
export const keysV = (local: number, ks: [number, V3][]): V3 => {
  if (local <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (local <= ks[i][0]) return mixV(ks[i - 1][1], ks[i][1], seg(local, ks[i - 1][0], ks[i][0]));
  return ks[ks.length - 1][1];
};
/** Talk flap: the mouth opens on alternate 4-frame beats inside the VO spans (local frames). */
export const talking = (local: number, spans: [number, number][]) => spans.some(([a, b]) => local >= a && local < b) && Math.floor(local / 4) % 2 === 0;
/** `เรื่องสมมุติ` label: on from global 167 to the end (BOARD-R6 Cast and continuity). */
export const labelOn = (global: number) => global >= 167;

// ------------------------------------------------------------------ Non (BOARD-R6 Cast and continuity)
/** Day-1 pale (B01, B02-SH03 on) and day-2 pale (B04-SH04 local 12 on): worried brows, wide eyes, wavy polite smile, sweat. */
export const NON_PALE0: NonLook = {def: NON_PALE, face: 'worried', faceState: {eyes: 'wide', mouth: 'wavy', look: [-0.2, 0], sweat: true, bags: 0.45}, legs: false};
/** Normal skin (B02-SH01a, B02-SH02 hands, day-2 B04-SH03): easy, pleased. */
export const NON_OK: NonLook = {def: NON, face: 'happy', faceState: {mouth: 'smile', look: [0, 0]}, legs: false};
/** Gaze targets on the front lenses (iris moves 0.08 head units per unit: values run past 1, as the mirror eye states). */
export const GAZE = {lens: [0, 0] as Pt, driver: [-1.1, 0] as Pt, belly: [0.35, 1.1] as Pt, cup: [-0.4, 1.1] as Pt, mirror: [-0.6, -0.9] as Pt};
export {NON_LEAN, NON_SIT};

// ------------------------------------------------------------------ look builders
/** A cab frame on a front lens: Non seated (no legs), the cab behind, label from the global frame. */
export const cabLook = (yc: YCam, global: number, non: NonLook | null, extra: Partial<TaxiLook> = {}): Look =>
  ({paper: CAB.trim, label: labelOn(global), taxi: {cam: {}, yc, non: non && {...non, legs: false}, ...extra}});
/** A lens built from a `CabLens` with `t` eased over its own span (`lensAt`). */
export const lens = (l: CabLens, t: number): YCam => lensAt(l, t);
/** CAM-FRONT-LEAN end values with extra fields (B02-SH04 / B05-SH02 hold, the B02-SH03 drift). */
export const leanEnd = (o: Partial<Parameters<typeof camFront>[0] & object> = {}): YCam => camFront({...CAM_FRONT_LEAN.start, ...CAM_FRONT_LEAN.end, ...o});
/** The BOX insert (R6): the kerb-side glass with the countdown at its board clock; no Non. `day` picks the clock. */
export const boxInsert = (global: number, day: 1 | 2): Look => cabLook(camBox(), global, null, {countdown: countdownAt(global, day), lamp: false});
/** The mirror shot: lens progress `t`, eyes a → b at `u`, the garland on the global clock. */
export const mirrorLook = (shot: Parameters<typeof camMirror>[0], t: number, global: number, a: MirrorEyes, b?: MirrorEyes, u?: number, swing = 4): Look =>
  ({paper: CAB.liningShade, label: labelOn(global), mirror: {shot, t, eyes: [a, b, u], frame: global, swing}});
/** The gut board: the state at this frame (board space D, window centre and zoom). */
export const gutLook = (global: number, st: GutState): Look => ({paper: GUT_NAVY.field, label: labelOn(global), gut: st});
