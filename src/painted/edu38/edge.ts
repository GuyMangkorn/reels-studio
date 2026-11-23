import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintBox, qy, qz, wFill, wp, wWash} from '../kit/world';

// SET-EDGE, the outskirts in late morning (Film, EDU-EP38 W3.1 LF-EDGE, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-14, set plan). Origin the dike path
// centre at the rat crossing. A raised earth path along z (1.2 m wide), flooded paddies with rows of young rice both sides (water y -0.30),
// a bamboo grove on the left, a lime-washed village gate with a small tiled roof at the path's end (0, 0, -22), village roofs and a banyan behind,
// and far left a low blue-grey band of town roofs on the horizon (no landmark). High sun from the right (+x), soft.

export const EDGE = {sky: '#bcd6e4', skyLow: '#eef0e2', cloud: '#f6f6f0', far: '#9fb2bd', farRoof: '#8a9aa6', hill: '#a9bfa6', path: '#b9946a', pathLit: '#d2b083',
  pathEdge: '#8a6e4c', grass: '#7f9e4c', water: '#9cb9bf', waterSky: '#c9dde2', rice: '#7fb04a', riceLit: '#a9cf62', bamboo: '#6f9a46', bambooDark: '#4d7334',
  culm: '#9fb25a', wall: '#ece6d4', wallShade: '#cfc6ad', roof: '#a85a3e', roofDark: '#7f4330', banyan: '#557a3a', banyanDark: '#3f5e2c', shadow: '#5c6a4a'} as const;
const R = (n: number) => hash(n);

const bambooClump = (p: Painter, c: YCam, at: V3, h: number, seed: number) => {
  const u = camUnit(c, at);
  for (let i = 0; i < 9; i++) {
    const dx = (R(seed + i) - 0.5) * 1.6, dz = (R(seed + 20 + i) - 0.5) * 1.2, lean = (R(seed + 40 + i) - 0.5) * 0.9 + 0.2;
    const a = camPoint(c, [at[0] + dx, 0, at[2] + dz]), b = camPoint(c, [at[0] + dx + lean, h * (0.8 + R(seed + 60 + i) * 0.25), at[2] + dz]);
    if (a && b) inkLine(p, seed + 100 + i, [a, [(a[0] + b[0]) / 2 - 2, (a[1] + b[1]) / 2], b], {color: i % 2 ? EDGE.culm : mixColor(EDGE.culm, '#4a5a2a', 0.3), weight: Math.max(1.2, 0.05 * u), closed: false, still: true, curve: 0.3});
  }
  for (let i = 0; i < 14; i++) {
    const x = at[0] + (R(seed + 200 + i) - 0.4) * 3.0, y = h * (0.45 + R(seed + 220 + i) * 0.6), z = at[2] + (R(seed + 240 + i) - 0.5) * 1.4, q = camPoint(c, [x, y, z]);
    if (!q) continue;
    const r = camUnit(c, [x, y, z]) * (0.7 + R(seed + 260 + i) * 0.5);
    hardFill(p, seed + 300 + i, i % 3 ? EDGE.bamboo : EDGE.bambooDark, ell(q[0], q[1], r, r * 0.42, 14, (R(seed + 280 + i) - 0.5) * 0.8));
    hardFill(p, seed + 330 + i, mixColor(EDGE.bamboo, '#d8e48a', 0.35), ell(q[0] + r * 0.3, q[1] - r * 0.12, r * 0.45, r * 0.16, 10, -0.3));
  }
};

