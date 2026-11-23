import {ell, hardFill, inkLine, INK} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camDist, camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wp, wWash, type Item} from '../kit/world';
import {paintBundle, paintCoin} from './props';

// SET-XS, the French-quarter boulevard and its new brick sewer (Film, EDU-EP38 W3.1 LF-XS / LF-DESK, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-02,
// VD38-03, VD38-10, VD38-18 and the set plan). World: metres, +x right, +y up, +z toward the main camera; origin the street surface on the
// cut plane above the sewer axis. `section: true` draws the cut face z = 0 (earth, road bed) with the open tunnel behind it (section shots);
// `section: false` continues the pavement toward the camera to z +10 (street-level shots). Morning sun from the right front (+x, +z, about
// 35 deg up): shadows fall to -x and back; the awning shade a step darker and cooler. Tunnel: cool ambient, one warm-white shaft from the grate.
// Deviation from the set plan (recorded in the brief change log): the branch pipe mouth moves from x -1.5 to x -0.9 so B02-SH01's camera
// (x 0.3..0.4, frame half-width 1.75 m at the back wall) sees it.

export const XS = {
  sky: '#cfdde6', skyWarm: '#f3e3c4', villaA: '#efe0bf', villaB: '#e4c48a', villaC: '#efd6a8', villaShade: '#cdb48d', trim: '#f7efdc', shutter: '#4f7a58',
  shutterDark: '#3b5e44', win: '#3e4a4e', roof: '#b4613f', roofDark: '#8c4a33', rail: '#2f3330', farPave: '#d9cdb5', road: '#d8ccb2', roadShade: '#c4b79c',
  kerb: '#bdb3a0', pave: '#cfc3aa', paveLine: '#b3a78f', trunk: '#6d5a48', leaf: '#5f8a3e', leafLit: '#8fb556', leafDark: '#476b33', lamp: '#2e3330',
  earth: '#3a2b21', earthDark: '#2d2119', roadBed: '#4a3a2e', stone: '#5a4a3c', brick: '#7f8b91', brickDark: '#5f6c73', brickLit: '#9aa6aa', mortar: '#6c787e',
  moss: '#5f7a4e', water: '#2d3b41', waterLit: '#58707a', shaft: '#fff1d2', awning: '#e9dfc4', awningStripe: '#b9644a', awningShade: '#a99f88',
  desk: '#8a6342', deskTop: '#a37a52', deskDark: '#5e4129', cane: '#c9a66b', tin: '#9aa1a3', ledger: '#efe7d2', ledgerRule: '#c9a8a0', sun: '#f6d9a0', fill: '#a9c3d6',
} as const;

const R = (n: number) => hash(n);
/** Pipe mouth centre (back wall) after the LF-XS deviation. */
export const PIPE: V3 = [-0.9, -1.6, -0.65];
export const LEDGE_Y = -2.2, LEDGE_Z = -0.45;
export const BOAST_MARK: V3 = [0.3, 0, -1.0];
export const DESK = {cx: 6.0, cz: -1.3, w: 0.7, d: 1.4, top: 0.76} as const;

