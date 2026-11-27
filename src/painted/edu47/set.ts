import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, wp, type Item} from '../kit/world';

// EDU-EP47-SHORT sets (Boss W3.1, 26 Nov 2026; EDU-EP47-BRIEF-R1 set plans, metres, kit ycam: +y up, yaw 0 looks toward -z).
// SET-SHOP (apothecary, morning): origin on the floor at the centre of the counter's front edge, +z toward the customer side and the street door.
// SET-QUAY (harbour street): origin at the foot of the shop's front steps, -z toward the shop front, +z toward the quay and the water; two
// lights (morning, dusk). A finished set stays in its episode (ENV-P01); its props become kit modules at kit intake.

export const C = {
  ink: '#2a1d16', oak: '#4a3020', oakDark: '#2f1f16', umber: '#3b2a1e', plaster: '#b89a74', plasterShade: '#8c7052', floor: '#5a4232',
  candle: '#ffb45a', cream: '#f1e2bf', jarWhite: '#eae6dc', jarBlue: '#3c5a8e', bottle: '#6b3f22', herb: '#6f7a46', bronze: '#9a6b34',
  powder: '#9a6a3c', pine: '#c9a978', stone: '#8a8478', cobble: '#6e6a63', water: '#5d7186', wood: '#6e5137', tar: '#14110e',
};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx: 0});
export const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Upright cylinder (jar, candle, mortar, barrel) as hull + top ellipse; `top` colour for the lid or contents. */
export const cyl = (p: Painter, c: YCam, seed: number, base: V3, r: number, h: number, color: string, o: {top?: string; r1?: number; ink?: boolean} = {}) => {
  const b = flatCircle(c, base, r, 18), t = flatCircle(c, add(base, [0, h, 0]), o.r1 ?? r, 18);
  if (b.length < 3 || t.length < 3) return;
  const body = hull([...b, ...t]);
  hardFill(p, seed, color, body);
  hardFill(p, seed + 1, o.top ?? mixColor(color, '#ffffff', 0.15), t);
  if (o.ink !== false) inkLine(p, seed + 2, body, {weight: 0.6, color: mixColor(color, C.ink, 0.65)});
};
const glow = (p: Painter, seed: number, at: Pt, r: number, color: string, op: number) => {
  for (let i = 0; i < 3; i++) washAt(p, seed + i, color, op * (1 - i * 0.25), ell(at[0], at[1], r * (1 - i * 0.28), r * (1 - i * 0.28), 22), 0.3, 0.2);
};
const sky = (p: Painter, seed: number, hy: number, top: string, bot: string, n = 28) => {
  for (let i = 0; i < n; i++) { const y0 = (i / n) * (hy + 40) - 2, y1 = ((i + 1) / n) * (hy + 40) + 2; hardFill(p, seed + i, mixColor(top, bot, i / (n - 1)), [[-10, y0], [1090, y0], [1090, y1], [-10, y1]]); }
};

// ------------------------------------------------------------------------------------------------------------------- SET-SHOP
export const SHOP = {counter: {x0: -1.2, x1: 1.2, z0: -0.9, z1: -0.3, top: 0.95}, back: -1.9, front: 1.8, side: 2.4, ceil: 2.8, mortar: [-0.25, 0.95, -0.6] as V3, jar: [0.5, 0.95, -0.62] as V3, coffin: [1.5, 0, -1.75] as V3};
export const DOCTOR_AT: V3 = [-0.15, 0, -1.2];

/** A blue-and-white albarello (MUMIA jar, 0.22 m): label band painted with the jar name (prop lettering, Latin). */
const albarello = (p: Painter, c: YCam, seed: number, at: V3, h: number, label = false, empty = false) => {
  cyl(p, c, seed, at, h * 0.32, h, C.jarWhite, {r1: h * 0.27, top: empty ? '#3a2c22' : C.jarBlue});
  for (const yy of [0.12, 0.86]) { const q = flatCircle(c, add(at, [0, h * yy, 0]), h * 0.325, 18); if (q.length > 2) inkLine(p, seed + 10 + yy * 10, q.filter((v) => v[1] >= (W(c, add(at, [0, h * yy, 0])))[1] - 1), {closed: false, weight: 1.2, color: C.jarBlue}); }
  if (label) { const m = W(c, add(at, [0, h * 0.5, h * 0.32])), u = camUnit(c, at); hardFill(p, seed + 20, '#f3ead2', ell(m[0], m[1], h * 0.28 * u, h * 0.12 * u, 14)); inkLine(p, seed + 21, ell(m[0], m[1], h * 0.28 * u, h * 0.12 * u, 14), {weight: 0.6, color: C.jarBlue}); }
};

