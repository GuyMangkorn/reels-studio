import {ANIMALS, drawAnimal} from '../kit/animals';
import {hardFill, inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camSpace, camUnit, type YCam} from '../kit/ycam';
import {qx, qy, qz, wp} from '../kit/world';
import {makeFigure, PHARAOH, POSES, SCALE, type Face} from './cast';
import {drawFigure} from './cutout';
import {paintFlake, type FlakeOut} from './flake';
import type {Xf} from './style';
import {LINEN} from './village-cast';

// EDU-EP35-SHORT SET-DM1, the north gate of the Deir el-Medina workmen's village at early morning (Film, W3.1 group 2a, 2026-11-22;
// EDU-EP35-BRIEF-R2 "R2 set plans"). Kit ycam world: metres, +x right, +y up, +z toward the camera at yaw 0; origin = centre of the scribe's reed
// mat. Enclosure wall front z -2.0 (x -12..1.2 and 3.0..10, 2.6 m, 0.5 m thick, whitewash to 1.2 m, yellow-ochre plaster above), the north gate
// x 1.2..3.0 onto the main street (centre x 2.1, house fronts at x 1.1 and 3.1, roofs 3.0 m), the chapel front x 3.4..7.4 at z -1.9 (7 m, red-ochre
// top band, the mural king = the group 1 PHARAOH cut-out mapped onto the plane), the palm-rib awning over the mat (poles x -0.9/1.1, z -0.9/0.9,
// roof 2.1 m), the Theban cliff and its pyramid-shaped natural peak on a plane at z -150. Light: low sun from -x/+z at about 25 deg (warm
// #f4c27e), cool sky fill #9fb6cf; long shadows fall toward +x/-z. Painted with flat fills (`hardFill`, BrushCanvas flattens washes too);
// detail is kept at its surface's value (UT12a) so the cast stays the brightest, most saturated mass; the ground in the caption band is plain.

export const DM = {
  skyTop: '#a9c1d3', skyMid: '#cfdbe0', skyLow: '#efdcb8',
  cliffSun: '#efcf9f', cliffSunHi: '#f6dcb0', cliffShade: '#d6c0a4', cliffFar: '#ddc9ad', hill: '#d9bd94', hillShade: '#c8ab84',
  ground: '#d9c49b', groundDark: '#c9b088', groundLight: '#e4d2ad', path: '#d1b98f',
  white: '#ece5d5', whiteShade: '#d2c8b3', ochre: '#d4ad72', ochreShade: '#b98f5c', brick: '#c19a66', brickLine: '#b58e5c',
  redOchre: '#a8432a', yellowOchreBand: '#d9a441', blue: '#2f5f9e', doorDark: '#4c3a2c', wood: '#8a5a32', woodDark: '#6a4428',
  palm: '#9c7a46', palmLight: '#bf9a5c', reed: '#c9a35a', reedLine: '#a8813e',
  shadow: '#7a6448', smoke: '#e9e3d6',
} as const;
/** Screen box of the mural king's head from the last chapel paint (group 2b measures). */
export const MURAL: {last?: [number, number, number, number]} = {};
export const SUN = {az: [0.707, -0.707] as [number, number], elev: 25};

const fill = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => {
  const q = wp(c, pts);
  if (q.length >= 3) hardFill(p, seed, col, q);
};
const wash = (p: Painter, c: YCam, seed: number, col: string, op: number, pts: V3[]) => {
  const q = wp(c, pts);
  if (q.length >= 3) washAt(p, seed, col, op, q, 0.3, 0.2);
};
const line = (p: Painter, c: YCam, seed: number, col: string, pts: V3[], w = 0.5) => {
  const q = camPoly(c, pts);
  if (q.length >= 2 && pts.every((v) => camSpace(c, v).d > 0.4)) inkLine(p, seed, q, {color: col, weight: w, still: true, curve: 0.1});
};
const seen = (c: YCam, ctr: V3, n: V3) => (c.x - ctr[0]) * n[0] + (c.y - ctr[1]) * n[1] + (c.z - ctr[2]) * n[2] > 0;

