import {ell, hardFill, inkLine} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, qx, qy, qz, sphereAt, wp} from '../kit/world';
import {box, CLIFF_PROFILE, cyl, DM, paintCliff} from './dm1';
import {paintFlake, type FlakeOut} from './flake';
import {LINEN, LINEN_SHADE} from './village-cast';

// EDU-EP35-SHORT group 2b sets (Film, W3.1 group 2b, 2026-11-22; EDU-EP35-BRIEF-R2 "R2 set plans"): SET-DM2 the embalming booth, SET-DM3 the back
// courtyard kitchen, SET-VK the Valley of the Kings at night, SET-MU the museum hall. Kit ycam world as SET-DM1 (metres, +x right, +y up, +z toward
// the camera at yaw 0; kit yaw is positive toward +x). Flat fills only (`hardFill`), no alpha; detail kept at its surface's value (UT12a) so the
// cast and the subject stay the brightest, most saturated mass. Each set's origin is in its function's comment.

const fill = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => {
  const q = wp(c, pts);
  if (q.length >= 3) hardFill(p, seed, col, q);
  return q;
};
const line = (p: Painter, c: YCam, seed: number, col: string, pts: V3[], w = 0.5, closed = false) => {
  const q = pts.map((v) => camPoint(c, v));
  if (q.every((x): x is Pt => !!x) && q.length >= 2) inkLine(p, seed, q as Pt[], {color: col, weight: w, still: true, curve: 0.1, closed});
};
/** A sky that fills the frame above the horizon row in bands (pitch-aware, as SET-DM1's backdrop). */
const skyBands = (p: Painter, c: YCam, seed: number, cols: string[], extra = 40) => {
  const hy = c.hy - (c.pitch ? Math.tan(c.pitch) * c.f : 0);
  const top = -10, h = Math.max(40, hy + extra - top);
  cols.forEach((col, i) => hardFill(p, seed + i, col, [[-10, top + (h * i) / cols.length], [1090, top + (h * i) / cols.length], [1090, top + (h * (i + 1)) / cols.length + 2], [-10, top + (h * (i + 1)) / cols.length + 2]]));
};

/* ------------------------------------------------------------------------------------------------------------------------------------------ */
/** SET-DM3 back courtyard kitchen (B05-SH03). Origin: the cooking pot on the hearth. Mud-brick walls 2.2 m at z -1.5 and x -2.0; tall covered
 *  beer jar (0.75 m) at (-0.6, 0, -0.3); pot (0.45 m) on a three-stone hearth at the origin; beehive bread oven (0.9 m) at (1.4, 0, -0.8); sieve
 *  basket and bread loaves on a mat at (-1.0, 0, 0.4). Morning sun from above-left; the hearth glow small and orange. */
export const DM3 = {wall: '#d2a874', wallShade: '#b88f5e', wallSun: '#e0bb86', ground: '#cfb68c', groundShade: '#b99f76', clay: '#b8724a', clayDark: '#8f5534',
  wort: '#7a4a22', wortLight: '#a8703a', fire: '#e8742a', fireHi: '#f7c04a', stone: '#9c8a74', bread: '#c98a46', breadHi: '#dca460'} as const;

