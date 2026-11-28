// Copied from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026); the episode keeps src/painted/edu41/ unchanged and does not import this file.
// The slush cup at figure scale (2D twin of slush-cup3d.tsx) and its crushed state. `u` px per metre.
import {ell, hardFill, inkLine, washAt} from './draw';
import type {Painter, Pt} from './painter';
import {CUP_BIG, type CupSize} from './slush-cup';

const C = {butter: '#f2c84b'};
/** Wash with the opacity as a 0..1 fraction (the kit's `washAt` takes p5.brush's 0..255 fill alpha). */
const washFrac = (p: Painter, seed: number, color: string, opacity: number, pts: Pt[], bleed?: number, texture?: number) => washAt(p, seed, color, opacity * 255, pts, bleed, texture);

/** SP41-1 figure-scale twin of the 3D cup (mitten shots): clear cup standing on screen point `base` (axis up the screen), red slush to
 *  `level`, dome lid, white straw to `lips` (or straight up), the "20.-" sticker as a white tab with a red rule, the yellow icon dot.
 *  `u` px per metre. Returns the lid top and the grip point (0.3 h). */
export const cup2d = (p: Painter, seed: number, base: Pt, u: number, level: number, o: {size?: CupSize; lips?: Pt; tilt?: number} = {}) => {
  const S = o.size ?? CUP_BIG, h = S.h * u, rT = S.rTop * u, rB = S.rBase * u, tl = o.tilt ?? 0, ca = Math.cos(tl), sa = Math.sin(tl);
  const at = (x: number, y: number): Pt => [base[0] + x * ca + y * sa, base[1] + x * sa - y * ca];
  const lv = Math.max(0, Math.min(1, level)), r = (k: number) => rB + (rT - rB) * k;
  const top = at(0, h), lid: Pt = at(0, h + rT * 0.62);
  if (o.lips || true) { const tip = o.lips ?? at(0, h + 0.09 * u), lo = at(0, h * 0.3); inkLine(p, seed, [lo, tip], {closed: false, weight: Math.max(2.5, 0.0064 * u), color: '#fbfbf7'}); }
  if (lv > 0.02) {
    const sl: Pt[] = [at(-r(0) * 0.95, 0), at(r(0) * 0.95, 0), at(r(lv) * 0.95, h * lv), at(-r(lv) * 0.95, h * lv)];
    if (lv > 0.97) for (let i = 0; i <= 8; i++) { const t = Math.PI - (i / 8) * Math.PI; sl.splice(3 + i, 0, at(Math.cos(t) * r(1) * 0.95 * -1 * -1, h + Math.sin(t) * rT * 0.6)); }
    hardFill(p, seed + 1, S.slush, sl);
    washFrac(p, seed + 2, S.slushLit, 0.6, [at(-r(lv) * 0.6, h * lv * 0.4), at(-r(lv) * 0.2, h * lv * 0.4), at(-r(lv) * 0.2, h * lv * 0.95), at(-r(lv) * 0.6, h * lv * 0.95)], 0.2, 0.2);
    for (let i = 0; i < 7; i++) { const y = ((i * 37) % 100) / 100 * h * lv, x = (((i * 53) % 100) / 100 - 0.5) * r(lv / 2) * 1.4; hardFill(p, seed + 10 + i, '#ffffff', ell(...at(x, y), Math.max(1, 0.003 * u), Math.max(1, 0.003 * u), 6)); }
  }
  const wall: Pt[] = [at(-rB, 0), at(rB, 0), at(rT, h), at(-rT, h)];
  washFrac(p, seed + 3, '#e8f4f8', 0.18, wall, 0.05, 0.05);
  inkLine(p, seed + 4, [at(rT * 0.55, h * 0.1), at(rT * 0.7, h * 0.92)], {closed: false, weight: Math.max(1, 0.004 * u), color: '#ffffff'});
  if (S.h > 0.15) { hardFill(p, seed + 5, '#ffffff', [at(-rT * 0.5, h * 0.66), at(rT * 0.25, h * 0.66), at(rT * 0.25, h * 0.8), at(-rT * 0.5, h * 0.8)]); inkLine(p, seed + 6, [at(-rT * 0.4, h * 0.73), at(rT * 0.15, h * 0.73)], {closed: false, weight: Math.max(1, 0.004 * u), color: '#d8262f'}); }
  hardFill(p, seed + 7, C.butter, ell(...at(rT * 0.45, h * (S.h > 0.15 ? 0.88 : 0.62)), Math.max(1.2, 0.0125 * u), Math.max(1.2, 0.0125 * u), 10));
  const dome: Pt[] = Array.from({length: 11}, (_, i) => { const t = Math.PI - (i / 10) * Math.PI; return at(Math.cos(t) * rT * 1.02 * -1 * -1, h + Math.sin(t) * rT * 0.62); });
  washFrac(p, seed + 8, '#eef8fb', 0.25, dome, 0.05, 0.05); inkLine(p, seed + 9, dome, {closed: false, weight: Math.max(1, 0.0028 * u), color: '#4f6a6e'});
  inkLine(p, seed + 20, wall, {weight: Math.max(1, 0.0034 * u), color: '#3d5a5c'});
  return {top, lid, grip: at(0, h * 0.3), base, h};
};
/** `slush-cup crushed` (F-22, 2D figure scale): the clear jumbo cup squeezed into an hourglass by the fist at `c` (screen), lid caved and
 *  tilted, the white straw bent about 40 deg, three zigzag creases at the bottom, a pool of red residue in the bottom with a streak up the
 *  wall, the "20.-" sticker crumpled. `u` px per metre; the axis runs up the screen. */
