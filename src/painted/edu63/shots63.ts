import type {Hand3DArm, Occluder3D, Prop3D} from '../kit/hand3d';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {mixYCam, type YCam} from '../kit/ycam';

// EDU-EP63-SHORT W5.2 shared shot interface (Boss K0, 5 Dec 2026; EDU-EP63-BOARD-R3 shot map on EDU-EP63-VOICE-R1, 1636 frames at 30 fps).
// One shot, one file: `shots/<SHOT>.ts` exports `shot(local)` returning a `Pic63`; `shots-index.tsx` registers all 17 as `EDU63S-<shot>`
// (shot-local frames) through `registry63.ts`. A shot is a pure function of its local frame, so every frame is direct-seekable. Batches H and E
// read this module and write only their own shot files; a change to the table follows a storyboard revision (EDU-EP62 layout).

export const SHOTS63 = [
  ['B01-SH01', 0, 56], ['B01-SH02', 56, 109], ['B01-SH03', 109, 173], ['B02-SH01', 173, 271], ['B02-SH02', 271, 421], ['B02-SH03', 421, 512],
  ['B03-SH01', 512, 606], ['B03-SH02', 606, 685], ['B03-SH03', 685, 762], ['B04-SH01', 762, 853], ['B04-SH02', 853, 971], ['B04-SH03', 971, 1070],
  ['B04-SH04', 1070, 1191], ['B04-SH05', 1191, 1283], ['B05-SH01', 1283, 1414], ['B05-SH02', 1414, 1578], ['B05-SH03', 1578, 1636],
] as const;
export type Shot63 = (typeof SHOTS63)[number][0];
export const TOTAL63 = 1636;
export const rangeOf = (shot: Shot63) => { const [, start, end] = SHOTS63.find(([id]) => id === shot)!; return {start, end, n: end - start}; };

/** A crisp vector mark over the canvas: `under` draws it below the three.js layer. */
export type Vec63 = {pts: Pt[]; fill?: string; stroke?: string; w?: number; closed?: boolean; under?: boolean};
/** The picture of one frame (the EDU-EP62 `Pic62` shape without the mall signs). */
export type Pic63 = {paper: string; label: boolean; paint: (p: Painter) => unknown;
  hands3d?: {cam: YCam; arms: Hand3DArm[]; props?: Prop3D[]; occluders?: Occluder3D[]; ink?: number};
  vec?: Vec63[];
  /** picture-stage grade over the whole picture (D5 replay grade, `grade63.tsx` by batch H, wrapped by `shots-index.tsx` once it exists) */ grade?: 'replay';
  /** placeholder until the owning batch writes the shot */ stub?: string;
  /** measured values for the QA log */ log?: Record<string, unknown>};
export type ShotFn63 = (local: number) => Pic63;

/** `เรื่องสมมุติ` off [0, 112) (L01), on from the L02 onset f112 to the last frame (BOARD-R3 Cast and continuity, Labels; Q3 closed). */
export const labelAt = (global: number) => global >= 112;
/** Head clock (blinks): t = frame / 30 + 0.3 on the composition frame, so frame 0 is not a blink (EDU-EP62 `headT`). */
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
/** Piecewise eased keys `[[frame, value], ...]` (ease in-out between keys, held outside). */
export const keysAt = (local: number, ks: readonly (readonly [number, number])[], e: (t: number) => number = easeIO) => {
  if (local <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (local <= ks[i][0]) return mix(ks[i - 1][1], ks[i][1], e((local - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0] || 1)));
  return ks[ks.length - 1][1];
};
export const camLine = (A: YCam, B: YCam, local: number, a: number, b: number, e: (t: number) => number = easeIO) => mixYCam(A, B, seg(local, a, b, e));
/** Talk flap: mouth open on alternate 3-frame beats inside the VO spans (shot-local); undefined outside them. */
export const talkOpen = (local: number, spans: [number, number][], hi = 0.55, lo = 0.15) => spans.some(([a, b]) => local >= a && local < b) ? (Math.floor(local / 3) % 2 ? lo : hi) : undefined;
/** Placeholder picture for a shot its batch has not written yet (paper only, the batch named on screen). */
export const stubShot = (batch: string): ShotFn63 => () => ({paper: '#f3eee4', label: false, stub: batch, paint: () => ({})});