/** A tamarind: a leaning trunk, a few limbs and a broad canopy of leaf masses with lit dabs on the sun side (+x). */
const tamarind = (p: Painter, c: YCam, at: V3, h: number, seed: number) => {
  const u = camUnit(c, at);
  if (u < 2) return;
  const base = camPoint(c, at), top = camPoint(c, [at[0] - 0.15, h * 0.55, at[2]]);
  if (base && top) {
    const w0 = 0.2 * u, w1 = 0.12 * u;
    hardFill(p, seed, XS.trunk, [[base[0] - w0 / 2, base[1]], [base[0] + w0 / 2, base[1]], [top[0] + w1 / 2, top[1]], [top[0] - w1 / 2, top[1]]]);
    hardFill(p, seed + 1, mixColor(XS.trunk, '#d8b88a', 0.3), [[base[0] + w0 * 0.15, base[1]], [base[0] + w0 / 2, base[1]], [top[0] + w1 / 2, top[1]], [top[0] + w1 * 0.1, top[1]]]);
    [[-0.9, h * 0.75], [0.8, h * 0.8], [0.1, h * 0.9]].forEach(([dx, y], i) => {
      const b = camPoint(c, [at[0] + dx, y, at[2]]);
      if (b) inkLine(p, seed + 2 + i, [top, b], {color: XS.trunk, weight: Math.max(1.5, 0.06 * u), closed: false, still: true, curve: 0.2});
    });
  }
  // canopy: dark under-mass, mid masses, lit dabs on the right
  const blobs: [number, number, number, number][] = [];
  for (let i = 0; i < 9; i++) blobs.push([(R(seed + i) - 0.5) * 3.2, h * (0.72 + R(seed + 30 + i) * 0.3), (R(seed + 60 + i) - 0.5) * 1.2, 0.8 + R(seed + 90 + i) * 0.6]);
  blobs.sort((a, b) => a[2] - b[2]);
  blobs.forEach(([dx, y, dz, r], i) => {
    const q = camPoint(c, [at[0] + dx, y, at[2] + dz]);
    if (!q) return;
    const ru = camUnit(c, [at[0] + dx, y, at[2] + dz]) * r;
    hardFill(p, seed + 10 + i * 3, i < 3 ? XS.leafDark : XS.leaf, ell(q[0], q[1], ru, ru * 0.62, 16, (R(seed + i * 5) - 0.5) * 0.4));
    hardFill(p, seed + 11 + i * 3, XS.leafLit, ell(q[0] + ru * 0.3, q[1] - ru * 0.22, ru * 0.5, ru * 0.3, 12, -0.2));
  });
  // small leaflet dabs for texture (only when near enough)
  if (u > 60) for (let i = 0; i < 26; i++) {
    const dx = (R(seed + 200 + i) - 0.5) * 3.4, y = h * (0.68 + R(seed + 230 + i) * 0.36), q = camPoint(c, [at[0] + dx, y, at[2] + 0.5]);
    if (!q) continue;
    const r = 0.12 * camUnit(c, [at[0] + dx, y, at[2] + 0.5]);
    hardFill(p, seed + 300 + i, i % 3 ? XS.leafLit : XS.leafDark, ell(q[0], q[1], r, r * 0.45, 8, R(seed + 260 + i) * 3));
  }
};

/** One two-storey villa facade at z (x0..x1): wall, plinth, arched veranda, shutters, balcony rail, cornice, roof. */
const villa = (p: Painter, c: YCam, x0: number, x1: number, z: number, wall: string, seed: number) => {
  wFill(p, c, seed, wall, qz(z, x0, x1, 0, 7.6));
  wWash(p, c, seed + 1, mixColor(wall, '#8a6a48', 0.25), 70, qz(z + 0.01, x0, x1, 0, 0.6), 0.3, 0.5); // plinth wear
  wFill(p, c, seed + 2, XS.trim, qz(z + 0.02, x0, x1, 3.6, 3.85)); // floor band
  wFill(p, c, seed + 3, XS.trim, qz(z + 0.02, x0 - 0.15, x1 + 0.15, 7.3, 7.7)); // cornice
  wFill(p, c, seed + 4, XS.roof, [[x0 - 0.2, 7.7, z + 0.2], [x1 + 0.2, 7.7, z + 0.2], [x1 - 0.5, 8.6, z - 1.5], [x0 + 0.5, 8.6, z - 1.5]]);
  // ground floor arches (veranda shade) and upper shuttered windows
  const n = Math.max(2, Math.round((x1 - x0) / 1.6)), step = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const cx = x0 + step * (i + 0.5), w = step * 0.62;
    const arch: V3[] = [[cx - w / 2, 0.25, z + 0.03], [cx + w / 2, 0.25, z + 0.03], ...Array.from({length: 9}, (_, k): V3 => { const a = (k / 8) * Math.PI; return [cx + (w / 2) * Math.cos(a), 2.6 + (w / 2) * Math.sin(a) * 0.9, z + 0.03]; })];
    wFill(p, c, seed + 10 + i * 6, mixColor(XS.win, wall, 0.25), arch);
    wFill(p, c, seed + 11 + i * 6, mixColor(XS.win, '#000000', 0.15), qz(z + 0.035, cx - w / 2 + 0.1, cx + w / 2 - 0.1, 0.25, 2.2)); // door inside the arch
    // upper window + shutters
    const ww = step * 0.34;
    wFill(p, c, seed + 12 + i * 6, XS.win, qz(z + 0.03, cx - ww / 2, cx + ww / 2, 4.4, 6.4));
    wFill(p, c, seed + 13 + i * 6, XS.shutter, qz(z + 0.04, cx - ww / 2 - ww * 0.55, cx - ww / 2, 4.4, 6.4));
    wFill(p, c, seed + 14 + i * 6, XS.shutterDark, qz(z + 0.04, cx + ww / 2, cx + ww / 2 + ww * 0.55, 4.4, 6.4));
    wFill(p, c, seed + 15 + i * 6, XS.trim, qz(z + 0.045, cx - ww / 2 - 0.08, cx + ww / 2 + 0.08, 6.4, 6.6));
  }
  // first-floor balcony rail along the facade
  wFill(p, c, seed + 60, mixColor(XS.trim, wall, 0.3), qz(z + 0.3, x0 + 0.2, x1 - 0.2, 3.85, 3.95));
  for (let k = 0; k <= Math.round((x1 - x0) / 0.25); k++) {
    const x = x0 + 0.2 + k * 0.25;
    if (x > x1 - 0.2) break;
    wInk(p, c, seed + 61 + k, [[x, 3.95, z + 0.3], [x, 4.75, z + 0.3]], {color: XS.rail, weight: 0.9, closed: false});
  }
  wInk(p, c, seed + 59, [[x0 + 0.2, 4.75, z + 0.3], [x1 - 0.2, 4.75, z + 0.3]], {color: XS.rail, weight: 1.4, closed: false});
  // sun on the right part, soft shade toward the left (sun from +x): a light glaze
  wWash(p, c, seed + 99, XS.sun, 50, qz(z + 0.05, x0 + (x1 - x0) * 0.4, x1, 0.3, 7.3), 0.5, 0.2);
};

