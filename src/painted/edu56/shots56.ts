import type {Hand3DArm, Occluder3D, Prop3D} from '../kit/hand3d';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {mixYCam, type YCam} from '../kit/ycam';

// EDU-EP56-LONG W5.2 shared shot interface (Boss A0, 30 Nov 2026; EDU-EP56-BOARD-R2 shot map, 18817 frames (voice R2 re-time, BOARD-R4) at 30 fps, 1920 x 1080). One
// shot, one file: `shots/<SHOT>.tsx` exports `shot(local)` returning a `Pic56`; `registry56.ts` lists all 133; `shots-index.tsx` registers
// each as `EDU56S-<shot>` (shot-local frames) and the episode composition EDU-EP56-LONG (src/videos/edu-ep56/) plays them on the
// composition clock. A shot is a pure function of its local frame, so every frame is direct-seekable. Owner A0 only: the A and G batches
// read this module and never edit it; a change to the table follows a storyboard revision (the coordinator routes it).

/** [shot, start, end) composition frames, setup, build (h hard / e easy), owning G batch (EDU-EP56-BOARD-R2 "Shot map", "Boss batches"). */
export const SHOTS56 = [
  ['C01-S01-SH01', 0, 39, 'SET02-HD', 'h', 'G01'],
  ['C01-S01-SH02', 39, 116, 'SET05-A', 'e', 'G01'],
  ['C01-S01-SH03', 116, 164, 'SET01-C', 'h', 'G01'],
  ['C01-S01-SH04', 164, 292, 'SET01-B', 'e', 'G01'],
  ['C01-S01-SH05', 292, 385, 'SET01-C', 'h', 'G01'],
  ['C01-S01-SH06', 385, 467, 'SET01-D', 'h', 'G01'],
  ['C01-S02-SH01', 467, 569, 'SET01-A', 'e', 'G02'],
  ['C01-S02-SH02', 569, 735, 'SET01-C', 'h', 'G02'],
  ['C01-S02-SH03', 735, 940, 'SET05-B (slice 0–60 m)', 'e', 'G02'],
  ['C01-S02-SH04', 940, 1054, 'SET02-B', 'e', 'G02'],
  ['C01-S02-SH05', 1054, 1246, 'SET01-A', 'h', 'G02'],
  ['C01-S02-SH06', 1246, 1369, 'SET01-D', 'h', 'G02'],
  ['C01-S02-SH07', 1369, 1527, 'SET01-A', 'h', 'G02'],
  ['C01-S03-SH01', 1527, 1612, 'SET01-B', 'e', 'G03'],
  ['C01-S03-SH02', 1612, 1674, 'SET05-A', 'e', 'G03'],
  ['C01-S03-SH03', 1674, 1812, 'SET05-A', 'e', 'G03'],
  ['C01-S03-SH04', 1812, 1909, 'SET01-C', 'e', 'G03'],
  ['C01-S03-SH05', 1909, 1968, 'SET01-A', 'e', 'G03'],
  ['C01-S04-SH01', 1968, 2072, 'SET01-C', 'e', 'G03'],
  ['C01-S04-SH02', 2072, 2283, 'SET01-H', 'h', 'G03'],
  ['C01-S04-SH03', 2283, 2402, 'SET02-B', 'e', 'G03'],
  ['C02-S01-SH01', 2402, 2449, 'SET05-B (slice 0–300 m)', 'e', 'G04'],
  ['C02-S01-SH02', 2449, 2608, 'SET02-B', 'e', 'G04'],
  ['C02-S01-SH03', 2608, 2722, 'SET02-A', 'e', 'G04'],
  ['C02-S01-SH04', 2722, 2931, 'SET05-B (slice 0–40 m)', 'e', 'G04'],
  ['C02-S01-SH05', 2931, 3053, 'SET02-D', 'e', 'G04'],
  ['C02-S02-SH01', 3053, 3282, 'SET02-A', 'e', 'G04'],
  ['C02-S02-SH02', 3282, 3330, 'SET02-C', 'h', 'G04'],
  ['C02-S02-SH03', 3330, 3449, 'SET02-A', 'e', 'G04'],
  ['C02-S02-SH04', 3449, 3571, 'SET02-A', 'e', 'G04'],
  ['C02-S02-SH05', 3571, 3849, 'SET05-B (slice 0–20 m)', 'e', 'G04'],
  ['C02-S02-SH06', 3849, 4025, 'SET02-B', 'h', 'G04'],
  ['C02-S02-SH07', 4025, 4114, 'SET02-A', 'e', 'G04'],
  ['C02-S03-SH01', 4114, 4339, 'SET02-HL', 'h', 'G04'],
  ['C02-S03-SH02', 4339, 4439, 'SET02-C', 'e', 'G04'],
  ['C02-S03-SH03', 4439, 4555, 'SET02-B', 'e', 'G04'],
  ['C03-S01-SH01', 4555, 4602, 'SET05-B (slice 0–1,200 m)', 'e', 'G05'],
  ['C03-S01-SH02', 4602, 4906, 'SET02-B', 'h', 'G05'],
  ['C03-S01-SH03', 4906, 4980, 'SET02-E', 'e', 'G05'],
  ['C03-S01-SH04', 4980, 5171, 'SET02-G glass side', 'h', 'G05'],
  ['C03-S01-SH05', 5171, 5314, 'SET02-B', 'e', 'G05'],
  ['C03-S01-SH06', 5314, 5397, 'SET02-A', 'e', 'G05'],
  ['C03-S02-SH01', 5397, 5624, 'SET02-C', 'h', 'G06'],
  ['C03-S02-SH02', 5624, 5742, 'SET02-A', 'e', 'G06'],
  ['C03-S02-SH03', 5742, 5938, 'SET02-B', 'h', 'G06'],
  ['C03-S02-SH04', 5938, 6035, 'SET02-B', 'e', 'G06'],
  ['C03-S02-SH05', 6035, 6068, 'SET02-A', 'e', 'G06'],
  ['C03-S02-SH06', 6068, 6301, 'SET02-C', 'h', 'G06'],
  ['C03-S02-SH07', 6301, 6443, 'SET02-A', 'e', 'G06'],
  ['C03-S03-SH01', 6443, 6629, 'SET02-HL', 'h', 'G05'],
  ['C03-S03-SH02', 6629, 6850, 'SET05-A', 'e', 'G05'],
  ['C03-S03-SH03', 6850, 6914, 'SET02-A', 'e', 'G05'],
  ['C03-S03-SH04', 6914, 7073, 'SET02-B', 'e', 'G05'],
  ['C04-S01-SH01', 7073, 7120, 'SET05-B (slice 0.5–2 km)', 'e', 'G07'],
  ['C04-S01-SH02', 7120, 7290, 'SET02-B', 'e', 'G07'],
  ['C04-S01-SH03', 7290, 7448, 'SET02-A', 'e', 'G07'],
  ['C04-S01-SH04', 7448, 7556, 'SET02-A', 'h', 'G07'],
  ['C04-S01-SH05', 7556, 7915, 'SET02-C', 'h', 'G07'],
  ['C04-S02-SH01', 7915, 8028, 'SET02-B', 'e', 'G07'],
  ['C04-S02-SH02', 8028, 8238, 'SET02-HL', 'h', 'G07'],
  ['C04-S02-SH03', 8238, 8323, 'SET02-A', 'e', 'G07'],
  ['C04-S02-SH04', 8323, 8460, 'SET02-B', 'e', 'G07'],
  ['C04-S03-SH01', 8460, 8592, 'SET02-E', 'e', 'G08'],
  ['C04-S03-SH02', 8592, 8653, 'SET02-A', 'e', 'G08'],
  ['C04-S03-SH03', 8653, 8841, 'SET02-C', 'h', 'G08'],
  ['C04-S03-SH04', 8841, 9056, 'SET02-A', 'e', 'G08'],
  ['C04-S04-SH01', 9056, 9273, 'SET02-C', 'h', 'G08'],
  ['C04-S04-SH02', 9273, 9455, 'SET02-C', 'e', 'G08'],
  ['C04-S04-SH03', 9455, 9536, 'SET02-A', 'e', 'G08'],
  ['C04-S04-SH04', 9536, 9638, 'SET02-B', 'e', 'G08'],
  ['C04-S04-SH05', 9638, 9761, 'SET02-A', 'e', 'G08'],
  ['C04-S05-SH01', 9761, 9955, 'SET02-B', 'e', 'G09'],
  ['C04-S05-SH02', 9955, 10135, 'SET02-D', 'h', 'G09'],
  ['C04-S05-SH03', 10135, 10308, 'SET02-D', 'e', 'G09'],
  ['C04-S05-SH04', 10308, 10481, 'SET02-A', 'e', 'G09'],
  ['C04-S05-SH05', 10481, 10578, 'SET02-C', 'e', 'G09'],
  ['C04-S05-SH06', 10578, 10705, 'SET02-B', 'e', 'G09'],
  ['C05-S01-SH01', 10705, 10752, 'SET05-B (slice 3–6 km)', 'e', 'G10'],
  ['C05-S01-SH02', 10752, 10904, 'SET02-A', 'e', 'G10'],
  ['C05-S01-SH03', 10904, 10959, 'SET02-B', 'e', 'G10'],
  ['C05-S01-SH04', 10959, 11072, 'SET02-C', 'e', 'G10'],
  ['C05-S01-SH05', 11072, 11285, 'SET02-D', 'h', 'G10'],
  ['C05-S01-SH06', 11285, 11406, 'SET02-A', 'e', 'G10'],
  ['C05-S01-SH07', 11406, 11601, 'SET05-B (slice 0–6 km)', 'e', 'G10'],
  ['C05-S01-SH08', 11601, 11707, 'SET02-A', 'e', 'G10'],
  ['C05-S02-SH01', 11707, 11834, 'SET02-B', 'e', 'G10'],
  ['C05-S02-SH02', 11834, 11997, 'SET02-A', 'e', 'G10'],
  ['C05-S02-SH03', 11997, 12121, 'SET02-D', 'e', 'G10'],
  ['C05-S02-SH04', 12121, 12189, 'SET02-B', 'e', 'G10'],
  ['C05-S02-SH05', 12189, 12415, 'SET02-A', 'e', 'G10'],
  ['C05-S03-SH01', 12415, 12558, 'SET03-H', 'h', 'G11'],
  ['C05-S03-SH02', 12558, 12594, 'SET03-C', 'e', 'G11'],
  ['C05-S03-SH03', 12594, 12894, 'SET03-A', 'h', 'G11'],
  ['C05-S03-SH04', 12894, 13091, 'SET03-A', 'e', 'G11'],
  ['C05-S03-SH05', 13091, 13290, 'SET03-B', 'h', 'G11'],
  ['C05-S03-SH06', 13290, 13446, 'SET03-C', 'e', 'G11'],
  ['C05-S03-SH07', 13446, 13627, 'SET03-B', 'e', 'G11'],
  ['C05-S03-SH08', 13627, 13804, 'SET03-B', 'e', 'G11'],
  ['C05-S03-SH09', 13804, 13888, 'SET03-C', 'e', 'G11'],
  ['C06-S01-SH01', 13888, 13934, 'SET05-B (slice 5–11 km)', 'e', 'G12'],
  ['C06-S01-SH02', 13934, 14125, 'SET02-HH', 'e', 'G12'],
  ['C06-S01-SH03', 14125, 14229, 'SET02-A', 'e', 'G12'],
  ['C06-S01-SH04', 14229, 14310, 'SET02-B', 'e', 'G12'],
  ['C06-S01-SH05', 14310, 14543, 'SET02-B', 'h', 'G12'],
  ['C06-S01-SH06', 14543, 14740, 'SET05-B (slice 6–11 km)', 'e', 'G12'],
  ['C06-S01-SH07', 14740, 14840, 'SET02-A', 'e', 'G12'],
  ['C06-S02-SH01', 14840, 14973, 'SET02-C', 'h', 'G12'],
  ['C06-S02-SH02', 14973, 15022, 'SET02-A', 'e', 'G12'],
  ['C06-S02-SH03', 15022, 15234, 'SET02-D', 'e', 'G12'],
  ['C06-S02-SH04', 15234, 15309, 'SET02-A', 'e', 'G12'],
  ['C06-S02-SH05', 15309, 15458, 'SET02-B', 'e', 'G12'],
  ['C06-S02-SH06', 15458, 15679, 'SET05-A', 'e', 'G12'],
  ['C06-S02-SH07', 15679, 15790, 'SET02-A', 'e', 'G12'],
  ['C06-S03-SH01', 15790, 15912, 'SET04-C', 'h', 'G13'],
  ['C06-S03-SH02', 15912, 16111, 'SET04-C', 'e', 'G13'],
  ['C06-S03-SH03', 16111, 16236, 'SET04-B', 'e', 'G13'],
  ['C06-S04-SH01', 16236, 16497, 'SET04-H', 'e', 'G13'],
  ['C06-S04-SH02', 16497, 16589, 'SET04-B', 'e', 'G13'],
  ['C06-S04-SH03', 16589, 16795, 'SET05-A', 'e', 'G13'],
  ['C06-S04-SH04', 16795, 16859, 'SET04-B', 'e', 'G13'],
  ['C06-S05-SH01', 16859, 16957, 'SET04-C', 'h', 'G13'],
  ['C06-S05-SH02', 16957, 17093, 'SET04-B', 'e', 'G13'],
  ['C06-S05-SH03', 17093, 17373, 'SET04-C', 'e', 'G13'],
  ['C06-S05-SH04', 17373, 17460, 'SET04-A', 'e', 'G13'],
  ['C06-S05-SH05', 17460, 17588, 'SET04-B', 'e', 'G13'],
  ['C06-S06-SH01', 17588, 17713, 'SET04-C', 'e', 'G14'],
  ['C06-S06-SH02', 17713, 17838, 'SET04-B', 'e', 'G14'],
  ['C06-S06-SH03', 17838, 18034, 'SET04-C', 'e', 'G14'],
  ['C06-S06-SH04', 18034, 18101, 'SET04-B', 'h', 'G14'],
  ['C06-S06-SH05', 18101, 18282, 'SET04-D', 'h', 'G14'],
  ['C06-S06-SH06', 18282, 18384, 'SET04-D', 'e', 'G14'],
  ['C06-S06-SH07', 18384, 18469, 'SET04-A', 'e', 'G14'],
  ['C06-S06-SH08', 18469, 18817, 'SET04-B', 'h', 'G14'],
] as const;
export type Shot56 = (typeof SHOTS56)[number][0];
export type Setup56 = (typeof SHOTS56)[number][3];
export const TOTAL56 = 18817;
export const FPS56 = 30;
export const rangeOf = (shot: Shot56) => { const [, start, end, setup, build, batch] = SHOTS56.find(([id]) => id === shot)!; return {start, end, n: end - start, setup, build, batch}; };
/** The shot playing at composition frame `global` (the last shot after the end). */
export const shotAt = (global: number) => SHOTS56.find(([, a, b]) => a <= global && global < b) ?? SHOTS56[SHOTS56.length - 1];

