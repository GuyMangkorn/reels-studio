import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wp, wWash, type Item} from '../kit/world';
import {paintYard} from './spacey';

// EDU-EP34 Space H, finished grade (Film, W3 group 2 LF01/LF02/LF05, 2026-11-21; EDU-EP34-BRIEF-R1.1 VD34-02, set plan "Space H").
// One Thai townhouse ground floor on a hot afternoon, in the brief's metres: origin on the floor mid-room, +x right, +y up, +z toward the
// master camera; back wall z -3.0 with the open window W0 (x +0.4..+1.8, sill 0.9, head 2.1; no glass, VD34-02), left wall x -3.0, right wall
// x +3.0, ceiling 2.7. Kitchen corner (mint fridge, tiled wall, counter, mat M1, cat bowls, gecko G0), the rug R0, the study corner (desk,
// fan, school bag) and the yard beyond the window (Space Y, `spacey.ts`, same world). Lived-in detail (UT12) is kept at its surface's value
// so ส้มโอ stays the brightest saturated mass (UT12a). Light: the sun shaft through W0 (warm key, the floor patch P0), floor bounce, a cool
// fill from the kitchen side.

export const H = {
  wall: '#c6cdb0', wallSide: '#b4bb9f', wallRight: '#bcc3a6', stain: '#a9ae92', skirt: '#9c9a86', tile: '#ece9df', grout: '#cfcbbd',
  floor: '#d9d1c0', floorGrout: '#c3baa7', floorWear: '#cbc2ae', ceil: '#e3e1d4',
  fridge: '#a6d3bf', fridgeShade: '#86b5a2', fridgeTop: '#c4e3d4', counter: '#d8cbb2', cabinet: '#b89a74', cabinetDark: '#8e7253',
  mat: '#bb6a4a', matStripe: '#e2c6a0', rug: '#b9634a', rugCream: '#e8d6b4', sun: '#f6e3b0', sunEdge: '#efd59a',
  desk: '#a77c53', deskTop: '#bd9468', frame: '#e6dccb', frameShade: '#c9bea9',
} as const;
export type SpaceHOpts = {
  /** Sun patch centre on the floor (VD34-15 moves it in B06; default P0 (+0.9, 0, -2.1)). */
  sun?: [number, number];
  /** Paint the yard beyond the window (default true). */
  yard?: boolean;
  /** Ambient clock (s): fan blades, leaves. */
  t?: number;
  /** Desk top height (m). Default 0.56: the plan's 0.72 lowered with the 0.30 m kit seat (PR01 finding, user-accepted) so the desk keeps
   *  the real 0.26 m above the seat. */
  deskTop?: number;
};
export const DESK_TOP = 0.56;
export const C0: V3 = [1.8, 0, -1.0];
export const C1: V3 = [1.2, 0, -0.4];
export const G0: V3 = [-1.75, 2.15, -2.98];
export const L1: V3 = [-2.1, 0, -1.8];
export const S1: V3 = [-1.0, 0, -0.4];

const contact = (p: Painter, c: YCam, seed: number, at: V3, rx: number, rz: number, op = 70, col = '#6b5d48') => {
  const q = wp(c, Array.from({length: 18}, (_, i): V3 => [at[0] + rx * Math.cos(i / 18 * 6.283), at[1] + 0.002, at[2] + rz * Math.sin(i / 18 * 6.283)]));
  if (q.length >= 3) washAt(p, seed, col, op, q, 0.35, 0.2);
};
/** A vertical cylinder (hull of its end circles) with a lit top ellipse. */
export const cylinder = (p: Painter, c: YCam, seed: number, at: V3, r: number, h: number, col: string, top?: string, o: {ink?: boolean; rTop?: number} = {}) => {
  const ring = (y: number, rr: number) => Array.from({length: 20}, (_, i): V3 => [at[0] + rr * Math.cos(i / 20 * 6.283), y, at[2] + rr * Math.sin(i / 20 * 6.283)]);
  const pts = [...ring(at[1], r), ...ring(at[1] + h, o.rTop ?? r)].map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
  if (pts.length < 6) return;
  const body = hull(pts);
  hardFill(p, seed, col, body);
  const tq = wp(c, ring(at[1] + h, o.rTop ?? r));
  if (top && c.y > at[1] + h && tq.length >= 3) hardFill(p, seed + 1, top, tq);
  if (o.ink) inkLine(p, seed + 2, body, {color: mixColor(col, INK, 0.55), weight: 0.6, still: true, curve: 0.1});
};

