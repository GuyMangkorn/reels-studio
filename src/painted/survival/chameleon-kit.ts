import type {V3} from '../kit/space';
import {CHAM_FOOT_S, CHAM_VARIANTS, type ChamPose, type ChamVariant, type EyeAim, type LegId} from './beast-chameleon';

// Chameleon kit (KIT-P01, EDU-EP50 intake, 28 Nov 2026): the panther chameleon's poses, colour washes, branch walk and eye swing as the delivered episode
// used them, COPIED from src/painted/edu50/{poses,shots-hard}.ts (the episode files stay unchanged). The build, variants and palettes are the creature-kit
// module ./beast-chameleon.ts. Not in BEAST_KIT yet (no comp card: the build fails the kit joint check, see the README intake entry). Not copied: the
// episode's shot table, camera moves, placements on its branch (`placeAt`, `placeOnBr1`, `placeOnClimb`: tied to SET-BRANCH).

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; };

/** Pose presets (spread into a ChamPose; set the tail side per staging). */
export const CHAM_POSES = {
  rest: {skin: {from: 'rest'}, tail: 'coil', coil: 0.85, tailSide: -1},
  /** taller and thinner side-on, throat puffed, casque up, legs straightened, tail coil tight */
  display: {display: 1, stand: 0.6, tail: 'coil', coil: 0.97},
  /** chest up on straight front legs, throat half puffed, casque high */
  court: {display: 0.45, throat: 0.5, chest: 1, headPitch: 0.08, tail: 'coil', coil: 0.9},
  /** gave up: throat flat, casque down, body sagged onto the bark, tail loose */
  slump: {display: 0, throat: 0, slump: 1, headPitch: -0.1, tail: 'coil', coil: 0.35, squint: 0.35},
  /** flattened on the branch: belly on the bark, chin down, eyes half shut; blend from `slump` */
  flat: {flatten: 1, slump: 0.4, tail: 'coil', coil: 0.45, squint: 0.5},
} satisfies Record<string, ChamPose>;

/** Khiao with the `bark` hiding colour added (drab -> bark over a flatten); palette only. */
export const CHAM_BARK: ChamVariant = {...CHAM_VARIANTS.KHIAO, palettes: {...CHAM_VARIANTS.KHIAO.palettes,
  bark: {base: '#62503f', back: '#6a5644', belly: '#4e3e32', head: '#665240', bar: '#4a3a2e', stripe: '#705c48', lip: '#74604c', crest: '#6a5644', turret: '#62503f', iris: '#8a7040'}}};

/** Linear blend of the numeric pose fields (skin, eyes and tail mode come from `b` past halfway). */
export const chamBlend = (a: ChamPose, b: ChamPose, u: number): ChamPose => {
  const out: ChamPose = {...(u < 0.5 ? a : b)}, keys = ['display', 'flatten', 'slump', 'coil', 'jaw', 'squint', 'headPitch', 'throat', 'chest', 'stand', 'crouch'] as const;
  for (const k of keys) { const x = a[k] ?? 0, y = b[k] ?? 0; if (a[k] !== undefined || b[k] !== undefined) out[k] = lerp(x, y, clamp01(u)); }
  return out;
};

/** Colour wash travelling snout -> tail; t 0.30 = front on the shoulders, 0.40 = mid-flank. */
export const chamWash = (from: string, to: string, t: number): ChamPose['skin'] => ({from, to, t: clamp01(t), mode: 'front'});

/** An eye aim swung from a yaw/pitch aim toward a creature-local target (u 0..1), through points 0.3 m out, so the turret sweeps instead of flipping. */
export const chamSwingEye = (v: ChamVariant, side: 'L' | 'R', from: {yaw: number; pitch: number}, to: V3, u: number): EyeAim => {
  const k = v.L / 0.30, sd = side === 'L' ? 1 : -1, piv: V3 = [0.05 * k, 0.05 * k, sd * 0.006 * k];
  const d: V3 = [Math.sin(from.yaw) * Math.cos(from.pitch), Math.sin(from.pitch), sd * Math.cos(from.yaw) * Math.cos(from.pitch)], a: V3 = [piv[0] + d[0] * 0.3, piv[1] + d[1] * 0.3, piv[2] + d[2] * 0.3];
  const e = easeInOut(u); return {at: [lerp(a[0], to[0], e), lerp(a[1], to[1], e), lerp(a[2], to[2], e)]};
};

/** Branch walk: diagonal pairs (front R + hind L, then front L + hind R), front foot leading by 20 % of the step; a planted foot keeps its arc (AQ05).
 * `bounds` = n + 1 frame marks of the half-steps (n even), `half` = half-length first and last steps so the walk starts and ends in the rest stance.
 * D / n must stay within the leg's reach (about 0.08 m x L / 0.30). */
export type ChamWalk = {c0: number; D: number; bounds: number[]; half?: boolean};
const PAIR: Record<LegId, 0 | 1> = {FR: 0, HL: 0, FL: 1, HR: 1};
export const chamWalk = (v: ChamVariant, w: ChamWalk, f: number): {arc: number; feet: NonNullable<ChamPose['feet']>} => {
  const k = v.L / 0.30, n = w.bounds.length - 1, hf = !!w.half && n >= 4, st = w.D / (hf ? n - 1 : n);
  let h = 0; while (h < n - 1 && f >= w.bounds[h + 1]) h++;
  const fr = f <= w.bounds[0] ? 0 : f >= w.bounds[n] ? 1 : lin(f, w.bounds[h], w.bounds[h + 1]), done = f >= w.bounds[n];
  const arcAt = (j: number) => w.c0 + st * (!hf ? j : j <= 0 ? 0 : j >= n ? n - 1 : j - 0.5);
  const arc = done ? arcAt(n) : arcAt(h) + (arcAt(h + 1) - arcAt(h)) * easeInOut(fr) + 0.0035 * k * Math.sin(2 * Math.PI * fr);
  const feet: NonNullable<ChamPose['feet']> = {};
  (Object.keys(PAIR) as LegId[]).forEach((id) => {
    const q = PAIR[id], rest = CHAM_FOOT_S[id] * k;
    const land = (j: number) => (hf ? arcAt(j + 1) + rest + (j === n - 1 ? 0 : st / 2) : w.c0 + rest + (q === 0 ? -st / 2 : st / 2) + (Math.floor((j - q) / 2) + 1) * 2 * st);
    const start = hf ? w.c0 + rest : w.c0 + rest + (q === 0 ? -st / 2 : st / 2);
    const planted = (j: number) => { let last = -1; for (let x = q; x < j; x += 2) last = x; return last < 0 ? start : land(last); };
    const moving = !done && h % 2 === q, lead = id[0] === 'F' ? 0 : 0.2, ux = moving ? clamp01((fr - lead) / 0.8) : 0;
    const s = moving ? lerp(planted(h), land(h), easeInOut(ux)) + 0.005 * k * Math.sin(2 * Math.PI * ux) * (1 - ux) : planted(done ? n : h);
    feet[id] = {s: s - arc, lift: moving ? Math.pow(Math.sin(Math.PI * ux), 0.8) : 0};
  });
  return {arc, feet};
};
