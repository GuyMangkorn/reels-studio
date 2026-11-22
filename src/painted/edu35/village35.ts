import type {CastDef, FigPose} from '../kit/cast';
import {legScale} from '../kit/cast';
import {MOTIONS} from '../kit/motions';
import type {Pt} from '../kit/painter';
import {poseMix} from '../kit/poses';
import type {AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {camPoint, camUnit, mixYCam, type YCam} from '../kit/ycam';

// EDU-EP35-SHORT village motion helpers for the W5.2 plates (Boss, 2026-11-22): pose-to-pose blends from the kit pose library (`poseMix`), the
// kit `walk-out-to-left` motion laid along a world path, and piecewise camera keys. Every value is a pure function of the shot frame.

export const DEG = Math.PI / 180;

/** Body fields and arms of pose `a` blended into `b` by `u` for a figure at `at` seen by `c` (pass as `fig`; it overrides the base pose). */
export const poseBlend = (c: YCam, def: CastDef, at: V3, view: 'left' | 'right' | 'front', a: AnyPoseId, b: AnyPoseId, u: number): Partial<FigPose> => {
  const g = camPoint(c, at);
  if (!g) return {};
  const pm = poseMix(a, b, u, def, g, camUnit(c, at), view) as Partial<FigPose>;
  const {view: _v, ...rest} = pm as Partial<FigPose> & {view?: unknown};
  void _v;
  return rest;
};

/**
 * The kit `walk-out-to-left` motion (launch over 0.4 s, then 1.2 m/s x k) at motion time `t` s, played `rate` x, laid along the world
 * direction `dir` ([x, z], unit) from `from`: the ground point and the body fields (walk phase, stride) to draw it with.
 */
export const walkOutAlong = (def: CastDef, from: V3, dir: [number, number], t: number, rate = 1, distance = 4): {at: V3; walk: number; stride: number; dist: number} => {
  const fr = MOTIONS['walk-out-to-left'](Math.max(0, t) * rate, {view: 'left', k: def.height / 1.7, legK: legScale(def), seed: def.seed, distance});
  const d = -(fr.offset?.[0] ?? 0);
  return {at: [from[0] + dir[0] * d, from[1], from[2] + dir[1] * d], walk: fr.body?.walk ?? 0, stride: fr.body?.stride ?? 0, dist: d};
};

/** Camera through keys [frame, cam] (linear between keys, held outside). */
export const camKeys = (keys: [number, YCam][], f: number): YCam => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return mixYCam(keys[i - 1][1], keys[i][1], (f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys[keys.length - 1][1];
};
export const easeInOut = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
export const easeOut = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) ** 3);
export const clamp01 = (u: number) => Math.max(0, Math.min(1, u));
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const mixV3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const mix2 = (a: Pt, b: Pt, u: number): Pt => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
export const unit2 = (x: number, z: number): [number, number] => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
