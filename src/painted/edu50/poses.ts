import type {YCam} from '../kit/ycam';
import {orbitYCam} from '../kit/ycam';
import type {V3} from '../kit/space';
import type {BeastPlace} from '../survival/beast';
import {CHAM_FOOT_S, CHAM_VARIANTS, toLocal, type ChamPose, type ChamVariant, type EyeAim, type LegId} from '../survival/beast-chameleon';
import {BR, br2At, brTop} from './set';

// EDU-EP50-SHORT W5.2 shared poses, placements, clocks and walks (Boss hard batch, 28 Nov 2026; EDU-EP50-BOARD-R2). The interface the easy batch imports
// and never edits: the shot table and plate ids, easing, the brief's orbit camera with a lerp, placement by snout x (`placeAt`), eye helpers, the
// colour-wash clocks and the pose presets (rest, display, court, slump, flatten), plus the diagonal-pair branch walk and To's climb path.

export const SHOTS50 = [
  ['B01-SH01', 0, 74], ['B01-SH02', 74, 140], ['B01-SH03', 140, 246], ['B02-SH01', 246, 375], ['B02-SH02', 375, 474], ['B02-SH03', 474, 554],
  ['B02-SH04', 554, 677], ['B02-SH05', 677, 742], ['B02-SH06', 742, 813], ['B03-SH01', 813, 875], ['B03-SH02', 875, 936], ['B03-SH03', 936, 1018],
  ['B03-SH04', 1018, 1138], ['B03-SH05', 1138, 1268], ['B04-SH01', 1268, 1325], ['B04-SH02', 1325, 1385], ['B04-SH03', 1385, 1469], ['B04-SH04', 1469, 1602],
  ['B05-SH01', 1602, 1694], ['B05-SH02', 1694, 1864],
] as const;
export type Shot50 = (typeof SHOTS50)[number][0];
/** The hard batch (this module's owner) and the easy batch (`shots-easy.ts`, boss-apply), BOARD-R2 "Boss batches". */
export const HARD50: Shot50[] = ['B01-SH01', 'B01-SH03', 'B02-SH02', 'B02-SH05', 'B03-SH01', 'B03-SH02', 'B04-SH01', 'B04-SH02', 'B04-SH03', 'B04-SH04', 'B05-SH01'];
export const EASY50: Shot50[] = ['B01-SH02', 'B02-SH01', 'B02-SH03', 'B02-SH04', 'B02-SH06', 'B03-SH03', 'B03-SH04', 'B03-SH05', 'B05-SH02'];
export const rangeOf = (shot: Shot50) => { const [, start, end] = SHOTS50.find(([id]) => id === shot)!; return {start, end, n: end - start}; };
/** Registered plate id (`EDU50-B01-SH01`). */
export const plateId = (shot: Shot50) => `EDU50-${shot}`;
/** Shot-local frame from the plate clock, held on the last frame. */
export const frameOf = (shot: Shot50, tl: number) => Math.max(0, Math.min(rangeOf(shot).n - 1, Math.round(tl * 30)));

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 2;
/** Triangle bump 0..1..0 over [a, b]; `smooth` bump with a sine. */
export const bump = (f: number, a: number, b: number) => Math.sin(Math.PI * lin(f, a, b));

// ---- cameras (brief convention: yaw in degrees, camera = pivot + r(-sin yaw, 0, cos yaw), y = eye, positive pitch looks up)
const D = Math.PI / 180;
export const orbit = (pivot: V3, r: number, yawDeg: number, eye: number, f: number, pitchDeg = 0, hy = 760): YCam => ({...orbitYCam(pivot, r, -yawDeg * D, eye, f, hy), pitch: pitchDeg * D, near: 0.02});
export type Orbit = {pivot: V3; r: number; yaw: number; eye: number; f: number; pitch?: number; hy?: number};
/** The board's `a -> b` camera, eased in-out over the whole shot from local 0 (retention camera), `u` = local frame / (n - 1). */
export const orbitAt = (a: Orbit, b: Partial<Orbit>, u: number): YCam => {
  const e = easeInOut(u), B = {...a, ...b}, L = (x: number, y: number) => lerp(x, y, e);
  return orbit([L(a.pivot[0], B.pivot[0]), L(a.pivot[1], B.pivot[1]), L(a.pivot[2], B.pivot[2])], L(a.r, B.r), L(a.yaw, B.yaw), L(a.eye, B.eye), L(a.f, B.f), L(a.pitch ?? 0, B.pitch ?? 0), L(a.hy ?? 760, B.hy ?? 760));
};