export type ShopOpts = {extra?: Item[]; coffin?: boolean; window?: number; mortarHand?: boolean};
/** SET-SHOP from any camera: walls, beams, window, door, shelves with jars, counter with mortar, jar, scales and candles, the coffin bay. */
export const paintShop = (p: Painter, c: YCam, o: ShopOpts = {}) => {
  const S = SHOP, k = S.counter;
  // A camera past the front wall's plane looks in through it: skip the wall, door and window, which would paint across the lens (fix round 5).
  const inside = c.z < S.front;
  // Room shell.
  wFill(p, c, 4700, C.umber, qz(S.back, -S.side, S.side, 0, S.ceil));
  if (inside) wFill(p, c, 4701, mixColor(C.plaster, C.umber, 0.35), qz(S.front, -S.side, S.side, 0, S.ceil));
  wFill(p, c, 4702, mixColor(C.plaster, C.umber, 0.5), qx(-S.side, 0, S.ceil, S.back, S.front));
  wFill(p, c, 4703, mixColor(C.plaster, C.umber, 0.55), qx(S.side, 0, S.ceil, S.back, S.front));
  wFill(p, c, 4704, C.floor, qy(0, -S.side, S.side, S.back, S.front));
  wFill(p, c, 4705, '#2a1c14', qy(S.ceil, -S.side, S.side, S.back, S.front));
  for (let i = 0; i < 5; i++) { const z = S.back + 0.2 + i * 0.85; paintBox(p, c, 4706 + i, {x0: -S.side, x1: S.side, y0: S.ceil - 0.18, y1: S.ceil, z0: z, z1: z + 0.16}, C.oakDark); }
  // Floor boards.
  for (let i = 0; i < 9; i++) { const x = -S.side + i * 0.6; wInk(p, c, 4720 + i, [[x, 0.002, S.back], [x, 0.002, S.front]], {color: '#47331f', weight: 0.6}); }
  // Front wall (+z): door at x +1.40 (street light), a leaded front window at x -0.9.
  if (inside) {
    wFill(p, c, 4730, '#d9c9a2', qz(S.front - 0.01, 1.0, 1.8, 0, 2.1));
    wFill(p, c, 4731, '#f3e6c6', qz(S.front - 0.012, 1.08, 1.72, 0.08, 2.02));
    wFill(p, c, 4732, '#c4b590', qz(S.front - 0.013, 1.12, 1.68, 0.0, 0.6));
    wFill(p, c, 4733, '#e9dcb8', qz(S.front - 0.01, -1.5, -0.3, 0.9, 2.1));
    for (let i = 0; i < 4; i++) wInk(p, c, 4734 + i, [[-1.5 + i * 0.4, 0.9, S.front - 0.015], [-1.5 + i * 0.4, 2.1, S.front - 0.015]], {color: '#5b4a38', weight: 0.8});
    for (let i = 0; i < 4; i++) wInk(p, c, 4740 + i, [[-1.5, 0.9 + i * 0.4, S.front - 0.015], [-0.3, 0.9 + i * 0.4, S.front - 0.015]], {color: '#5b4a38', weight: 0.8});
  }
  // Side window (-x wall): cool cream shaft across the counter.
  wFill(p, c, 4745, C.cream, qx(-S.side + 0.01, 1.0, 2.2, -1.1, -0.1));
  if (o.window !== 0) wWash(p, c, 4746, C.cream, 20 * (o.window ?? 1), [[-S.side, 2.2, -1.1], [-S.side, 1.0, -0.1], [0.6, 0.02, 0.4], [0.9, 0.02, -0.8]], 0.4, 0.2);
  // Back shelves with jars and bottles, herbs from the beam.
  const items: Item[] = [...(o.extra ?? [])];
  for (const sy of [1.15, 1.55, 1.95, 2.35]) for (const [x0, x1] of [[-2.0, 1.25], [1.8, 2.0]] as const) {
    paintBox(p, c, 4750 + sy * 10 + x0, {x0, x1, y0: sy - 0.04, y1: sy, z0: S.back, z1: S.back + 0.32}, C.oak);
    for (let j = 0; x0 + 0.15 + j * 0.24 < x1 - 0.08; j++) {
      const x = x0 + 0.15 + j * 0.24, hsh = hash(sy * 31 + j * 7.3), h = 0.14 + 0.12 * hsh, at: V3 = [x, sy, S.back + 0.16];
      if (hsh < 0.55) albarello(p, c, 4800 + Math.round(sy * 100) + j * 4, at, h); else cyl(p, c, 4800 + Math.round(sy * 100) + j * 4, at, 0.045, h, C.bottle, {r1: 0.02, top: '#3a2414'});
    }
  }
  wFill(p, c, 4790, C.umber, qz(S.back + 0.001, 1.25, 1.8, 0, 2.6));
  for (let i = 0; i < 7; i++) { const x = -1.8 + i * 0.6, top = W(c, [x, 2.62, S.back + 0.3]), u = camUnit(c, [x, 2.4, S.back + 0.3]); hardFill(p, 4795 + i, C.herb, [[top[0] - 0.06 * u, top[1]], [top[0] + 0.06 * u, top[1]], [top[0] + 0.03 * u, top[1] + 0.35 * u], [top[0] - 0.04 * u, top[1] + 0.33 * u]]); }
  if (o.coffin !== false) {
    // Plain pine coffin leaning in the shelf gap, tilted back 10 deg; a broom and twine beside it.
    const [cx, , cz] = S.coffin, t = 0.18, hgt = 1.85, w = 0.55;
    const top = (x: number, y: number): V3 => [cx + x, y, cz - y * t + 0.05];
    const pts: V3[] = [top(-w * 0.35, 0), top(w * 0.35, 0), top(w * 0.5, hgt * 0.72), top(w * 0.32, hgt), top(-w * 0.32, hgt), top(-w * 0.5, hgt * 0.72)];
    wFill(p, c, 4810, mixColor(C.pine, C.umber, 0.45), pts);
    wInk(p, c, 4811, [...pts, pts[0]], {color: '#3a2a1a', weight: 0.8});
    wInk(p, c, 4812, [top(-w * 0.36, hgt * 0.7), top(w * 0.36, hgt * 0.7)], {color: '#6b5236', weight: 0.6});
    wInk(p, c, 4813, [[1.15, 0, -1.7], [1.2, 1.3, -1.82]], {color: '#7a5a34', weight: 1.4});
  }
  // Counter (doctor side open), its contents depth-sorted with the figures.
  items.push({at: [0, k.top, (k.z0 + k.z1) / 2], bias: 0.0, draw: (q, cc) => {
    paintBox(q, cc, 4820, {x0: k.x0, x1: k.x1, y0: 0, y1: k.top, z0: k.z0, z1: k.z1}, C.oak, {top: -0.15});
    wInk(q, cc, 4821, [[k.x0, k.top, k.z1], [k.x1, k.top, k.z1]], {color: '#1e140e', weight: 0.9});
    for (let i = 0; i < 5; i++) wInk(q, cc, 4822 + i, [[k.x0 + 0.1 + i * 0.5, 0.05, k.z1 + 0.002], [k.x0 + 0.1 + i * 0.5, k.top - 0.06, k.z1 + 0.002]], {color: '#3a2618', weight: 0.6});
    // Candles (warm glow), mortar, MUMIA jar, scales, paper twists.
    for (const [i, at] of ([[0, [-0.8, k.top, -0.45]], [1, [0.2, k.top, -0.75]]] as [number, V3][])) {
      cyl(q, cc, 4830 + i * 6, at, 0.04, 0.05, '#8d8a86');
      cyl(q, cc, 4832 + i * 6, add(at, [0, 0.05, 0]), 0.022, 0.16, '#efe6cf');
      const fl = W(cc, add(at, [0, 0.25, 0])), u = camUnit(cc, at);
      glow(q, 4834 + i * 6, fl, 0.45 * u, C.candle, 11);
      hardFill(q, 4836 + i * 6, '#ffd27a', ell(fl[0], fl[1], 0.014 * u, 0.03 * u, 10));
    }
    if (!o.mortarHand) { cyl(q, cc, 4850, S.mortar, 0.1, 0.14, C.bronze, {r1: 0.1, top: C.powder}); wInk(q, cc, 4853, [add(S.mortar, [0.03, 0.12, 0]), add(S.mortar, [0.1, 0.32, -0.04])], {color: '#6b4a22', weight: 3}); }
    albarello(q, cc, 4860, S.jar, 0.22, true);
    cyl(q, cc, 4870, [0.95, k.top, -0.65], 0.012, 0.3, '#a8823e');
    wInk(q, cc, 4871, [[0.8, k.top + 0.3, -0.65], [1.1, k.top + 0.3, -0.65]], {color: '#a8823e', weight: 1.2});
    for (const sx of [0.8, 1.1]) cyl(q, cc, 4872 + sx * 10, [sx, k.top + 0.16, -0.65], 0.06, 0.02, '#c9a24a');
    for (let i = 0; i < 4; i++) cyl(q, cc, 4890 + i * 3, [0.75 + (i % 2) * 0.07, k.top + Math.floor(i / 2) * 0.03, -0.42], 0.03, 0.03, '#e8dcc0', {r1: 0.005});
  }});
  paintSorted(p, c, items);
};

