import {ell, hardFill} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintBox, paintSorted, qy, qz, wFill, wInk, wp, wWash, type Item} from '../kit/world';
import {MEASURE} from './measure';
import {paintRat} from './rat';

// SET-FARM, a village courtyard rat farm (Film, EDU-EP38 W3.1 LF-FARM, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-16, set plan). Origin the yard centre.
// Packed-earth yard, a house with a wooden veranda and tiled roof behind, two-tier bamboo shelves of woven cages (plump rats eating bran),
// a hip-high (0.9 m) bamboo fence on the near side (z +2.0; R3.1, was 1.1 m) with a gap at x 3.6..4.6, a shade tree over the yard, a bran basket. Orderly, not squalid
// (CAT02). Sun from the left front, dappled leaf shadow. No sign with words.

export const FARM = {sky: '#cfe0e3', far: '#8fb06a', wall: '#d9c9a6', wallShade: '#b9a983', post: '#6e4e34', roof: '#a3563c', roofDark: '#7a3f2e', veranda: '#8a6a48',
  yard: '#c9a77a', yardShade: '#9d8460', bamboo: '#9c7e45', bambooDark: '#6e5428', bambooLit: '#bf9d5c', cage: '#c9a35e', cageDark: '#8f6f36', leaf: '#5e8a3e', leafLit: '#8db55a',
  leafDark: '#40652f', bran: '#c8a46a', basket: '#a7834a', jar: '#7a4a2c'} as const;
const R = (n: number) => hash(n);
/** The cage shelf: x extent and centre depth (R3.1). */
export const SHELF = {x0: -2.4, x1: 0.16, z: -0.7} as const;
const CAGE_BACK = '#e2cc98';

/** One woven bamboo cage 0.6 x 0.4 x 0.4 m (x, y, z) with its rats eating bran inside. */
const cage = (p: Painter, c: YCam, x: number, y: number, z: number, seed: number, rats: number, f?: number) => {
  const b = {x0: x - 0.3, x1: x + 0.3, y0: y, y1: y + 0.4, z0: z - 0.2, z1: z + 0.2};
  // back and floor first, rats, then the front weave
  // R3.1 (viewer check W3.1 #1): a pale woven back so the rats read dark against it, rats at x0.95 (was 0.72) tinted darker, fewer front bars
  wFill(p, c, seed, CAGE_BACK, qz(b.z0, b.x0, b.x1, b.y0, b.y1));
  wFill(p, c, seed + 1, FARM.bran, qy(b.y0 + 0.01, b.x0, b.x1, b.z0, b.z1));
  for (let i = 0; i < rats; i++) {
    const rx = b.x0 + 0.15 + i * (0.3 / Math.max(1, rats - 1));
    const m = paintRat(p, c, {at: [rx, b.y0 + 0.015, z - 0.04 + (i % 2) * 0.06], dir: i % 2 ? -1 : 1, state: f === undefined ? (seed / 1000 + i) % 3 === 2 ? 'sit-up' : 'sniff' : seed === 52000 && i === 1 && f >= 80 && f <= 95 ? 'sit-up' : 'nibble', ph: f === undefined ? 0 : f / 12 + R(seed + i), tail: i % 2 === 0, scale: 0.95, seed: seed + 10 + i * 100, shadow: false, tone: -0.35 - R(seed + i) * 0.4});
    if (m && f === undefined) { const k = 'LF-FARM-cage rats'; const cur = (MEASURE[k] ?? {}) as Record<string, number>; MEASURE[k] = {min: Math.min(cur.min ?? 1e9, Math.round(m.lengthPx)), max: Math.max(cur.max ?? 0, Math.round(m.lengthPx)), n: (cur.n ?? 0) + 1}; }
  }
  const front = wp(c, qz(b.z1, b.x0, b.x1, b.y0, b.y1));
  if (front.length >= 3) {
    for (let k = 0; k <= 4; k++) wInk(p, c, seed + 500 + k, [[b.x0 + k * 0.15, b.y0, b.z1], [b.x0 + k * 0.15, b.y1, b.z1]], {color: FARM.cageDark, weight: 1.0, closed: false});
    for (const k of [0, 3]) wInk(p, c, seed + 510 + k, [[b.x0, b.y0 + k * 0.133, b.z1], [b.x1, b.y0 + k * 0.133, b.z1]], {color: FARM.cageDark, weight: 1.0, closed: false});
    wInk(p, c, seed + 520, qz(b.z1, b.x0, b.x1, b.y0, b.y1), {color: FARM.cageDark, weight: 1.4});
  }
  wFill(p, c, seed + 530, FARM.cage, qy(b.y1, b.x0, b.x1, b.z0, b.z1));
};