// ---- placement on BR-1
export const {KHIAO, TO, FEMALE} = CHAM_VARIANTS;
/** Snout s of a variant (creature-local m). */
export const snoutS = (v: ChamVariant) => 0.0865 * (v.L / 0.30);
/** Placement by snout x on BR-1 (heading 0 faces +x, 1 faces -x). */
export const placeAt = (v: ChamVariant, snoutX: number, heading: 0 | 1, seed: number): BeastPlace => { const sn = snoutS(v), ax = heading === 0 ? snoutX - sn : snoutX + sn; return {at: [ax, 0], heading: heading * Math.PI, ground: brTop(ax), seed}; };
export const perchOf = (pl: BeastPlace, span?: [number, number]) => ({r: BR.r, slope: BR.slope, atX: pl.at[0], dir: (Math.cos(pl.heading) > 0 ? 1 : -1) as 1 | -1, span});
export const camLocal = (pl: BeastPlace, c: YCam) => toLocal(pl, [c.x, c.y, c.z]);
/** The eye on the camera-side flank looks at the lens, the other takes `far`. */
export const lensEye = (pl: BeastPlace, c: YCam, far: EyeAim): Pick<ChamPose, 'eyeL' | 'eyeR'> => (toLocal(pl, [c.x, c.y, c.z])[2] < 0 ? {eyeR: {at: camLocal(pl, c)}, eyeL: far} : {eyeL: {at: camLocal(pl, c)}, eyeR: far});
/** An eye aim swung from a yaw/pitch aim toward a creature-local target (u 0..1), through points 0.3 m out, so the turret sweeps instead of flipping. */
export const swingEye = (v: ChamVariant, side: 'L' | 'R', from: {yaw: number; pitch: number}, to: V3, u: number): EyeAim => {
  const k = v.L / 0.30, sd = side === 'L' ? 1 : -1, piv: V3 = [0.05 * k, 0.05 * k, sd * 0.006 * k];
  const d: V3 = [Math.sin(from.yaw) * Math.cos(from.pitch), Math.sin(from.pitch), sd * Math.cos(from.yaw) * Math.cos(from.pitch)], a: V3 = [piv[0] + d[0] * 0.3, piv[1] + d[1] * 0.3, piv[2] + d[2] * 0.3];
  const e = easeInOut(u); return {at: [lerp(a[0], to[0], e), lerp(a[1], to[1], e), lerp(a[2], to[2], e)]};
};

// ---- colour washes on the composition-locked shot clocks (fronts travel snout -> tail; t 0.30 = front on the shoulders (LF-BRANCH), 0.40 = mid-flank)
export const WASH = {shoulders: 0.30, midFlank: 0.40} as const;
export const wash = (from: string, to: string, t: number): ChamPose['skin'] => ({from, to, t: clamp01(t), mode: 'front'});

// ---- pose presets (spread into a ChamPose; tails per staging)
export const REST: ChamPose = {skin: {from: 'rest'}, tail: 'coil', coil: 0.85, tailSide: -1};
/** Full display (SP50-3): taller and thinner side-on, throat puffed, casque up, legs straightened, tail coil tight. */
export const DISPLAY: ChamPose = {display: 1, stand: 0.6, tail: 'coil', coil: 0.97};
/** Court pose (B04-SH02): chest up on straight front legs, throat half puffed, casque high. */
export const COURT: ChamPose = {display: 0.45, throat: 0.5, chest: 1, headPitch: 0.08, tail: 'coil', coil: 0.9};
/** Gave up (B04-SH04 end): throat flat, casque down, body sagged onto the bark, tail loose. */
export const SLUMP: ChamPose = {display: 0, throat: 0, slump: 1, headPitch: -0.1, tail: 'coil', coil: 0.35, squint: 0.35};
/** Flattened on the branch (B05): belly on the bark, chin down, eyes half shut; blend from SLUMP. */
export const FLAT: ChamPose = {flatten: 1, slump: 0.4, tail: 'coil', coil: 0.45, squint: 0.5};   // tail hangs loose beside the branch (a 'wrap' would pop mid-blend and needs the perch copy)
/** Linear blend of two numeric pose fields sets (skin, eyes and tail mode come from `b` past halfway). */
export const blendPose = (a: ChamPose, b: ChamPose, u: number): ChamPose => {
  const out: ChamPose = {...(u < 0.5 ? a : b)}, keys = ['display', 'flatten', 'slump', 'coil', 'jaw', 'squint', 'headPitch', 'throat', 'chest', 'stand', 'crouch'] as const;
  for (const k of keys) { const x = a[k] ?? 0, y = b[k] ?? 0; if (a[k] !== undefined || b[k] !== undefined) out[k] = lerp(x, y, clamp01(u)); }
  return out;
};