const gasLamp = (p: Painter, c: YCam, at: V3, seed: number) => {
  const a = camPoint(c, at), b = camPoint(c, [at[0], 3.3, at[2]]), u = camUnit(c, at);
  if (!a || !b) return;
  hardFill(p, seed, XS.lamp, [[a[0] - 0.07 * u, a[1]], [a[0] + 0.07 * u, a[1]], [b[0] + 0.03 * u, b[1]], [b[0] - 0.03 * u, b[1]]]);
  const top = camPoint(c, [at[0], 3.5, at[2]]);
  if (top) {
    hardFill(p, seed + 1, '#f2e6c4', [[b[0] - 0.12 * u, b[1]], [b[0] + 0.12 * u, b[1]], [top[0] + 0.16 * u, top[1]], [top[0] - 0.16 * u, top[1]]]);
    hardFill(p, seed + 2, XS.lamp, [[top[0] - 0.2 * u, top[1]], [top[0] + 0.2 * u, top[1]], [top[0], top[1] - 0.14 * u]]);
    inkLine(p, seed + 3, [[b[0] - 0.12 * u, b[1]], [b[0] + 0.12 * u, b[1]], [top[0] + 0.16 * u, top[1]], [top[0] - 0.16 * u, top[1]]], {color: XS.lamp, weight: Math.max(1, 0.012 * u), still: true, curve: 0});
  }
};