const shadeTree = (p: Painter, c: YCam, seed: number) => {
  const trunk: V3[] = [[0.2, 0, -2.2], [0.5, 0, -2.2], [0.6, 3.2, -2.2], [0.1, 3.2, -2.2]];
  wFill(p, c, seed, '#6b5240', trunk);
  for (let i = 0; i < 12; i++) {
    const x = -1.5 + R(seed + i) * 4, y = 4.7 + R(seed + 20 + i) * 1.6, z = -2.5 + R(seed + 40 + i) * 1.0, q = camPoint(c, [x, y, z]); // R3.1: canopy raised to the frame top
    if (!q) continue;
    const r = camUnit(c, [x, y, z]) * (0.9 + R(seed + 60 + i) * 0.6);
    hardFill(p, seed + 100 + i * 2, i % 3 ? FARM.leaf : FARM.leafDark, ell(q[0], q[1], r, r * 0.6, 16, (R(seed + 80 + i) - 0.5) * 0.5));
    hardFill(p, seed + 101 + i * 2, FARM.leafLit, ell(q[0] - r * 0.3, q[1] - r * 0.2, r * 0.45, r * 0.25, 12, 0.2));
  }
};

export type FarmOpts = {t?: number; frame?: number; extra?: Item[]};
export const paintFarm = (p: Painter, c: YCam, o: FarmOpts = {}) => {
  // sky and the far greens over the roof
  wFill(p, c, 46000, FARM.sky, qz(-60, -80, 80, -5, 40));
  wFill(p, c, 46001, FARM.far, [[-80, 0, -40], [80, 0, -40], [80, 7, -40], [40, 9, -40], [0, 8, -40], [-40, 10, -40], [-80, 8, -40]]);
  // the yard and its dappled shade
  wFill(p, c, 46010, FARM.yard, qy(0, -12, 14, -6, 8));
  wWash(p, c, 46011, FARM.yardShade, 120, qy(0.002, -2, 3.2, -3.2, 0.6), 0.5, 0.4);
  for (let k = 0; k < 18; k++) { const x = -2 + R(46020 + k) * 5, z = -3 + R(46040 + k) * 3.5; wWash(p, c, 46060 + k, '#e2c695', 120, flat(x, z, 0.14 + R(46080 + k) * 0.12, 0.08), 0.4, 0.3); }
  // the house: wall, door, window shutters, wooden veranda posts, tiled roof
  wFill(p, c, 46100, FARM.wall, qz(-3.9, -6, 7, 0, 2.6));
  wWash(p, c, 46101, FARM.wallShade, 120, qz(-3.89, -6, 7, 0, 0.5), 0.4, 0.5);
  wFill(p, c, 46102, '#4a3a2c', qz(-3.88, -0.6, 0.5, 0, 2.0));
  [[-4, -2.8], [2.0, 3.0], [4.2, 5.2]].forEach(([a, b], i) => { wFill(p, c, 46103 + i * 2, '#3e4a44', qz(-3.88, a, b, 1.0, 1.9)); wFill(p, c, 46104 + i * 2, '#6e5a3a', qz(-3.87, a - 0.25, a, 1.0, 1.9)); });
  wFill(p, c, 46110, FARM.veranda, qy(0.25, -6, 7, -3.9, -3.2));
  for (let k = 0; k < 7; k++) { const x = -5.5 + k * 2.0; paintBox(p, c, 46120 + k * 4, {x0: x - 0.06, x1: x + 0.06, y0: 0, y1: 2.6, z0: -3.26, z1: -3.14}, FARM.post); }
  wFill(p, c, 46160, FARM.roof, [[-6.5, 2.6, -2.9], [7.5, 2.6, -2.9], [7.5, 4.4, -4.6], [-6.5, 4.4, -4.6]]);
  for (let k = 0; k < 28; k++) { const x = -6.5 + k * 0.5; wInk(p, c, 46170 + k, [[x, 2.6, -2.9], [x, 4.4, -4.6]], {color: FARM.roofDark, weight: 0.8, closed: false}); }
  wFill(p, c, 46200, '#5a3a2a', [[-6.5, 2.6, -2.9], [7.5, 2.6, -2.9], [7.5, 2.5, -2.88], [-6.5, 2.5, -2.88]]);
  // veranda life: a water jar, a hanging hat, a broom
  const jq = wp(c, Array.from({length: 16}, (_, i): V3 => [5.6 + 0.3 * Math.cos((i / 16) * 6.283), 0.35 + 0.35 * Math.sin((i / 16) * 6.283), -3.1]));
  if (jq.length >= 3) hardFill(p, 46210, FARM.jar, jq);
  wInk(p, c, 46211, [[-4.6, 0, -3.0], [-4.3, 1.4, -3.05]], {color: '#8a6a3a', weight: 2.2, closed: false});
  shadeTree(p, c, 46300);
  // shelves of cages (two tiers) with the rats eating bran
  // R3.1: the shelf is three cages wide and stands nearer the lens (z -1.2 -> -0.7) so the caged rats are the read of the frame
  const shelf = (y: number, i: number) => paintBox(p, c, 46400 + i * 4, {x0: SHELF.x0, x1: SHELF.x1, y0: y - 0.05, y1: y, z0: SHELF.z - 0.25, z1: SHELF.z + 0.25}, FARM.bambooDark, {top: -0.1});
  [0.5, 1.0].forEach(shelf);
  [[SHELF.x0, -0.25], [SHELF.x1, -0.25], [SHELF.x0, 0.25], [SHELF.x1, 0.25]].forEach(([x, dz], i) => paintBox(p, c, 46420 + i * 4, {x0: x - 0.04, x1: x + 0.04, y0: 0, y1: 1.45, z0: SHELF.z + dz - 0.04, z1: SHELF.z + dz + 0.04}, FARM.bambooDark));
  for (let tier = 0; tier < 2; tier++) for (let k = 0; k < 3; k++) cage(p, c, SHELF.x0 + 0.46 + k * 0.82, 0.5 + tier * 0.5, SHELF.z, 47000 + tier * 5000 + k * 1000, 2, o.frame);
  // bran basket on the ground
  const bq = wp(c, [...Array.from({length: 14}, (_, i): V3 => [-0.4 + 0.22 * Math.cos((i / 14) * 6.283), 0, -0.4 + 0.22 * Math.sin((i / 14) * 6.283)]), ...Array.from({length: 14}, (_, i): V3 => [-0.4 + 0.26 * Math.cos((i / 14) * 6.283), 0.28, -0.4 + 0.26 * Math.sin((i / 14) * 6.283)])]);
  if (bq.length >= 3) hardFill(p, 46500, FARM.basket, hullOf(bq));
  const top = wp(c, Array.from({length: 14}, (_, i): V3 => [-0.4 + 0.24 * Math.cos((i / 14) * 6.283), 0.29, -0.4 + 0.24 * Math.sin((i / 14) * 6.283)]));
  if (top.length >= 3) hardFill(p, 46501, FARM.bran, top);
  paintSorted(p, c, o.extra ?? []);
};