export const crushedCup = (p: Painter, seed: number, c: Pt, u: number) => {
  const H = 0.24 * u, wT = 0.11 * u, wM = 0.045 * u, wB = 0.07 * u, top = c[1] - H * 0.48, bot = c[1] + H * 0.52;
  const shape: Pt[] = [[c[0] - wT / 2, top + 0.01 * u], [c[0] - wT * 0.2, top - 0.012 * u], [c[0] + wT * 0.25, top + 0.006 * u], [c[0] + wT / 2, top - 0.004 * u], [c[0] + wM / 2, c[1] - 0.02 * u], [c[0] + wM / 2, c[1] + 0.02 * u],
    [c[0] + wB / 2, bot - 0.035 * u], [c[0] + wB * 0.42, bot - 0.012 * u], [c[0] + wB / 2, bot], [c[0] - wB / 2, bot], [c[0] - wB * 0.42, bot - 0.018 * u], [c[0] - wB / 2, bot - 0.04 * u], [c[0] - wM / 2, c[1] + 0.02 * u], [c[0] - wM / 2, c[1] - 0.02 * u]];
  // Bent straw first (it stands out of the caved lid).
  const s0: Pt = [c[0] + 0.01 * u, top + 0.02 * u], s1: Pt = [c[0] + 0.015 * u, top - 0.04 * u], s2: Pt = [c[0] + 0.015 * u + Math.sin(0.7) * 0.06 * u, top - 0.04 * u - Math.cos(0.7) * 0.06 * u];
  inkLine(p, seed, [s0, s1, s2], {closed: false, weight: Math.max(5, 0.009 * u), color: '#5b6b6e'});
  inkLine(p, seed + 1, [s0, s1, s2], {closed: false, weight: Math.max(3, 0.006 * u), color: '#fbfbf7'});
  hardFill(p, seed + 2, '#cfe3e6', shape);
  // Red residue pool in the bottom and a streak up the inside wall.
  hardFill(p, seed + 3, '#e8243a', [[c[0] - wB * 0.44, bot - 0.035 * u], [c[0] + wB * 0.44, bot - 0.03 * u], [c[0] + wB * 0.45, bot - 0.004 * u], [c[0] - wB * 0.45, bot - 0.004 * u]]);
  hardFill(p, seed + 4, '#e8243a', [[c[0] - wB * 0.3, bot - 0.035 * u], [c[0] - wM * 0.3, c[1] + 0.01 * u], [c[0] - wM * 0.1, c[1] + 0.012 * u], [c[0] - wB * 0.18, bot - 0.034 * u]]);
  // Caved, tilted dome lid.
  const lid: Pt[] = [[c[0] - wT / 2 - 3, top + 0.012 * u], [c[0] - wT * 0.25, top - 0.02 * u], [c[0], top - 0.006 * u], [c[0] + wT * 0.3, top - 0.024 * u], [c[0] + wT / 2 + 3, top - 0.004 * u], [c[0] + wT * 0.2, top + 0.012 * u]];
  hardFill(p, seed + 5, '#e9f5f7', lid); inkLine(p, seed + 6, lid, {weight: 2, color: '#4f6a6e'});
  // Crumpled sticker on the upper third.
  hardFill(p, seed + 7, '#ffffff', [[c[0] - 0.022 * u, top + 0.028 * u], [c[0] + 0.02 * u, top + 0.022 * u], [c[0] + 0.016 * u, top + 0.044 * u], [c[0] - 0.02 * u, top + 0.048 * u]]);
  inkLine(p, seed + 8, [[c[0] - 0.012 * u, top + 0.033 * u], [c[0] + 0.01 * u, top + 0.031 * u]], {closed: false, weight: 2, color: '#d8262f'});
  // White crease highlights and the bottom zigzags, then the grey-teal outline.
  for (let i = 0; i < 3; i++) { const y = bot - (0.012 + i * 0.012) * u; inkLine(p, seed + 9 + i, [[c[0] - wB * 0.42, y], [c[0] - wB * 0.15, y - 0.006 * u], [c[0] + wB * 0.1, y + 0.002 * u], [c[0] + wB * 0.4, y - 0.005 * u]], {closed: false, weight: 1.6, color: '#ffffff'}); }
  inkLine(p, seed + 12, [[c[0] + wT * 0.3, top + 0.01 * u], [c[0] + wM * 0.3, c[1] - 0.025 * u]], {closed: false, weight: 2, color: '#ffffff'});
  inkLine(p, seed + 13, shape, {weight: 3, color: '#3d5a5c'});
  return {top: Math.min(s2[1], top - 0.024 * u), bot};
};
