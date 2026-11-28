// Copied from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026); the episode keeps src/painted/edu41/ unchanged and does not import this file.
// Face decals painted over a front rig head from its anchors, and the `deadpan-deflated` face state. The sucked cheek contour is `FaceState.suck` (head.ts).
import type {FigAnchors} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import type {FaceState} from './head';
import type {Painter, Pt} from './painter';

/** Wash with the opacity as a 0..1 fraction (the kit's `washAt` takes p5.brush's 0..255 fill alpha). */
const washFrac = (p: Painter, seed: number, color: string, opacity: number, pts: Pt[], bleed?: number, texture?: number) => washAt(p, seed, color, opacity * 255, pts, bleed, texture);

/** One irregular sweat drop (F-04): a rounded bottom and a soft point, tilted, with a highlight; not a diamond. */
const drop = (p: Painter, seed: number, at: Pt, r: number, tilt: number) => {
  const pts: Pt[] = Array.from({length: 14}, (_, i) => { const t = (i / 14) * Math.PI * 2, top = Math.max(0, -Math.sin(t)); const rr = r * (1 + 0.9 * top ** 3); return [at[0] + Math.cos(t) * r * (1 - 0.45 * top), at[1] + Math.sin(t) * rr]; });
  const rot = pts.map(([x, y]): Pt => { const dx = x - at[0], dy = y - at[1]; return [at[0] + dx * Math.cos(tilt) - dy * Math.sin(tilt), at[1] + dx * Math.sin(tilt) + dy * Math.cos(tilt)]; });
  hardFill(p, seed, '#d9eff7', rot);
  inkLine(p, seed + 1, rot, {weight: 1, color: '#7fa9bd'});
  hardFill(p, seed + 2, '#ffffff', ell(at[0] - r * 0.3, at[1] - r * 0.05, r * 0.28, r * 0.36, 8));
};
/** SP41-2 decals on a front head (fix r1 F-04, F-05; fix r2 STOP-R2-C1, F0-R2-C1). `cheeks-sucked`: the pinched contour, its shadow
 *  crescent and cheekbone highlight are the kit head's `faceState.suck` (one outline ear to chin, no rig mouth); here only the lips pushed
 *  forward into a round pucker ring round the straw with a crease tick at each corner. `sweat`: beads on the brow and the upper lip only. */
export const faceDecals = (p: Painter, a: FigAnchors, o: {cheeks?: boolean; sweat?: boolean; seed: number; mouthY?: number}) => {
  const hp = a.chin - a.headTop, cx = a.head[0], top = a.headTop;
  if (o.cheeks) {
    // Pucker ring round the straw and the corner creases.
    const my = o.mouthY ?? a.chin - hp * 0.25, rr = hp * 0.05;
    hardFill(p, o.seed + 32, '#c47a68', ell(cx, my, rr, rr * 0.9, 16));
    inkLine(p, o.seed + 33, ell(cx, my, rr, rr * 0.9, 16), {weight: 1.6, color: '#7a3e30'});
    hardFill(p, o.seed + 34, '#5a2a24', ell(cx, my, rr * 0.42, rr * 0.38, 12));
    washFrac(p, o.seed + 35, '#f0b2a0', 0.7, ell(cx - rr * 0.2, my - rr * 0.55, rr * 0.45, rr * 0.18, 10), 0.2, 0.2);
    for (const s of [-1, 1]) inkLine(p, o.seed + 36 + s, [[cx + s * rr * 1.25, my - rr * 0.2], [cx + s * rr * 1.5, my + rr * 0.15]], {closed: false, weight: 1.6, color: '#7a4a32'});
  }
  if (o.sweat) {
    const brow: [number, number, number, number][] = [[-0.17, 0.335, 0.026, -0.2], [-0.02, 0.31, 0.02, 0.1], [0.12, 0.345, 0.03, 0.25], [0.24, 0.37, 0.018, 0.35]];
    brow.forEach(([x, y, r, t], i) => drop(p, o.seed + 40 + i * 3, [cx + x * hp, top + y * hp], r * hp, t));
    drop(p, o.seed + 60, [cx - hp * 0.12, top + hp * 0.7], hp * 0.016, -0.15);
    drop(p, o.seed + 63, [cx + hp * 0.1, top + hp * 0.705], hp * 0.013, 0.2);
  }
};
/** SP41-2 `new: tongue-up-open` (YAI, B05-SH01): mouth open in a tall oval, the tongue tip curled up to the roof of the mouth (pink tongue
 *  against the dark cavity, its underside and the two veins showing), upper teeth line. Reads as "tongue to the palate", not stuck out.
 *  Paint over a front head whose mouth is 'flat' (the decal is the only mouth). */
export const tongueUp = (p: Painter, seed: number, a: FigAnchors, k = 1) => {
  const hp = a.chin - a.headTop, cx = a.head[0], my = a.chin - hp * 0.22, w = hp * 0.12 * k, h = hp * 0.11 * k;
  const mouth = ell(cx, my, w, h, 20);
  hardFill(p, seed, '#4a1c1c', mouth);
  hardFill(p, seed + 1, '#f6f0e6', [[cx - w * 0.8, my - h * 0.75], [cx + w * 0.8, my - h * 0.75], [cx + w * 0.7, my - h * 0.55], [cx - w * 0.7, my - h * 0.55]]);
  // The tongue: a curl from the floor of the mouth up to the roof behind the teeth, underside toward the viewer.
  const tongue: Pt[] = [[cx - w * 0.62, my + h * 0.7], [cx - w * 0.55, my - h * 0.05], [cx - w * 0.22, my - h * 0.58], [cx, my - h * 0.66], [cx + w * 0.22, my - h * 0.58], [cx + w * 0.55, my - h * 0.05], [cx + w * 0.62, my + h * 0.7]];
  hardFill(p, seed + 2, '#e07f86', tongue);
  for (const s of [-1, 1]) inkLine(p, seed + 3 + (s + 1) / 2, [[cx + s * w * 0.16, my + h * 0.6], [cx + s * w * 0.12, my - h * 0.2]], {closed: false, weight: Math.max(1, hp * 0.006), color: '#b0506a'});
  inkLine(p, seed + 5, [[cx, my + h * 0.65], [cx, my - h * 0.35]], {closed: false, weight: Math.max(1, hp * 0.005), color: '#c0606e'});
  inkLine(p, seed + 6, mouth, {weight: Math.max(1.2, hp * 0.008), color: '#5a2a24'});
};
/** VD41-11 jagged pain star: white with a red core, `d` px across, `k` 0..1 (scale and fade), 10 points. */
export const painStar = (p: Painter, seed: number, c: Pt, d: number, k: number) => {
  if (k <= 0) return;
  const r = (d / 2) * (0.6 + 0.4 * k), pts: Pt[] = Array.from({length: 20}, (_, i) => { const t = (i / 20) * Math.PI * 2 + 0.2, rr = i % 2 ? r * 0.45 : r * (0.85 + 0.15 * ((i * 7) % 3) / 2); return [c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]; });
  hardFill(p, seed, '#ffffff', pts); inkLine(p, seed + 1, pts, {weight: Math.max(1.5, d * 0.02), color: '#a8242a'});
  hardFill(p, seed + 2, '#e8243a', ell(c[0], c[1], r * 0.28, r * 0.28, 12));
};
export const DEADPAN: Partial<FaceState> = {brow: 'flat', eyes: 'half', squint: 1.3, look: [0.6, 0.1], mouth: 'flat', open: 0};