/** The near bamboo fence (z +2.0), drawn after the yard and the cast; the gap x 3.6..4.6. Returns nothing. */
export const paintFence = (p: Painter, c: YCam) => {
  const z = 2.0, H = 0.9; // R3.1: hip-high (was 1.1 m) so the cages read over it from the nearer LF-FARM camera; still high enough for B05-SH02's lean
  [[-8, 3.6], [4.6, 10]].forEach(([x0, x1], s) => {
    wFill(p, c, 46600 + s * 3, FARM.bambooDark, qz(z + 0.02, x0, x1, 0.25, 0.32));
    wFill(p, c, 46601 + s * 3, FARM.bambooDark, qz(z + 0.02, x0, x1, 0.68, 0.75));
    for (let x = x0; x < x1; x += 0.11) {
      const k = Math.round((x + 10) * 100), h = H - 0.04 * R(46700 + k);
      wFill(p, c, 46800 + k, R(46900 + k) < 0.5 ? FARM.bamboo : mixColor(FARM.bamboo, FARM.bambooDark, 0.3), qz(z, x, x + 0.09, 0, h));
      wFill(p, c, 47900 + k, FARM.bambooLit, qz(z + 0.001, x + 0.005, x + 0.025, 0.05, h - 0.02));
      for (const y of [0.35, 0.75]) wInk(p, c, 49000 + k * 2 + (y > 0.5 ? 1 : 0), [[x, y, z + 0.002], [x + 0.09, y, z + 0.002]], {color: FARM.bambooDark, weight: 0.8, closed: false});
    }
  });
  // gap posts
  [3.6, 4.6].forEach((x, i) => paintBox(p, c, 46650 + i * 4, {x0: x - 0.06, x1: x + 0.06, y0: 0, y1: 1.1, z0: z - 0.06, z1: z + 0.06}, FARM.post));
};