export const paintEdge = (p: Painter, c: YCam, o: {t?: number} = {}) => {
  // sky with soft low clouds
  wFill(p, c, 43000, EDGE.sky, qz(-500, -900, 900, -20, 400));
  wWash(p, c, 43001, EDGE.skyLow, 170, qz(-499, -900, 900, -20, 40), 0.6, 0.2);
  [[-160, 70, 120], [90, 95, 90], [260, 60, 140]].forEach(([x, y, w], i) => {
    const q = camPoint(c, [x, y, -480]);
    if (q) { const s = camUnit(c, [x, y, -480]); washAt(p, 43002 + i, EDGE.cloud, 180, ell(q[0], q[1], w * s, w * 0.18 * s, 18), 0.6, 0.2); }
  });
  // far left: a low blue-grey band of town roofs on the horizon (no landmark)
  const town: V3[] = [[-420, -2, -400], [-60, -2, -400]];
  for (let k = 0; k < 26; k++) { const x = -420 + k * 14, hh = 4 + R(43010 + k) * 7; town.push([x, hh, -400], [x + 9, hh, -400], [x + 10, hh - 2, -400]); }
  const tq = wp(c, [[-420, -2, -400], ...town.slice(2), [-60, 3, -400], [-60, -2, -400]]);
  if (tq.length >= 3) hardFill(p, 43040, EDGE.far, tq);
  // a soft far tree line across the horizon
  const hz = wp(c, [[-900, -2, -300], ...Array.from({length: 40}, (_, k): V3 => [-900 + k * 46, 2 + R(43050 + k) * 4, -300]), [900, -2, -300]]);
  if (hz.length >= 3) hardFill(p, 43045, EDGE.hill, hz);
  // paddies (water) both sides, far to near
  wFill(p, c, 43100, EDGE.water, qy(-0.3, -60, 60, -200, 6));
  wWash(p, c, 43101, EDGE.waterSky, 140, qy(-0.299, -60, 60, -200, -30), 0.6, 0.2);
  // rows of young rice: tufts along x-rows on both sides of the path, only where they read
  for (let row = 0; row < 26; row++) {
    const z = 2.5 - row * (row < 10 ? 0.55 : 1.2);
    for (let k = 0; k < 18; k++) {
      [-1, 1].forEach((side) => {
        const x = side * (1.1 + k * (0.45 + row * 0.04)) + (R(43200 + row * 40 + k) - 0.5) * 0.1, base = camPoint(c, [x, -0.3, z]);
        if (!base || base[0] < -40 || base[0] > 1120) return;
        const s = camUnit(c, [x, -0.3, z]);
        if (s < 6) return;
        const hgt = 0.28 * s;
        for (let b = -1; b <= 1; b++) inkLine(p, 43300 + row * 80 + k * 4 + (side > 0 ? 2 : 0) + b, [base, [base[0] + b * 0.06 * s, base[1] - hgt]], {color: b ? EDGE.rice : EDGE.riceLit, weight: Math.max(0.8, 0.012 * s), closed: false, still: true, curve: 0});
        washAt(p, 43900 + row * 40 + k + (side > 0 ? 20 : 0), mixColor(EDGE.water, '#3f5a50', 0.3), 70, ell(base[0], base[1] + 0.01 * s, 0.07 * s, 0.015 * s, 10), 0.3, 0.2);
      });
    }
  }
  // bamboo grove on the left, banyan and village roofs behind the gate
  bambooClump(p, c, [-5, 0, -15], 8, 44000);
  bambooClump(p, c, [-3.6, 0, -12.5], 7, 44400);
  bambooClump(p, c, [4.5, 0, -18], 7, 44800);
  [[-1.8, -24.5], [2.4, -25], [5.5, -27]].forEach(([x, z], i) => {
    paintBox(p, c, 45000 + i * 8, {x0: x - 1.6, x1: x + 1.6, y0: 0, y1: 2.4, z0: z - 1.5, z1: z + 1.5}, EDGE.wallShade);
    wFill(p, c, 45004 + i * 8, EDGE.roof, [[x - 1.9, 2.4, z + 1.7], [x + 1.9, 2.4, z + 1.7], [x + 1.6, 3.6, z], [x - 1.6, 3.6, z]]);
  });
  const ban = camPoint(c, [1.5, 6.5, -28]);
  if (ban) { const s = camUnit(c, [1.5, 6.5, -28]); [[0, 0, 4.2], [-3, 1, 3], [3.2, 0.6, 3.2], [0, 3, 3]].forEach(([dx, dy, r], i) => hardFill(p, 45100 + i, i % 2 ? EDGE.banyan : EDGE.banyanDark, ell(ban[0] + dx * s, ban[1] - dy * s, r * s, r * 0.6 * s, 16))); }
  // the village gate at the path's end: lime-washed brick, a small tiled roof
  const gz = -22;
  paintBox(p, c, 45200, {x0: -2.2, x1: -1.25, y0: 0, y1: 2.9, z0: gz - 0.3, z1: gz + 0.3}, EDGE.wall, {front: 0, right: 0.12});
  paintBox(p, c, 45210, {x0: 1.25, x1: 2.2, y0: 0, y1: 2.9, z0: gz - 0.3, z1: gz + 0.3}, EDGE.wall, {front: 0, left: 0.08});
  paintBox(p, c, 45220, {x0: -2.3, x1: 2.3, y0: 2.6, y1: 3.1, z0: gz - 0.35, z1: gz + 0.35}, EDGE.wall);
  wFill(p, c, 45230, EDGE.roof, [[-2.7, 3.1, gz + 0.6], [2.7, 3.1, gz + 0.6], [2.2, 3.7, gz], [-2.2, 3.7, gz]]);
  wFill(p, c, 45231, EDGE.roofDark, [[-2.7, 3.1, gz + 0.6], [2.7, 3.1, gz + 0.6], [2.7, 3.05, gz + 0.62], [-2.7, 3.05, gz + 0.62]]);
  // the dike path: grassy shoulders, packed earth, ruts, lit right edge, a bamboo shadow across the near path (caption band, VD38-06)
  wFill(p, c, 45300, EDGE.grass, [[-0.95, -0.3, -30], [0.95, -0.3, -30], [0.95, -0.3, 6], [-0.95, -0.3, 6]]);
  wFill(p, c, 45301, EDGE.grass, [[-0.8, 0, -30], [0.8, 0, -30], [0.8, 0, 6], [-0.8, 0, 6]]);
  wFill(p, c, 45302, EDGE.path, qy(0.002, -0.6, 0.6, -30, 6));
  wWash(p, c, 45303, EDGE.pathLit, 150, qy(0.003, 0.05, 0.6, -30, 6), 0.4, 0.4);
  [-0.22, 0.24].forEach((x, i) => wWash(p, c, 45304 + i, EDGE.pathEdge, 90, qy(0.004, x - 0.05, x + 0.05, -30, 6), 0.3, 0.6));
  for (let k = 0; k < 50; k++) {
    const x = (R(45400 + k) - 0.5) * 1.1, z = 2 - R(45460 + k) * 14, q = camPoint(c, [x, 0.005, z]);
    if (!q) continue;
    const s = camUnit(c, [x, 0, z]) * (0.02 + R(45520 + k) * 0.03);
    hardFill(p, 45580 + k, k % 3 ? EDGE.pathEdge : '#e0c79c', ell(q[0], q[1], s, s * 0.5, 8));
  }
  // grass tufts along both path edges near the lens
  for (let k = 0; k < 40; k++) {
    const side = k % 2 ? 1 : -1, x = side * (0.62 + R(45700 + k) * 0.2), z = 2.2 - k * 0.22, a = camPoint(c, [x, 0, z]);
    if (!a) continue;
    const s = camUnit(c, [x, 0, z]);
    for (let b = -1; b <= 1; b++) inkLine(p, 45750 + k * 3 + b + 1, [a, [a[0] + b * 0.03 * s, a[1] - 0.08 * s]], {color: b ? EDGE.grass : EDGE.riceLit, weight: Math.max(0.8, 0.008 * s), closed: false, still: true, curve: 0});
  }
  const sh = wp(c, [[-3, 0.006, 0.15], [3, 0.006, 0.35], [3, 0.006, 1.4], [-3, 0.006, 1.2]]);
  if (sh.length >= 3) washAt(p, 45900, EDGE.shadow, 110, sh, 0.5, 0.3);
  void o;
};