/** Back wall with the window opening, side walls, ceiling, skirting, kitchen tiles, floor tiles with wear, stains. */
const shell = (p: Painter, c: YCam, o: SpaceHOpts) => {
  const S = H;
  // floor + grout + wear
  wFill(p, c, 34001, S.floor, qy(0, -3, 3, -3, 3));
  for (let i = 0; i <= 10; i++) {
    wFill(p, c, 34010 + i, S.floorGrout, qy(0.001, -3 + i * 0.6, -2.993 + i * 0.6, -3, 3));
    wFill(p, c, 34022 + i, S.floorGrout, qy(0.001, -3, 3, -3 + i * 0.6, -2.993 + i * 0.6));
  }
  [[-2.4, -2.0, 0.9, 0.5], [-0.6, -1.6, 1.5, 0.7], [1.3, -0.8, 1.1, 0.8], [-1.6, 0.6, 1.2, 0.6]].forEach(([x, z, w, d], i) =>
    wWash(p, c, 34040 + i, S.floorWear, 70, qy(0.0015, x - w / 2, x + w / 2, z - d / 2, z + d / 2), 0.4, 0.6));
  // walls (back wall in four pieces round W0)
  wFill(p, c, 34050, S.wallSide, qx(-3, 0, 2.7, -3, 3));
  wFill(p, c, 34051, S.wallRight, qx(3, 0, 2.7, -3, 3));
  wFill(p, c, 34052, S.wall, qz(-3, -3, 0.4, 0, 2.7));
  wFill(p, c, 34053, S.wall, qz(-3, 1.8, 3, 0, 2.7));
  wFill(p, c, 34054, S.wall, qz(-3, 0.4, 1.8, 0, 0.9));
  wFill(p, c, 34055, S.wall, qz(-3, 0.4, 1.8, 2.1, 2.7));
  wFill(p, c, 34056, S.ceil, qy(2.7, -3, 3, -3, 3));
  // wall stains and damp near the floor (lived-in, low contrast)
  [[2.2, 1.9, 0.5, 0.4], [-0.3, 2.3, 0.7, 0.3], [2.6, 0.35, 0.6, 0.3]].forEach(([x, y, w, h], i) =>
    wWash(p, c, 34060 + i, S.stain, 45, qz(-2.995, x - w / 2, x + w / 2, y - h / 2, y + h / 2), 0.5, 0.6));
  wWash(p, c, 34064, S.stain, 40, qx(2.995, 0.08, 0.4, -2.6, -0.2), 0.5, 0.6);
  wWash(p, c, 34065, S.stain, 40, qx(-2.995, 1.6, 2.0, -1.4, -0.6), 0.5, 0.6);
  // kitchen tiles to 1.5 m on the back wall (x -3..0) and the left wall (z -3..-1.2)
  wFill(p, c, 34070, S.tile, qz(-2.99, -3, 0, 0.1, 1.5));
  wFill(p, c, 34071, mixColor(S.tile, S.wallSide, 0.35), qx(-2.99, 0.1, 1.5, -3, -1.2));
  for (let k = 1; k < 7; k++) wFill(p, c, 34072 + k, S.grout, qz(-2.985, -3, 0, 0.1 + k * 0.2, 0.106 + k * 0.2));
  for (let k = 1; k < 15; k++) wFill(p, c, 34080 + k, S.grout, qz(-2.985, -3 + k * 0.2, -2.994 + k * 0.2, 0.1, 1.5));
  for (let k = 1; k < 7; k++) wFill(p, c, 34096 + k, mixColor(S.grout, S.wallSide, 0.3), qx(-2.985, 0.1 + k * 0.2, 0.106 + k * 0.2, -3, -1.2));
  // skirting
  wFill(p, c, 34104, S.skirt, qz(-2.98, 0, 3, 0, 0.08));
  wFill(p, c, 34105, S.skirt, qx(2.98, 0, 0.08, -3, 3));
  wFill(p, c, 34106, mixColor(S.skirt, S.tile, 0.3), qz(-2.985, -3, 0, 0, 0.1));
  // sun patch P0 (key light through W0) and its soft edge
  const [sx, sz] = o.sun ?? [0.9, -2.1];
  const patch = (g: number): V3[] => [[sx - 0.55 - g, 0.002, sz - 0.3 - g], [sx + 0.45 + g, 0.002, sz - 0.3 - g], [sx + 0.55 + g, 0.002, sz + 0.3 + g], [sx - 0.45 - g, 0.002, sz + 0.3 + g]];
  wWash(p, c, 34110, S.sunEdge, 110, patch(0.08), 0.5, 0.2);
  wFill(p, c, 34111, S.sun, patch(0));
  // window light on the right wall and back-wall reveal
  wWash(p, c, 34112, '#f0e4bf', 70, qz(-2.97, 0.25, 1.95, 0.75, 2.25), 0.5, 0.2);
};