export const paintDM3Back = (p: Painter, c: YCam, t: number) => {
  skyBands(p, c, 36001, [DM.skyTop, mixColor(DM.skyTop, DM.skyMid, 0.5), DM.skyMid, DM.skyLow]);
  // the natural peak far behind (a slice of SET-DM1's cliff, first sun), neighbouring roofs with palm-rib shades
  paintCliff(p, c, 36010, -150, CLIFF_PROFILE.filter(([x]) => x > -30 && x < 280), 0, 0.55, false, -100);
  box(p, c, 36020, -5, -1.0, 0, 3.4, -6, -3.2, {front: DM.white, side: DM.whiteShade, top: DM.ochre});
  box(p, c, 36026, 1.2, 4.5, 0, 3.0, -7, -4.2, {front: DM.ochre, side: DM.ochreShade, top: DM.ochre});
  for (let i = 0; i < 9; i++) line(p, c, 36032 + i, DM.palm, [[1.3 + i * 0.36, 3.02, -4.2], [1.36 + i * 0.36, 3.25, -4.6]], 0.45);
  // ground
  fill(p, c, 36040, DM3.ground, qy(0, -6, 6, -1.5, 6));
  // back wall z -1.5 (faces +z, sunlit from the upper left) with a doorway into the house (red-ochre frame) and a small niche
  fill(p, c, 36041, DM3.wallSun, qz(-1.5, -2.0, 3.6, 0, 2.2));
  fill(p, c, 36042, DM3.wall, qz(-1.499, -2.0, 3.6, 0, 0.35));
  for (let i = 0; i < 7; i++) line(p, c, 36043 + i, mixColor(DM3.wallSun, DM3.wallShade, 0.4), [[-2.0, 0.3 + i * 0.28, -1.498], [3.6, 0.3 + i * 0.28, -1.498]], 0.3);
  fill(p, c, 36052, DM.redOchre, qz(-1.497, 2.05, 2.95, 0, 1.9));
  fill(p, c, 36053, DM.doorDark, qz(-1.496, 2.15, 2.85, 0, 1.8));
  fill(p, c, 36054, DM.blue, qz(-1.497, 0.55, 0.85, 1.3, 1.62));
  // a ragged coping on the back wall
  fill(p, c, 36055, DM3.wallShade, Array.from({length: 24}, (_, i): V3 => [-2.0 + i * 0.245, 2.2 + 0.05 * hash(i * 3.3), -1.5]).concat([[3.6, 2.12, -1.5], [-2.0, 2.12, -1.5]]));
  // left wall x -2.0 (faces +x, in shade under the sun from the left) and its shadow strip on the ground
  fill(p, c, 36060, DM3.wallShade, qx(-2.0, 0, 2.2, -1.5, 4));
  for (let i = 0; i < 7; i++) line(p, c, 36061 + i, mixColor(DM3.wallShade, '#6a4a2a', 0.2), [[-1.999, 0.3 + i * 0.28, -1.5], [-1.999, 0.3 + i * 0.28, 4]], 0.3);
  fill(p, c, 36070, DM3.groundShade, [[-2.0, 0.002, -1.5], [-1.2, 0.002, -1.5], [-1.4, 0.002, 4], [-2.0, 0.002, 4]]);
  // scraps on the ground: chaff, a few chips, footprints
  for (let i = 0; i < 18; i++) {
    const x = -1.6 + hash(i * 2.1) * 4.2, z = -1.2 + hash(i * 3.7) * 4.6, r = 0.03 + hash(i) * 0.03;
    fill(p, c, 36075 + i, i % 3 ? DM3.groundShade : '#ddcba6', Array.from({length: 6}, (_, k): V3 => [x + r * Math.cos(k * 1.05 + i), 0.003, z + r * 0.6 * Math.sin(k * 1.05 + i)]));
  }
  // beehive bread oven (1.4, 0, -0.8), mouth facing +z, a thin smoke from its top
  // R2.4.1: a domed beehive (rounded crown, wide shoulder), not a straight-sided cone
  cyl(p, c, 36100, [1.4, 0, -0.8], 0.45, 0.9, DM3.wall, {profile: [[0, 1], [0.22, 1.08], [0.45, 1.06], [0.62, 0.94], [0.78, 0.72], [0.9, 0.46], [0.97, 0.26], [1, 0.16]]});
  cyl(p, c, 36101, [1.4, 0.9, -0.8], 0.17, 0.05, mixColor(DM3.wall, '#5a4632', 0.35), {rTop: 0.12, bulge: 0.9});
  fill(p, c, 36104, '#3a2418', Array.from({length: 10}, (_, i): V3 => [1.4 + 0.17 * Math.cos(Math.PI * i / 9), 0.04 + 0.3 * Math.sin(Math.PI * i / 9), -0.36]));
  fill(p, c, 36105, DM3.fire, Array.from({length: 8}, (_, i): V3 => [1.4 + 0.1 * Math.cos(Math.PI * i / 7), 0.05 + 0.08 * Math.sin(Math.PI * i / 7), -0.355]));
  [0, 1, 2].forEach((i) => { const s = sphereAt(c, [1.42 + i * 0.08 + 0.03 * Math.sin(t * 2 + i), 1.0 + i * 0.32, -0.82], 0.08 + i * 0.05); if (s) hardFill(p, 36108 + i, DM.smoke, ell(s.x, s.y, s.r, s.r * 0.8, 14)); });
  // the tall covered beer jar (-0.6, 0, -0.3) in a ring stand, clay lid
  cyl(p, c, 36120, [-0.6, 0, -0.3], 0.13, 0.12, DM3.clayDark);
  cyl(p, c, 36124, [-0.6, 0.08, -0.3], 0.2, 0.62, DM3.clay, {rTop: 0.1, bulge: 1.35});
  cyl(p, c, 36128, [-0.6, 0.7, -0.3], 0.13, 0.07, DM3.clayDark, {rTop: 0.06});
  // bread mat and sieve basket (-1.0, 0, 0.4), four loaves
  fill(p, c, 36140, DM.reed, qy(0.004, -1.45, -0.55, 0.15, 0.75));
  for (let i = 1; i < 9; i++) line(p, c, 36141 + i, DM.reedLine, [[-1.45 + i * 0.1, 0.005, 0.15], [-1.45 + i * 0.1, 0.005, 0.75]], 0.25);
  cyl(p, c, 36152, [-0.75, 0.005, 0.32], 0.17, 0.1, '#c49a5a', {rTop: 0.2});
  ([[-1.25, 0.3], [-1.05, 0.55], [-1.25, 0.6], [-0.95, 0.3]] as Pt[]).forEach(([x, z], i) => {
    const s = sphereAt(c, [x, 0.04, z], 0.09);
    if (!s) return;
    hardFill(p, 36160 + i * 2, DM3.bread, ell(s.x, s.y, s.r * 1.05, s.r * 0.62, 16));
    hardFill(p, 36161 + i * 2, DM3.breadHi, ell(s.x - s.r * 0.25, s.y - s.r * 0.2, s.r * 0.5, s.r * 0.25, 12));
  });
};

/** The hearth, the pot (lid off, leaning on the stones) and the wort with its bubbles: `boil` 0..1 (0 = still, 1 = full boil). Returns the
 *  pot's rim box in picture px (the bubbles' zone). */