type BoxCols = {front: string; side: string; top?: string; back?: string};
/** A box with back faces culled, far faces first. Normals: front +z, back -z, sides +-x. */
export const box = (p: Painter, c: YCam, seed: number, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, col: BoxCols) => {
  const faces: {pts: V3[]; ctr: V3; n: V3; col: string}[] = [
    {pts: qz(z1, x0, x1, y0, y1), ctr: [(x0 + x1) / 2, (y0 + y1) / 2, z1], n: [0, 0, 1], col: col.front},
    {pts: qz(z0, x0, x1, y0, y1), ctr: [(x0 + x1) / 2, (y0 + y1) / 2, z0], n: [0, 0, -1], col: col.back ?? col.side},
    {pts: qx(x0, y0, y1, z0, z1), ctr: [x0, (y0 + y1) / 2, (z0 + z1) / 2], n: [-1, 0, 0], col: col.front},
    {pts: qx(x1, y0, y1, z0, z1), ctr: [x1, (y0 + y1) / 2, (z0 + z1) / 2], n: [1, 0, 0], col: col.side},
    {pts: qy(y1, x0, x1, z0, z1), ctr: [(x0 + x1) / 2, y1, (z0 + z1) / 2], n: [0, 1, 0], col: col.top ?? col.side},
  ];
  faces.filter((f) => seen(c, f.ctr, f.n)).sort((a, b) => camSpace(c, b.ctr).d - camSpace(c, a.ctr).d).forEach((f, i) => fill(p, c, seed + i, f.col, f.pts));
};

/** The Theban cliff top as a polyline [x, y] at z -150 (vertical steps repeat x). Base ridge 46-76 m; the natural peak is stepped, asymmetric and
 *  jagged, not a triangle (VD35-13 R2, viewer check EDU-EP35-VIEWER-R1 finding 1). */
const PEAK: [number, number][] = [[20, 60], [28, 66], [28, 84], [44, 88], [46, 100], [58, 104], [58, 94], [70, 98], [74, 114], [86, 118], [90, 106], [98, 124], [108, 119], [112, 104], [126, 108], [130, 90], [146, 94], [148, 80], [164, 82], [168, 66], [190, 64], [200, 60]];
const baseTop = (x: number) => 58 + 12 * Math.sin(x * 0.045) + 6 * hash(x * 0.37);
export const CLIFF_PROFILE: [number, number][] = [
  ...Array.from({length: 28}, (_, i): [number, number] => { const x = -260 + i * 10; return [x, baseTop(x)]; }),
  ...PEAK,
  ...Array.from({length: 6}, (_, i): [number, number] => { const x = 210 + i * 10; return [x, baseTop(x)]; }),
];
/** A cliff face on the plane z from a top profile: shade body, sunlit upper face (down to `low` of the height), shaded faces right of every drop
 *  (sun from -x), crooked cracks, and strata on the DM1 cliff. `dx`/`ys` shift and scale the profile for the other sets. */
export const paintCliff = (p: Painter, c: YCam, seed: number, z: number, prof: [number, number][], low: number, litTo: number, strata = false, dx = 0, ys = 1) => {
  const top = prof.map(([x, y]): V3 => [x + dx, y * ys, z]);
  const x0 = top[0][0], x1 = top[top.length - 1][0];
  fill(p, c, seed, DM.cliffShade, [[x0, -2, z], ...top, [x1, -2, z]]);
  fill(p, c, seed + 1, DM.cliffSun, [...top.map(([x, y]): V3 => [x, y, z + 0.1]), ...top.slice().reverse().map(([x, y]): V3 => [x, Math.max(y * litTo, low), z + 0.1])]);
  top.forEach(([x, y], i) => {
    const q = top[i + 1];
    if (q && q[0] === x && q[1] < y) fill(p, c, seed + 10 + i, DM.cliffShade, [[x, y, z + 0.2], [x + 7, y - 2, z + 0.2], [x + 7, y * 0.55, z + 0.2], [x, y * 0.55, z + 0.2]]);
  });
  const hi = Math.max(...top.map((v) => v[1]));
  for (let i = 0; i < 7; i++) {
    const px = x0 + (x1 - x0) * (0.12 + 0.76 * hash(seed + i * 7.3)), y0 = hi * (0.3 + 0.15 * hash(seed + i)), px2 = px + 4 * (hash(seed + i * 3) - 0.5);
    const ty = top.reduce((best, v) => (Math.abs(v[0] - px) < Math.abs(best[0] - px) ? v : best), top[0])[1];
    line(p, c, seed + 40 + i, mixColor(DM.cliffShade, DM.shadow, 0.35), [[px, ty - 3, z + 0.3], [px2, (ty + y0) / 2, z + 0.3], [px, y0, z + 0.3]], 0.4);
  }
  if (strata) for (let i = 0; i < 5; i++) {
    const y = 18 + i * 9;
    line(p, c, seed + 20 + i, mixColor(DM.cliffShade, DM.cliffSun, 0.3), top.filter((v) => v[1] > y + 4).map(([x]): V3 => [x, y + 2 * Math.sin(x * 0.07 + i), z + 0.3]), 0.35);
  }
};