/** W0: the opening's reveal, frame, sill and the louvred shutters swung open outside (no glass in the opening, DF-20261030-painted-glass-sheen-veil). */
const windowW0 = (p: Painter, c: YCam) => {
  const S = H;
  // reveal (wall thickness 0.1 m: z -3.0 .. -3.1)
  wFill(p, c, 34120, mixColor(S.wall, '#7d7f6a', 0.25), qx(0.4, 0.9, 2.1, -3.1, -3));
  wFill(p, c, 34121, mixColor(S.wall, '#fff1d0', 0.25), qx(1.8, 0.9, 2.1, -3.1, -3));
  wFill(p, c, 34122, mixColor(S.wall, '#7d7f6a', 0.35), qy(2.1, 0.4, 1.8, -3.1, -3));
  // wooden frame
  const fr = S.frame, fs = S.frameShade;
  paintBox(p, c, 34124, {x0: 0.33, x1: 0.4, y0: 0.88, y1: 2.17, z0: -3.03, z1: -2.97}, fr, {left: 0.18, right: 0.1});
  paintBox(p, c, 34126, {x0: 1.8, x1: 1.87, y0: 0.88, y1: 2.17, z0: -3.03, z1: -2.97}, fr, {left: 0.18, right: 0.1});
  paintBox(p, c, 34128, {x0: 0.33, x1: 1.87, y0: 2.1, y1: 2.17, z0: -3.03, z1: -2.97}, fr, {bottom: 0.25});
  // sill (proud by 0.08) with a pot of herbs and a cup on it
  paintBox(p, c, 34130, {x0: 0.3, x1: 1.9, y0: 0.86, y1: 0.9, z0: -3.05, z1: -2.9}, fs, {top: -0.15});
  cylinder(p, c, 34134, [0.62, 0.9, -2.98], 0.055, 0.09, '#b3654a', '#5c4532', {ink: true, rTop: 0.065});
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283, tip: V3 = [0.62 + 0.06 * Math.cos(a), 1.06 + 0.03 * (i % 2), -2.98 + 0.04 * Math.sin(a)];
    const q = [camPoint(c, [0.62, 0.99, -2.98]), camPoint(c, tip)];
    if (q[0] && q[1]) inkLine(p, 34140 + i, q as Pt[], {color: '#5e8a4a', weight: 2.2, closed: false, still: true, curve: 0.2});
  }
  // the louvred shutters are swung fully open against the outside wall, out of sight from inside (VD34-02)
};

/** The gecko G0 (`new: house-gecko`, VD34-12): a small painted card on the wall (the brief's fallback; the EP15 tokay recolour is Boss's). */
export const paintGecko = (p: Painter, c: YCam, at: V3 = G0, seed = 34160) => {
  const g = camPoint(c, at);
  if (!g) return null;
  const u = camUnit(c, at), k = u * 0.1; // body length 0.10 m (head to vent; the tail adds 0.07), head down-left toward the fridge top
  const rot = (x: number, y: number): Pt => { const a = -2.35; return [g[0] + k * (x * Math.cos(a) - y * Math.sin(a)), g[1] - k * (x * Math.sin(a) + y * Math.cos(a))]; };
  const col = '#d9c2ac', dark = '#9c8371';
  const tail = [rot(-0.35, 0), rot(-0.6, 0.06), rot(-0.85, 0.16), rot(-1.0, 0.3)];
  inkLine(p, seed, tail, {color: col, weight: Math.max(2, k * 0.12), closed: false, still: true, curve: 0.4});
  [[0.18, 1], [0.18, -1], [-0.22, 1], [-0.22, -1]].forEach(([x, s], i) => {
    const q = [rot(x, 0), rot(x + 0.1, 0.18 * s), rot(x + 0.16, 0.24 * s)];
    inkLine(p, seed + 1 + i, q, {color: dark, weight: Math.max(1.6, k * 0.06), closed: false, still: true, curve: 0.3});
  });
  hardFill(p, seed + 6, col, Array.from({length: 16}, (_, i): Pt => rot(0.42 * Math.cos(i / 16 * 6.283) - 0.02, 0.15 * Math.sin(i / 16 * 6.283))));
  hardFill(p, seed + 7, col, Array.from({length: 12}, (_, i): Pt => rot(0.5 + 0.15 * Math.cos(i / 12 * 6.283), 0.12 * Math.sin(i / 12 * 6.283))));
  const e1 = rot(0.52, 0.05), e2 = rot(0.52, -0.05);
  hardFill(p, seed + 8, '#2a221d', ell(e1[0], e1[1], Math.max(1.2, k * 0.025), Math.max(1.2, k * 0.025), 8));
  hardFill(p, seed + 9, '#2a221d', ell(e2[0], e2[1], Math.max(1.2, k * 0.025), Math.max(1.2, k * 0.025), 8));
  return {g, px: k};
};