export const paintPot = (p: Painter, c: YCam, t: number, boil: number, options?: {ownLid: boolean; bubbles: boolean}): [number, number, number, number] | null => {
  // three hearth stones and the small fire under the pot
  ([[-0.22, 0.1], [0.22, 0.12], [0, -0.22]] as Pt[]).forEach(([x, z], i) => cyl(p, c, 36200 + i * 4, [x, 0, z], 0.09, 0.14, DM3.stone, {rTop: 0.06}));
  [0, 1, 2, 3].forEach((i) => {
    const x = -0.12 + i * 0.08, h = 0.12 + 0.05 * Math.sin(t * 9 + i * 2);
    fill(p, c, 36220 + i, i % 2 ? DM3.fireHi : DM3.fire, [[x - 0.05, 0.02, 0.18], [x + 0.05, 0.02, 0.18], [x + 0.01, 0.02 + h, 0.16]]);
  });
  // pot: round-bellied clay, mouth 0.15 m radius at 0.45 m
  cyl(p, c, 36230, [0, 0.1, 0], 0.17, 0.35, DM3.clay, {rTop: 0.15, bulge: 1.45});
  const rim = flatCircle(c, [0, 0.45, 0], 0.155);
  if (rim.length < 3) return null;
  hardFill(p, 36235, DM3.clayDark, rim);
  const wort = flatCircle(c, [0, 0.44, 0], 0.13);
  hardFill(p, 36236, DM3.wort, wort);
  inkLine(p, 36237, [...rim, rim[0]], {color: '#4a2a18', weight: 0.5, still: true, curve: 0.2});
  // the lid leaning on the front stone
  const lid = camPoint(c, [0.3, 0.12, 0.28]), lu = camUnit(c, [0.3, 0.12, 0.28]);
  if (lid && !options?.ownLid) { hardFill(p, 36238, DM3.clayDark, ell(lid[0], lid[1], 0.14 * lu, 0.1 * lu, 16, -0.4)); hardFill(p, 36239, DM3.clay, ell(lid[0] - 0.01 * lu, lid[1] - 0.01 * lu, 0.12 * lu, 0.08 * lu, 16, -0.4)); }
  // bubbles (cartoon round blorps: rising domes on the wort, some popped as rings), above the rim
  const xs = rim.map((q) => q[0]), ys = rim.map((q) => q[1]);
  const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by = Math.min(...ys);
  const u = camUnit(c, [0, 0.45, 0]);
  const n = options?.bubbles === false ? 0 : Math.round(4 + 6 * boil);
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.3 + hash(i * 7.1)) % 1, x = bx0 + (bx1 - bx0) * (0.18 + 0.64 * hash(i * 3.3));
    const r = (0.035 + 0.035 * hash(i * 1.9)) * u * (0.7 + 0.5 * ph), y = by + (ys.reduce((a, b) => a + b, 0) / ys.length - by) * 0.5 - ph * 0.16 * u * boil;
    if (ph > 0.82) { inkLine(p, 36250 + i, ell(x, y, r * 1.2, r * 0.9, 12), {color: DM3.wortLight, weight: 0.6, still: true, closed: true}); continue; }
    hardFill(p, 36250 + i, '#c88a4a', ell(x, y, r, r * 0.9, 14));
    inkLine(p, 36290 + i, ell(x, y, r, r * 0.9, 14), {color: '#5a3418', weight: 0.4, still: true, closed: true});
    hardFill(p, 36270 + i, '#f0cf96', ell(x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.24, 8));
  }
  return [bx0, by - 0.2 * u, bx1, Math.max(...ys)];
};

/* ------------------------------------------------------------------------------------------------------------------------------------------ */
/** SET-DM2 embalming booth (B05-SH02). Origin: the centre of the bier on the floor. Reed-mat walls at z -1.2 and x -1.6, open toward +x/+z with
 *  a bright doorway; lion-legged wooden bier 1.9 x 0.6 m, top 0.6 m, head end at -x; the fully wrapped figure (plain linen, no face, no limbs,
 *  1.7 m) on it; a stool with stacked linen rolls at (1.3, 0, 0.4); linen hanging on the back wall. Soft warm daylight from the doorway. */
export const DM2 = {reed: '#c8ab78', reedShade: '#a88d5e', reedLine: '#9a7d4e', floor: '#cdb791', floorShade: '#b8a07a', wood: '#7a5030', woodDark: '#5a3a22', light: '#efdcb4'} as const;

