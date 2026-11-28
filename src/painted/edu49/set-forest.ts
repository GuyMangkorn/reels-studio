import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import {paintFogBank49} from './fog49';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {C} from './cast49';

// SET-FOREST-MIST (Boss, 28 Nov 2026; EDU-EP49-BOARD-R2), world metres on the kit yaw camera. The crooked hero tree with the red ribbon
// stands at (0, 0, 0); the boulder at (-2.5, 0, 2.0) and the fern bush at (2.2, 0, 2.5); pines ring the clearing at radius 6.5-13 m, so any
// orbit azimuth has trees behind it. Textured bark, moss and ground (viewer check LF01/LF02, UT12). Every mark is seeded; no Math.random.
// Paint order for a shot: paintForestBack, then anything behind the tree (distant figures), paintHeroTree, then paintForestFront.

const W = 1080;
const H = 1920;
export const BOULDER: V3 = [-2.5, 0, 2.0];
export const FERN: V3 = [2.2, 0, 2.5];
export const RIBBON_Y = 1.35;

export const horizonY = (c: YCam) => c.hy + c.f * Math.tan(c.pitch ?? 0);

/** Jagged pine silhouette billboard at ground point (x, z), height h, half width r. */
export const paintPine = (p: Painter, c: YCam, seed: number, x: number, z: number, h: number, r: number, col: string, op = 235, trunkShade = 0.35) => {
  if (camDepth(c, [x, 0, z]) < 1.2) return;
  const base = camPoint(c, [x, 0, z]);
  const top = camPoint(c, [x, h, z]);
  if (!base || !top) return;
  const u = camUnit(c, [x, 0, z]);
  const tw = Math.max(3, u * r * 0.14);
  hardFill(p, seed, mixColor(col, '#10181f', trunkShade), [[base[0] - tw, base[1]], [base[0] + tw, base[1]], [top[0] + tw * 0.3, top[1]], [top[0] - tw * 0.3, top[1]]]);
  const at = (k: number): Pt => [base[0] + (top[0] - base[0]) * k, base[1] + (top[1] - base[1]) * k];
  for (let tier = 0; tier < 4; tier++) {
    const [lx, ly] = at(0.22 + tier * 0.17);
    const [px, py] = at(Math.min(1, 0.52 + tier * 0.17));
    const bw = u * r * (1.1 - tier * 0.2) * (0.9 + 0.2 * hash(seed + tier));
    const rise = (ly - py);
    const pts: Pt[] = [[px, py]];
    for (let i = 1; i <= 3; i++) { const k = i / 3; pts.push([px + bw * k, py + rise * k], [px + bw * k * 0.68, py + rise * k * 0.94]); }
    pts.push([lx + bw * 0.1, ly - rise * 0.06]);
    for (let i = 3; i >= 1; i--) { const k = i / 3; pts.push([px - bw * k * 0.68, py + rise * k * 0.94], [px - bw * k, py + rise * k]); }
    washAt(p, seed + 10 + tier, col, op, pts, 0.08, 0.4);
    // needle strokes (UT12)
    if (u > 70) {
      for (let i = 0; i < 3; i++) {
        const k = 0.3 + 0.22 * i, s = i % 2 ? 1 : -1;
        inkLine(p, seed + 40 + tier * 3 + i, [[px + s * bw * 0.08, py + rise * k * 0.75], [px + s * bw * k * 0.8, py + rise * k]], {closed: false, color: mixColor(col, '#0d151b', 0.45), weight: 2});
      }
    }
  }
};

/** Pines on rings round the clearing, far first, tinted into the mist with distance. */
const paintPineRing = (p: Painter, c: YCam, seed: number, mist: number, trunkShade?: number) => {
  const trees = Array.from({length: 34}, (_, i) => {
    const a = (i / 34) * Math.PI * 2 + (hash(i + 5) - 0.5) * 0.16;
    const rad = 6.5 + ((i * 7) % 11) * 0.6;
    return {i, x: Math.sin(a) * rad, z: Math.cos(a) * rad, h: 5.6 + hash(i + 31) * 3.0, r: 0.95 + hash(i + 77) * 0.5};
  }).map((t) => ({...t, d: camDepth(c, [t.x, 0, t.z])})).filter((t) => t.d > 4.5).sort((a, b) => b.d - a.d);
  for (const t of trees) {
    const px = camPoint(c, [t.x, 0, t.z]);
    if (!px || px[0] < -350 || px[0] > W + 350) continue;
    const fade = Math.max(0, Math.min(0.65, (t.d - 6) * 0.065)) * mist;
    paintPine(p, c, seed + t.i * 70, t.x, t.z, t.h, t.r, mixColor(t.i % 3 ? C.pineDeep : C.pineMid, C.skyMist, fade), 235, trunkShade);
  }
};