export type DeskLoad = 'bare' | 'one' | 'four' | 'five' | 'row' | 'heap';
/** The bounty post: awning on four poles, the desk, the cane chair, the tin coin box, the ledger, a wire trap and a lamp at the desk leg. */
export const bountyItems = (o: {load?: DeskLoad; chair?: boolean; coins?: V3[]; ledger?: boolean; coinBox?: boolean} = {}): Item[] => {
  const load = o.load ?? 'bare';
  const {cx, cz, w, d, top} = DESK, x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const items: Item[] = [];
  // awning poles (each its own item so figures sort round them)
  [[4.8, -0.3], [7.2, -0.3], [4.8, -2.3], [7.2, -2.3]].forEach(([x, z], i) => items.push({at: [x, 0, z], draw: (p, c) => paintBox(p, c, 38100 + i * 4, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 2.4, z0: z - 0.03, z1: z + 0.03}, '#8a6f52')}));
  // the desk with its load
  items.push({at: [cx, 0, cz], draw: (p, c) => {
    // legs
    [[x0 + 0.04, z0 + 0.04], [x1 - 0.04, z0 + 0.04], [x0 + 0.04, z1 - 0.04], [x1 - 0.04, z1 - 0.04]].forEach(([x, z], i) => paintBox(p, c, 38120 + i * 4, {x0: x - 0.025, x1: x + 0.025, y0: 0, y1: top - 0.04, z0: z - 0.025, z1: z + 0.025}, XS.deskDark));
    // apron and top
    paintBox(p, c, 38140, {x0: x0 + 0.02, x1: x1 - 0.02, y0: top - 0.14, y1: top - 0.03, z0: z0 + 0.02, z1: z1 - 0.02}, XS.desk, {}, {grain: 40});
    paintBox(p, c, 38150, {x0: x0 - 0.02, x1: x1 + 0.02, y0: top - 0.03, y1: top, z0: z0 - 0.02, z1: z1 + 0.02}, XS.deskTop, {top: -0.05}, {grain: 50});
    // wood grain on the top
    for (let k = 0; k < 6; k++) { const xx = x0 + 0.06 + k * 0.11; wInk(p, c, 38160 + k, [[xx, top + 0.001, z0 + 0.05], [xx + 0.02, top + 0.001, z1 - 0.05]], {color: mixColor(XS.deskTop, XS.deskDark, 0.4), weight: 0.6, closed: false}); }
    // tin coin box
    if (o.coinBox !== false) paintBox(p, c, 38170, {x0: 5.85, x1: 6.07, y0: top, y1: top + 0.07, z0: -1.75, z1: -1.55}, XS.tin, {top: -0.15}, {ink: true});
    // ledger (cream page, faded red rulings, tally marks only: no writing, VD38-11)
    if (o.ledger !== false) {
      wFill(p, c, 38180, mixColor(XS.ledger, '#5e4129', 0.5), qy(top + 0.004, 5.78, 6.14, -1.2, -0.84));
      wFill(p, c, 38181, XS.ledger, qy(top + 0.012, 5.8, 6.12, -1.18, -0.86));
      for (let k = 0; k < 7; k++) wInk(p, c, 38182 + k, [[5.82, top + 0.013, -1.15 + k * 0.042], [6.1, top + 0.013, -1.15 + k * 0.042]], {color: XS.ledgerRule, weight: 0.5, closed: false});
    }
    // load: bundles laid across the desk (one design, props.ts)
    const n = load === 'one' ? 1 : load === 'four' ? 4 : load === 'five' ? 5 : load === 'row' ? 8 : 0;
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / 4), k = i % 4;
      const knot: V3 = [x0 + 0.12 + row * 0.032, top + 0.035 + row * 0.07, -0.78 - k * 0.15 - row * 0.02];
      paintBundle(p, c, {knot, along: [0.85, 0.02, -0.2 + R(38200 + i) * 0.4], across: [0, 0.25, 1], seed: 38300 + i * 120, tag: i % 2 === 0});
    }
    if (load === 'heap') {
      [7, 6, 5, 4, 4, 3, 2, 1].forEach((count, tier) => {
        for (let i = 0; i < count; i++) {
          const k = tier * 8 + i, spread = 0.22 * (1 - tier / 9), sweep = 0.6 - R(47400 + k) * 1.2;
          const knot: V3 = [cx + (count === 1 ? 0 : (2 * i / (count - 1) - 1) * spread), top + 0.026 + tier * 0.068, -1.12 + R(47490 + k) * 0.28];
          paintBundle(p, c, {knot, along: [sweep, 0.22 + 0.44 * R(47580 + k), -0.8], across: [1, 0, 0.15],
            seed: 47680 + 120 * k, len: 0.20 + R(47700 + k) * 0.06, n: 7, tag: i % 3 === 0});
        }
      });
    }
    (o.coins ?? []).forEach((v, i) => paintCoin(p, c, 38900 + i * 5, v));
  }});
  // cane chair behind the desk (the sitter faces -x)
  if (o.chair !== false) items.push({at: [6.68, 0, cz], bias: 0.05, draw: (p, c) => {
    const cxh = 6.68, sz = 0.22;
    [[cxh - sz, cz - sz], [cxh + sz, cz - sz], [cxh - sz, cz + sz], [cxh + sz, cz + sz]].forEach(([x, z], i) => paintBox(p, c, 38400 + i * 4, {x0: x - 0.018, x1: x + 0.018, y0: 0, y1: 0.45, z0: z - 0.018, z1: z + 0.018}, '#8a6a3e'));
    paintBox(p, c, 38420, {x0: cxh - sz, x1: cxh + sz, y0: 0.42, y1: 0.46, z0: cz - sz, z1: cz + sz}, XS.cane, {top: -0.08});
    paintBox(p, c, 38430, {x0: cxh + sz - 0.03, x1: cxh + sz, y0: 0.46, y1: 0.95, z0: cz - sz, z1: cz + sz}, XS.cane);
    for (let k = 0; k < 5; k++) wInk(p, c, 38440 + k, [[cxh + sz - 0.031, 0.5 + k * 0.09, cz - sz], [cxh + sz - 0.031, 0.5 + k * 0.09, cz + sz]], {color: '#9a7a48', weight: 0.6, closed: false});
  }});
  // wire trap and an oil lamp leaning on the desk's -z leg
  items.push({at: [x0 + 0.05, 0, z0 - 0.15], draw: (p, c) => {
    const t0: V3 = [x0 - 0.15, 0, z0 - 0.12];
    paintBox(p, c, 38460, {x0: t0[0], x1: t0[0] + 0.3, y0: 0, y1: 0.14, z0: t0[2] - 0.08, z1: t0[2] + 0.08}, '#7b7f7c', {top: -0.2, front: -0.1}, {ink: true});
    for (let k = 1; k < 6; k++) wInk(p, c, 38470 + k, [[t0[0] + k * 0.05, 0.005, t0[2] + 0.081], [t0[0] + k * 0.05, 0.14, t0[2] + 0.081]], {color: '#4c504e', weight: 0.6, closed: false});
    const l0: V3 = [x0 + 0.1, 0, z0 - 0.1];
    paintBox(p, c, 38480, {x0: l0[0] - 0.05, x1: l0[0] + 0.05, y0: 0, y1: 0.05, z0: l0[2] - 0.05, z1: l0[2] + 0.05}, '#6a5a3a');
    paintBox(p, c, 38484, {x0: l0[0] - 0.035, x1: l0[0] + 0.035, y0: 0.05, y1: 0.17, z0: l0[2] - 0.035, z1: l0[2] + 0.035}, '#d8e2df', {}, {ink: true});
  }});
  return items;
};