/** Sky bands (screen space above the horizon row `hy`) and the Theban cliff with its pyramid peak at z -150, a nearer foothill ridge at z -60. */
const backdrop = (p: Painter, c: YCam) => {
  const hy = c.hy - (c.pitch ? Math.tan(c.pitch) * c.f : 0);
  const bands = [DM.skyTop, mixColor(DM.skyTop, DM.skyMid, 0.5), DM.skyMid, mixColor(DM.skyMid, DM.skyLow, 0.5), DM.skyLow];
  const top = -10, h = Math.max(40, hy + 40 - top);
  bands.forEach((col, i) => hardFill(p, 35001 + i, col, [[-10, top + (h * i) / 5], [1090, top + (h * i) / 5], [1090, top + (h * (i + 1)) / 5 + 2], [-10, top + (h * (i + 1)) / 5 + 2]]));
  // Cliff: x -260..260 at z -150, a ragged top 55-75 m with the stepped, cracked natural peak (el-Qurn, 124 m) at x 20..200 (VD35-13 R2: no pyramid).
  paintCliff(p, c, 35010, -150, CLIFF_PROFILE, 0, 0.55, true);
  // Foothill ridge at z -60: a low ochre band 8-16 m.
  const ridge: V3[] = [[-120, -1, -60], ...Array.from({length: 25}, (_, i): V3 => { const x = -120 + i * 10; return [x, 9 + 6 * Math.sin(x * 0.06) + 3 * hash(x + 4), -60]; }), [120, -1, -60]];
  fill(p, c, 35030, DM.hill, ridge);
  fill(p, c, 35031, DM.hillShade, ridge.map(([x, y]): V3 => [x, Math.min(y, 3.5), -59.9]));
};

/** Packed sandy earth, wear and the path through the gate, footprints, discarded limestone flakes (grey-white, 3-8 cm), low in contrast. */
const ground = (p: Painter, c: YCam) => {
  fill(p, c, 35040, DM.ground, qy(0, -40, 40, -40, 14));
  fill(p, c, 35041, DM.groundDark, qy(0.001, 1.1, 3.1, -26, -2));
  wash(p, c, 35042, DM.path, 80, [[0.6, 0.002, 1.5], [3.4, 0.002, 1.5], [3.0, 0.002, -2.0], [1.3, 0.002, -2.0]]);
  [[-6, -0.8, 2.6, 1.1], [-2.5, 1.6, 2.4, 1.3], [3.2, 0.6, 1.8, 1.0], [-9, 1.2, 2.2, 1.0], [6, 2.4, 2.5, 1.2]].forEach(([x, z, w, d], i) =>
    wash(p, c, 35044 + i, i % 2 ? DM.groundLight : DM.groundDark, 60, qy(0.0015, x - w / 2, x + w / 2, z - d / 2, z + d / 2)));
  // footprints along the crew line and the path
  for (let i = 0; i < 26; i++) {
    const x = -8 + i * 0.42 + hash(i * 3.1) * 0.2, z = 0.75 + (i % 2) * 0.14 + hash(i) * 0.1;
    fill(p, c, 35060 + i, DM.groundDark, Array.from({length: 7}, (_, k): V3 => [x + 0.06 * Math.cos(k / 7 * 6.283), 0.002, z + 0.035 * Math.sin(k / 7 * 6.283)]));
  }
  // limestone flakes: small irregular pale chips scattered, more toward the wall
  for (let i = 0; i < 70; i++) {
    const x = -11 + hash(i * 1.7 + 3) * 19, z = -1.9 + Math.pow(hash(i * 2.3 + 5), 1.6) * 3.3, r = 0.03 + hash(i * 0.9) * 0.05;
    if (Math.abs(x) < 0.8 && Math.abs(z) < 0.6) continue; // not on the mat
    const col = hash(i * 4.1) > 0.5 ? '#e6dcc4' : '#d8cdb3';
    fill(p, c, 35100 + i, col, Array.from({length: 5}, (_, k): V3 => [x + r * Math.cos(k * 1.257 + i) * (0.7 + 0.3 * hash(i + k)), 0.003, z + r * 0.7 * Math.sin(k * 1.257 + i)]));
  }
};