const groundDisc = (c: YCam, x: number, z: number, rx: number, rz: number, y = 0.004, n = 12): Pt[] =>
  camPoly(c, Array.from({length: n}, (_, i): V3 => { const a = (i / n) * Math.PI * 2; return [x + Math.cos(a) * rx, y, z + Math.sin(a) * rz]; }));

/** Ground: moss, soft patches, leaf litter and grass tufts (UT12). */
const paintGround = (p: Painter, c: YCam, seed: number) => {
  const gnd = camPoly(c, Array.from({length: 24}, (_, i): V3 => { const a = (i / 24) * Math.PI * 2; return [Math.cos(a) * 40, 0, Math.sin(a) * 40]; }));
  if (gnd.length < 3) return;
  hardFill(p, seed, C.mossDark, gnd);
  for (let i = 0; i < 22; i++) {
    const a = hash(i + 3) * Math.PI * 2, rad = 0.4 + hash(i + 19) * 5.5;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    if (camDepth(c, [x, 0, z]) < 0.9) continue;
    washAt(p, seed + 10 + i, i % 3 === 0 ? '#2b2c22' : C.mossMid, 150, groundDisc(c, x, z, 0.5 + hash(i) * 0.7, 0.35 + hash(i + 1) * 0.5), 0.2, 0.55);
  }
  const litter = ['#4a4430', '#5a4c32', '#3f4c34', '#1b2119'];
  for (let i = 0; i < 150; i++) {
    const a = hash(i + 101) * Math.PI * 2, rad = 0.25 + Math.sqrt(hash(i + 211)) * 4.6;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    if (camDepth(c, [x, 0, z]) < 0.9) continue;
    const q = camPoint(c, [x, 0.006, z]);
    if (!q || q[0] < -20 || q[0] > W + 20 || q[1] > H + 20) continue;
    const u = camUnit(c, [x, 0, z]);
    if (i % 5 === 0) {
      for (let k = -1; k <= 1; k++) inkLine(p, seed + 400 + i * 3 + k, [[q[0] + k * u * 0.012, q[1]], [q[0] + k * u * 0.04, q[1] - u * (0.07 + 0.03 * hash(i + k))]], {closed: false, color: '#4d6047', weight: 2});
    } else {
      hardFill(p, seed + 100 + i, litter[i % 4], groundDisc(c, x, z, 0.035 + hash(i + 7) * 0.035, 0.018 + hash(i + 9) * 0.02, 0.006, 6));
    }
  }
};

export type ForestOpts = {t: number; seed?: number; mist?: number; boulder?: boolean; bush?: boolean; trunkShade?: number};

/** Mossy boulder billboard. */
export const paintBoulder = (p: Painter, c: YCam, seed: number) => {
  const [x, , z] = BOULDER;
  if (camDepth(c, BOULDER) < 1) return;
  const q = camPoint(c, BOULDER);
  if (!q) return;
  const u = camUnit(c, [x, 0, z]);
  const at = (dx: number, dy: number): Pt => [q[0] + dx * u, q[1] - dy * u];
  const body = [at(-0.55, 0), at(-0.62, 0.35), at(-0.36, 0.78), at(0.08, 0.9), at(0.46, 0.66), at(0.55, 0.22), at(0.42, 0)];
  hardFill(p, seed, '#3a4248', body);
  washAt(p, seed + 1, '#56626a', 150, [at(-0.45, 0.4), at(-0.25, 0.7), at(0.1, 0.8), at(0.05, 0.5)], 0.15, 0.6);
  washAt(p, seed + 2, '#42563a', 220, [at(-0.4, 0.68), at(-0.05, 0.88), at(0.35, 0.72), at(0.1, 0.66), at(-0.12, 0.72)], 0.15, 0.5);
  inkLine(p, seed + 3, body, {color: '#1b2024', weight: 2.5});
  inkLine(p, seed + 4, [at(0.05, 0.86), at(0.16, 0.5), at(0.1, 0.28)], {closed: false, color: '#1b2024', weight: 2});
};