/** The awning canvas (drawn after the items under it in depth order, as its own item high up). */
const awning = (p: Painter, c: YCam) => {
  const top = 2.4, sag = 0.08;
  const roof: V3[] = [[4.7, top, -0.2], [7.3, top, -0.2], [7.3, top + 0.05, -2.4], [4.7, top + 0.05, -2.4]];
  const q = wFill(p, c, 38500, c.y > top ? XS.awning : XS.awningShade, roof);
  if (q.length >= 3) for (let k = 0; k < 6; k++) { const x = 4.7 + k * 0.52; wFill(p, c, 38501 + k, mixColor(XS.awningStripe, c.y > top ? '#ffffff' : '#000000', 0.12), [[x, top + 0.002, -0.2], [x + 0.22, top + 0.002, -0.2], [x + 0.22, top + 0.052, -2.4], [x, top + 0.052, -2.4]]); }
  // the scalloped valance along the front edge (+z) and the -x side
  const val: V3[] = [];
  for (let k = 0; k <= 12; k++) { const x = 4.7 + (k / 12) * 2.6; val.push([x, top - (k % 2 ? sag + 0.12 : 0.18), -0.2]); }
  wFill(p, c, 38510, XS.awning, [[4.7, top, -0.2], [7.3, top, -0.2], ...val.slice().reverse()]);
  for (let k = 0; k < 6; k++) { const x = 4.7 + k * 0.52; wFill(p, c, 38511 + k, XS.awningStripe, [[x, top, -0.199], [x + 0.22, top, -0.199], [x + 0.22, top - 0.24, -0.199], [x, top - 0.18, -0.199]]); }
  wFill(p, c, 38520, mixColor(XS.awning, '#000000', 0.08), [[4.7, top, -0.2], [4.7, top + 0.05, -2.4], [4.7, top - 0.2, -2.4], [4.7, top - 0.2, -0.2]]);
};

export type XsOpts = {section: boolean; t?: number; load?: DeskLoad; extra?: Item[]; coins?: V3[]; tunnel?: (p: Painter, c: YCam) => void; shadeCool?: number; ledger?: boolean; coinBox?: boolean};
type SectionFraming = {cutFaceBottom?: number; tunnelReveal?: number};