/** Long morning shadow of a standing thing (height `h`, foot `at`, half-width `w`), cast toward +x/-z (sun elevation 25 deg). */
export const longShadow = (p: Painter, c: YCam, seed: number, at: V3, h: number, w = 0.18, op = 55) => {
  const L = h / Math.tan((SUN.elev * Math.PI) / 180), [dx, dz] = SUN.az, nx = -dz, nz = dx;
  wash(p, c, seed, DM.shadow, op, [[at[0] + nx * w, 0.004, at[2] + nz * w], [at[0] + dx * L + nx * w * 0.6, 0.004, at[2] + dz * L + nz * w * 0.6], [at[0] + dx * L - nx * w * 0.6, 0.004, at[2] + dz * L - nz * w * 0.6], [at[0] - nx * w, 0.004, at[2] - nz * w]]);
};

/** A vertical cylinder (hull of its rings), lit from -x. */
export const cyl = (p: Painter, c: YCam, seed: number, at: V3, r: number, h: number, col: string, o: {rTop?: number; bulge?: number; profile?: [number, number][]} = {}) => {
  const ring = (y: number, rr: number) => Array.from({length: 16}, (_, i): V3 => [at[0] + rr * Math.cos(i / 16 * 6.283), y, at[2] + rr * Math.sin(i / 16 * 6.283)]);
  const rings = o.profile ? o.profile.map(([f, k]) => ring(at[1] + h * f, r * k)) : [ring(at[1], r), ring(at[1] + h * 0.5, r * (o.bulge ?? 1)), ring(at[1] + h, o.rTop ?? r)];
  const pts = rings.flat().map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
  if (pts.length < 6) return;
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const L = Math.min(...xs), R = Math.max(...xs);
  const hullPts = hullOf(pts);
  hardFill(p, seed, col, hullPts);
  hardFill(p, seed + 1, mixColor(col, '#3a2a1c', 0.12), hullPts.map(([x, y]): Pt => [Math.max(x, L + (R - L) * 0.62), y]));
  inkLine(p, seed + 2, [...hullPts, hullPts[0]], {color: mixColor(col, '#2a1d14', 0.5), weight: 0.45, still: true, curve: 0.1});
  void ys;
};
const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of s.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

/** Houses behind the enclosure wall (left block x -12..1.1, right row x 3.1..10 along the street) with roof clutter, the street fronts at x 3.1. */
const village = (p: Painter, c: YCam) => {
  const cols = (k: number): BoxCols => ({front: mixColor('#f3ecdc', DM.ochre, 0.08 + 0.2 * hash(k)), side: mixColor(DM.whiteShade, DM.ochreShade, 0.35), top: DM.ochre});
  const houses: [number, number, number, number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const z1 = -2.5 - i * 4.5, z0 = z1 - 4.4;
    houses.push([-12 + hash(i) * 2, 1.1, z0, z1, 3.0 + hash(i * 3.3) * 0.6]);
    houses.push([3.1, 10, z0, z1, 3.0 + hash(i * 5.1) * 0.7]);
  }
  houses.sort((a, b) => camSpace(c, [(b[0] + b[1]) / 2, 1.5, (b[2] + b[3]) / 2]).d - camSpace(c, [(a[0] + a[1]) / 2, 1.5, (a[2] + a[3]) / 2]).d);
  houses.forEach(([x0, x1, z0, z1, h], i) => {
    box(p, c, 35200 + i * 10, x0, x1, 0, h, z0, z1, cols(i));
    // parapet lip and a palm-rib shade + a pot on some roofs
    fill(p, c, 35206 + i * 10, DM.ochreShade, qz(z1 + 0.005, x0, x1, h - 0.12, h));
    if (x0 > 2) {
      // street front at x 3.1 (faces -x): a doorway with a red-ochre frame, a dark door, every third house a blue niche
      const zc = (z0 + z1) / 2;
      fill(p, c, 35209 + i * 10, DM.redOchre, qx(3.098, 0, 1.95, zc - 0.5, zc + 0.5));
      fill(p, c, 35300 + i, i % 3 === 1 ? '#7a5434' : DM.doorDark, qx(3.096, 0, 1.8, zc - 0.4, zc + 0.4));
      if (i % 3 === 0) fill(p, c, 35320 + i, DM.blue, qx(3.096, 1.3, 1.7, zc + 1.0, zc + 1.4));
    }
  });
  // linen drying on a cord across the street (z -9)
  line(p, c, 35340, '#6a5a44', [[1.1, 3.1, -9], [3.1, 3.2, -9]], 0.35);
  fill(p, c, 35341, LINEN, [[1.5, 3.12, -9], [2.6, 3.16, -9], [2.6, 2.45, -9], [1.5, 2.5, -9]]);
};