/** Fern bush billboard: fronds with leaflets. */
export const paintFern = (p: Painter, c: YCam, seed: number, at3: V3 = FERN) => {
  if (camDepth(c, at3) < 1) return;
  const q = camPoint(c, at3);
  if (!q) return;
  const u = camUnit(c, at3);
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (0.06 + (i / 12) * 0.88), len = u * (0.62 + 0.3 * hash(seed + i));
    const mid: Pt = [q[0] - Math.cos(a) * len * 0.55, q[1] - Math.sin(a) * len * 0.85];
    const tip: Pt = [q[0] - Math.cos(a) * len * 1.05, q[1] - Math.sin(a) * len * 0.65];
    const wid = u * 0.1;
    const col = i % 2 ? '#2e4535' : '#3d5a41';
    hardFill(p, seed + i, col, [[q[0], q[1]], [mid[0] - wid * Math.sin(a), mid[1] + wid * Math.cos(a)], tip, [mid[0] + wid * Math.sin(a), mid[1] - wid * Math.cos(a)]]);
    inkLine(p, seed + 20 + i, [q, mid, tip], {closed: false, color: '#18261c', weight: 1.8, curve: 0.4});
  }
};

/** Sky, far mist, pine ring, ground, landmarks and the mid mist bank. */
export const paintForestBack = (p: Painter, c: YCam, {t, seed = 1000, mist = 1, boulder = true, bush = true, trunkShade}: ForestOpts) => {
  const hz = horizonY(c);
  hardFill(p, seed + 1, C.skyTop, rectPts(-40, -40, W + 40, H + 40));
  // the sky lightens toward the horizon in soft steps (no hard band edge)
  [820, 700, 600, 520, 430].forEach((up, i) => washAt(p, seed + 900 + i, C.skyMist, 75, [[-90, hz - up + 40 * hash(i + 2)], [260, hz - up - 30], [620, hz - up + 55], [900, hz - up - 20], [W + 90, hz - up + 30], [W + 90, hz + 120], [-90, hz + 120]], 0.25, 0.3));
  for (let i = 0; i < 5; i++) washAt(p, seed + 3 + i, i % 2 ? '#4d6573' : '#7e96a4', 70, ell(120 + i * 240, hz - 560 + 90 * hash(i), 260, 80, 12), 0.5, 0.5);
  paintGround(p, c, seed + 600);
  paintPineRing(p, c, seed + 1200, mist, trunkShade);
  paintFogBank49(p, {y: hz - 190, height: 340, width: W, color: C.mistLight, density: 0.7 * mist, t, seed: seed + 200});
  if (boulder) paintBoulder(p, c, seed + 260);
  if (bush) paintFern(p, c, seed + 270);
  paintFogBank49(p, {y: hz + 90, height: 220, width: W, color: C.mistPale, density: 0.3 * mist, t: t + 3, seed: seed + 290});
};

/** Ring of muddy shoe prints round the hero tree (radius 1.5 m), on a churned mud track. */
export const paintFootprints = (p: Painter, c: YCam, seed = 1700) => {
  const R = 1.5, N = 28;
  const ring = (r: number, i: number): V3 => { const a = (i / N) * Math.PI * 2; return [Math.cos(a) * r, 0.007, Math.sin(a) * r]; };
  for (let i = 0; i < N; i++) {
    const quad = camPoly(c, [ring(R - 0.24, i), ring(R + 0.24, i), ring(R + 0.24, i + 1.1), ring(R - 0.24, i + 1.1)]);
    if (quad.length >= 3) washAt(p, seed + i, C.mud, 200, quad, 0.12, 0.55);
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, r = R + (i % 2 ? -0.11 : 0.11);
    const tx = -Math.sin(a), tz = Math.cos(a), nx = Math.cos(a), nz = Math.sin(a);
    const cx = nx * r, cz = nz * r;
    const part = (along: number, len: number, wid: number): Pt[] => camPoly(c, Array.from({length: 10}, (_, k): V3 => {
      const b = (k / 10) * Math.PI * 2, l = along + Math.cos(b) * len, s = Math.sin(b) * wid;
      return [cx + tx * l + nx * s, 0.012, cz + tz * l + nz * s];
    }));
    if (camDepth(c, [cx, 0, cz]) < 0.6) continue;
    for (const [along, len, wid, k] of [[0.055, 0.085, 0.058, 0], [-0.085, 0.05, 0.045, 1]] as const) {
      const sole = part(along, len, wid);
      if (sole.length >= 3) { hardFill(p, seed + 60 + i * 2 + k, '#14100c', sole); inkLine(p, seed + 120 + i * 2 + k, sole, {color: '#6a5e4a', weight: 1.4}); }
    }
  }
};

