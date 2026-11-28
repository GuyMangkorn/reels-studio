import {dot3, norm3} from './hand-place';
import {bodyFor, type Body, type MidHand} from './mid-hands';
import type {CastDef} from './cast';
import {add3, scale3, type V3} from './space';
import type {YCam} from './ycam';

// EDU-EP49-SHORT new actions filed at W8.4 (KIT-P01, 28 Nov 2026). Copies: the delivered episode keeps `edu49/hands49.tsx` and its shot
// files unchanged (parity: tests/edu49-kit.test.ts). Casting-line names: `point-ahead-quarter` (B02-SH02), `skid-stop` (B03-SH02),
// `part-bushes` (B05-SH02). Frames `f` are 30 fps frames of the episode shot's own clock. The two hand actions are close-shot 3D hands
// (`placeMidHand` / `midHands3D`, mid-hands.ts) in `turnedBody`; the figure paint and overlay helpers stay in `edu49/hands49.tsx`.

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 2;
const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; };

/** The kit body frame (`bodyFor`, front) turned `deg` about the vertical toward screen `side`, as the rig's `quarter` turns the painted body. */
export const turnedBody = (cam: YCam, def: CastDef, at: V3, deg: number, side: 'left' | 'right' = 'right'): Body => {
  const b = bodyFor(cam, def, at, 'front'), q = ((side === 'right' ? 1 : -1) * deg * Math.PI) / 180;
  const R = scale3(b.x, -1); // screen right on the ground
  return {...b, z: add3(scale3(b.z, Math.cos(q)), scale3(R, Math.sin(q))), x: add3(scale3(b.x, Math.cos(q)), scale3(b.z, Math.sin(q)))};
};

// ---- point-ahead-quarter: RIGHT (near) hand rises on a forward arc and points toward screen right; body turned about 55 deg right.

/** Resting RIGHT hand before the raise, and the far LEFT hand hanging just behind the back (hidden by the torso). */
export const POINT_HANG_R: MidHand = {gesture: 'relaxed', w: [0.05, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]};
export const POINT_HANG_L: MidHand = {gesture: 'relaxed', w: [-0.03, -0.5, -0.09], f: [0, -1, -0.06], b: [0.85, 0, -0.3]};
/** The point direction (screen right, a little up and away from the lens) in the turned body frame. */
export const pointAheadDir = (camYaw: number, body: Body): V3 => {
  const R: V3 = [Math.cos(camYaw), 0, Math.sin(camYaw)], away: V3 = [Math.sin(camYaw), 0, -Math.cos(camYaw)];
  const d = norm3([R[0] * 0.85 + away[0] * 0.2, 0.12, R[2] * 0.85 + away[2] * 0.2]);
  return [dot3(d, body.x), dot3(d, body.y), dot3(d, body.z)];
};
/** RIGHT hand at frame `f`; the raise runs over frames [from, to] (EP49: 27..35). `d` from `pointAheadDir`. */
export const pointAheadHand = (f: number, d: V3, from = 27, to = 35): MidHand => {
  if (f < from) return POINT_HANG_R;
  const u = easeInOut(lin(f, from, to)), arc = 0.14 * Math.sin(Math.PI * u);
  return {gesture: 'point',
    w: [lerp(0.05, d[0] * 0.42, u), lerp(-0.53, d[1] * 0.42 - 0.04, u), lerp(0.03, d[2] * 0.42, u) + arc],
    f: [lerp(0, d[0], u), lerp(-1, d[1], u), lerp(0.06, d[2], u)], b: [lerp(0.85, 0, u), u, lerp(0.5, 0, u)]};
};

// ---- skid-stop: slide to a stop with the knees bent and the torso back, then stand up (EP49 chains `gasp-recoil` from f10).

/** Metres still to slide at frame `f` of a `distance` m skid (stops at f12). Move the root back along the travel direction by this. */
export const skidStopBack = (f: number, distance = 0.5) => distance * (1 - easeOut(lin(f, 0, 12)));
/** Body at frame `f`, layered on a motion's `crouch` / `lean`. `slide`: screen sign of the travel (+1 right). Eases out over f10..18. */
export const skidStopBody = (f: number, slide: number, base: {crouch?: number; lean?: number} = {}) => {
  const brace = 1 - easeInOut(lin(f, 10, 18));
  return {crouch: Math.max(base.crouch ?? 0, 0.5 * brace), lean: (base.lean ?? 0) - slide * 0.2 * brace};
};

// ---- part-bushes: hang, both hands into the slit (f16..28), push outward (f28..50). Front three-quarter about 20 deg right, thigh-up.

export const PART_BUSHES_HANG: MidHand = {gesture: 'relaxed', w: [0.06, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]};
/** One hand at frame `f`. `claw`, palm about 45 deg to the lens, fingers up and over the leaf edge. Draw the leaf masses before the 3D
 *  hand overlay so the fingers lie over them. */
export const partBushesHand = (f: number, side: 'right' | 'left' = 'right'): MidHand => {
  if (f < 16) return PART_BUSHES_HANG;
  const bx = side === 'right' ? -0.55 : -0.25, bz = side === 'right' ? -0.8 : -0.97;
  const up = easeInOut(lin(f, 16, 28)), out = easeOut(lin(f, 28, 50));
  return {gesture: 'claw', w: [lerp(lerp(0.06, 0.1, up), 0.16, out), lerp(-0.53, -0.06, up) + 0.02 * out, lerp(0.03, 0.34, up) - 0.06 * out],
    f: [lerp(0, 0.3, up), lerp(-1, 0.92, up), lerp(0.06, 0.15, up)], b: [lerp(0.85, bx, up), 0, lerp(0.5, bz, up)]};
};