// ------------------------------------------------------------------------------------------------------------------- SET-QUAY
export const QUAY = {front: -1.0, puddle: [-1.2, 0.9] as [number, number], kerb: 6.0, barrels: [[0.8, 5.2], [1.55, 5.45], [1.3, 6.0 - 0.35]] as [number, number][], bollard: [-1.0, 5.8] as [number, number]};
export type Light = 'morning' | 'dusk';
const L = {
  morning: {skyTop: '#c9c6bb', skyBot: '#efe2c0', house: '#c6b494', houseShade: '#9c8a6c', timber: '#4a3626', cobble: '#423f3b', cobbleHi: '#77726a', water: '#7a8a94'},
  dusk: {skyTop: '#3d4f6b', skyBot: '#f08a4b', house: '#7f6a62', houseShade: '#56484a', timber: '#2c2220', cobble: '#3c383c', cobbleHi: '#8a6a5a', water: '#3e4e66'},
};
const house = (p: Painter, c: YCam, seed: number, x0: number, x1: number, z: number, h: number, gable: number, lt: Light, door = false) => {
  const k = L[lt], mx = (x0 + x1) / 2;
  wFill(p, c, seed, k.house, [[x0, 0, z], [x1, 0, z], [x1, h, z], [mx, h + gable, z], [x0, h, z]]);
  wInk(p, c, seed + 1, [[x0, h, z + 0.01], [mx, h + gable, z + 0.01], [x1, h, z + 0.01]], {color: k.timber, weight: 2.2});
  for (const y of [h * 0.48, h]) wInk(p, c, seed + 2 + y, [[x0, y, z + 0.01], [x1, y, z + 0.01]], {color: k.timber, weight: 1.6});
  for (let i = 0; i <= 3; i++) wInk(p, c, seed + 6 + i, [[x0 + ((x1 - x0) * i) / 3, 0.3, z + 0.01], [x0 + ((x1 - x0) * i) / 3, h, z + 0.01]], {color: k.timber, weight: 1.4});
  for (const fx of [0.25, 0.75]) wFill(p, c, seed + 12 + fx * 10, lt === 'dusk' ? '#e9b26a' : '#6d7a80', qz(z + 0.012, x0 + (x1 - x0) * fx - 0.3, x0 + (x1 - x0) * fx + 0.3, h * 0.6, h * 0.85));
  if (door) wFill(p, c, seed + 20, k.timber, qz(z + 0.012, mx - 0.4, mx + 0.4, 0, 1.9));
};