/**
 * The crooked hero tree at the origin with the red ribbon at y 1.35 m. The trunk is squared to the lens, so any orbit shows the same
 * crook. `ribbonScale` widens the ribbon and bow; `flutter` (seconds) moves the tails.
 */
export const paintHeroTree = (p: Painter, c: YCam, seed = 1400, {ribbonScale = 1, flutter = 0}: {ribbonScale?: number; flutter?: number} = {}) => {
  const rx = Math.cos(c.yaw), rz = Math.sin(c.yaw);
  const side = (x: number, y: number, off: number): Pt | null => camPoint(c, [x + rx * off, y, rz * off]);
  const segs: [number, number, number][] = [[0, 0, 0.27], [0.01, 0.22, 0.2], [0.08, 0.7, 0.185], [-0.12, 1.35, 0.17], [-0.04, 2.2, 0.14], [0.18, 3.2, 0.1], [0.12, 4.4, 0.07]];
  /** Trunk centre x and radius at height y. */
  const trunkAt = (y: number): [number, number] => {
    for (let i = 1; i < segs.length; i++) {
      const [x0, y0, r0] = segs[i - 1], [x1, y1, r1] = segs[i];
      if (y <= y1) { const k = (y - y0) / (y1 - y0); return [x0 + (x1 - x0) * k, r0 + (r1 - r0) * k]; }
    }
    return [segs[segs.length - 1][0], segs[segs.length - 1][2]];
  };
  const u = camUnit(c, [-0.12, RIBBON_Y, 0]);
  const w = (m: number) => Math.max(1.5, m * u);
  // moss and roots at the base
  for (let i = 0; i < 9; i++) {
    const a = hash(i + 41) * Math.PI * 2, r = 0.24 + hash(i + 43) * 0.28;
    const d = groundDisc(c, Math.cos(a) * r, Math.sin(a) * r * 0.8, 0.14, 0.1, 0.01, 8);
    if (d.length >= 3 && camDepth(c, [0, 0, 0]) > 0.8) washAt(p, seed + 50 + i, i % 2 ? '#47603a' : '#586f3f', 200, d, 0.12, 0.6);
  }
  const lefts = segs.map(([x, y, r]) => side(x, y, -r)), rights = segs.map(([x, y, r]) => side(x, y, r));
  for (let i = 1; i < segs.length; i++) {
    const quad = [lefts[i - 1], lefts[i], rights[i], rights[i - 1]];
    if (quad.every(Boolean)) hardFill(p, seed + i, C.bark, quad as Pt[]);
  }
  // root flare
  for (const s of [-1, 1]) {
    const a = side(0, 0.24, s * 0.16), b = side(0, 0, s * 0.46), d = side(0, 0, s * 0.12);
    if (a && b && d) hardFill(p, seed + 8 + s, C.bark, [a, b, d]);
  }
  // lit side and bark grain (UT12)
  for (let i = 0; i < 16; i++) {
    const y = 0.12 + i * 0.21, [x, r] = trunkAt(y), k = -0.75 + hash(i + 61) * 0.5;
    const a = side(x, y, r * k), b = side(trunkAt(y + 0.14)[0], y + 0.14, trunkAt(y + 0.14)[1] * k);
    if (a && b) inkLine(p, seed + 70 + i, [a, b], {closed: false, color: '#4d616d', weight: w(0.016)});
  }
  for (let i = 0; i < 40; i++) {
    const y = 0.1 + hash(i + 11) * 2.7, len = 0.1 + hash(i + 13) * 0.22, k = -0.55 + hash(i + 17) * 1.35;
    const [x0, r0] = trunkAt(y), [x1, r1] = trunkAt(y + len), [xm, rm] = trunkAt(y + len / 2);
    const a = side(x0, y, r0 * k), m = side(xm, y + len / 2, rm * (k + 0.1 * (i % 2 ? 1 : -1))), b = side(x1, y + len, r1 * k);
    if (a && m && b) inkLine(p, seed + 100 + i, [a, m, b], {closed: false, color: C.barkDark, weight: w(0.005 + 0.007 * hash(i + 19)), curve: 0.3});
  }
  // knot
  const knot = side(trunkAt(0.9)[0], 0.9, 0.03);
  if (knot) { const ku = camUnit(c, [0, 0.9, 0]); hardFill(p, seed + 150, '#1d272d', ell(knot[0], knot[1], ku * 0.045, ku * 0.075, 12)); inkLine(p, seed + 151, ell(knot[0], knot[1], ku * 0.065, ku * 0.105, 14), {color: C.barkDark, weight: w(0.006)}); }
  // moss on the shaded side low down: ragged flecks, thick at the root and thinning upward
  for (let i = 0; i < 70; i++) {
    const y = 0.04 + hash(i + 71) ** 1.7 * 0.85, [x, r] = trunkAt(y), q = side(x, y, r * (0.25 + 0.68 * hash(i + 73)));
    if (!q) continue;
    const mu = camUnit(c, [x, y, 0]) * (0.011 + 0.014 * hash(i + 75));
    const fleck: Pt[] = Array.from({length: 7}, (_, k): Pt => { const a = (k / 7) * Math.PI * 2, d = 0.55 + hash(i * 7 + k) * 0.9; return [q[0] + Math.cos(a) * mu * d, q[1] + Math.sin(a) * mu * d * 1.3]; });
    hardFill(p, seed + 900 + i, ['#3f5636', '#4a6340', '#58744a'][i % 3], fleck);
  }
  for (const [list, s] of [[lefts, 0], [rights, 1]] as const) {
    const pts = list.filter(Boolean) as Pt[];
    if (pts.length > 1) inkLine(p, seed + 20 + s, pts, {closed: false, color: C.barkDark, weight: Math.min(6, w(0.01))});
  }
  // crooked side branches and a little crown, so it reads as a living tree
  const branch = (pts: [number, number][], wid: number, s: number) => {
    const q = pts.map(([x, y]) => camPoint(c, [x, y, 0]));
    if (q.every(Boolean)) inkLine(p, seed + 25 + s, q as Pt[], {closed: false, color: '#26333b', weight: Math.max(5, wid * u)});
  };
  branch([[-0.04, 2.0], [-0.85, 2.55], [-1.25, 2.75]], 0.07, 0);
  branch([[0.1, 2.6], [0.75, 3.05]], 0.055, 1);
  branch([[-0.85, 2.55], [-0.9, 3.0]], 0.03, 2);
  const crown = camPoint(c, [0.05, 4.2, 0]);
  if (crown) {
    const cu = camUnit(c, [0.05, 4.2, 0]);
    [[0, 0, 1.0, '#1b2a26'], [-0.75, 0.3, 0.65, '#23352f'], [0.6, 0.38, 0.6, '#182621']].forEach(([dx, dy, k, col], n) => {
      const x = crown[0] + (dx as number) * cu, y = crown[1] + (dy as number) * cu, r = (k as number) * cu;
      washAt(p, seed + 27 + n, col as string, 215, Array.from({length: 26}, (_, m): Pt => { const t2 = (m / 26) * Math.PI * 2, q = m % 2 ? 0.68 : 1 + 0.2 * hash(m + n * 31); return [x + Math.cos(t2) * r * q, y + Math.sin(t2) * r * 0.58 * q]; }), 0.18, 0.6);
    });
  }
  paintRibbon(p, c, seed + 200, trunkAt, ribbonScale, flutter);
};