export const paintDM2Back = (p: Painter, c: YCam) => {
  // beyond the open side: the bright village edge (sunlit sand, a wall, the cliff foot), seen through the doorway
  skyBands(p, c, 36301, [DM.skyMid, DM.skyLow, DM.skyLow], 200);
  paintCliff(p, c, 36305, -90, [[-60, 30], [-40, 34], [-40, 44], [-22, 46], [-20, 38], [-6, 40], [0, 52], [14, 50], [16, 42], [30, 44], [34, 56], [50, 54], [52, 40], [70, 38], [80, 30]], 0, 0.3);
  fill(p, c, 36306, DM.groundLight, qy(0, -20, 20, -20, 12));
  fill(p, c, 36307, DM.white, qz(-6, 1.5, 9, 0, 2.4));
  // booth floor
  fill(p, c, 36310, DM2.floor, qy(0.001, -1.6, 3.2, -1.2, 3.0));
  fill(p, c, 36311, DM2.floorShade, qy(0.002, -1.6, 2.0, -1.2, -0.4));
  // back wall (z -1.2) and side wall (x -1.6): reed mats on poles, vertical reeds, two lashing bands
  fill(p, c, 36320, DM2.reed, qz(-1.2, -1.6, 2.6, 0, 2.3));
  fill(p, c, 36321, DM2.reedShade, qx(-1.6, 0, 2.3, -1.2, 2.2));
  for (let i = 0; i < 28; i++) line(p, c, 36330 + i, DM2.reedLine, [[-1.6 + i * 0.15, 0.02, -1.199], [-1.6 + i * 0.15, 2.28, -1.199]], 0.25);
  for (let i = 0; i < 18; i++) line(p, c, 36360 + i, mixColor(DM2.reedLine, '#5a4428', 0.3), [[-1.599, 0.02, -1.2 + i * 0.19], [-1.599, 2.28, -1.2 + i * 0.19]], 0.25);
  [0.6, 1.7].forEach((y, i) => { line(p, c, 36380 + i, '#7a5a34', [[-1.6, y, -1.198], [2.6, y, -1.198]], 0.6); line(p, c, 36382 + i, '#6a4a2a', [[-1.598, y, -1.2], [-1.598, y, 2.2]], 0.6); });
  [[-1.6, -1.2], [2.6, -1.2], [-1.6, 2.2]].forEach(([x, z], i) => cyl(p, c, 36385 + i * 4, [x, 0, z], 0.05, 2.35, DM2.wood));
  // roof edge: a palm-rib beam across the front at 2.35 m
  box(p, c, 36400, -1.65, 2.65, 2.3, 2.4, 2.15, 2.25, {front: DM2.wood, side: DM2.woodDark});
  // linen hanging on the back wall: three plain strips on a peg rail
  box(p, c, 36405, -0.9, 1.2, 2.2, 2.25, -1.19, -1.14, {front: DM2.wood, side: DM2.woodDark});
  [[-0.75, -0.35, 1.45], [-0.2, 0.25, 1.35], [0.45, 0.95, 1.52]].forEach(([x0, x1, y0], i) => {
    fill(p, c, 36410 + i * 2, LINEN, qz(-1.13, x0, x1, y0, 2.2));
    fill(p, c, 36411 + i * 2, LINEN_SHADE, qz(-1.128, x0 + (x1 - x0) * 0.7, x1, y0, 2.2));
  });
  // soft daylight pool on the floor from the open side
  fill(p, c, 36420, DM2.light, [[0.6, 0.003, 0.9], [3.0, 0.003, 0.7], [3.2, 0.003, 3.0], [0.4, 0.003, 3.0]]);
};

/** The lion-legged bier with the fully wrapped figure on it (plain linen: no face, no limbs, no body detail; VD35-13 R2). */
export const paintBier = (p: Painter, c: YCam) => {
  const top = 0.6, legs: V3[] = [[-0.85, 0, -0.24], [0.85, 0, -0.24], [-0.85, 0, 0.24], [0.85, 0, 0.24]];
  // legs: a lion leg (thigh curve, slim shin, paw) per corner, back legs first
  legs.sort((a, b) => a[2] - b[2]).forEach(([x, , z], i) => {
    const dir = x < 0 ? -1 : 1;
    fill(p, c, 36500 + i * 3, DM2.wood, [[x - 0.05 * dir, top - 0.04, z], [x + 0.06 * dir, top - 0.04, z], [x + 0.03 * dir, 0.32, z], [x + 0.025 * dir, 0.1, z], [x + 0.06 * dir, 0.04, z], [x + 0.07 * dir, 0, z], [x - 0.05 * dir, 0, z], [x - 0.03 * dir, 0.1, z], [x - 0.04 * dir, 0.32, z]]);
    line(p, c, 36501 + i * 3, DM2.woodDark, [[x - 0.03 * dir, 0.02, z + 0.01], [x + 0.05 * dir, 0.02, z + 0.01]], 0.35);
  });
  // frame and mattress of woven cord
  box(p, c, 36520, -0.95, 0.95, top - 0.06, top, -0.3, 0.3, {front: DM2.wood, side: DM2.woodDark, top: '#c9a86e'});
  // the lion head at the head end (-x): a simple carved head, mane ruff and ears, facing -x
  const hp = camPoint(c, [-1.02, top + 0.08, 0.3]), hu = camUnit(c, [-1.02, top + 0.08, 0.3]);
  if (hp) {
    hardFill(p, 36530, DM2.woodDark, ell(hp[0], hp[1], 0.09 * hu, 0.1 * hu, 14));
    hardFill(p, 36531, DM2.wood, ell(hp[0] - 0.03 * hu, hp[1] + 0.01 * hu, 0.07 * hu, 0.06 * hu, 12));
    hardFill(p, 36532, DM2.woodDark, ell(hp[0] - 0.02 * hu, hp[1] - 0.02 * hu, 0.01 * hu, 0.01 * hu, 6));
  }
  // the wrapped figure: one smooth long shape of plain linen on the bier, head end rounded at -x, slightly wider at the shoulders, tapering to the
  // feet; only a soft shade along its underside and three faint wrap lines (no face, limbs or body detail).
  const prof: [number, number][] = [[-0.86, 0.0], [-0.84, 0.07], [-0.78, 0.11], [-0.7, 0.12], [-0.62, 0.11], [-0.55, 0.15], [-0.3, 0.16], [0.0, 0.15], [0.3, 0.13], [0.55, 0.11], [0.75, 0.1], [0.84, 0.08], [0.86, 0.0]];
  const zc = 0.0, y0 = top + 0.005;
  const upper = prof.map(([x, h]): V3 => [x, y0 + h, zc + 0.04]);
  const lower = prof.slice().reverse().map(([x]): V3 => [x, y0, zc + 0.24]);
  fill(p, c, 36540, LINEN_SHADE, [...upper.map(([x, y]): V3 => [x, y - 0.03, zc + 0.2]), ...lower]);
  const q = fill(p, c, 36541, LINEN, [...upper, ...prof.slice().reverse().map(([x, h]): V3 => [x, y0 + h * 0.35, zc + 0.22])]);
  if (q.length >= 3) inkLine(p, 36542, [...q, q[0]], {color: mixColor(LINEN, '#3a2a1c', 0.45), weight: 0.45, still: true, curve: 0.2});
  [-0.2, 0.15, 0.5].forEach((x, i) => line(p, c, 36545 + i, LINEN_SHADE, [[x, y0 + 0.04, zc + 0.22], [x - 0.04, y0 + 0.14, zc + 0.06]], 0.35));
};