/** Paint SET-XS through the yaw camera. `extra` items (cast, rats on the street) are depth-sorted with the bounty post. */
export const paintXS = (p: Painter, c: YCam, o: XsOpts & SectionFraming) => {
  // sky behind the villas, warm low haze
  wFill(p, c, 38000, XS.sky, qz(-60, -80, 80, -5, 40));
  wWash(p, c, 38001, XS.skyWarm, 120, qz(-59.9, -80, 80, -5, 9), 0.5, 0.2);
  // far villas (the row continues both ways for the street-level angles)
  const walls = [XS.villaA, XS.villaB, XS.villaC];
  for (let i = 0; i < 9; i++) { const x0 = -26 + i * 6.5; villa(p, c, x0, x0 + 5.9, -11, walls[i % 3], 38010 + i * 120); }
  // far pavement, kerb, far tamarinds
  wFill(p, c, 39100, XS.farPave, qy(0, -40, 40, -11, -9));
  wFill(p, c, 39101, XS.kerb, qz(-9, -40, 40, -0.15, 0));
  for (let i = 0; i < 8; i++) tamarind(p, c, [-21 + i * 6.3, 0, -9.6], 4.4, 39200 + i * 400);
  // road with cart ruts and a few setts at the edges
  wFill(p, c, 39120, XS.road, qy(-0.15, -40, 40, -9, -2.5));
  wWash(p, c, 39121, XS.roadShade, 120, qy(-0.149, -40, 40, -8.6, -7.6), 0.5, 0.5);
  [-6.2, -5.5, -4.6, -3.9].forEach((z, i) => wInk(p, c, 39122 + i, [[-40, -0.148, z], [40, -0.148, z]], {color: mixColor(XS.road, '#8a7a60', 0.4), weight: 0.7, closed: false}));
  // near kerb and pavement (to z 0 in section shots, to z +10 at street level)
  wFill(p, c, 39130, XS.kerb, qz(-2.5, -40, 40, -0.15, 0));
  const zNear = o.section ? 0 : 10;
  wFill(p, c, 39131, XS.pave, qy(0, -40, 40, -2.5, zNear));
  for (let k = 0; k < 40; k++) { const x = -20 + k * 1.0; wInk(p, c, 39132 + k, [[x, 0.001, -2.5], [x, 0.001, zNear]], {color: XS.paveLine, weight: 0.6, closed: false}); }
  for (let k = 0; k < (o.section ? 3 : 14); k++) { const z = -2.5 + k * 0.9 + 0.45; wInk(p, c, 39180 + k, [[-40, 0.001, z], [40, 0.001, z]], {color: XS.paveLine, weight: 0.6, closed: false}); }
  // tree shadows on the near pavement (sun from +x+z: shadows toward -x and back)
  [-4.0, 2.5, 8.5].forEach((x, i) => wWash(p, c, 39190 + i, '#7c7462', 70, flatPoly(x - 1.0, -1.4, 1.6, 0.8), 0.4, 0.3));
  // street level: fallen tamarind leaflets and pods on the pavement, and the near tamarind's dappled shadow across the foreground
  if (!o.section) {
    for (let k = 0; k < 70; k++) {
      const x = 2 + R(39600 + k) * 7, z = -2.3 + R(39700 + k) * 5.5, q = camPoint(c, [x, 0.002, z]);
      if (!q) continue;
      const r = camUnit(c, [x, 0, z]) * (k % 5 ? 0.025 : 0.06);
      hardFill(p, 39800 + k, k % 5 ? (k % 2 ? '#b8a26a' : '#9aa25a') : '#8a6440', ell(q[0], q[1], r, r * (k % 5 ? 0.35 : 0.22), 8, R(39900 + k) * 3));
    }
    wWash(p, c, 39598, '#6b7480', 120, qy(0.003, -10, 20, 0.4, 2.2), 0.5, 0.3);
    for (let k = 0; k < 16; k++) { const x = 3 + R(39560 + k) * 6, z = 0.5 + R(39580 + k) * 1.6; wWash(p, c, 39540 + k, '#d8c49a', 60, flatPoly(x, z, 0.12 + R(39520 + k) * 0.1, 0.08), 0.4, 0.3); }
  }
  // the grate in the road above the drop shaft
  wFill(p, c, 39195, '#3a3d3b', qy(-0.148, 1.8, 2.2, -3.0, -2.6));
  for (let k = 1; k < 5; k++) wInk(p, c, 39196 + k, [[1.8 + k * 0.08, -0.147, -3.0], [1.8 + k * 0.08, -0.147, -2.6]], {color: '#6a6d6a', weight: 0.6, closed: false});

  // depth-sorted street items: gas lamp, near tamarinds, bounty post, cast
  const items: Item[] = [
    // R3.1 (viewer check W3.1 #6): the gas lamp moves x -1.0 -> -1.65 so its top clears the channel mark in LF-XS
    {at: [-1.65, 0, -2.2], draw: (q, cc) => gasLamp(q, cc, [-1.65, 0, -2.2], 39300)},
    ...[-4.0, 2.5, 8.5].map((x, i): Item => ({at: [x, 0, -2.0], draw: (q, cc) => tamarind(q, cc, [x, 0, -2.0], 4.0, 39400 + i * 400)})),
    ...(o.section ? [] : [{at: [3.0, 0, 2.0] as V3, draw: (q: Painter, cc: YCam) => tamarind(q, cc, [3.0, 0, 2.0], 4.0, 40700)}]),
    ...bountyItems({load: o.load, coins: o.coins, ledger: o.ledger, coinBox: o.coinBox}),
    {at: [6.0, 0, -0.25], draw: (q, cc) => awning(q, cc)},
    ...(o.extra ?? []),
  ];
  // awning shade on the pavement under the post (before items)
  wWash(p, c, 39500, mixColor('#6f7a80', '#3a3a3a', 0.2), 95 + (o.shadeCool ?? 0), qy(0.002, 4.5, 7.1, -2.5, -0.1), 0.3, 0.3);
  paintSorted(p, c, items);

  if (o.section) paintSection(p, c, o);
};