/** Kitchen corner: counter with cabinets, rice cooker, kettle, drying rack, shelf, the fridge with magnets, the cat bowls, mat M1. */
const kitchen = (): Item[] => {
  const S = H;
  return [
    {at: [-0.8, 0, -2.7], draw: (p, c) => {
      // upper shelf with bowls, a towel on a rail
      paintBox(p, c, 34200, {x0: -1.6, x1: -0.2, y0: 1.62, y1: 1.66, z0: -3, z1: -2.78}, S.cabinet, {bottom: 0.3});
      [-1.45, -1.25, -1.05].forEach((x, i) => cylinder(p, c, 34203 + i * 3, [x, 1.66, -2.9], 0.07, 0.05, ['#e8e2d4', '#c4d6dd', '#e8e2d4'][i], '#f4f0e6', {rTop: 0.08}));
      cylinder(p, c, 34212, [-0.55, 1.66, -2.9], 0.06, 0.16, '#c9a96a', '#a8864d', {ink: true});
      // counter
      paintBox(p, c, 34220, {x0: -1.8, x1: 0.2, y0: 0, y1: 0.82, z0: -3, z1: -2.4}, S.cabinet, {front: 0.05}, {ink: true});
      paintBox(p, c, 34226, {x0: -1.82, x1: 0.22, y0: 0.82, y1: 0.86, z0: -3, z1: -2.38}, S.counter, {top: -0.08});
      wFill(p, c, 34232, S.cabinetDark, qz(-2.395, -1.8, 0.2, 0, 0.08));
      for (let i = 1; i < 4; i++) wInk(p, c, 34233 + i, [[-1.8 + i * 0.5, 0.1, -2.395], [-1.8 + i * 0.5, 0.78, -2.395]], {closed: false, weight: 0.6, color: S.cabinetDark});
      for (let i = 0; i < 4; i++) wFill(p, c, 34238 + i, '#d8d0bc', qz(-2.392, -1.6 + i * 0.5, -1.5 + i * 0.5, 0.66, 0.68));
      // rice cooker, kettle, drying rack with plates, a bottle
      cylinder(p, c, 34250, [-1.45, 0.86, -2.72], 0.13, 0.2, '#efe8da', '#f7f3ea', {ink: true, rTop: 0.12});
      wFill(p, c, 34253, '#d16a54', qz(-2.59, -1.49, -1.41, 0.97, 1.0));
      cylinder(p, c, 34255, [-0.95, 0.86, -2.75], 0.08, 0.2, '#c9cfd2', '#e3e7e8', {ink: true, rTop: 0.06});
      paintBox(p, c, 34258, {x0: -0.6, x1: -0.15, y0: 0.86, y1: 0.9, z0: -2.85, z1: -2.55}, '#b9c2c6', {}, {ink: true});
      for (let i = 0; i < 4; i++) wFill(p, c, 34262 + i, ['#efeae0', '#dfe6ea', '#efeae0', '#e9dcc6'][i], qx(-0.52 + i * 0.09, 0.9, 1.1 - (i % 2) * 0.03, -2.82, -2.58));
      cylinder(p, c, 34270, [0.05, 0.86, -2.8], 0.035, 0.24, '#6c4a2e', '#3e2a1c', {rTop: 0.02});
    }},
    {at: [-2.2, 0, -2.6], draw: (p, c) => {
      contact(p, c, 34280, [-2.2, 0, -2.62], 0.42, 0.38, 80);
      paintBox(p, c, 34282, {x0: -2.55, x1: -1.85, y0: 0.04, y1: 1.75, z0: -2.95, z1: -2.3}, S.fridge, {top: -0.18, right: 0.14, left: 0.2}, {ink: true});
      wFill(p, c, 34290, S.fridgeShade, qz(-2.298, -2.55, -1.85, 0, 0.06));
      wInk(p, c, 34291, [[-2.55, 1.18, -2.298], [-1.85, 1.18, -2.298]], {closed: false, weight: 0.7, color: S.fridgeShade});
      wFill(p, c, 34292, '#e8efe9', qz(-2.296, -1.93, -1.9, 1.24, 1.5));
      wFill(p, c, 34293, '#e8efe9', qz(-2.296, -1.93, -1.9, 0.82, 1.1));
      // magnets and a child's crayon drawing (no text)
      [['#d9573f', -2.42, 1.55], ['#3f7fbf', -2.25, 1.62], ['#e8b53a', -2.12, 1.42]].forEach(([col, x, y], i) => wFill(p, c, 34295 + i, col as string, qz(-2.295, x as number, (x as number) + 0.04, y as number, (y as number) + 0.04)));
      wFill(p, c, 34299, '#f6f1e3', qz(-2.296, -2.38, -2.22, 1.27, 1.47));
      wInk(p, c, 34300, [[-2.36, 1.31, -2.294], [-2.31, 1.38, -2.294], [-2.27, 1.31, -2.294], [-2.24, 1.36, -2.294]], {closed: false, weight: 1.1, color: '#e08a3a'});
    }},
    {at: [-1.55, 0, -2.0], draw: (p, c) => {
      // cat bowls on a small mat by the fridge
      wFill(p, c, 34310, '#9db7c4', qy(0.003, -1.75, -1.35, -2.18, -1.95));
      cylinder(p, c, 34312, [-1.65, 0.003, -2.07], 0.06, 0.035, '#e6e1d6', '#c08a52', {rTop: 0.07});
      cylinder(p, c, 34315, [-1.46, 0.003, -2.07], 0.06, 0.035, '#e6e1d6', '#bcd3dc', {rTop: 0.07});
    }},
    {at: [-2.1, 0, -1.75], bias: 0.6, draw: (p, c) => {
      wFill(p, c, 34320, S.mat, qy(0.003, -2.6, -1.6, -2.075, -1.425));
      for (let i = 0; i < 4; i++) wFill(p, c, 34321 + i, S.matStripe, qy(0.004, -2.6, -1.6, -2.0 + i * 0.16, -1.97 + i * 0.16));
      wWash(p, c, 34326, '#8a4a34', 60, qy(0.0045, -2.6, -1.6, -2.075, -2.03), 0.2, 0.3);
    }},
  ];
};