/** The stool with stacked linen rolls, moved from the plan's (1.3, 0, 0.4) to (1.55, 0, -0.35) so W7's roll does not merge with its rolls (Film, look frame). */
export const paintStool = (p: Painter, c: YCam, dx = 0.25, dz = -0.75) => {
  const T = (v: V3): V3 => [v[0] + dx, v[1], v[2] + dz];
  box(p, c, 36560, 1.12 + dx, 1.48 + dx, 0.38, 0.42, 0.22 + dz, 0.58 + dz, {front: DM2.wood, side: DM2.woodDark, top: '#a07448'});
  [[1.15, 0.25], [1.45, 0.25], [1.15, 0.55], [1.45, 0.55]].forEach(([x, z], i) => fill(p, c, 36565 + i, DM2.woodDark, [T([x - 0.015, 0, z]), T([x + 0.015, 0, z]), T([x + 0.015, 0.38, z]), T([x - 0.015, 0.38, z])]));
  [[1.22, 0.42, 0.34], [1.38, 0.42, 0.46], [1.3, 0.5, 0.4]].forEach(([x, y, z], i) => {
    const s = sphereAt(c, T([x, y + 0.05, z]), 0.06);
    if (!s) return;
    hardFill(p, 36570 + i * 2, LINEN, ell(s.x, s.y, s.r * 1.6, s.r, 14));
    inkLine(p, 36571 + i * 2, ell(s.x + s.r * 1.2, s.y, s.r * 0.45, s.r * 0.9, 10), {color: LINEN_SHADE, weight: 0.5, still: true, closed: true});
  });
};

/* ------------------------------------------------------------------------------------------------------------------------------------------ */
/** SET-VK the Valley of the Kings at night (B07-SH02). Origin: the valley floor centre. The cliff curves along z -14 (bowing back to z -17 at its
 *  ends) from x -6 to 24; five doorways in its base at x 1.5, 5.5, 9.5, 13.5, 17.5 (1.4 x 2.0 m, a sloping cut with steps), four blocked with
 *  stones, the one at 9.5 breached and dark; foreground boulders at z 2..4. Moon high left, cool light; sky deep blue with stars (UT03). Look
 *  deviation (recorded): the cliff top runs 5-11 m instead of about 25 m, so the starry sky reads above it at this lens and eye height. */
export const VK = {sky: ['#16203c', '#1b2746', '#1e2a4a', '#24345a', '#2b3d66'], star: '#e8ecf6', moon: '#eef0e6', moonRing: '#33456f',
  cliff: '#46557a', cliffLit: '#5d6d93', cliffTop: '#6f7ea3', cliffDark: '#36446a', ridge: '#2c3a5e', floor: '#3d4b70', floorLit: '#56658c',
  door: '#151b2e', block: '#5c6c92', blockLine: '#2e3a5c', boulder: '#28324f', boulderLit: '#3b4870', cut: '#2a3456'} as const;
export const VK_DOORS = [1.5, 5.5, 9.5, 13.5, 17.5];
const vkZ = (x: number) => -14 - 0.012 * (x - 9.5) ** 2;
const vkTop = (x: number) => 7.5 + 2.4 * Math.sin(x * 0.21 + 0.5) + 1.1 * Math.sin(x * 0.63) + 0.7 * hash(Math.round(x * 2));

