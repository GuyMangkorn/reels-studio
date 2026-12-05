import type {Hand3DArm, Occluder3D, Prop3D} from '../kit/hand3d';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {mixYCam, type YCam} from '../kit/ycam';

// EDU-EP62-SHORT W5.2 shared shot interface (Boss M1, 4 Dec 2026; EDU-EP62-BOARD-R3 shot map on EDU-EP62-VOICE-R2, 1602 frames at 30 fps).
// One shot, one file: `shots/<SHOT>.ts` exports `shot(local)` returning a `Pic62` and `FRAMES`; `shots-index.tsx` registers all 23 as
// `EDU62S-<shot>` (shot-local frames) through `registry62.ts`. A shot is a pure function of its local frame, so every frame is direct-seekable.
// Batches R, L, A and C read this module and write only their own shot files; a change to the table follows a storyboard revision.

export const SHOTS62 = [
  ['B01-SH01', 0, 33], ['B01-SH02', 33, 77], ['B01-SH03', 77, 142], ['B01-SH04', 142, 222], ['B01-SH05', 222, 268], ['B01-SH06', 268, 314],
  ['B02-SH01', 314, 464], ['B02-SH02', 464, 537], ['B03-SH01', 537, 617], ['B03-SH02', 617, 663], ['B03-SH03', 663, 734], ['B03-SH04', 734, 750],
  ['B03-SH05', 750, 808], ['B04-SH01', 808, 892], ['B04-SH02', 892, 945], ['B04-SH03', 945, 1041], ['B04-SH04', 1041, 1126],
  ['B04-SH05', 1126, 1200], ['B04-SH06', 1200, 1324], ['B04-SH07', 1324, 1404], ['B05-SH01', 1404, 1482], ['B05-SH02', 1482, 1547],
  ['B05-SH03', 1547, 1602],
] as const;
export type Shot62 = (typeof SHOTS62)[number][0];
export const TOTAL62 = 1602;
export const rangeOf = (shot: Shot62) => { const [, start, end] = SHOTS62.find(([id]) => id === shot)!; return {start, end, n: end - start}; };

/** A crisp vector mark over the canvas: `under` draws it below the three.js layer. */
export type Vec62 = {pts: Pt[]; fill?: string; stroke?: string; w?: number; closed?: boolean; under?: boolean};
/** The picture of one frame (the EDU-EP55 `Pic55` shape; `signs` = the `ปิดปรับปรุง` words as Remotion text, set-mall `signWords`). */
export type Pic62 = {paper: string; label: boolean; paint: (p: Painter) => unknown;
  hands3d?: {cam: YCam; arms: Hand3DArm[]; props?: Prop3D[]; occluders?: Occluder3D[]; ink?: number};
  signs?: {at: Pt; w: number}[];
  /** AUTO layer pass (batch A): painted in the BrushCanvas `layer` and shown at `opacity` (cast62 AUTO_ALPHA). */
  layer?: {paint: (p: Painter) => unknown; opacity: number};
  vec?: Vec62[];
  /** picture-stage grade over the whole picture (D6; `grade62.tsx`, wrapped by `shots-index.tsx`) */ grade?: 'memory' | 'replay';
  /** placeholder until the owning batch writes the shot */ stub?: string;
  /** measured values for the QA log */ log?: Record<string, unknown>};
export type ShotFn62 = (local: number) => Pic62;

/** `เรื่องสมมุติ` off [0, 80) (L01), on from L02 f80 to the end (BOARD-R3 Cast and continuity, Labels). */
export const labelAt = (global: number) => global >= 80;
/** Mild's head clock: t = frame / 30 + 0.3 on the composition frame, so frame 0 is not a blink (as EDU-EP55 LF55-07). */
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
export const bump = (local: number, at: number, w: number) => Math.max(0, 1 - Math.abs(local - at) / w);
export const camLine = (A: YCam, B: YCam, local: number, a: number, b: number, e: (t: number) => number = easeIO) => mixYCam(A, B, seg(local, a, b, e));
/** Talk flap: mouth open on alternate 3-frame beats inside the VO spans (shot-local); undefined outside them. */
export const talkOpen = (local: number, spans: [number, number][], hi = 0.55, lo = 0.15) => spans.some(([a, b]) => local >= a && local < b) ? (Math.floor(local / 3) % 2 ? lo : hi) : undefined;
/** Yaw (degrees) of a facing [x, z] in the kit convention (0 = -z, 90 = +x) and back. */
export const facingDeg = (d: number): [number, number] => [Math.sin((d * Math.PI) / 180), -Math.cos((d * Math.PI) / 180)];
/** Placeholder picture for a shot its batch has not written yet (paper only, the batch named on screen). */
export const stubShot = (batch: string): ShotFn62 => () => ({paper: '#f3eee4', label: false, stub: batch, paint: () => ({})});