/** Rug R0 (oval 1.6 x 1.1) with a cream border and a medallion. */
const rug = (): Item => ({at: [-0.6, 0, -0.4], bias: 1.2, draw: (p, c) => {
  const S = H;
  const oval = (rx: number, rz: number, y: number) => wp(c, Array.from({length: 28}, (_, i): V3 => [-0.6 + rx * Math.cos(i / 28 * 6.283), y, -0.4 + rz * Math.sin(i / 28 * 6.283)]));
  const a = oval(0.8, 0.55, 0.003), b = oval(0.68, 0.45, 0.004), m = oval(0.3, 0.2, 0.005);
  if (a.length >= 3) hardFill(p, 34330, S.rug, a);
  if (b.length >= 3) inkLine(p, 34331, b, {color: S.rugCream, weight: 2.4, still: true, curve: 0.3});
  if (m.length >= 3) hardFill(p, 34332, mixColor(S.rug, S.rugCream, 0.45), m);
}});

/** Study corner: desk (top `deskTop`), lamp, books, pencil cup, exercise book; standing fan; school bag; a framed picture (no text). */
const study = (o: SpaceHOpts): Item[] => {
  const S = H, top = o.deskTop ?? DESK_TOP, t = o.t ?? 0;
  return [
    {at: [2.67, 0, -1.05], draw: (p, c) => {
      wFill(p, c, 34340, '#e9e2d0', qx(2.99, 1.3, 1.8, -1.45, -0.85));
      wFill(p, c, 34341, '#8fb0a4', qx(2.985, 1.34, 1.76, -1.41, -0.89));
      wFill(p, c, 34342, '#d9b65e', qx(2.98, 1.34, 1.5, -1.41, -1.1));
      contact(p, c, 34343, [2.67, 0, -1.05], 0.45, 0.75, 70);
      paintBox(p, c, 34344, {x0: 2.35, x1: 3.0, y0: top - 0.04, y1: top, z0: -1.7, z1: -0.4}, S.deskTop, {left: 0.12, top: -0.05}, {ink: true});
      paintBox(p, c, 34348, {x0: 2.4, x1: 2.45, y0: 0, y1: top - 0.04, z0: -1.65, z1: -1.6}, S.desk, {});
      paintBox(p, c, 34350, {x0: 2.4, x1: 2.45, y0: 0, y1: top - 0.04, z0: -0.5, z1: -0.45}, S.desk, {});
      paintBox(p, c, 34352, {x0: 2.42, x1: 2.98, y0: top - 0.2, y1: top - 0.04, z0: -1.68, z1: -1.25}, S.desk, {left: 0.2}, {ink: true});
      // books, lamp, pencil cup, an open exercise book
      [['#c65b45', 0.05], ['#3f6fa8', 0.04], ['#e2b649', 0.06]].forEach(([col, h], i) =>
        paintBox(p, c, 34356 + i * 3, {x0: 2.6, x1: 2.9, y0: top + i * 0.05, y1: top + i * 0.05 + (h as number), z0: -1.62, z1: -1.4}, col as string, {}, {ink: true}));
      cylinder(p, c, 34366, [2.78, top, -0.62], 0.08, 0.02, '#4d4f55', '#62656c');
      const arm1 = [camPoint(c, [2.78, top + 0.02, -0.62]), camPoint(c, [2.7, top + 0.34, -0.7]), camPoint(c, [2.55, top + 0.4, -0.85])];
      if (arm1.every(Boolean)) inkLine(p, 34368, arm1 as Pt[], {color: '#4d4f55', weight: 2.6, closed: false, still: true, curve: 0.1});
      cylinder(p, c, 34369, [2.52, top + 0.3, -0.88], 0.07, 0.1, '#e1d36a', undefined, {rTop: 0.03});
      cylinder(p, c, 34372, [2.55, top, -1.0], 0.035, 0.1, '#5b7f9c', '#3a5468', {ink: true});
      for (let i = 0; i < 3; i++) { const q = [camPoint(c, [2.55 + (i - 1) * 0.012, top + 0.1, -1.0]), camPoint(c, [2.55 + (i - 1) * 0.02, top + 0.17, -1.0 + (i - 1) * 0.01])]; if (q[0] && q[1]) inkLine(p, 34375 + i, q as Pt[], {color: ['#d9573f', '#e8b53a', '#3e3a36'][i], weight: 1.4, closed: false, still: true, curve: 0}); }
      wFill(p, c, 34379, '#f5f0e3', qy(top + 0.002, 2.45, 2.8, -1.2, -0.95));
      for (let i = 0; i < 4; i++) wFill(p, c, 34380 + i, '#b9c4d0', qy(top + 0.003, 2.48, 2.77, -1.17 + i * 0.05, -1.165 + i * 0.05));
    }},
    {at: [1.15, 0, -2.6], draw: (p, c) => {
      // standing fan (Thai house cue) under the window's left side, head toward the room (kept clear of ภูมิ's head in B02-SH01)
      contact(p, c, 34390, [1.15, 0, -2.6], 0.2, 0.2, 70);
      cylinder(p, c, 34392, [1.15, 0, -2.6], 0.17, 0.03, '#e9e6de', '#f3f1ea', {ink: true});
      cylinder(p, c, 34395, [1.15, 0.03, -2.6], 0.016, 1.05, '#d8d4ca');
      const hub: V3 = [1.12, 1.12, -2.52], n: V3 = [-0.2, 0, 0.98], s: V3 = [0.98, 0, 0.2];
      const circ = (r: number, k = 24) => Array.from({length: k}, (_, i): V3 => [hub[0] + r * (Math.cos(i / k * 6.283) * s[0]), hub[1] + r * Math.sin(i / k * 6.283), hub[2] + r * Math.cos(i / k * 6.283) * s[2]]);
      const rim = circ(0.2).map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
      if (rim.length > 6) washAt(p, 34397, '#cfd9dc', 120, rim, 0.05, 0.1);
      for (let b = 0; b < 3; b++) {
        const a0 = t * 0.6 + b * 2.094;
        const bl = [0, 0.06, 0.16, 0.06].map((r, i): V3 => { const a = a0 + (i - 1.5) * 0.35 * (r ? 1 : 0); return [hub[0] + r * Math.cos(a) * s[0] + 0.01 * n[0], hub[1] + r * Math.sin(a), hub[2] + r * Math.cos(a) * s[2] + 0.01 * n[2]]; });
        const q = bl.map((v) => camPoint(c, v)).filter((x): x is Pt => !!x);
        if (q.length >= 3) hardFill(p, 34398 + b, '#9fc1c8', q);
      }
      if (rim.length > 6) inkLine(p, 34402, rim, {color: '#8d9a9e', weight: 1.0, still: true, curve: 0.2});
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; const q = [camPoint(c, hub), camPoint(c, [hub[0] + 0.2 * Math.cos(a) * s[0], hub[1] + 0.2 * Math.sin(a), hub[2] + 0.2 * Math.cos(a) * s[2]])]; if (q[0] && q[1]) inkLine(p, 34403 + k, q as Pt[], {color: '#a9b4b7', weight: 0.5, closed: false, still: true, curve: 0}); }
    }},
    {at: [0.7, 0, -1.0], draw: (p, c) => {
      // his flip-flops kicked off by the chair (he is barefoot), a cat's toy ball near the rug
      [[0.62, -1.05, 0.25], [0.8, -0.98, -0.35]].forEach(([x, z, a], i) => {
        const ca = Math.cos(a), sa = Math.sin(a), pt = (u: number, v: number): V3 => [x + u * ca - v * sa, 0.006, z + u * sa + v * ca];
        const sole = wp(c, Array.from({length: 14}, (_, k) => { const t2 = k / 14 * 6.283; return pt(0.05 * Math.cos(t2) * (Math.sin(t2) > 0 ? 1 : 0.8), 0.125 * Math.sin(t2)); }));
        if (sole.length >= 3) hardFill(p, 34430 + i * 3, '#5d7685', sole);
        const st = [pt(-0.04, -0.02), pt(0, 0.07), pt(0.04, -0.02)].map((v) => camPoint(c, v));
        if (st.every(Boolean)) inkLine(p, 34431 + i * 3, st as Pt[], {color: '#e8e2d2', weight: 1.6, closed: false, still: true, curve: 0.2});
      });
      contact(p, c, 34438, [0.15, 0, -0.95], 0.05, 0.04, 80);
      const b = camPoint(c, [0.15, 0.035, -0.95]);
      if (b) { const r = camUnit(c, [0.15, 0.035, -0.95]) * 0.035; hardFill(p, 34439, '#d9573f', ell(b[0], b[1], r, r, 14)); inkLine(p, 34440, [[b[0] - r * 0.9, b[1] - r * 0.2], [b[0] + r * 0.9, b[1] + r * 0.25]], {color: '#f2d28a', weight: 1.4, closed: false, still: true, curve: 0.3}); }
    }},
    {at: [2.2, 0, -1.9], draw: (p, c) => {
      // school bag leaning on the wall under the window corner (navy, a yellow tag)
      contact(p, c, 34412, [2.2, 0, -1.9], 0.2, 0.13, 70);
      paintBox(p, c, 34414, {x0: 2.05, x1: 2.35, y0: 0, y1: 0.36, z0: -2.0, z1: -1.82}, '#33466d', {top: -0.1}, {ink: true});
      paintBox(p, c, 34418, {x0: 2.09, x1: 2.31, y0: 0.06, y1: 0.2, z0: -1.82, z1: -1.78}, '#2b3b5c', {}, {});
      wFill(p, c, 34420, '#e8b53a', qz(-1.775, 2.27, 2.31, 0.22, 0.28));
    }},
  ];
};

/** Space H with the yard beyond W0 and the props (no cast). `cast` items join the depth sort (chair, figures, the cat on the floor). */
export const paintSpaceH = (p: Painter, c: YCam, o: SpaceHOpts = {}, cast: Item[] = []) => {
  if (o.yard !== false) paintYard(p, c, {t: o.t, fromInside: true});
  shell(p, c, o);
  windowW0(p, c);
  paintGecko(p, c);
  paintSorted(p, c, [...kitchen(), rug(), ...study(o), ...cast]);
};