export const paintVKBack = (p: Painter, c: YCam) => {
  skyBands(p, c, 36601, [...VK.sky], 120);
  // stars (deterministic), a few brighter with a cross
  for (let i = 0; i < 70; i++) {
    const x = hash(i * 1.37) * 1080, y = hash(i * 2.11 + 4) * 900, r = 1.2 + hash(i * 3.3) * 1.8;
    hardFill(p, 36610 + i, VK.star, [[x - r, y], [x, y - r], [x + r, y], [x, y + r]]);
    if (i % 9 === 0) inkLine(p, 36690 + i, [[x - r * 3, y], [x + r * 3, y]], {color: VK.star, weight: 0.3, still: true});
  }
  // the moon high left with a soft opaque halo ring (no alpha)
  hardFill(p, 36700, VK.moonRing, ell(190, 300, 92, 92, 28));
  hardFill(p, 36701, mixColor(VK.moonRing, VK.moon, 0.25), ell(190, 300, 66, 66, 28));
  hardFill(p, 36702, VK.moon, ell(190, 300, 44, 44, 28));
  hardFill(p, 36703, mixColor(VK.moon, '#c9cfd8', 0.5), ell(178, 292, 9, 7, 10));
  hardFill(p, 36704, mixColor(VK.moon, '#c9cfd8', 0.5), ell(204, 312, 6, 5, 10));
  // far ridge (the valley's other side) behind the cliff
  const far: V3[] = [[-40, -1, -60], ...Array.from({length: 31}, (_, i): V3 => { const x = -40 + i * 3.6; return [x, 13 + 5 * Math.sin(x * 0.09) + 2 * hash(i), -60]; }), [72, -1, -60]];
  fill(p, c, 36710, VK.ridge, far);
  // the floor
  fill(p, c, 36715, VK.floor, qy(0, -40, 60, -40, 14));
  // the cliff: a ragged top along a curve; the moonlit upper band (moon from the left: the lit band thins to the right)
  const xs: number[] = [];
  for (let x = -6; x <= 24.01; x += 0.75) xs.push(x);
  const face: V3[] = [[-6, -0.5, vkZ(-6)], ...xs.map((x): V3 => [x, vkTop(x), vkZ(x)]), [24, -0.5, vkZ(24)]];
  fill(p, c, 36720, VK.cliff, face);
  fill(p, c, 36721, VK.cliffLit, [...xs.map((x): V3 => [x, vkTop(x), vkZ(x) + 0.05]), ...xs.slice().reverse().map((x): V3 => [x, vkTop(x) - 2.6 + 0.06 * x, vkZ(x) + 0.05])]);
  fill(p, c, 36722, VK.cliffTop, [...xs.map((x): V3 => [x, vkTop(x), vkZ(x) + 0.08]), ...xs.slice().reverse().map((x): V3 => [x, vkTop(x) - 0.6, vkZ(x) + 0.08])]);
  // strata and gullies
  for (let i = 0; i < 4; i++) line(p, c, 36730 + i, VK.cliffDark, xs.filter((x) => vkTop(x) > 3 + i * 2.2).map((x): V3 => [x, 2.6 + i * 2.1 + 0.25 * Math.sin(x * 0.5 + i), vkZ(x) + 0.1]), 0.35);
  [-1.2, 3.2, 11.1, 20.8].forEach((x, i) => fill(p, c, 36740 + i, mixColor(VK.cliff, VK.cliffDark, 0.6), [[x - 0.12, vkTop(x) - 0.4, vkZ(x) + 0.12], [x + 0.12, vkTop(x) - 0.3, vkZ(x) + 0.12], [x + 0.55 + 0.3 * i, 1.8 + i * 0.6, vkZ(x) + 0.12], [x + 0.25 + 0.3 * i, 1.6 + i * 0.6, vkZ(x) + 0.12]]));
  // scree slope at the foot of the cliff
  fill(p, c, 36750, mixColor(VK.floor, VK.cliff, 0.5), [...xs.map((x): V3 => [x, 0.9 + 0.3 * Math.sin(x * 1.3), vkZ(x) + 0.2]), ...xs.slice().reverse().map((x): V3 => [x, 0.01, vkZ(x) + 2.4])]);
};

/** One tomb doorway: a sloping cut with steps down into the scree, the doorway (blocked with stones, or breached and dark). Returns its centre. */
export const paintVKDoor = (p: Painter, c: YCam, i: number, x: number, breached: boolean, breakProgress = 1): Pt | null => {
  const z = vkZ(x) + 0.25, seed = 36800 + i * 40;
  // the cut: a dark trapezoid in the scree in front of the door, the steps as light lines
  fill(p, c, seed, VK.cut, [[x - 0.95, 0.9, z], [x + 0.95, 0.9, z], [x + 1.1, 0.01, z + 2.6], [x - 1.1, 0.01, z + 2.6]]);
  for (let k = 0; k < 5; k++) line(p, c, seed + 1 + k, VK.floorLit, [[x - 0.85, 0.75 - k * 0.16, z + 0.45 + k * 0.45], [x + 0.85, 0.75 - k * 0.16, z + 0.45 + k * 0.45]], 0.3);
  // lintel and jambs
  fill(p, c, seed + 8, VK.cliffLit, qz(z, x - 0.95, x + 0.95, 0.3, 2.55));
  fill(p, c, seed + 9, breached ? VK.door : VK.block, qz(z + 0.01, x - 0.7, x + 0.7, 0.3, 2.3));
  if (!breached) {
    // blocking stones: courses of rough blocks
    for (let r = 0; r < 5; r++) {
      const y = 0.3 + r * 0.4;
      line(p, c, seed + 10 + r, VK.blockLine, [[x - 0.7, y, z + 0.02], [x + 0.7, y, z + 0.02]], 0.35);
      for (let k = 0; k < 3; k++) { const bx = x - 0.7 + ((k + (r % 2) * 0.5) * 1.4) / 3; if (bx > x - 0.68 && bx < x + 0.68) line(p, c, seed + 16 + r * 3 + k, VK.blockLine, [[bx, y, z + 0.02], [bx, y + 0.4, z + 0.02]], 0.3); }
    }
  } else {
    // a few blocks pulled out and lying on the steps
    const blocks: Pt[] = [[x - 0.5, z + 0.8], [x + 0.35, z + 1.2], [x - 0.1, z + 1.7]];
    blocks.forEach(([bx, bz], k) => {
      const depth = z + 0.15 + (bz - z - 0.15) * breakProgress;
      const y = 0.5 - k * 0.15 + (1 - breakProgress) * (0.16 + k * 0.29);
      box(p, c, seed + 30 + k * 6, bx - 0.22, bx + 0.22, y, y + 0.28, depth - 0.15, depth + 0.15, {front: VK.block, side: VK.blockLine, top: VK.cliffLit});
    });
  }
  return camPoint(c, [x, 1.3, z]);
};