/**
 * Gauge keys (EDU-EP56-BOARD-R2 "Gauge keys"): composition frame -> metres. `depthAt` is a plain linear read between keys for plate
 * choices (zone, stub colour); the on-screen roll, the chapter-head fast rolls and the ping are the gauge overlay's (A7 `ui56.tsx`).
 */
export const GAUGE_KEYS56: readonly (readonly [number, number])[] = [
  [0, 0], [2398, 0], [2453, 10], [3057, 30], [4138, 200], [4606, 200], [5397, 500], [7124, 1000], [9807, 2000], [9849, 3000], [10756, 4000],
  [12420, 5000], [13938, 6000], [14314, 8000], [14840, 8200], [15790, 10600], [16111, 10600], [16376, 10900], [18817, 10900],
];
export const depthAt = (global: number) => {
  const k = GAUGE_KEYS56, i = k.findIndex(([f]) => f > global);
  if (i <= 0) return i === 0 ? k[0][1] : k[k.length - 1][1];
  const [f0, d0] = k[i - 1], [f1, d1] = k[i];
  return d0 + ((d1 - d0) * (global - f0)) / (f1 - f0);
};
/** `เรื่องสมมุติ` is on in every frame (EDU-EP56-BRIEF-R2 "How เรื่องสมมุติ stays readable"; storyboard "How to read"). */
export const labelAt = (global: number) => global >= 0;