const flat = (cx: number, cz: number, rx: number, rz: number): V3[] => Array.from({length: 16}, (_, i): V3 => [cx + rx * Math.cos((i / 16) * 6.283), 0.003, cz + rz * Math.sin((i / 16) * 6.283)]);
const hullOf = (pts: Pt[]): Pt[] => {
  const q = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const v of q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], v) <= 0) lo.pop(); lo.push(v); }
  for (const v of q.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], v) <= 0) up.pop(); up.push(v); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
/** Bran sprinkles falling from a hand (picture points from world). */
export const bran = (p: Painter, c: YCam, seed: number, from: V3) => {
  for (let k = 0; k < 14; k++) {
    const q = camPoint(c, [from[0] + (R(seed + k) - 0.5) * 0.12, from[1] - R(seed + 20 + k) * 0.45, from[2] + (R(seed + 40 + k) - 0.5) * 0.05]);
    if (!q) continue;
    const s = Math.max(1.5, camUnit(c, from) * 0.008);
    hardFill(p, seed + 60 + k, FARM.bran, ell(q[0], q[1], s, s, 6));
  }
};

/** Four fixed gate poles and tied dry leaves wipe across the first farm shot. */
export const paintFencePostCluster = (p: Painter, c: YCam) => {
  for (let i = 0; i < 4; i++) {
    const x = -1.9 + i * 0.157, z = 2.7 + 0.025 * (i % 2);
    paintBox(p, c, 64000 + i * 20, {x0: x - 0.043, x1: x + 0.043, y0: 0, y1: 1.6, z0: z - 0.04, z1: z + 0.04},
      i % 2 ? '#a28755' : '#887145', {front: 0.13}, {ink: true});
    for (let j = 1; j <= 4; j++) {
      const y = 0.3 * j + 0.05 * (i % 2);
      wInk(p, c, 64100 + i * 16 + j, [[x - 0.044, y, z + 0.042], [x + 0.044, y + 0.006, z + 0.042]], {color: '#635335', weight: 2, closed: false});
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = -1.72 + 0.19 * (R(64500 + i) - 0.5), y = 1.11 + 0.30 * R(64530 + i);
    wFill(p, c, 64600 + i, i % 2 ? '#a1834d' : '#b2975c', [[-1.68, 1.23, 2.78], [x - 0.045, y + 0.16, 2.79], [x, y, 2.81], [x + 0.09, y - 0.19, 2.79]]);
  }
  wInk(p, c, 64620, [[-1.77, 1.23, 2.8], [-1.58, 1.24, 2.8]], {color: '#5d4a31', weight: 7, closed: false});
};
