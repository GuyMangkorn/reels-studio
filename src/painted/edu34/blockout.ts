import {hardFill, inkLine, quadX, quadY, quadZ} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoly, camSpace, type YCam} from '../kit/ycam';

// EDU-EP34 Space H kitchen-corner BLOCKOUT for the W3 group 1 element stills (CK01 key poses, PR01): flat masses in the brief's set-plan metres
// (film-brief.md "Set plans": back wall z -3.0, left wall x -3.0, fridge x -2.55..-1.85 z -2.95..-2.30 top 1.75, mat M1, sun patch P0). Not the
// finished set: group 2 (LF01) paints Space H at finished grade. Values are kept low and unsaturated so the cat stays the brightest saturated mass.

export const SPACE_H = {
  wall: '#c9cfb4', wallShade: '#b3b99f', tile: '#e9e6dc', floor: '#d6cfc0', floorLine: '#c4bcab', fridge: '#a9d2bf', fridgeShade: '#8fb8a6',
  mat: '#c0704e', matStripe: '#e3c9a8', counter: '#d9cdb6', sun: '#f2e2b6',
} as const;

const poly = (p: Painter, c: YCam, seed: number, color: string, pts: V3[]) => {
  const q = camPoly(c, pts);
  if (q.length >= 3) hardFill(p, seed, color, q);
};
const faceSeen = (c: YCam, ctr: V3, n: V3) => (c.x - ctr[0]) * n[0] + (c.y - ctr[1]) * n[1] + (c.z - ctr[2]) * n[2] > 0;

/** Box with back-face culling, faces sorted far to near. */
export const paintBox = (p: Painter, c: YCam, seed: number, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, cols: {top: string; side: string; front: string}) => {
  const faces: {pts: V3[]; ctr: V3; n: V3; col: string}[] = [
    {pts: quadY(y1, x0, x1, z0, z1), ctr: [(x0 + x1) / 2, y1, (z0 + z1) / 2], n: [0, 1, 0], col: cols.top},
    {pts: quadZ(z1, x0, x1, y0, y1), ctr: [(x0 + x1) / 2, (y0 + y1) / 2, z1], n: [0, 0, 1], col: cols.front},
    {pts: quadZ(z0, x0, x1, y0, y1), ctr: [(x0 + x1) / 2, (y0 + y1) / 2, z0], n: [0, 0, -1], col: cols.side},
    {pts: quadX(x1, y0, y1, z0, z1), ctr: [x1, (y0 + y1) / 2, (z0 + z1) / 2], n: [1, 0, 0], col: cols.side},
    {pts: quadX(x0, y0, y1, z0, z1), ctr: [x0, (y0 + y1) / 2, (z0 + z1) / 2], n: [-1, 0, 0], col: cols.side},
  ];
  faces.filter((f) => faceSeen(c, f.ctr, f.n)).sort((a, b) => camSpace(c, b.ctr).d - camSpace(c, a.ctr).d).forEach((f, i) => poly(p, c, seed + i, f.col, f.pts));
};

/** Kitchen corner of Space H: walls, tiles to 1.5 m, floor tiles, counter, the mint fridge, the kitchen mat and the sun patch. */
export const paintKitchenBlockout = (p: Painter, c: YCam, o: {wash?: number} = {}) => {
  const S = SPACE_H, w = o.wash ?? 0, k = (col: string) => (w ? mixColor(col, '#efe9dc', w) : col);
  poly(p, c, 34001, k(S.wall), quadZ(-3, -3, 3, 0, 2.7));
  poly(p, c, 34002, k(S.wallShade), quadX(-3, 0, 2.7, -3, 3));
  poly(p, c, 34003, k(S.tile), quadZ(-2.99, -3, 0, 0, 1.5));
  poly(p, c, 34004, k(mixColor(S.tile, S.wallShade, 0.3)), quadX(-2.99, 0, 1.5, -3, 0));
  poly(p, c, 34005, k(S.floor), quadY(0, -3, 3, -3, 3));
  // floor tile grout (0.6 m)
  for (let i = -5; i <= 5; i++) {
    const a = camPoly(c, [[i * 0.6, 0.001, -3], [i * 0.6 + 0.004, 0.001, -3], [i * 0.6 + 0.004, 0.001, 3], [i * 0.6, 0.001, 3]]);
    if (a.length >= 3) hardFill(p, 34010 + i + 5, k(S.floorLine), a);
    const b = camPoly(c, [[-3, 0.001, -3 + (i + 5) * 0.6], [3, 0.001, -3 + (i + 5) * 0.6], [3, 0.001, -3 + (i + 5) * 0.6 + 0.004], [-3, 0.001, -3 + (i + 5) * 0.6 + 0.004]]);
    if (b.length >= 3) hardFill(p, 34030 + i + 5, k(S.floorLine), b);
  }
  // wall tile grout (0.2 m), back wall to 1.5 m
  for (let y = 0.2; y < 1.5; y += 0.2) {
    const a = camPoly(c, quadZ(-2.985, -3, -1.8, y, y + 0.006));
    if (a.length >= 3) hardFill(p, 34050 + Math.round(y * 10), k(mixColor(S.tile, S.wallShade, 0.5)), a);
  }
  poly(p, c, 34060, k(S.sun), [[0.5, 0.002, -2.4], [1.5, 0.002, -2.4], [1.3, 0.002, -1.8], [0.3, 0.002, -1.8]]);
  paintBox(p, c, 34070, -1.8, 0.2, 0, 0.85, -3, -2.4, {top: k(S.counter), side: k(mixColor(S.counter, S.wallShade, 0.4)), front: k(mixColor(S.counter, '#8a7a62', 0.25))});
  paintBox(p, c, 34080, -2.55, -1.85, 0, 1.75, -2.95, -2.3, {top: k(mixColor(S.fridge, '#ffffff', 0.25)), side: k(S.fridgeShade), front: k(S.fridge)});
  // kitchen mat M1 with stripes
  poly(p, c, 34091, k(S.mat), quadY(0.003, -2.6, -1.6, -2.075, -1.425));
  for (let i = 0; i < 4; i++) poly(p, c, 34092 + i, k(S.matStripe), quadY(0.004, -2.6, -1.6, -2.0 + i * 0.16, -1.97 + i * 0.16));
};

/** Plain studio floor and wall for element stills (TT01, PR01): warm grey paper and a horizon line, no set. */
export const paintStudio = (p: Painter, c: YCam, x0: number, x1: number, y0: number, y1: number, floorY: number) => {
  const r = (a: number, b: number, cc: number, d: number): Pt[] => [[a, b], [cc, b], [cc, d], [a, d]];
  hardFill(p, 34100, '#d9d2c4', r(x0, y0, x1, floorY));
  hardFill(p, 34101, '#c8bfae', r(x0, floorY, x1, y1));
  inkLine(p, 34102, [[x0, floorY], [x1, floorY]], {color: '#a89e8a', weight: 0.6, closed: false, still: true, curve: 0});
  void c;
};