export type QuayOpts = {light: Light; extra?: Item[]; puddle?: boolean; /** Slow tar bubble in the open barrel, 0..1. */ bubble?: number};
/** SET-QUAY. From a yaw 0 camera: the shop front, steps, the street with the puddle. From yaw 180: the quay, water, boat and barrels. */
export const paintQuay = (p: Painter, c: YCam, o: QuayOpts) => {
  const k = L[o.light], toShop = Math.cos(c.yaw) > 0;
  sky(p, 4900, c.hy, k.skyTop, k.skyBot);
  const items: Item[] = [...(o.extra ?? [])];
  if (toShop) {
    house(p, c, 4910, -8.0, -2.6, -1.4, 4.2, 1.8, o.light, true);
    house(p, c, 4930, 2.6, 7.5, -1.3, 4.6, 1.6, o.light, true);
    // The shop front: timber and plaster, gable 6.5 m, door up three steps, bow window with jars, iron mortar sign, lantern.
    house(p, c, 4950, -2.5, 2.5, QUAY.front, 4.4, 2.1, o.light);
    wFill(p, c, 4960, k.timber, qz(QUAY.front + 0.02, -0.6, 0.6, 0.54, 2.6));
    wFill(p, c, 4961, '#5a4330', qz(QUAY.front + 0.025, -0.5, 0.5, 0.54, 2.5));
    wFill(p, c, 4962, '#3e5260', qz(QUAY.front + 0.03, -2.3, -1.3, 1.0, 2.2));
    for (let i = 0; i < 4; i++) { const x = -2.2 + i * 0.27; cyl(p, c, 4963 + i * 3, [x, 1.05, QUAY.front + 0.15], 0.06, 0.16 + 0.04 * (i % 2), i % 2 ? C.jarWhite : C.bottle, {top: C.jarBlue}); }
    wInk(p, c, 4980, [[0.9, 3.15, QUAY.front + 0.02], [0.9, 3.15, QUAY.front + 0.4]], {color: '#1e1a18', weight: 2});
    const sg = W(c, [0.9, 2.85, QUAY.front + 0.4]), su = camUnit(c, [0.9, 2.85, QUAY.front + 0.4]);
    hardFill(p, 4981, '#26211e', [[sg[0] - 0.16 * su, sg[1] - 0.05 * su], [sg[0] + 0.16 * su, sg[1] - 0.05 * su], [sg[0] + 0.1 * su, sg[1] + 0.16 * su], [sg[0] - 0.1 * su, sg[1] + 0.16 * su]]);
    inkLine(p, 4982, [[sg[0] + 0.05 * su, sg[1] - 0.04 * su], [sg[0] + 0.2 * su, sg[1] - 0.3 * su]], {closed: false, weight: 0.05 * su, color: '#26211e'});
    const ln = W(c, [-0.9, 2.4, QUAY.front + 0.2]), lu = camUnit(c, [-0.9, 2.4, QUAY.front + 0.2]);
    hardFill(p, 4983, o.light === 'dusk' ? '#ffcf7a' : '#3a3430', ell(ln[0], ln[1], 0.09 * lu, 0.13 * lu, 10));
    // Steps (rise 0.18, tread 0.30, width 1.40).
    for (let s = 0; s < 3; s++) {
      const y = 0.18 * (s + 1), z0 = -0.1 - s * 0.3;
      paintBox(p, c, 4985 + s, {x0: -0.7, x1: 0.7, y0: 0, y1: y, z0: QUAY.front, z1: z0}, mixColor(C.stone, '#000000', s * 0.05), {top: -0.12});
    }
  } else {
    // Toward the water: far shore, water, quay kerb, the moored boat, the barrels and bollard.
    wFill(p, c, 4910, mixColor(k.skyBot, '#2c3348', 0.55), [[-60, 0, 60], [60, 0, 60], [60, 2.2, 60], [20, 3.4, 60], [-10, 2.6, 60], [-60, 3.0, 60]]);
    wFill(p, c, 4911, k.water, qy(-0.6, -40, 40, QUAY.kerb, 60));
    for (let i = 0; i < 14; i++) { const z = QUAY.kerb + 1.5 + i * i * 0.25, x = -3 + hash(i * 3.1) * 6; wInk(p, c, 4912 + i, [[x - 0.5, -0.6, z], [x + 0.5, -0.6, z]], {color: mixColor(k.water, k.skyBot, 0.6), weight: 1.1}); }
    if (o.light === 'dusk') wWash(p, c, 4930, k.skyBot, 45, [[-0.4, -0.6, 60], [0.9, -0.6, 60], [0.5, -0.6, QUAY.kerb + 0.5], [-0.1, -0.6, QUAY.kerb + 0.5]], 0.3, 0.2);
    // Boat hull and mast.
    wFill(p, c, 4935, '#3a2a22', [[-3.2, -0.6, 7.5], [1.6, -0.6, 7.5], [2.4, 0.6, 7.6], [-3.8, 0.6, 7.6]]);
    wInk(p, c, 4936, [[-3.8, 0.6, 7.6], [2.4, 0.6, 7.6]], {color: '#1e1614', weight: 1.6});
    wInk(p, c, 4937, [[-0.8, 0.6, 8.0], [-0.8, 7.0, 8.0]], {color: '#2a201c', weight: 2.2});
    wInk(p, c, 4938, [[-0.8, 6.2, 8.0], [2.0, 0.6, 7.6]], {color: '#2a201c', weight: 0.7});
    paintBox(p, c, 4940, {x0: -20, x1: 20, y0: -0.6, y1: 0, z0: QUAY.kerb, z1: QUAY.kerb + 0.3}, mixColor(C.stone, '#000000', 0.25));
  }
  // Street / quay ground: wet cobbles, sorted with the props.
  wFill(p, c, 4990, k.cobble, qy(0, -20, 20, toShop ? QUAY.front : -2, toShop ? 8 : QUAY.kerb));
  for (let i = 0; i < 420; i++) {
    const x = -4 + hash(i * 1.7) * 8, z = (toShop ? QUAY.front : 0.5) + hash(i * 2.9 + 1) * (toShop ? 5.5 : QUAY.kerb - 0.5);
    const q = flatCircle(c, [x, 0.002, z], 0.05 + 0.02 * hash(i), 8);
    if (q.length > 2 && Math.max(...q.map((v) => v[0])) - Math.min(...q.map((v) => v[0])) < 90) hardFill(p, 5000 + i, hash(i * 5.3) > 0.8 ? mixColor(k.cobble, k.cobbleHi, 0.6) : mixColor(k.cobble, '#000000', 0.1), q);
  }
  if (o.puddle !== false && toShop) {
    const [px, pz] = QUAY.puddle, pts: V3[] = Array.from({length: 22}, (_, i) => { const t = (i / 22) * 2 * Math.PI; return [px + 0.72 * Math.cos(t) * (1 + 0.08 * Math.sin(3 * t)), 0.004, pz + 0.47 * Math.sin(t)]; });
    // R4-01 (fix round 4): a brown muddy puddle (#6b5a44, lighter ripple patch #8a7860); the pale grey sky reflection read as concrete
    wFill(p, c, 5300, '#6b5a44', pts);
    wFill(p, c, 5302, '#8a7860', pts.map(([x, y, z]): V3 => [px + (x - px) * 0.5 - 0.15, y + 0.001, pz + (z - pz) * 0.3 - 0.1]));
    wInk(p, c, 5301, [...pts, pts[0]], {color: mixColor(k.cobble, '#000000', 0.3), weight: 0.8});
  }
  if (toShop) items.push({at: [1.8, 0, 0.6], draw: (q, cc) => { cyl(q, cc, 5310, [1.8, 0, 0.6], 0.07, 1.05, k.timber); cyl(q, cc, 5313, [1.8, 0.95, 0.6], 0.09, 0.06, k.timber); }});
  else {
    for (const [i, [bx, bz]] of QUAY.barrels.entries()) items.push({at: [bx, 0, bz], draw: (q, cc) => paintBarrel(q, cc, 5320 + i * 10, [bx, 0, bz], i === 0, o.light, i === 0 ? o.bubble ?? 0 : 0)});
    items.push({at: [QUAY.bollard[0], 0, QUAY.bollard[1]], draw: (q, cc) => cyl(q, cc, 5360, [QUAY.bollard[0], 0, QUAY.bollard[1]], 0.14, 0.5, '#2c2a2a', {r1: 0.16})});
  }
  paintSorted(p, c, items);
};