/** Foreground boulders (z 2..4), dark, with a moonlit top edge (from the left). */
/** Mid-ground of the wadi floor (z -10..0): a pale dry stream bed, scattered rocks with moonlit tops, so the floor is not empty (UT12). */
export const paintVKMid = (p: Painter, c: YCam) => {
  fill(p, c, 36900, VK.floorLit, [[-6, 0.002, -6], [30, 0.002, -7.5], [30, 0.002, -5.6], [-6, 0.002, -3.6]]);
  fill(p, c, 36901, mixColor(VK.floor, VK.floorLit, 0.5), [[-6, 0.003, -5.3], [30, 0.003, -7], [30, 0.003, -6.4], [-6, 0.003, -4.4]]);
  for (let i = 0; i < 22; i++) {
    const x = -2 + hash(i * 1.9) * 26, z = -10 + hash(i * 2.7) * 9.5, r = 0.15 + hash(i * 3.1) * 0.45;
    const pts: V3[] = Array.from({length: 8}, (_, k): V3 => { const a = Math.PI * (k / 7); return [x - Math.cos(a) * r, Math.sin(a) * r * 0.6, z]; });
    fill(p, c, 36905 + i * 2, VK.boulder, pts);
    fill(p, c, 36906 + i * 2, VK.boulderLit, pts.slice(0, 4).concat(pts.slice(0, 4).reverse().map(([a, b, cz]): V3 => [a + 0.05, b - 0.1 * r, cz])));
  }
};

export const paintVKForeground = (p: Painter, c: YCam) => {
  const rocks: [number, number, number, number][] = [[c.x - 3.0, 3.0, 1.6, 1.25], [c.x - 1.2, 2.2, 0.7, 0.5], [c.x + 2.6, 3.4, 1.8, 1.4], [c.x + 0.8, 2.0, 0.55, 0.38], [c.x - 0.2, 4.5, 0.6, 0.3], [c.x - 1.9, 6.0, 0.95, 0.62], [c.x + 1.6, 6.4, 1.15, 0.72]];
  rocks.forEach(([x, z, r, h], i) => {
    const pts: V3[] = Array.from({length: 12}, (_, k): V3 => { const a = Math.PI * (k / 11); return [x - Math.cos(a) * r * (0.9 + 0.2 * hash(i * 7 + k)), Math.sin(a) * h * (0.85 + 0.25 * hash(i * 3 + k)), z]; });
    fill(p, c, 36950 + i * 3, VK.boulder, [[x - r, -0.3, z], ...pts, [x + r, -0.3, z]]);
    fill(p, c, 36951 + i * 3, VK.boulderLit, pts.slice(1, 6).concat(pts.slice(1, 6).reverse().map(([a, b, cz]): V3 => [a + 0.04, b - 0.1 * h, cz])));
  });
};

/* ------------------------------------------------------------------------------------------------------------------------------------------ */
/** SET-MU museum hall (B07-SH03). Origin: the plinth centre on the floor. Dark plinth 0.6 x 0.6 x 1.0 m; glass case 0.6 x 0.6 x 0.5 m on it
 *  (y 1.0-1.5); the hero flake on a small stand inside, centre (0, 1.18, 0), real size 0.385 x 0.33 m; blue-grey walls at z -4 and x +-5, a
 *  polished dark floor; two far cases with indistinct shapes, no text; one warm downlight over the case, cool dim ambient. */
export const MU = {wall: '#3e4a5c', wallLow: '#36414f', wallLit: '#4a5462', floor: '#1d2129', floorHi: '#2a303a', plinth: '#2c323b', plinthSide: '#23282f',
  plinthTop: '#5a5048', glass: '#c9dbe6', pool: '#5a5650', warm: '#f2d7a6', caseFar: '#2e3846', caseFarLit: '#4a5566', stand: '#2a2420'} as const;

export const paintMUBack = (p: Painter, c: YCam) => {
  fill(p, c, 37001, MU.wall, qz(-4, -5, 5, 0, 4.5));
  fill(p, c, 37002, MU.wallLow, qz(-3.999, -5, 5, 0, 0.12));
  fill(p, c, 37003, mixColor(MU.wall, '#20262f', 0.15), qx(-5, 0, 4.5, -4, 4));
  fill(p, c, 37004, mixColor(MU.wall, '#20262f', 0.25), qx(5, 0, 4.5, -4, 4));
  // the downlight's warm pool on the back wall behind the case, a lighter flat oval (opaque)
  // (centred behind the case on the camera's line through the flake, so the flake sits in a soft halo)
  fill(p, c, 37005, mixColor(MU.wallLit, MU.warm, 0.1), Array.from({length: 18}, (_, i): V3 => [-1.33 + 1.0 * Math.cos(i / 18 * 6.283), 1.0 + 0.7 * Math.sin(i / 18 * 6.283), -3.99]));
  fill(p, c, 37006, MU.floor, qy(0, -5, 5, -4, 4));
  // floor sheen: the reflection of the back wall's glow and the far cases, flat strips
  fill(p, c, 37007, MU.floorHi, [[-0.6, 0.002, -3.9], [0.9, 0.002, -3.9], [0.6, 0.002, -0.6], [-0.4, 0.002, -0.6]]);
  // two far cases, indistinct (no text): dark plinths with a dim lit glass top and a vague shape inside
  ([[-3.0, -2.5], [3.2, -3.0]] as Pt[]).forEach(([x, z], i) => {
    box(p, c, 37010 + i * 12, x - 0.4, x + 0.4, 0, 0.95, z - 0.4, z + 0.4, {front: MU.caseFar, side: mixColor(MU.caseFar, '#101318', 0.3), top: MU.caseFarLit});
    box(p, c, 37016 + i * 12, x - 0.4, x + 0.4, 0.95, 1.4, z - 0.4, z + 0.4, {front: mixColor(MU.caseFarLit, MU.wall, 0.3), side: mixColor(MU.caseFarLit, MU.wall, 0.5), top: MU.caseFarLit});
    const s = sphereAt(c, [x, 1.13, z + 0.41], 0.14);
    if (s) hardFill(p, 37030 + i, mixColor(MU.caseFarLit, MU.warm, 0.2), ell(s.x, s.y, s.r, s.r * 0.75, 12));
  });
};