/** Bread smoke from the oven at the second doorway left (1.5, 1.0, -8): pale soft puffs drifting +x as they rise. */
const smoke = (p: Painter, c: YCam, t: number) => {
  for (let i = 0; i < 7; i++) {
    const k = i / 6, y = 3.2 + k * 4.5, x = 1.5 + k * k * 2.2 + 0.2 * Math.sin(t * 0.8 + i), r = 0.35 + k * 0.6;
    const q = wp(c, Array.from({length: 12}, (_, j): V3 => [x + r * Math.cos(j / 12 * 6.283), y + r * 0.8 * Math.sin(j / 12 * 6.283), -8]));
    if (q.length >= 3) washAt(p, 35350 + i, DM.smoke, 55 - k * 35, q, 0.4, 0.2);
  }
};

/** Enclosure wall in two runs with the gate gap; whitewash lower 1.2 m (ragged top), ochre plaster above, faint brick courses, stains. */
const wall = (p: Painter, c: YCam) => {
  const runs: [number, number][] = [[-12, 1.2], [3.0, 10]];
  runs.forEach(([x0, x1], r) => {
    box(p, c, 35400 + r * 10, x0, x1, 0, 2.6, -2.5, -2.0, {front: DM.ochre, side: DM.ochreShade, top: DM.ochre});
    // whitewash band with a ragged top edge
    const n = Math.max(2, Math.round((x1 - x0) / 0.5));
    const ww: V3[] = [[x0, 0, -1.995]];
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; ww.push([x, 1.12 + 0.12 * hash(i * 1.9 + r * 50), -1.995]); }
    ww.push([x1, 0, -1.995]);
    fill(p, c, 35420 + r, DM.white, ww);
    // brick courses above the whitewash (faint), every 0.18 m
    for (let k = 0; k < 7; k++) line(p, c, 35430 + r * 10 + k, mixColor(DM.ochre, DM.brickLine, 0.5), [[x0, 1.42 + k * 0.18, -1.993], [x1, 1.42 + k * 0.18, -1.993]], 0.25);
    // stains and a damp foot band
    wash(p, c, 35450 + r, DM.whiteShade, 70, qz(-1.992, x0, x1, 0, 0.22));
    for (let k = 0; k < 4; k++) { const sx = x0 + hash(k * 2.7 + r) * (x1 - x0 - 1); wash(p, c, 35455 + r * 5 + k, mixColor(DM.ochre, DM.ochreShade, 0.5), 60, qz(-1.991, sx, sx + 0.6 + hash(k) * 0.8, 1.5, 2.2)); }
    // jagged coping
    const cp: V3[] = [];
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; cp.push([x, 2.6 + 0.05 * hash(i * 3.3 + r), -1.99]); }
    line(p, c, 35470 + r, DM.ochreShade, cp, 0.4);
  });
  // (a storeroom door and a blue niche in this run were cut: from both vantages they sat beside a face, UT12a; red frames and blue niches stay on the street fronts)
  // gate jambs: the x 3.0 end face (normal -x) is lit, a timber lintel shadow line
  fill(p, c, 35480, mixColor(DM.white, DM.whiteShade, 0.3), qx(2.999, 0, 1.2, -2.5, -2.0));
};

