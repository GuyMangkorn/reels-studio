import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {PaintedShot} from '../shot';

// EDU-EP48-SHORT W5.2 shot helpers (Boss, 28 Nov 2026; EDU-EP48-BOARD-R4). The shared interface for every batch: the shot table (composition
// ranges), the plate id, the shot-local frame clock, the composition clock and easing. One shot, one file under ./shots; the plates are
// listed in ../shots/edu48.ts (the painted registry reads that list).

/** [shot, start, end) in composition frames (30 fps), BOARD-R4 index; contiguous on [0, 1700). */
export const SHOTS48 = [
  ['B01-SH01', 0, 64], ['B01-SH02', 64, 125], ['B01-SH03', 125, 270], ['B02-SH01', 270, 393], ['B02-SH02', 393, 479], ['B02-SH03', 479, 506],
  ['B02-SH04', 506, 567], ['B02-SH05', 567, 618], ['B03-SH01', 618, 686], ['B03-SH02', 686, 812], ['B03-SH03', 812, 900],
  ['B04-SH01', 900, 1007], ['B04-SH02', 1007, 1072], ['B04-SH03', 1072, 1232], ['B04-SH04', 1232, 1300], ['B04-SH05', 1300, 1373],
  ['B05-SH01', 1373, 1436], ['B05-SH02', 1436, 1582], ['B05-SH03', 1582, 1700],
] as const;
export type Shot48 = (typeof SHOTS48)[number][0];
export const rangeOf = (shot: Shot48): {start: number; end: number; n: number} => {
  const [, start, end] = SHOTS48.find(([id]) => id === shot)!;
  return {start, end, n: end - start};
};
/** Registered plate id of a shot (`EDU48-B01-SH01`; bare ids belong to earlier episodes). */
export const plateId = (shot: Shot48) => `EDU48-${shot}`;
/** Shot-local frame from the plate clock, held on the shot's last frame. */
export const frameOf = (shot: Shot48, tl: number) => Math.max(0, Math.min(rangeOf(shot).n - 1, Math.round(tl * 30)));

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const lerp3 = (a: [number, number, number], b: [number, number, number], u: number): [number, number, number] => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** Linear 0..1 over local frames [a, b]. */
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const easeIn = (u: number) => clamp01(u) ** 2;
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 2;
/** Quadratic in-out (2u² to the middle, then 1 − 2(1 − u)²). */
export const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; };
/** Triangle bump: 1 at `peak`, 0 at `half` frames either side. */
export const bump = (f: number, peak: number, half: number) => Math.max(0, 1 - Math.abs(f - peak) / half);

/** `sec` = composition seconds (cue phases that run on the composition clock; seek-safe). */
export type PaintAt = (p: Painter, f: number, sec: number) => void;
/** One EP48 plate: still canvas camera (each shot projects with its own YCam), paint at shot-local frame `f`. */
export const shot48 = (shot: Shot48, paper: string, paint: PaintAt, extra: Partial<PaintedShot> = {}): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => { const f = frameOf(shot, tl); paint(p, f, (rangeOf(shot).start + f) / 30); },
  ...extra,
});