/** A crisp vector mark over the canvas (1920 x 1080 picture px): `under` draws it below the three.js layer. */
export type Vec56 = {pts: Pt[]; fill?: string; stroke?: string; w?: number; closed?: boolean; under?: boolean};
/** The picture of one frame. `paint` draws the plate on one BrushCanvas (seedBase 56000) and may return measured anchors for the log. */
export type Pic56 = {paper: string; paint: (p: Painter) => unknown;
  hands3d?: {cam: YCam; arms: Hand3DArm[]; props?: Prop3D[]; occluders?: Occluder3D[]; ink?: number};
  vec?: Vec56[];
  /** short screen labels (DOM, Noto Sans Thai), left-aligned, `y` the label's middle (fix R2 B2-07 depth ticks) */
  labels?: {x: number; y: number; text: string; size: number; color: string}[];
  /** placeholder until the owning G batch writes the shot */ stub?: boolean;
  /** measured values for the QA log */ log?: Record<string, unknown>};
export type ShotFn56 = (local: number) => Pic56;

// ------------------------------------------------------------------ clocks (shot-local frames)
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
/** Camera line `A -> B` eased in-out over [a, b]; `(t) => t` for a constant drift. */
export const camLine = (A: YCam, B: YCam, local: number, a: number, b: number, e: (t: number) => number = easeIO) => mixYCam(A, B, seg(local, a, b, e));
/** Deterministic -1..1 per integer step. */
export const hashU = (k: number, seed = 0) => { const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return 2 * (x - Math.floor(x)) - 1; };