const flatPoly = (cx: number, cz: number, rx: number, rz: number): V3[] => Array.from({length: 16}, (_, i): V3 => [cx + rx * Math.cos((i / 16) * 6.283), 0.002, cz + rz * Math.sin((i / 16) * 6.283)]);

/** The cut face z = 0 and the open tunnel behind it (section shots only). Earth bands keep a low luma under the caption band (VD38-06). */
export const paintSection = (p: Painter, c: YCam, o: XsOpts & SectionFraming) => {
  const X0 = -9, X1 = 12, crown = -1.0, inv = -2.5, back = -0.65;
  // tunnel interior: back wall (egg vault shading), ledge, channel, pipe mouth, shaft light
  wFill(p, c, 40000, XS.brick, qz(back, X0, X1, inv, crown));
  wWash(p, c, 40001, XS.brickDark, 140, qz(back + 0.001, X0, X1, crown - 0.32, crown), 0.5, 0.3); // vault top in shade
  wWash(p, c, 40002, XS.brickDark, 110, qz(back + 0.001, X0, X1, inv, inv + 0.25), 0.5, 0.3);
  // brick courses and staggered joints
  for (let r = 0; r < 12; r++) {
    const y = inv + 0.12 * (r + 1);
    if (y >= crown) break;
    wInk(p, c, 40010 + r, [[X0, y, back + 0.002], [X1, y, back + 0.002]], {color: XS.mortar, weight: 0.5, closed: false});
    for (let k = 0; k < 40; k++) {
      const x = -4.5 + k * 0.25 + (r % 2) * 0.125;
      if (R(40100 + r * 40 + k) < 0.25) wFill(p, c, 40600 + r * 40 + k, R(40200 + r * 40 + k) < 0.5 ? XS.brickLit : XS.brickDark, qz(back + 0.003, x + 0.01, x + 0.23, y - 0.11, y - 0.01));
      wInk(p, c, 41200 + r * 40 + k, [[x, y - 0.12, back + 0.002], [x, y, back + 0.002]], {color: XS.mortar, weight: 0.4, closed: false});
    }
  }
  // moss lines and damp stains
  [-1.95, -2.05].forEach((y, i) => wWash(p, c, 41800 + i, XS.moss, 120, qz(back + 0.004, X0, X1, y - 0.04, y + 0.03), 0.6, 0.6));
  for (let k = 0; k < 7; k++) { const x = -4 + k * 1.3 + R(41810 + k) * 0.6; wWash(p, c, 41820 + k, mixColor(XS.brickDark, XS.moss, 0.4), 80, qz(back + 0.005, x, x + 0.25, -2.2, -1.25 - R(41830 + k) * 0.3), 0.6, 0.6); }
  // the branch pipe mouth (the rats' window)
  const pm = wp(c, Array.from({length: 18}, (_, i): V3 => [PIPE[0] + 0.15 * Math.cos((i / 18) * 6.283), PIPE[1] + 0.15 * Math.sin((i / 18) * 6.283), back + 0.006]));
  if (pm.length >= 3) {
    const rim = wp(c, Array.from({length: 18}, (_, i): V3 => [PIPE[0] + 0.2 * Math.cos((i / 18) * 6.283), PIPE[1] + 0.2 * Math.sin((i / 18) * 6.283), back + 0.005]));
    hardFill(p, 41850, XS.brickLit, rim);
    hardFill(p, 41851, '#1f272a', pm);
    inkLine(p, 41852, rim, {color: XS.mortar, weight: 0.8, still: true});
  }
  // channel in the invert (dark water with a sheen) and the floor either side
  wFill(p, c, 41860, mixColor(XS.brick, XS.brickDark, 0.5), qy(inv, X0, X1, back, 0));
  wFill(p, c, 41861, XS.water, qy(inv + 0.005, X0, X1, -0.5, -0.1));
  for (let k = 0; k < 6; k++) wInk(p, c, 41862 + k, [[-3 + k * 1.4, inv + 0.006, -0.32], [-2.4 + k * 1.4, inv + 0.006, -0.3]], {color: XS.waterLit, weight: 0.8, closed: false});
  // the dry ledge along the back wall (rat walkway)
  paintBox(p, c, 41870, {x0: X0, x1: X1, y0: LEDGE_Y - 0.08, y1: LEDGE_Y, z0: back, z1: LEDGE_Z + 0.12}, XS.brickLit, {top: -0.12, front: 0.05});
  // drop shaft: the warm daylight beam from the grate down to the channel
  wWash(p, c, 41880, XS.shaft, 120, qz(back + 0.007, 1.8, 2.2, inv, crown), 0.6, 0.2);
  wWash(p, c, 41881, XS.shaft, 90, [[1.75, crown, -0.2], [2.25, crown, -0.2], [2.45, inv, -0.2], [1.55, inv, -0.2]], 0.7, 0.2);
  wWash(p, c, 41882, '#ffe9b8', 120, flatOn(2.0, inv + 0.01, -0.3, 0.35, 0.15), 0.6, 0.2);
  o.tunnel?.(p, c);

  // the cut face: road bed and earth above the crown, earth below the invert, brick cut edges
  wFill(p, c, 42000, XS.earth, qz(0, X0, X1, crown, -0.3));
  wFill(p, c, 42001, XS.roadBed, qz(0.001, X0, X1, -0.3, 0));
  const lowerFace = o.cutFaceBottom === undefined
    ? qz(0, X0, X1, -8, inv)
    : [[X0 + o.cutFaceBottom, o.cutFaceBottom, 0], [X1 - o.cutFaceBottom, o.cutFaceBottom, 0],
      [X1, inv, 0], [X0, inv, 0]] satisfies V3[];
  wFill(p, c, 42002, XS.earthDark, lowerFace);
  // setts and stones in the road bed and earth, roots near the trees (low value, low detail)
  for (let k = 0; k < 60; k++) {
    const x = X0 + R(42010 + k) * (X1 - X0), y = -0.05 - R(42110 + k) * 0.2, r = 0.04 + R(42210 + k) * 0.04;
    const q = camPoint(c, [x, y, 0.002]);
    if (q) hardFill(p, 42300 + k, mixColor(XS.roadBed, '#6a5a4a', 0.35), ell(q[0], q[1], r * camUnit(c, [x, y, 0]), r * 0.7 * camUnit(c, [x, y, 0]), 8));
  }
  for (let k = 0; k < 26; k++) {
    const x = X0 + R(42400 + k) * (X1 - X0), y = -0.4 - R(42500 + k) * 0.5, r = 0.03 + R(42600 + k) * 0.05;
    const q = camPoint(c, [x, y, 0.002]);
    if (q) hardFill(p, 42700 + k, XS.stone, ell(q[0], q[1], r * camUnit(c, [x, y, 0]), r * 0.6 * camUnit(c, [x, y, 0]), 8));
  }
  [-4.0, 2.5, 8.5].forEach((x, i) => {
    const pts: V3[] = [[x, -0.3, 0.002], [x - 0.3, -0.55, 0.002], [x - 0.7, -0.7, 0.002]];
    const pts2: V3[] = [[x, -0.3, 0.002], [x + 0.35, -0.6, 0.002], [x + 0.5, -0.85, 0.002]];
    wInk(p, c, 42800 + i * 2, pts, {color: '#4e3a2a', weight: 2.2, closed: false});
    wInk(p, c, 42801 + i * 2, pts2, {color: '#4e3a2a', weight: 1.8, closed: false});
  });
  // brick ring cut edges at the crown and invert
  wFill(p, c, 42900, XS.brickDark, qz(0.002, X0, X1, crown, crown + 0.12));
  wFill(p, c, 42901, XS.brickDark, qz(0.002, X0, X1, inv - 0.12, inv));
  for (let k = 0; k < 90; k++) { const x = X0 + k * 0.24; wInk(p, c, 42910 + k, [[x, crown, 0.003], [x, crown + 0.12, 0.003]], {color: XS.earthDark, weight: 0.5, closed: false}); }
  const cover = 1 - (o.tunnelReveal ?? 1);
  if (cover > 0) {
    const opening = wp(c, qz(0.004, X0, X1, inv - 0.12, crown + 0.12));
    if (opening.length >= 3) p.layer(cover, 42998).flat(XS.earthDark, opening);
  }
  // a faint top edge line where the pavement meets the cut
  wInk(p, c, 42999, [[X0, 0.001, 0.003], [X1, 0.001, 0.003]], {color: mixColor(XS.pave, INK, 0.4), weight: 1.0, closed: false});
};
const flatOn = (cx: number, y: number, cz: number, rx: number, rz: number): V3[] => Array.from({length: 16}, (_, i): V3 => [cx + rx * Math.cos((i / 16) * 6.283), y, cz + rz * Math.sin((i / 16) * 6.283)]);

/** Distance helper re-export for shot files. */
export {camDist, hull, qx};