// ---- the branch walk: diagonal pairs (front R + hind L, then front L + hind R), the front foot of a pair leading its hind foot by 20 % of the step
// so three feet hold the bark most of the time; each swinging foot rocks forward and back once before it is placed (VD50-12). Positions are path arcs
// (metres along the walk direction); a planted foot keeps its arc while the body moves (AQ05), and a foot's local s = its arc - the body's arc.
// Per pair, each foot ranges over rest +- D/(2n) relative to the body, so D/n must stay within the leg's reach (about 0.08 m x L / 0.30).
// `half` (EDU-EP50 fix pass 2, M4): the first and last half-steps are half length (body st / 2, the swinging foot one st), so the walk starts and ends in
// the rest stance (st = D / (n - 1)); without it every half-step is full length (st = D / n) and the feet end split +- st / 2 about rest.
export type Walk = {c0: number; D: number; bounds: number[]; half?: boolean};
const PAIR: Record<LegId, 0 | 1> = {FR: 0, HL: 0, FL: 1, HR: 1};
/** Body arc and per-leg local wrist s / lift at local frame `f` of a walk whose half-steps run between `bounds` (n + 1 frame marks, n even). */
export const walkAt = (v: ChamVariant, w: Walk, f: number): {arc: number; feet: NonNullable<ChamPose['feet']>} => {
  const k = v.L / 0.30, n = w.bounds.length - 1, hf = !!w.half && n >= 4, st = w.D / (hf ? n - 1 : n);
  let h = 0; while (h < n - 1 && f >= w.bounds[h + 1]) h++;
  const fr = f <= w.bounds[0] ? 0 : f >= w.bounds[n] ? 1 : lin(f, w.bounds[h], w.bounds[h + 1]), done = f >= w.bounds[n];
  /** body arc at the start of half-step j (j = n: the end) */
  const arcAt = (j: number) => w.c0 + st * (!hf ? j : j <= 0 ? 0 : j >= n ? n - 1 : j - 0.5);
  const arc = done ? arcAt(n) : arcAt(h) + (arcAt(h + 1) - arcAt(h)) * easeInOut(fr) + 0.0035 * k * Math.sin(2 * Math.PI * fr);
  const feet: NonNullable<ChamPose['feet']> = {};
  (Object.keys(PAIR) as LegId[]).forEach((id) => {
    const q = PAIR[id], rest = CHAM_FOOT_S[id] * k;
    /** where this foot lands after its swing on half-step j (q, q + 2, ...); before its first swing it holds its start spot */
    const land = (j: number) => (hf ? arcAt(j + 1) + rest + (j === n - 1 ? 0 : st / 2) : w.c0 + rest + (q === 0 ? -st / 2 : st / 2) + (Math.floor((j - q) / 2) + 1) * 2 * st);
    const start = hf ? w.c0 + rest : w.c0 + rest + (q === 0 ? -st / 2 : st / 2);
    const planted = (j: number) => { let last = -1; for (let x = q; x < j; x += 2) last = x; return last < 0 ? start : land(last); };
    const moving = !done && h % 2 === q, lead = id[0] === 'F' ? 0 : 0.2, ux = moving ? clamp01((fr - lead) / 0.8) : 0;
    const s = moving ? lerp(planted(h), land(h), easeInOut(ux)) + 0.005 * k * Math.sin(2 * Math.PI * ux) * (1 - ux) : planted(done ? n : h);
    feet[id] = {s: s - arc, lift: moving ? Math.pow(Math.sin(Math.PI * ux), 0.8) : 0};
  });
  return {arc, feet};
};
/** World placement for a body arc on BR-1 (heading 0: arc = x; heading 1: arc = -x). */
export const placeOnBr1 = (arc: number, heading: 0 | 1, seed: number): BeastPlace => { const x = heading === 0 ? arc : -arc; return {at: [x, 0], heading: heading * Math.PI, ground: brTop(x), seed}; };
/** To's climb path (B02-SH02): arc c < 0 is |c| m down BR-2 from the junction (body pitched up the fork), c >= 0 is on BR-1 at x = 0.70 - c facing -x;
 * position, heading and pitch blend over the 0.12 m round the junction. `down` reverses the facing (walking down the fork, B05 continuity). */
export const placeOnClimb = (c: number, seed: number, down = false): BeastPlace => {
  const onB2 = (cc: number): {at: [number, number]; ground: number; heading: number; pitch: number} => {
    const {top, dir} = br2At(Math.max(0, -cc)), hd = Math.atan2(-dir[2], -dir[0]), pt = Math.asin(-dir[1]);
    return {at: [top[0], top[2]], ground: top[1], heading: down ? hd + Math.PI : hd, pitch: down ? -pt : pt};
  };
  const onB1 = (cc: number) => { const x = 0.70 - cc; return {at: [x, 0] as [number, number], ground: brTop(x), heading: down ? 0 : Math.PI, pitch: 0}; };
  const e = easeInOut(clamp01((c + 0.06) / 0.12)), A = onB2(c), B = onB1(Math.max(c, 0));
  let dh = B.heading - A.heading; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
  return {at: [lerp(A.at[0], B.at[0], e), lerp(A.at[1], B.at[1], e)], ground: lerp(A.ground, B.ground, e), heading: A.heading + dh * e, pitch: lerp(A.pitch, B.pitch, e), seed};
};
