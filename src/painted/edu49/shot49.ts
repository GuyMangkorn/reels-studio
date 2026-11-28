import {STILL_CAMERA} from '../kit/camera';
import type {CastDef, FigPose} from '../kit/cast';
import type {ExpressionId} from '../kit/expressions';
import {layerMotion, type Motion, type MotionId} from '../kit/motions';
import type {Painter} from '../kit/painter';
import type {AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {camPoint, camUnit, orbitYCam, type YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';

// EDU-EP49-SHORT W5.2 shot helpers (Boss, 28 Nov 2026; EDU-EP49-BOARD-R2). Shared by the easy and hard batches: the shot table, the plate
// id, the shot-local frame clock, easing and the orbit camera. One shot, one file under ./shots; the plates are listed in
// ../shots/edu49.ts (append only: the registry, the single-shot videos and the QA entry ./shot-index.tsx all read that list).

/** [shot, start, end) in composition frames (30 fps), BOARD-R2 shot map; contiguous on [0, 1673). */
export const SHOTS49 = [
  ['B01-SH01', 0, 85], ['B01-SH02', 85, 126], ['B01-SH03', 126, 239], ['B02-SH01', 239, 326], ['B02-SH02', 326, 412], ['B02-SH03', 412, 539],
  ['B02-SH04', 539, 614], ['B03-SH01', 614, 702], ['B03-SH02', 702, 762], ['B03-SH03', 762, 842], ['B04-SH01', 842, 967],
  ['B04-SH02', 967, 1093], ['B04-SH03', 1093, 1230], ['B05-SH01', 1230, 1328], ['B05-SH02', 1328, 1432], ['B05-SH03', 1432, 1544],
  ['B05-SH04', 1544, 1673],
] as const;
export type Shot49 = (typeof SHOTS49)[number][0];
/** The label `เรื่องสมมุติ` is on from this composition frame to the end (B02-SH01 f0). */
export const STORY_FROM = 239;
export const rangeOf = (shot: Shot49): {start: number; end: number; n: number} => {
  const [, start, end] = SHOTS49.find(([id]) => id === shot)!;
  return {start, end, n: end - start};
};
export const plateId = (shot: Shot49) => `EDU49-${shot}`;
/** Shot-local frame from the plate clock, held on the shot's last frame. */
export const frameOf = (shot: Shot49, tl: number) => Math.max(0, Math.min(rangeOf(shot).n - 1, Math.round(tl * 30)));

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Linear 0..1 over local frames [a, b]. */
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 2;
export const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; };

/** Triangle bump: 1 at `peak`, 0 at `half` frames either side. */
export const bumpAt = (f: number, peak: number, half: number) => Math.max(0, 1 - Math.abs(f - peak) / half);

/** Orbit camera in the board's terms: azimuth degrees about `at` (+ = toward +x), radius m, eye m, focal px, horizon row, pitch degrees (+ = up). */
export const orbit = (at: V3, azDeg: number, r: number, eye: number, f: number, hy: number, pitchDeg = 0): YCam =>
  ({...orbitYCam(at, r, (azDeg * Math.PI) / 180, eye, f, hy), ...(pitchDeg ? {pitch: (pitchDeg * Math.PI) / 180} : {})});

/** One EP49 plate: still canvas camera (each shot projects with its own YCam), paint at shot-local frame `f`. */
export const shot49 = (shot: Shot49, paper: string, paint: (p: Painter, f: number) => void, extra: Partial<PaintedShot> = {}): PaintedShot => ({
  id: plateId(shot), serves: [shot], paper, camera: () => STILL_CAMERA,
  paint: (p, {tl}) => paint(p, frameOf(shot, tl)),
  ...extra,
});

// ---- hard batch helpers (Boss W5.2 hard, 28 Nov 2026)

/** Screen-right ground direction of an orbit camera (x, z). */
export const rightOf = (c: YCam): [number, number] => [Math.cos(c.yaw), Math.sin(c.yaw)];
/** Ground point `d` metres from `at` along the camera's screen right. */
export const alongRight = (c: YCam, at: V3, d: number): V3 => { const [rx, rz] = rightOf(c); return [at[0] + rx * d, 0, at[2] + rz * d]; };
/** Walk cycle phase for `metres` travelled by a person of height `h` (kit WALK_STEP 1.1 m per cycle for 1.7 m). */
export const walkPhase = (metres: number, h: number) => metres / (1.1 * (h / 1.7));
/** Run cycle phase (kit RUN_STEP 1.3 m per cycle for 1.7 m). */
export const runPhase = (metres: number, h: number) => metres / (1.3 * (h / 1.7));
/**
 * A kit motion (`layerMotion`) at a world point: the pose fields to hand to `paintFigureAt` as `fig` (arm targets in plate px from the
 * projected ground point). For in-place motions (gasp, startle, look-around): a travelling motion's offset is not applied here.
 */
export const motionFig = (c: YCam, def: CastDef, at: V3, motion: MotionId | Motion, t: number,
  o: {view?: 'front' | 'left' | 'right' | 'back'; pose?: AnyPoseId; expression?: ExpressionId} = {}): Partial<FigPose> => {
  const g = camPoint(c, at), unit = camUnit(c, at);
  if (!g) return {};
  const L = layerMotion({person: def, motion, t, g, unit, view: o.view ?? 'front', pose: o.pose, expression: o.expression});
  return L.pose;
};