/** The plinth, its reflection and the downlight's pool on it, the glass case (two thin highlight lines), the stand and the hero flake.
 *  `settle` 0..1 lifts the light a step on "พิพิธภัณฑ์". Returns the flake's paint result. */
export const paintCase = (p: Painter, c: YCam, settle: number): FlakeOut | null => {
  // floor reflection of the plinth (a darker band under it on the polished floor)
  fill(p, c, 37040, mixColor(MU.floor, '#0e1014', 0.5), [[-0.32, 0.002, 0.3], [0.32, 0.002, 0.3], [0.38, 0.002, 1.1], [-0.38, 0.002, 1.1]]);
  box(p, c, 37045, -0.3, 0.3, 0, 1.0, -0.3, 0.3, {front: MU.plinth, side: MU.plinthSide, top: MU.plinthTop});
  // the case floor (warm-lit felt) and the back panel
  fill(p, c, 37052, mixColor('#3a3430', MU.warm, 0.12 + 0.06 * settle), qy(1.002, -0.3, 0.3, -0.3, 0.3));
  // stand: a small sloped block, the flake leaning on it, its contact shadow
  box(p, c, 37055, -0.08, 0.08, 1.0, 1.05, -0.06, 0.04, {front: MU.stand, side: '#1a1614', top: '#3a322c'});
  const shadow = flatCircle(c, [0.0, 1.004, 0.0], 0.1);
  if (shadow.length >= 3) hardFill(p, 37058, mixColor('#3a3430', '#141210', 0.3), shadow.map(([x, y]) => [x, y] as Pt));
  const ctr = camPoint(c, [0, 1.18, 0]);
  let out: FlakeOut | null = null;
  if (ctr) {
    const u = camUnit(c, [0, 1.18, 0]);
    out = paintFlake(p, {cx: ctr[0], cy: ctr[1], w: 0.385 * u, edge: true, id: 41});
  }
  // the glass: edges as two thin highlight lines and the top edge, nothing else (VD35-15 R2)
  line(p, c, 37060, MU.glass, [[-0.3, 1.5, 0.3], [0.3, 1.5, 0.3]], 0.95);
  line(p, c, 37061, MU.glass, [[0.3, 1.0, 0.3], [0.3, 1.5, 0.3]], 0.85);
  line(p, c, 37064, mixColor(MU.glass, MU.wall, 0.15), [[-0.3, 1.0, 0.3], [-0.3, 1.5, 0.3]], 0.85);
  line(p, c, 37066, mixColor(MU.glass, MU.wall, 0.2), [[-0.3, 1.0, 0.3], [0.3, 1.0, 0.3]], 0.7);
  // warm downlight edge on the plinth's top lip
  line(p, c, 37065, MU.warm, [[-0.3, 0.995, 0.3], [0.3, 0.995, 0.3], [0.3, 0.995, -0.3]], 0.4);
  line(p, c, 37062, mixColor(MU.glass, MU.wall, 0.4), [[-0.12, 1.46, 0.301], [0.05, 1.08, 0.301]], 0.35);
  line(p, c, 37063, mixColor(MU.glass, MU.wall, 0.5), [[-0.04, 1.47, 0.301], [0.11, 1.12, 0.301]], 0.25);
  return out;
};

/** SET-DM3 foreground (UT12a: darker, lower contrast): a big storage jar cropped at the lower left, a basket of grain at the lower right. */
export const paintDM3Fore = (p: Painter, c: YCam) => {
  const dk = (col: string) => mixColor(col, '#4a3020', 0.42);
  cyl(p, c, 36290, [0.55, 0, 1.45], 0.17, 0.48, dk(DM3.clay), {rTop: 0.09, bulge: 1.3});
  cyl(p, c, 36294, [1.75, 0, 1.15], 0.15, 0.22, dk('#c49a5a'), {rTop: 0.17});
  const g = flatCircle(c, [1.75, 0.22, 1.15], 0.15);
  if (g.length >= 3) hardFill(p, 36298, dk('#d9b870'), g);
};
/** SET-DM2 foreground (UT12a): a basket of linen rolls (bottom centre) and two jars (lower right), darker. */
export const paintDM2Fore = (p: Painter, c: YCam) => {
  const dk = (col: string) => mixColor(col, '#3a2a1c', 0.4);
  cyl(p, c, 36600, [1.3, 0, 1.7], 0.18, 0.24, dk('#c49a5a'), {rTop: 0.2});
  ([[1.23, 0.28, 1.66], [1.37, 0.28, 1.74], [1.3, 0.33, 1.7]] as V3[]).forEach((v, i) => { const s = sphereAt(c, v, 0.055); if (s) hardFill(p, 36604 + i, dk(LINEN), ell(s.x, s.y, s.r * 1.5, s.r, 14)); });
  cyl(p, c, 36610, [2.3, 0, 1.4], 0.13, 0.42, dk('#b8724a'), {rTop: 0.07, bulge: 1.25});
  cyl(p, c, 36614, [2.55, 0, 1.2], 0.1, 0.32, dk('#a8643e'), {rTop: 0.06, bulge: 1.2});
};