/** Chapel front x 3.4..7.4 at z -1.9: battered whitewashed façade 7 m, red-ochre top band, a small side door; the mural king painted on it. */
const chapel = (p: Painter, c: YCam, o: {mural?: boolean; muralFace?: Face; muralPose?: keyof typeof POSES}) => {
  const z = -1.9;
  // side face (x 3.4, normal -x, lit) a step darker than the front (both lit; the front faces +z)
  fill(p, c, 35500, DM.whiteShade, [[3.4, 0, z], [3.4, 0, z - 3], [3.6, 7, z - 3], [3.6, 7, z]]);
  fill(p, c, 35501, DM.white, [[3.4, 0, z], [7.4, 0, z], [7.2, 7, z], [3.6, 7, z]]);
  fill(p, c, 35502, DM.redOchre, [[3.58, 6.4, z + 0.01], [7.22, 6.4, z + 0.01], [7.2, 7, z + 0.01], [3.6, 7, z + 0.01]]);
  fill(p, c, 35503, DM.yellowOchreBand, [[3.58, 6.25, z + 0.01], [7.22, 6.25, z + 0.01], [7.22, 6.4, z + 0.01], [3.58, 6.4, z + 0.01]]);
  fill(p, c, 35504, DM.doorDark, qz(z + 0.01, 6.55, 7.05, 0, 1.9));
  fill(p, c, 35505, DM.redOchre, qz(z + 0.012, 6.48, 7.12, 1.9, 2.02));
  wash(p, c, 35506, DM.whiteShade, 70, qz(z + 0.005, 3.4, 7.4, 0, 0.3));
  if (o.mural) {
    // The mural king (group 1 PHARAOH art, flat wall style) on the plane: feet y 0.6, crown top y 6.0, centre x 5.4, facing -x, a step faded.
    // Group 2b: the king's front arm is raised in greeting (`greet`, brief VD35-22) and he can blink (`blink`, B04-SH02); the size is measured on
    // `stand` so the crown stays at 6.0 m whatever the pose.
    const fig = makeFigure(PHARAOH, {face: o.muralFace ?? 'plain'}), s = SCALE.pharaoh, pose = POSES[o.muralPose ?? 'greet'];
    const dryXf: Xf = {pt: (q) => q, k: 1};
    const dry = drawFigure(p, dryXf, fig, POSES.stand, {foot: [0, 0], s, facing: -1, dry: true});
    const m = 5.4 / (dry.box[3] - dry.box[1]); // metres per wall px
    const cx = (dry.box[0] + dry.box[2]) / 2;
    const k = camUnit(c, [5.4, 3, z]) * m;
    const xf: Xf = {pt: ([x, y]) => camPoint(c, [5.4 + (x - cx) * m, 0.6 - (y - 0) * m, z + 0.02]) ?? [-9999, -9999], k};
    const placed = drawFigure(tintPainter(p, DM.white, 0.18, {brush: true}), xf, fig, pose, {foot: [0, 0], s, facing: -1, id: 77});
    MURAL.last = placed.pieceBox.head;
  }
};

/** Palm-rib awning over the mat: four palm-trunk poles, rib roof at 2.1 m; its dappled shade falls 4.5 m toward +x/-z at the 25 deg sun. */
export const awning = (p: Painter, c: YCam, part: 'back' | 'front' | 'roof' | 'shade') => {
  const poles: V3[] = [[-0.9, 0, -0.9], [1.1, 0, -0.9], [-0.9, 0, 0.9], [1.1, 0, 0.9]];
  if (part === 'shade') {
    const L = 2.1 / Math.tan((SUN.elev * Math.PI) / 180), [dx, dz] = SUN.az;
    for (let i = 0; i < 9; i++) {
      const x0 = -1.05 + i * 0.25;
      wash(p, c, 35560 + i, DM.shadow, 35, [[x0 + dx * L, 0.004, -1.05 + dz * L], [x0 + 0.16 + dx * L, 0.004, -1.05 + dz * L], [x0 + 0.16 + dx * L, 0.004, 1.05 + dz * L], [x0 + dx * L, 0.004, 1.05 + dz * L]]);
    }
    poles.forEach((q, i) => longShadow(p, c, 35575 + i, q, 2.1, 0.06, 40));
    return;
  }
  if (part === 'roof') {
    const ys = 2.1;
    fill(p, c, 35580, DM.palm, qy(ys, -1.1, 1.3, -1.1, 1.1));
    for (let i = 0; i < 12; i++) line(p, c, 35581 + i, DM.palmLight, [[-1.1 + i * 0.2, ys - 0.005, -1.1], [-1.1 + i * 0.2 + 0.03, ys - 0.005, 1.1]], 0.4);
    fill(p, c, 35595, mixColor(DM.palm, '#2a1d14', 0.25), qz(1.1, -1.1, 1.3, ys - 0.05, ys + 0.06));
    // cross beams
    line(p, c, 35596, DM.woodDark, [[-1.1, ys - 0.03, -0.9], [1.3, ys - 0.03, -0.9]], 0.7);
    line(p, c, 35597, DM.woodDark, [[-1.1, ys - 0.03, 0.9], [1.3, ys - 0.03, 0.9]], 0.7);
    return;
  }
  poles.filter((q) => (part === 'back' ? q[2] < 0 : q[2] > 0)).forEach((q, i) => cyl(p, c, 35600 + i * 4 + (part === 'back' ? 0 : 20), q, 0.07, 2.1, DM.palm, {rTop: 0.06}));
};