/** Oak tar barrel (0.60 x 0.85, iron hoops); the open one shows glossy black tar 0.08 m below the rim with a cool sky sheen and a resting brush. */
export const paintBarrel = (p: Painter, c: YCam, seed: number, at: V3, open: boolean, lt: Light, bubble = 0) => {
  const r = 0.3, h = 0.85;
  const wood = lt === 'dusk' ? '#5a3e2a' : C.wood;
  cyl(p, c, seed, at, r * 0.92, h, wood, {r1: r * 0.92, top: open ? '#3a2a1e' : '#6a4c34'});
  // Fix pass (barrels read stiff): the belly bulge, curved staves round the side facing the lens, a shade wash and (dusk) a warm rim.
  const belly = hull([...flatCircle(c, at, r * 0.9, 18), ...flatCircle(c, add(at, [0, h * 0.5, 0]), r, 18), ...flatCircle(c, add(at, [0, h, 0]), r * 0.9, 18)]);
  if (belly.length > 2) { hardFill(p, seed + 20, wood, belly); inkLine(p, seed + 21, belly, {weight: 0.8, color: '#24180f'}); }
  hardFill(p, seed + 22, open ? '#3a2a1e' : '#6a4c34', flatCircle(c, add(at, [0, h, 0]), r * 0.9, 18));
  const toCam = Math.atan2(c.z - at[2], c.x - at[0]);
  for (let i = -3; i <= 3; i++) {
    const a = toCam + i * 0.42, st = [0, 0.25, 0.5, 0.75, 1].map((y): V3 => { const rr = r * (0.9 + 0.1 * Math.sin(Math.PI * y)); return add(at, [Math.cos(a) * rr, h * y, Math.sin(a) * rr]); });
    wInk(p, c, seed + 30 + i, st, {color: mixColor(wood, '#1a120c', 0.45), weight: 0.6});
  }
  const sideL = W(c, add(at, [Math.cos(toCam + 1.3) * r, h * 0.5, Math.sin(toCam + 1.3) * r])), sideR = W(c, add(at, [Math.cos(toCam - 1.3) * r, h * 0.5, Math.sin(toCam - 1.3) * r])), u = camUnit(c, at);
  const shSide = sideL[0] > sideR[0] ? sideL : sideR;
  washAt(p, seed + 40, '#1a120c', 40, ell(shSide[0], shSide[1], 0.12 * u, 0.42 * u, 14), 0.3, 0.3);
  if (lt === 'dusk') { const rimS = sideL[0] < sideR[0] ? sideL : sideR; inkLine(p, seed + 41, [[rimS[0] + 0.02 * u, rimS[1] - 0.4 * u], [rimS[0] - 0.01 * u, rimS[1]], [rimS[0] + 0.02 * u, rimS[1] + 0.4 * u]], {closed: false, weight: 0.012 * u, color: '#e88a4a', curve: 0.6}); }
  const mid = flatCircle(c, add(at, [0, h * 0.5, 0]), r, 20);
  if (mid.length > 2) { const front = mid.filter((q) => q[1] >= W(c, add(at, [0, h * 0.5, 0]))[1]); inkLine(p, seed + 4, front.sort((a, b) => a[0] - b[0]), {closed: false, weight: 0.01 * camUnit(c, at), color: '#5a3a24'}); }
  for (const y of [0.08, 0.3, 0.7, 0.92]) { const q = flatCircle(c, add(at, [0, h * y, 0]), r * (y > 0.2 && y < 0.8 ? 1.0 : 0.94), 20); const ctr = W(c, add(at, [0, h * y, 0])); if (q.length > 2) inkLine(p, seed + 5 + y * 10, q.filter((v) => v[1] >= ctr[1] - 0.5).sort((a, b) => a[0] - b[0]), {closed: false, weight: 0.006 * camUnit(c, at), color: '#2a2624'}); }
  if (!open) return;
  const tar = flatCircle(c, add(at, [0, h - 0.08, 0]), r * 0.86, 20);
  hardFill(p, seed + 7, C.tar, tar);
  const sh = flatCircle(c, add(at, [-0.06, h - 0.079, 0.06]), r * 0.4, 16);
  washAt(p, seed + 8, lt === 'dusk' ? '#8fa3c0' : '#c9d2d8', 45, sh, 0.15, 0.1);
  if (bubble > 0) { const b = W(c, add(at, [0.08, h - 0.07, -0.05])), u = camUnit(c, at); hardFill(p, seed + 9, '#1c1814', ell(b[0], b[1] - 0.01 * u * bubble, 0.035 * u * bubble, 0.025 * u * bubble, 12)); inkLine(p, seed + 10, ell(b[0] - 0.01 * u, b[1] - 0.018 * u * bubble, 0.012 * u, 0.006 * u, 8), {weight: 0.6, color: '#8fa3c0'}); }
  // Tar brush across the rim (not used), lid leaning on the barrel.
  wInk(p, c, seed + 11, [add(at, [-0.32, h + 0.02, 0.05]), add(at, [0.25, h + 0.03, -0.1])], {color: '#3a2a1c', weight: 0.025 * camUnit(c, at)});
  const lid: V3[] = [add(at, [0.36, 0, 0.12]), add(at, [0.36, 0, -0.42]), add(at, [0.3, 0.62, -0.38]), add(at, [0.3, 0.62, 0.08])];
  wFill(p, c, seed + 12, lt === 'dusk' ? '#4e3626' : '#6a4c34', lid);
};

