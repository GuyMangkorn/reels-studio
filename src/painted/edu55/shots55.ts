import type {Hand3DArm, Occluder3D, Prop3D} from '../kit/hand3d';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {mixYCam, type YCam} from '../kit/ycam';

// EDU-EP55-SHORT W5.2 shared shot interface (Boss P1, 30 Nov 2026; EDU-EP55-BOARD-R3 shot map, 1802 frames at 30 fps). One shot, one file:
// `shots/<SHOT>.ts` exports `shot(local)` returning a `Pic55` (and `FRAMES` or `RANGE`); `shots-index.tsx` registers all 23 as
// `EDU55S-<shot>` (shot-local frames). A shot is a pure function of its local frame, so every frame is direct-seekable. Batches P2, H, B and E
// read this module and never edit it; a change to the table follows a storyboard revision.

export const SHOTS55 = [
  ['B01-SH01', 0, 36], ['B01-SH02', 36, 106], ['B01-SH03', 106, 186], ['B01-SH04', 186, 249], ['B01-SH05', 249, 305], ['B01-SH06', 305, 410],
  ['B02-SH01', 410, 509], ['B02-SH02', 509, 553], ['B02-SH03', 553, 644], ['B03-SH01', 644, 694], ['B03-SH02', 694, 759], ['B03-SH03', 759, 822],
  ['B03-SH04', 822, 889], ['B04-SH01', 889, 1022], ['B04-SH02', 1022, 1082], ['B04-SH03', 1082, 1175], ['B05-SH01', 1175, 1268],
  ['B05-SH02', 1268, 1443], ['B05-SH03', 1443, 1536], ['B06-SH01', 1536, 1616], ['B06-SH02', 1616, 1690], ['B06-SH03', 1690, 1705],
  ['B06-SH04', 1705, 1802],
] as const;
export type Shot55 = (typeof SHOTS55)[number][0];
export const TOTAL55 = 1802;
export const rangeOf = (shot: Shot55) => { const [, start, end] = SHOTS55.find(([id]) => id === shot)!; return {start, end, n: end - start}; };

/** A crisp vector mark over the canvas (key blades, the key-ring wire): `under` draws it below the three.js layer. */
export type Vec55 = {pts: Pt[]; fill?: string; stroke?: string; w?: number; closed?: boolean; under?: boolean};
/** The picture of one frame (EDU-EP54 `Pic` plus the batch-B `sign` and occluders, props for the key ring, vector marks). */
export type Pic55 = {paper: string; label: boolean; paint: (p: Painter) => unknown;
  hands3d?: {cam: YCam; arms: Hand3DArm[]; props?: Prop3D[]; occluders?: Occluder3D[]; ink?: number};
  sign?: {at: Pt; w: number; font: number; text: string; op?: number};
  vec?: Vec55[];
  /** placeholder until the owning batch writes the shot */ stub?: boolean;
  /** measured values for the QA log */ log?: Record<string, unknown>};
export type ShotFn55 = (local: number) => Pic55;

/** `เรื่องสมมุติ` off [0, 106), on [106, 1802) (BOARD-R3 Cast and continuity, Labels). */
export const labelAt = (global: number) => global >= 106;
/** Bank's head clock (LF55-07): t = frame / 30 + 0.3 on the composition frame, so frame 0 is not a blink (kit `blinking`, seed 55501). */
export const headT = (global: number) => global / 30 + 0.3;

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
/** Camera line `A -> B` eased in-out over [a, b]; `linear` for a constant drift. */
export const camLine = (A: YCam, B: YCam, local: number, a: number, b: number, e: (t: number) => number = easeIO) => mixYCam(A, B, seg(local, a, b, e));
/** Talk flap: mouth open on alternate 3-frame beats inside the VO spans (shot-local); undefined outside them. */
export const talkOpen = (local: number, spans: [number, number][], hi = 0.55, lo = 0.15) => spans.some(([a, b]) => local >= a && local < b) ? (Math.floor(local / 3) % 2 ? lo : hi) : undefined;
/** Deterministic -1..1 per integer step (key jitter, flick offsets). */
export const hashU = (k: number, seed = 0) => { const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return 2 * (x - Math.floor(x)) - 1; };