/** Reed mat (1.2 x 0.9) at the origin with its weave. */
export const mat = (p: Painter, c: YCam) => {
  fill(p, c, 35650, DM.reed, qy(0.006, -0.6, 0.6, -0.45, 0.45));
  for (let i = 1; i < 12; i++) line(p, c, 35651 + i, DM.reedLine, [[-0.6 + i * 0.1, 0.007, -0.45], [-0.6 + i * 0.1, 0.007, 0.45]], 0.3);
  line(p, c, 35665, DM.reedLine, [[-0.6, 0.007, -0.45], [0.6, 0.007, -0.45], [0.6, 0.007, 0.45], [-0.6, 0.007, 0.45], [-0.6, 0.007, -0.45]], 0.45);
};

/** Low wooden flake stand (0.35 m) at (-0.45, 0, 0.1) with the hero flake upright on it (0.385 x 0.33 m); returns the flake box. */
export const flakeStand = (p: Painter, c: YCam, o: {rows?: number; u?: number} = {}): FlakeOut | null => {
  const at: V3 = [-0.45, 0, 0.1];
  const legs: V3[] = [[-0.6, 0, 0.02], [-0.3, 0, 0.02], [-0.6, 0, 0.18], [-0.3, 0, 0.18]];
  legs.forEach((q, i) => fill(p, c, 35670 + i, DM.wood, [[q[0] - 0.015, 0, q[2]], [q[0] + 0.015, 0, q[2]], [q[0] + 0.015, 0.33, q[2]], [q[0] - 0.015, 0.33, q[2]]]));
  box(p, c, 35676, -0.64, -0.26, 0.33, 0.36, 0.0, 0.2, {front: DM.wood, side: DM.woodDark, top: mixColor(DM.wood, '#e0b07a', 0.25)});
  const ctr = camPoint(c, [at[0], 0.36 + 0.165, at[2]]);
  if (!ctr) return null;
  const u = camUnit(c, [at[0], 0.5, at[2]]);
  return paintFlake(p, {cx: ctr[0], cy: ctr[1], w: 0.385 * u, rows: o.rows ?? 4, u: o.u ?? 0.5, allRows: true, id: 21, edge: true});
};

/** Palette (0.32 x 0.07) with a red and a black ink cake, and the pen case, on the mat. */
export const palette = (p: Painter, c: YCam) => {
  box(p, c, 35690, 0.19, 0.51, 0.006, 0.026, 0.265, 0.335, {front: '#b98a58', side: '#8a6440', top: '#cfa06a'});
  fill(p, c, 35695, '#b5161f', flatRing([0.42, 0.027, 0.3], 0.018));
  fill(p, c, 35696, '#1d1a17', flatRing([0.47, 0.027, 0.3], 0.018));
  box(p, c, 35697, 0.3, 0.6, 0.006, 0.05, -0.32, -0.26, {front: '#9a6a3c', side: '#734c2a', top: '#b5824e'});
};
const flatRing = (v: V3, r: number): V3[] => Array.from({length: 10}, (_, i): V3 => [v[0] + r * Math.cos(i / 10 * 6.283), v[1], v[2] + r * Math.sin(i / 10 * 6.283)]);

/** Water jars on a wooden stand (3.6, 0, -1.5); baskets and a tool rack against the wall (x -6.5..-5.8, z -1.7). */
const props = (p: Painter, c: YCam) => {
  box(p, c, 35700, 3.2, 4.1, 0.3, 0.36, -1.75, -1.3, {front: DM.wood, side: DM.woodDark});
  [[3.38, -1.52], [3.92, -1.5]].forEach(([x, z], i) => cyl(p, c, 35705 + i * 4, [x, 0.36, z], 0.17, 0.5, '#b8724a', {rTop: 0.08, bulge: 1.25}));
  longShadow(p, c, 35715, [3.6, 0, -1.5], 0.9, 0.4, 40);
  box(p, c, 35720, -3.75, -3.69, 0, 1.3, -1.95, -1.87, {front: DM.wood, side: DM.woodDark});
  box(p, c, 35722, -3.05, -2.99, 0, 1.3, -1.95, -1.87, {front: DM.wood, side: DM.woodDark});
  box(p, c, 35724, -3.75, -2.99, 1.08, 1.13, -1.95, -1.87, {front: DM.wood, side: DM.woodDark});
  // tools on the rack: a mallet and two copper chisels leaning
  fill(p, c, 35726, '#b0703a', [[-3.6, 0.0, -1.84], [-3.55, 0.0, -1.84], [-3.42, 1.0, -1.86], [-3.47, 1.0, -1.86]]);
  fill(p, c, 35727, DM.woodDark, [[-3.3, 0.0, -1.84], [-3.24, 0.0, -1.84], [-3.2, 0.95, -1.86], [-3.26, 0.95, -1.86]]);
  box(p, c, 35728, -3.32, -3.12, 0.95, 1.12, -1.9, -1.82, {front: DM.wood, side: DM.woodDark});
  [[-3.0, -1.55, 0.2], [-2.6, -1.5, 0.16], [-6.4, -1.6, 0.18]].forEach(([x, z, r], i) => cyl(p, c, 35730 + i * 4, [x, 0, z], r, r * 1.3, '#c49a5a', {rTop: r * 1.1}));
};