/** Shallow puddle splash crown at `at` (world), strength k 0..1: droplets and a ring (SP47-5 contact frame). */
export const paintSplash = (p: Painter, c: YCam, seed: number, at: V3, k: number, lt: Light) => {
  if (k <= 0) return;
  const u = camUnit(c, at), g = W(c, at), col = lt === 'dusk' ? '#9fb0c6' : '#d8e0e2';
  // BOARD-R6 (R4-01): drops of mixed size (0.02-0.05 m) thrown on ballistic arcs of different height and reach (no row of equal beads);
  // t runs along each arc as k falls from 1 (contact) to 0 (settled).
  const t = 0.22 + 0.78 * (1 - k);
  for (let i = 0; i < 14; i++) {
    const side = i % 2 ? 1 : -1, reach = (0.15 + 0.55 * hash(seed + i * 3.1)) * side, peak = 0.12 + 0.4 * hash(seed + i * 5.7 + 1), dz = (hash(seed + i * 2.3 + 4) - 0.5) * 0.3;
    const v = W(c, [at[0] + reach * t, at[1] + peak * 4 * t * (1 - t), at[2] + dz * t]), r = (0.01 + 0.015 * hash(seed + i * 7.9 + 2)) * u;
    hardFill(p, seed + i, col, ell(v[0], v[1], r, r * 1.25, 8));
  }
  inkLine(p, seed + 20, ell(g[0], g[1], 0.7 * k * u, 0.12 * k * u, 20), {weight: 0.012 * u, color: col});
};
/** Picture centre and height (px) of the MUMIA label band: the lettering is a DOM text layer (the painter has no text). */
export const jarLabel = (c: YCam): {x: number; y: number; size: number} | null => {
  const at = SHOP.jar, m = camPoint(c, add(at, [0, 0.11, 0.07]));
  return m ? {x: m[0], y: m[1], size: 0.024 * camUnit(c, at)} : null;
};