const paintRibbon = (p: Painter, c: YCam, seed: number, trunkAt: (y: number) => [number, number], scale: number, flutter: number) => {
  const rx = Math.cos(c.yaw), rz = Math.sin(c.yaw), half = 0.048 * scale;
  const edge = (dy: number): Pt[] => Array.from({length: 7}, (_, i): Pt => {
    const k = -1 + (i / 6) * 2, y = RIBBON_Y + dy - 0.022 * (1 - k * k), [x, r] = trunkAt(y);
    return camPoint(c, [x + rx * k * (r + 0.012), y, rz * k * (r + 0.012)]) ?? [0, 0];
  });
  const band = [...edge(half), ...edge(-half).reverse()];
  hardFill(p, seed, C.ribbon, band);
  inkLine(p, seed + 1, band, {color: C.ribbonDark, weight: 2});
  const [x, r] = trunkAt(RIBBON_Y);
  const knot = camPoint(c, [x + rx * r * 0.8, RIBBON_Y - 0.008, rz * r * 0.8]);
  if (!knot) return;
  const u = camUnit(c, [x, RIBBON_Y, 0]);
  const s = Math.max(18, u * 0.13 * scale), sway = Math.sin(flutter * 5.2) * 0.16, sway2 = Math.sin(flutter * 4.1 + 1.3) * 0.2;
  const [bx, by] = knot;
  const loop1 = ell(bx + s * 0.65, by - s * 0.3, s * 0.7, s * 0.4, 14, -0.4);
  const loop2 = ell(bx + s * 0.55, by + s * 0.2, s * 0.6, s * 0.36, 14, 0.4);
  const tail1: Pt[] = [[bx, by], [bx + s * 1.35, by + s * (0.55 + sway)], [bx + s * 1.2, by + s * (0.72 + sway)], [bx + s * 1.28, by + s * (0.98 + sway)], [bx + s * 0.15, by + s * 0.25]];
  const tail2: Pt[] = [[bx, by], [bx + s * (0.8 + sway2), by + s * 1.35], [bx + s * (0.62 + sway2), by + s * 1.2], [bx + s * (0.38 + sway2), by + s * 1.4], [bx - s * 0.08, by + s * 0.25]];
  hardFill(p, seed + 2, C.ribbon, tail1);
  hardFill(p, seed + 3, C.ribbon, tail2);
  inkLine(p, seed + 4, tail1, {color: C.ribbonDark, weight: 2});
  inkLine(p, seed + 5, tail2, {color: C.ribbonDark, weight: 2});
  hardFill(p, seed + 6, C.ribbonLight, loop1);
  hardFill(p, seed + 7, C.ribbon, loop2);
  inkLine(p, seed + 8, loop1, {color: C.ribbonDark, weight: 2.2});
  inkLine(p, seed + 9, loop2, {color: C.ribbonDark, weight: 2.2});
  hardFill(p, seed + 10, C.ribbonDark, ell(bx + s * 0.08, by - s * 0.02, s * 0.2, s * 0.24, 12));
  hardFill(p, seed + 11, C.ribbonLight, ell(bx + s * 0.05, by - s * 0.05, s * 0.15, s * 0.18, 12));
};

/** Dark framing boughs in the top corners and a low drift near the ground. */
export const paintForestFront = (p: Painter, c: YCam, {t, seed = 1500, mist = 1, corners = true}: {t: number; seed?: number; mist?: number; corners?: boolean}) => {
  paintFogBank49(p, {y: horizonY(c) + 330, height: 180, width: W, color: C.mistLight, density: 0.14 * mist, t: t + 7, seed: seed + 5});
  if (!corners) return;
  for (const s of [0, 1]) {
    const X = (x: number) => (s ? W - x : x);
    hardFill(p, seed + s, '#141e26', [[X(-20), -20], [X(250), -20], [X(185), 60], [X(215), 110], [X(120), 130], [X(160), 220], [X(40), 230], [X(70), 330], [X(-20), 300]]);
    for (let i = 0; i < 7; i++) inkLine(p, seed + 10 + s * 10 + i, [[X(-10), 40 + i * 38], [X(150 - i * 14), 100 + i * 40]], {closed: false, color: '#0d151b', weight: 3});
  }
};