export type DM1Opts = {t: number; mural?: boolean; muralFace?: Face; muralPose?: keyof typeof POSES; inStreet?: (p: Painter, c: YCam) => void};
/** Everything behind the cast: sky, cliff, village, wall, chapel, ground, the awning's shade and back poles, the mat, stand, palette, props. */
export const paintDM1Back = (p: Painter, c: YCam, o: DM1Opts) => {
  backdrop(p, c);
  ground(p, c);
  village(p, c);
  smoke(p, c, o.t);
  o.inStreet?.(p, c);
  wall(p, c);
  chapel(p, c, {mural: o.mural ?? true, muralFace: o.muralFace, muralPose: o.muralPose});
  props(p, c);
  awning(p, c, 'shade');
  awning(p, c, 'back');
  mat(p, c);
  palette(p, c);
};

/** Foreground (UT12a: darker, lower contrast, no light edges): the shade of a house behind the lens over the near ground, a low mud-brick bench
 *  with two jars cropped at the lower right, a few larger flakes. Only for cameras that look down the line from the +z side. */
export const paintForeground = (p: Painter, c: YCam) => {
  fill(p, c, 35780, mixColor(DM.ground, '#7d6c58', 0.16), [[-12, 0.005, 2.05], [4, 0.005, 1.75], [4, 0.005, 6], [-12, 0.005, 6]]);
  fill(p, c, 35781, mixColor(DM.ground, '#6f604f', 0.26), [[-12, 0.005, 2.55], [4, 0.005, 2.3], [4, 0.005, 6], [-12, 0.005, 6]]);
  const dk = (col: string) => mixColor(col, '#5a4632', 0.35);
  for (let i = 0; i < 9; i++) {
    const x = -5.6 + hash(i * 5.3) * 3.4, z = 1.6 + hash(i * 2.9) * 0.9, r = 0.02 + hash(i) * 0.02;
    fill(p, c, 35796 + i, dk('#d8cdb3'), Array.from({length: 5}, (_, k): V3 => [x + r * Math.cos(k * 1.257 + i), 0.004, z + r * 0.7 * Math.sin(k * 1.257 + i)]));
  }
};

/** The grey tabby sitting on the wall top (-2.6, 2.6, -2.25) and the village dog asleep at the wall foot (-3.45, 0, -1.5; moved clear of W1's kilt, VIEWER-R1 finding 2). */
export const paintAnimals = (p: Painter, c: YCam, t: number) => {
  const cat: V3 = [-2.6, 2.6, -2.25], dog: V3 = [-3.45, 0, -1.5];
  const gc = camPoint(c, cat), gd = camPoint(c, dog);
  if (gc) drawAnimal(p, 35750, ANIMALS['cat-gray-tabby'], gc, camUnit(c, cat), {view: 'right', state: 'sit'}, t);
  if (gd) { longShadow(p, c, 35755, dog, 0.3, 0.3, 40); drawAnimal(p, 35756, ANIMALS['dog-thai'], gd, camUnit(c, dog), {view: 'right', state: 'lie'}, t); }
};

/** A basket (W2's, left at his mark) and a copper chisel (W4's) on the ground. */
export const basket = (p: Painter, c: YCam, seed: number, at: V3) => { longShadow(p, c, seed, at, 0.3, 0.2, 40); cyl(p, c, seed + 1, at, 0.2, 0.26, '#c49a5a', {rTop: 0.23}); };
export const chisel = (p: Painter, c: YCam, seed: number, at: V3) => {
  fill(p, c, seed, '#b0703a', [[at[0] - 0.11, 0.008, at[2]], [at[0] + 0.11, 0.008, at[2] + 0.01], [at[0] + 0.11, 0.008, at[2] + 0.025], [at[0] - 0.11, 0.008, at[2] + 0.02]]);
  fill(p, c, seed + 1, DM.wood, [[at[0] - 0.24, 0.01, at[2] - 0.01], [at[0] - 0.1, 0.01, at[2]], [at[0] - 0.1, 0.01, at[2] + 0.03], [at[0] - 0.24, 0.01, at[2] + 0.035]]);
};