/** W5.2 goblet / wine glass (B01-SH02 on the counter, B04-SH04 in the toast): foot, stem, bowl rings, red wine to `fill` (0..1 of the bowl),
 *  a brown powder `cloud` (0..1, B01-SH02 swirl) and the brown `grit` at the bottom (B04-SH04). `base` = foot centre, `s` scale (1 = 0.14 m),
 *  `tilt` radians toward screen right about the foot. Glass reads by its lit rim and ink, the wine by colour. */
export const paintGoblet = (p: Painter, c: YCam, seed: number, base: V3, o: {s?: number; fill?: number; cloud?: number; grit?: boolean; tilt?: number; swirl?: number} = {}) => {
  const s = o.s ?? 1, t = o.tilt ?? 0, ct = Math.cos(t), st = Math.sin(t);
  const P = (r: number, y: number): Pt => W(c, [base[0] + (r * ct + y * st) * s, base[1] + (y * ct - r * st) * s, base[2]]);
  const prof: [number, number][] = [[0.035, 0], [0.035, 0.006], [0.007, 0.014], [0.006, 0.07], [0.022, 0.078], [0.038, 0.1], [0.042, 0.14]];
  const u = camUnit(c, base) * s, poly = prof.map(([r, y]) => P(-r, y)).concat(prof.slice().reverse().map(([r, y]) => P(r, y)));
  washAt(p, seed, '#e9f0ee', 70, poly, 0.1, 0.1);
  const fill = o.fill ?? 0;
  if (fill > 0) {
    const y1 = 0.078 + 0.062 * fill, rAt = (y: number) => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const [r0, a0] = prof[i - 1], [r1, a1] = prof[i]; return r0 + (r1 - r0) * ((y - a0) / (a1 - a0 || 1)); } return 0.042; };
    const ys = [0.075, 0.085, 0.1, 0.115, 0.13, 0.14].filter((y) => y < y1).concat([y1]);
    const wine: Pt[] = ys.map((y) => P(-rAt(y) * 0.92, y)).concat(ys.slice().reverse().map((y) => P(rAt(y) * 0.92, y)));
    hardFill(p, seed + 1, '#6e1322', wine);
    const top = P(0, y1), rw = rAt(y1) * 0.92 * u;
    hardFill(p, seed + 2, '#8e2232', ell(top[0], top[1], rw, rw * 0.28, 16));
    if (o.grit) { const g = P(0, 0.082); hardFill(p, seed + 3, C.powder, ell(g[0], g[1], 0.016 * u, 0.006 * u, 10)); for (let i = 0; i < 5; i++) hardFill(p, seed + 4 + i, '#5a3a1e', ell(g[0] + (i - 2) * 0.006 * u, g[1] - 0.002 * u * (i % 2), 0.0025 * u, 0.002 * u, 6)); }
    const cl = o.cloud ?? 0;
    if (cl > 0) for (let i = 0; i < 4; i++) {
      const a = (o.swirl ?? 0) * 6.28 + i * 1.57, q = P(Math.cos(a) * 0.018 * cl, 0.09 + 0.012 * i * cl);
      washAt(p, seed + 10 + i, C.powder, 120 * cl, ell(q[0], q[1], (0.012 + 0.008 * cl) * u, (0.008 + 0.006 * cl) * u, 12), 0.3, 0.2);
    }
  }
  inkLine(p, seed + 20, poly, {weight: Math.max(0.8, 0.004 * u), color: '#4a4440'});
  const rim = P(0, 0.14);
  inkLine(p, seed + 21, ell(rim[0], rim[1], 0.042 * u, 0.042 * 0.28 * u, 18), {weight: Math.max(0.8, 0.005 * u), color: '#f6f2e8'});
  inkLine(p, seed + 22, [P(-0.03, 0.1), P(-0.036, 0.13)], {closed: false, weight: Math.max(0.8, 0.004 * u), color: '#ffffff'});
};
