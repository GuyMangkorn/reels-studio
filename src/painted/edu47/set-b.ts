import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, type Item} from '../kit/world';
import {W} from './set';

// EDU-EP47-SHORT sets, group B (Boss W3.1, 26 Nov 2026; EDU-EP47-BRIEF-R1 set plans): SET-YARD (B03-SH04, the drying yard, played straight),
// SET-BALL (B03-SH05, B04-SH04) and INSERT-BOOK (B04-SH01..SH03, the one engraved insert, screen space). Kit ycam: +y up, yaw 0 looks toward -z.

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ------------------------------------------------------------------------------------------------------------------- SET-YARD
/** Origin: yard ground centre; walls at z -4 and x +-4 (2.5 m), the gate in the +x wall at z -1.0. Hard low sun from +x and the camera side. */
export const YARD = {wall: 4.0, back: -4.0, h: 2.5, gateZ: -1.0, trestles: [[-0.2, -3.35]] as [number, number][], top: 0.6,
  /** BOARD-R4 (Film, look fix r2): T1 only; two more bundles on the ground in front of it, along x. */
  ground: [[-0.15, -2.85], [0.3, -2.3]] as [number, number][], stoop: {z: -0.45, y: 0.22}, shadeZ: -1.97};
export const Y = {sky: '#efe9da', lit: '#e3cf9f', wallLit: '#dcc596', wallShade: '#a59a86', ground: '#d4bf93', shadow: '#6f7a86', linen: '#e9e2cf', linenShade: '#b9b4a6', cord: '#7a6a50', wood: '#8a7458', woodShade: '#5e5040', ink: '#4a3e30'};
/** Sun: low from the camera side and +x (elevation about 14 deg, k = 1 / tan), shadows fall along `dir` (x, z) and climb the back wall.
 *  SP47-4 restage: a shadow on the ground seen from a 1.2 m eye at 5 m is squashed to a streak (measured ~17 px tall), so the dealer's
 *  shadow runs over the ground from off frame right and stands up on the back wall, where it reads as a person. */
export const SUN = {dir: [-0.5, -0.866] as [number, number], k: 8}; // BOARD-R3 (Film): elevation about 7 deg, the shadow stands on the back wall
export const shadowOf = ([x, y, z]: V3): V3 => {
  const g: V3 = [x + SUN.dir[0] * SUN.k * y, 0.003, z + SUN.dir[1] * SUN.k * y];
  if (g[2] >= YARD.back + 0.02) return g;
  const t = (z - YARD.back - 0.02) / -SUN.dir[1];
  return [x + SUN.dir[0] * t, Math.max(0, y - t / SUN.k), YARD.back + 0.02];
};

/** A linen-wrapped body (BOARD-R6, fix round 4 R4-04: the R4 brown slab with ties read as bread or logs) lying face up along x on a surface at
 *  `base` (centre), head at -x. Side profile and plan width from the board's station table (L 1.65 m, scaled to `len`): a round head knob,
 *  the neck pinch, the chest high point, the shins low, the up-turned feet a second bump. Pale linen `#cdb68e`, shade `#8f7550` on the lower
 *  40 % of the near flank and the head end, stains `#9a7d58`, spiral bandage lines `#a08560` every 0.09 m, an X over the head, outline
 *  `#2a1e14`. No ties, no face, no limbs. `mat`: a woven reed mat `#3e3022` (rim `#5a4a35`) 0.15 m larger on every side, on the ground. */
const BUNDLE_H: [number, number][] = [[0, 0.08], [0.04, 0.17], [0.11, 0.22], [0.19, 0.18], [0.25, 0.11], [0.31, 0.19], [0.45, 0.25], [0.7, 0.22], [0.95, 0.17], [1.2, 0.14], [1.42, 0.1], [1.53, 0.18], [1.58, 0.21], [1.65, 0.08]];
const BUNDLE_W: [number, number][] = [[0, 0.1], [0.05, 0.17], [0.11, 0.2], [0.19, 0.17], [0.25, 0.12], [0.33, 0.42], [0.45, 0.38], [0.7, 0.36], [0.9, 0.34], [1.2, 0.24], [1.42, 0.17], [1.53, 0.19], [1.58, 0.2], [1.65, 0.1]];
const lerpTable = (t: [number, number][], s: number) => {
  for (let i = 1; i < t.length; i++) if (s <= t[i][0]) { const [s0, v0] = t[i - 1], [s1, v1] = t[i]; return v0 + ((v1 - v0) * (s - s0)) / (s1 - s0); }
  return t[t.length - 1][1];
};
export const paintBundle = (p: Painter, c: YCam, seed: number, base: V3, len = 1.65, half = false, mat = false) => {
  const BL = 1.65, k = len / BL, x0 = base[0] - len / 2;
  // Surface point at station s (m from the head end, unscaled table units) and ring angle a (0 = near flank toward the lens, pi/2 = top).
  const S = (s: number, a: number): V3 => { const h = lerpTable(BUNDLE_H, s), w = lerpTable(BUNDLE_W, s) / 2; return [x0 + s * k, base[1] + h * Math.sin(a), base[2] + w * Math.cos(a)]; };
  const P = (s: number, a: number) => W(c, S(s, a));
  if (mat) {
    const m = 0.15, hw = 0.21 + m, q = (d: number): V3[] => [[x0 - m + d, 0.004, base[2] - hw + d], [x0 + len + m - d, 0.004, base[2] - hw + d], [x0 + len + m - d, 0.004, base[2] + hw - d], [x0 - m + d, 0.004, base[2] + hw - d]];
    hardFill(p, seed + 40, '#5a4a35', q(0).map((v) => W(c, v)));
    hardFill(p, seed + 41, '#3e3022', q(0.03).map((v) => W(c, v)));
    for (let i = 1; i < 14; i++) { const x = x0 - m + 0.03 + (i / 14) * (len + 2 * m - 0.06); wInk(p, c, seed + 42 + i, [[x, 0.005, base[2] - hw + 0.03], [x, 0.005, base[2] + hw - 0.03]], {color: mixColor('#3e3022', '#5a4a35', 0.45), weight: 0.6}); }
  }
  // Contact shadow under the body.
  hardFill(p, seed + 30, '#241a10', hull([0.02, 0.4, 0.9, 1.4, 1.63].flatMap((s) => [-1, 1].map((sg) => W(c, [x0 + s * k, base[1] + 0.003, base[2] + sg * (lerpTable(BUNDLE_W, s) / 2 + 0.03)])))));
  const N = 82, st = Array.from({length: N + 1}, (_, i) => (i / N) * BL);
  const secs: Pt[][] = st.map((s) => Array.from({length: 13}, (_, j) => P(s, (j / 12) * Math.PI)));
  for (let i = 0; i < N; i++) hardFill(p, seed, '#cdb68e', hull([...secs[i], ...secs[i + 1]]));
  // Shade: lower 40 % of the near flank, and the head end (the sun is from +x).
  for (let i = 0; i < N; i++) hardFill(p, seed + 1, '#8f7550', hull([P(st[i], 0), P(st[i + 1], 0), P(st[i + 1], 0.62), P(st[i], 0.62)]));
  hardFill(p, seed + 2, '#8f7550', hull([0, 0.02, 0.04, 0.06].flatMap((s) => [0, 0.8, 1.6, 2.4, Math.PI].map((a) => P(s, a)))));
  // Stains: soft patches on the top and flank, in surface coordinates.
  for (const [i, [s, a, ds]] of ([[0.55, 1.2, 0.09], [0.98, 1.7, 0.07], [1.32, 0.95, 0.06]] as [number, number, number][]).entries())
    hardFill(p, seed + 3 + i, mixColor('#cdb68e', '#9a7d58', 0.55), Array.from({length: 12}, (_, j) => { const t = (j / 12) * Math.PI * 2; return P(s + ds * Math.cos(t), a + 0.45 * Math.sin(t)); }));
  // Spiral bandage lines (about 20 deg slant, 0.09 m apart) from the shoulders to the feet; an X over the head knob.
  for (let s0 = 0.29, i = 0; s0 < 1.6; s0 += 0.09, i++) wInk(p, c, seed + 10 + i, Array.from({length: 9}, (_, j) => { const a = (j / 8) * Math.PI; return S(Math.min(1.62, s0 + (a / Math.PI) * 0.16), a); }), {color: '#a08560', weight: 1.2});
  wInk(p, c, seed + 28, Array.from({length: 7}, (_, j) => S(0.03 + (j / 6) * 0.17, 0.25 + (j / 6) * 2.6)), {color: '#a08560', weight: 1.2});
  wInk(p, c, seed + 29, Array.from({length: 7}, (_, j) => S(0.2 - (j / 6) * 0.17, 0.25 + (j / 6) * 2.6)), {color: '#a08560', weight: 1.2});
  const topL = secs.map((r) => r.reduce((m, q) => (q[1] < m[1] ? q : m))), botL = secs.map((r) => r.reduce((m, q) => (q[1] > m[1] ? q : m)));
  inkLine(p, seed + 8, [...topL, ...botL.slice().reverse()], {weight: 2, color: '#2a1e14'});
  if (half) { const f = W(c, add(base, [len / 2 + 0.25, 0.02, 0])), u = camUnit(c, base); hardFill(p, seed + 20, '#d8d0bb', ell(f[0], f[1], 0.18 * u, 0.05 * u, 10)); }
};
/** Trestle table 2.00 x 0.80, top 0.60: plank top with A-frame legs at the ends; its ground shadow toward -x/-z. */
const trestle = (p: Painter, c: YCam, seed: number, x: number, z: number) => {
  const t = YARD.top, legs = [-0.85, 0.85];
  for (const lx of legs) for (const dz of [-0.32, 0.32]) wInk(p, c, seed + 10 + lx * 10 + dz * 10, [[x + lx, t - 0.05, z], [x + lx, 0, z + dz]], {color: Y.woodShade, weight: 0.035 * camUnit(c, [x, 0, z])});
  paintBox(p, c, seed, {x0: x - 1.0, x1: x + 1.0, y0: t - 0.05, y1: t, z0: z - 0.4, z1: z + 0.4}, Y.wood, {top: 0.12});
};
export type ManFeet = {front: number; rear: number; lift: number};
export type YardOpts = {extra?: Item[]; /** The dealer's shadow: the off-frame man's feet (world), and how far through the shot 0..1 (arms forward laying the cloth near 1). */ man?: {at: V3; lay: number; /** A step in progress (W5.2): foot offsets across the shadow (m, + toward his back) and lead-foot lift. */ feet?: ManFeet}};
export const paintYard = (p: Painter, c: YCam, o: YardOpts = {}) => {
  const {wall: X, back: B, h: H} = YARD;
  for (let i = 0; i < 20; i++) { const y0 = (i / 20) * (c.hy + 20) - 2, y1 = ((i + 1) / 20) * (c.hy + 20) + 2; hardFill(p, 5400 + i, mixColor('#e4e4dc', Y.sky, i / 19), [[-10, y0], [1090, y0], [1090, y1], [-10, y1]]); }
  wFill(p, c, 5430, Y.wallLit, qz(B, -X, X, 0, H));
  wFill(p, c, 5431, mixColor(Y.wallLit, '#fff6dc', 0.25), qx(-X, 0, H, B, 6));
  wFill(p, c, 5432, Y.wallShade, qx(X, 0, H, B, 6));
  for (const [i, q] of [qz(B + 0.01, -X, X, H - 0.12, H), qx(-X + 0.01, H - 0.12, H, B, 6)].entries()) wFill(p, c, 5433 + i, mixColor(Y.wallLit, Y.ink, 0.25), q);
  // Cracks and bare patches in the plaster.
  for (let i = 0; i < 9; i++) {
    const x = -3.6 + i * 0.9 + hash(i * 3.3) * 0.4, y = 0.5 + hash(i * 1.9) * 1.6, pts: V3[] = [[x, y, B + 0.012]];
    for (let j = 1; j < 5; j++) pts.push([x + (hash(i * 7 + j) - 0.5) * 0.25 * j * 0.4, y - j * 0.14, B + 0.012]);
    wInk(p, c, 5440 + i, pts, {color: mixColor(Y.wallLit, Y.ink, 0.55), weight: 0.7});
    if (i % 3 === 0) wFill(p, c, 5450 + i, mixColor(Y.wallLit, '#b08a5c', 0.35), [[x + 0.2, y + 0.1, B + 0.011], [x + 0.6, y + 0.15, B + 0.011], [x + 0.55, y - 0.2, B + 0.011], [x + 0.25, y - 0.25, B + 0.011]]);
  }
  // The gate in the +x wall (planks, open a hand: a bright gap).
  wFill(p, c, 5460, '#6e5a42', qx(X - 0.01, 0, 2.0, YARD.gateZ - 0.6, YARD.gateZ + 0.6));
  for (let i = 0; i < 6; i++) wInk(p, c, 5461 + i, [[X - 0.015, 0, YARD.gateZ - 0.6 + i * 0.2], [X - 0.015, 2.0, YARD.gateZ - 0.6 + i * 0.2]], {color: '#4a3a2a', weight: 0.6});
  wFill(p, c, 5468, '#fff3d6', qx(X - 0.016, 0, 2.0, YARD.gateZ + 0.56, YARD.gateZ + 0.62));
  // Ground: packed dust with grit and small stones.
  wFill(p, c, 5470, Y.ground, qy(0, -X, X, B, 8));
  for (let i = 0; i < 160; i++) { const q = flatCircle(c, [-3.8 + hash(i * 1.3) * 7.6, 0.002, B + 0.2 + hash(i * 2.7 + 1) * 10], 0.025 + 0.03 * hash(i * 4.1), 7); if (q.length > 2) hardFill(p, 5480 + i, hash(i * 5.9) > 0.5 ? mixColor(Y.ground, '#8f7c5c', 0.45) : mixColor(Y.ground, '#fff4d8', 0.5), q); }
  // Near-field grit and small stones (the lower half of the R3 frame is ground; UT12 texture), denser than the far scatter.
  // BOARD-R4: the near ground lies in the stoop's shadow (z > YARD.shadeZ): shade `#3f3630` with dark grit only (`#2f2721`, `#5c5045`, light
  // grit <= 4 % of the band), no pale grit and no motes there; the sunlit dust beyond the hard edge keeps the R3 grit.
  // BOARD-R6 (R4-04): one straight shade edge at y 1080 with a 24 px soft gradient to `#3f3630` (the R4 sawtooth read as torn paper). The
  // camera is level (pitch 0), so a ground line of constant z is a screen row; SZ is that z, found by bisection, for the grit split below.
  const EDGE = 1080, gy = (z: number) => W(c, [0, 0.003, z])[1];
  let za = -3.9, zb = -0.5; for (let i = 0; i < 30; i++) { const zm = (za + zb) / 2; if (gy(zm) < EDGE) za = zm; else zb = zm; }
  const SZ = (za + zb) / 2, zig = (_x: number) => SZ;
  for (let i = 0; i < 12; i++) { const y0 = EDGE - 12 + i * 2; hardFill(p, 5600 + i, mixColor(Y.ground, '#3f3630', (i + 0.5) / 12), [[-40, y0], [1120, y0], [1120, y0 + 2.6], [-40, y0 + 2.6]]); }
  hardFill(p, 5599, '#3f3630', [[-40, EDGE + 12], [1120, EDGE + 12], [1120, 1960], [-40, 1960]]);
  // Shaded near ground keeps the set's own colour: 14 flat stones `#4d423a` (0.08-0.15 m) and fine low-contrast grit, nothing else.
  for (let i = 0; i < 14; i++) { const q = flatCircle(c, [-1.6 + hash(i * 3.1 + 2) * 3.6, 0.002, SZ + 0.12 + hash(i * 1.9 + 5) * (YARD.stoop.z - SZ - 0.2)], 0.04 + 0.035 * hash(i * 2.3), 9); if (q.length > 2) hardFill(p, 5612 + i, '#4d423a', q); }
  for (let i = 0; i < 260; i++) {
    const v: V3 = [-1.8 + hash(i * 1.71 + 9) * 4.2, 0.002, -3.9 + hash(i * 2.33 + 4) * 3.4], q = flatCircle(c, v, 0.012 + 0.02 * hash(i * 3.9 + 2), 7), dark = hash(i * 7.3) > 0.45;
    if (q.length < 3) continue;
    if (v[2] > zig(v[0]) - 0.02) hardFill(p, 5900 + i, dark ? '#352d27' : '#4a3f37', q);
    else hardFill(p, 5900 + i, dark ? mixColor(Y.ground, '#8f7c5c', 0.5) : mixColor(Y.ground, '#fff4d8', 0.55), q);
  }
  for (let i = 0; i < 18; i++) { const x = -1.6 + hash(i * 4.4 + 1) * 3.8, z = -3.7 + hash(i * 5.1 + 3) * 3.0; wInk(p, c, 6170 + i, [[x, 0.002, z], [x + 0.25 + 0.2 * hash(i), 0.002, z + 0.03]], {color: z > SZ ? '#352d27' : mixColor(Y.ground, '#9a8662', 0.5), weight: 1.2}); }
  // Drying cord on two pegs (2.20 m, z -3.20) with five hanging linen wrapping strips, and their shadows on the wall down-left.
  const cordY = 2.2, cz = -3.2, cord = (x: number): V3 => [x, cordY - 0.06 * (1 - ((x + 0.55) / 1.05) ** 2), cz];
  const strips = [-1.3, -0.9, -0.5, -0.1, 0.3].map((x, i) => ({x, len: [0.55, 0.45, 0.65, 0.5, 0.6][i]}));
  const strip = (x: number, len: number, f: (v: V3) => V3) => { const t = cord(x)[1]; return [f([x - 0.05, t, cz]), f([x + 0.05, t, cz]), f([x + 0.06 + 0.02 * Math.sin(x * 9), t - len, cz]), f([x - 0.04 + 0.02 * Math.sin(x * 9), t - len, cz])].map((v) => W(c, v)); };
  strips.forEach(({x, len}, i) => hardFill(p, 6190 + i, mixColor(Y.wallLit, Y.shadow, 0.55), strip(x, len, shadowOf)));
  wInk(p, c, 6196, Array.from({length: 12}, (_, i) => shadowOf(cord(-1.6 + i * 0.19))), {color: mixColor(Y.wallLit, Y.shadow, 0.6), weight: 1});
  wInk(p, c, 6197, Array.from({length: 12}, (_, i) => cord(-1.6 + i * 0.19)), {color: Y.cord, weight: 1.6});
  strips.forEach(({x, len}, i) => { const pts = strip(x, len, (v) => v); hardFill(p, 6200 + i, i % 2 ? '#7d6145' : '#9a7a55', pts); inkLine(p, 6206 + i, pts, {weight: 0.8, color: Y.ink}); });
  // Cast shadows on the ground: each trestle (top and legs) and the bundles on it, along SUN.
  const items: Item[] = [...(o.extra ?? [])];
  for (const [i, [x, z]] of YARD.trestles.entries()) {
    const top = [[x - 1, YARD.top + 0.2, z - 0.35], [x + 1, YARD.top + 0.2, z - 0.35], [x + 1, YARD.top + 0.2, z + 0.35], [x - 1, YARD.top + 0.2, z + 0.35]] as V3[];
    const foot = [[x - 1, 0, z - 0.35], [x + 1, 0, z - 0.35], [x + 1, 0, z + 0.35], [x - 1, 0, z + 0.35]] as V3[];
    // Fix r1 (BOARD-R3 low sun): split the cast shadow where it meets the wall: a ground part up to the wall base and a wall part above it
    // (one hull over both read as a grey slab under the tables).
    const sh = top.map(shadowOf), onWall = sh.filter((v) => v[2] <= YARD.back + 0.021 && v[1] > 0), wallBase = onWall.map((v): V3 => [v[0], 0.003, v[2]]);
    hardFill(p, 5650 + i, mixColor(Y.ground, Y.shadow, 0.55), hull([...sh.filter((v) => !onWall.includes(v)), ...wallBase, ...foot].map((v) => W(c, v))));
    if (onWall.length) hardFill(p, 5655 + i, mixColor(Y.wallLit, Y.shadow, 0.55), hull([...onWall, ...wallBase].map((v) => W(c, v))));
  }
  if (o.man) paintManShadow(p, c, 5660, o.man.at, o.man.lay, o.man.feet);
  // BOARD-R4: the R3 warm wash at the bottom is gone (the stoop and its shadow hold the lower frame). Ground bundles B2 and B3: cast shadows.
  for (const [i, [x, z]] of YARD.ground.entries()) {
    const topLine: V3[] = [-0.8, -0.4, 0, 0.4, 0.8].flatMap((dx): V3[] => [[x + dx, 0.22, z - 0.12], [x + dx, 0.22, z + 0.12]]);
    hardFill(p, 5680 + i, mixColor(Y.ground, Y.shadow, 0.55), hull([...topLine.map(shadowOf), ...([[x - 0.8, 0, z - 0.2], [x + 0.8, 0, z - 0.2], [x + 0.8, 0, z + 0.2], [x - 0.8, 0, z + 0.2]] as V3[])].map((v) => W(c, v))));
    items.push({at: [x, 0, z], draw: (q, cc) => paintBundle(q, cc, 5740 + i * 30, [x, 0, z], 1.65, false, true)});
  }
  // Trestles and bundles, sorted with the extra items. One trestle half-empty with a folded cloth (brief).
  for (const [i, [x, z]] of YARD.trestles.entries()) items.push({at: [x, 0, z], draw: (q, cc) => {
    trestle(q, cc, 5700 + i * 30, x, z);
    const two = i === 1;
    if (two) { paintBundle(q, cc, 5710 + i * 30, [x, YARD.top, z - 0.18], 1.5); paintBundle(q, cc, 5720 + i * 30, [x, YARD.top, z + 0.2], 1.6); }
    else paintBundle(q, cc, 5710 + i * 30, [x, YARD.top, z], 1.55, i === 2);
  }});
  // BOARD-R6 (R4-04): the foreground basket of rolls and the cord coil are deleted (they helped the bundles read as bread).
  paintSorted(p, c, items);
  // Dust drifting in the low sun (soft motes, sparse).
  for (let i = 0; i < 14; i++) { const v: V3 = [-2.5 + hash(i * 6.1) * 5.5, 0.4 + hash(i * 3.7) * 1.6, -3 + hash(i * 2.2) * 4.5], q = W(c, v), u = camUnit(c, v); if (q[1] < 1040) washAt(p, 5800 + i, '#fff6e0', 20, ell(q[0], q[1], 0.03 * u, 0.03 * u, 8), 0.4, 0.2); }
  // BOARD-R4: the stoop the camera stands on, lit top `#c9b48a` from its edge (z -0.45, y 0.22) to the frame bottom, brick joints every 0.30 m.
  const st = YARD.stoop, edgeY = W(c, [0, st.y, st.z])[1];
  hardFill(p, 5690, '#c9b48a', [[-40, edgeY], [1120, edgeY], [1120, 1960], [-40, 1960]]);
  for (let i = 0; i < 12; i++) { const x = -1.5 + i * 0.3; wInk(p, c, 5691 + i, [[x, st.y, st.z], [x, st.y, st.z + 0.6]], {color: '#8f7a58', weight: 0.8}); }
  wInk(p, c, 5704, [[-3, st.y, st.z + 0.3], [3, st.y, st.z + 0.3]], {color: '#8f7a58', weight: 0.8});
  inkLine(p, 5705, [[-40, edgeY], [1120, edgeY]], {closed: false, weight: 1.2, color: Y.ink});
};
/** SP47-4 (BOARD-R3): the dealer's cast shadow, a flat 3/4-profile silhouette facing -x (bareheaded, plain tunic, short stance with a leg gap,
 *  both arms forward holding a folded cloth) seen from the sun and laid from his feet at `at` along SUN: on the ground from off frame right,
 *  then standing up the back wall. No figure is ever drawn. `lay` 0..1 lowers the cloth (1.25 -> 0.95 m) and reaches it out (0.35 -> 0.55 m).
 *  Edges are densified so the outline folds cleanly where it leaves the ground for the wall. */
export const paintManShadow = (p: Painter, c: YCam, seed: number, at: V3, lay: number, feet: ManFeet = {front: 0, rear: 0, lift: 0}) => {
  const px = -SUN.dir[1], pz = SUN.dir[0]; // across the shadow; -w is the man's front (screen left on the wall)
  const S = (w: number, h: number): Pt => W(c, shadowOf([at[0] + w * px, h, at[2] + w * pz]));
  const dense = (pts: [number, number][], n = 8): Pt[] => pts.flatMap(([w, h], i) => { const [w2, h2] = pts[(i + 1) % pts.length]; return Array.from({length: n}, (_, k) => S(w + ((w2 - w) * k) / n, h + ((h2 - h) * k) / n)); });
  const ch = 1.25 - 0.3 * lay, reach = 0.35 + 0.2 * lay;
  const stand: [number, number][] = [[0.2, 0], [0.08, 0], [0.06, 0.4], [0.0, 0.78], [-0.05, 0.4], [-0.07, 0], [-0.22, 0], [-0.13, 0.45], [-0.13, 0.95], [-0.15, 1.12],
    [-reach + 0.03, ch - 0.04], [-reach, ch + 0.05], [-0.12, 1.38], [-0.05, 1.46], [0.05, 1.46], [0.14, 1.38], [0.15, 1.0], [0.17, 0.85], [0.13, 0.45]];
  // Legs: below the hip (h < 0.78) each side moves with its own foot, by the share of the way down the leg.
  const body = stand.map(([w, h]): [number, number] => {
    if (h >= 0.78) return [w, h];
    const k = (0.78 - h) / 0.78, front = w < -0.001;
    return [w + (front ? feet.front : w > 0.001 ? feet.rear : 0) * k, h + (front ? feet.lift * k * k : 0)];
  });
  const col = mixColor(Y.wallLit, Y.shadow, 0.82);
  hardFill(p, seed, col, dense(body));
  // Head in 3/4 profile: skull, nose bump and chin toward -w.
  const head: [number, number][] = Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return [-0.01 + 0.1 * Math.cos(a), 1.6 + 0.115 * Math.sin(a)] as [number, number]; });
  hardFill(p, seed + 1, col, dense(head, 2));
  hardFill(p, seed + 2, col, dense([[-0.08, 1.64], [-0.15, 1.58], [-0.09, 1.55], [-0.1, 1.5], [-0.03, 1.47]], 3));
  // The folded cloth hanging from the hands (a slab with a drooping fold).
  hardFill(p, seed + 5, col, dense([[-reach - 0.12, ch + 0.06], [-reach + 0.1, ch + 0.06], [-reach + 0.1, ch - 0.1], [-reach - 0.02, ch - 0.2], [-reach - 0.12, ch - 0.12]], 4));
};

// ------------------------------------------------------------------------------------------------------------------- SET-BALL
/** Origin: parquet floor centre; room 12 x 9 m (far wall z -4.5), ceiling 6 m, chandelier at (0, 4.8, -1.0). Far dancers are flat silhouettes
 *  inside the room at z -3.2..-4.0 (the brief's z -6..-8 is past the far wall of its own 9 m room). */
export const BALL = {far: -4.5, side: 6, ceil: 6, chand: [0, 4.8, -1.0] as V3};
const K = {wall: '#6a4a2a', panel: '#8a6634', gilt: '#d8b25a', drape: '#7a1a22', drapeDark: '#4a0e16', window: '#1b2036', floor: '#6b4226', floorLine: '#4a2c18', glow: '#ffcf80', dancer: '#2e1c1c'};
export const paintBall = (p: Painter, c: YCam, o: {extra?: Item[]} = {}) => {
  const {far: F, side: X, ceil: H} = BALL;
  wFill(p, c, 5900, K.wall, qz(F, -X, X, 0, H));
  wFill(p, c, 5901, mixColor(K.wall, '#000000', 0.25), qx(-X, 0, H, F, 6));
  wFill(p, c, 5902, mixColor(K.wall, '#000000', 0.25), qx(X, 0, H, F, 6));
  wFill(p, c, 5903, '#3a2616', qy(H, -X, X, F, 6));
  // Far wall: tall dark windows with warm reflections, red drapes between, gilt panel frames below and a gilt cornice.
  for (let i = 0; i < 5; i++) {
    const x = -4 + i * 2;
    wFill(p, c, 5910 + i * 6, K.window, qz(F + 0.01, x - 0.45, x + 0.45, 0.9, 4.2));
    wInk(p, c, 5911 + i * 6, [[x, 0.9, F + 0.012], [x, 4.2, F + 0.012]], {color: '#3a3a52', weight: 0.8});
    wWash(p, c, 5912 + i * 6, K.glow, 18, qz(F + 0.013, x - 0.3, x + 0.1, 2.0, 3.4), 0.3, 0.2);
    for (const sd of [-1, 1]) wFill(p, c, 5913 + i * 6 + sd, K.drape, [[x + sd * 0.45, 4.5, F + 0.02], [x + sd * 0.75, 4.5, F + 0.02], [x + sd * 0.7, 0, F + 0.02], [x + sd * 0.42, 0, F + 0.02], [x + sd * 0.5, 2.2, F + 0.02]]);
    wInk(p, c, 5916 + i * 6, [[x - 0.6, 0.6, F + 0.015], [x + 0.6, 0.6, F + 0.015]], {color: K.gilt, weight: 1.2});
  }
  wFill(p, c, 5950, K.gilt, qz(F + 0.02, -X, X, 4.6, 4.8));
  wFill(p, c, 5951, mixColor(K.gilt, '#3a2616', 0.4), qx(-X + 0.02, 4.6, 4.8, F, 6));
  wFill(p, c, 5952, mixColor(K.gilt, '#3a2616', 0.4), qx(X - 0.02, 4.6, 4.8, F, 6));
  // Parquet (diagonal boards) and the chandelier's warm pool on the floor.
  wFill(p, c, 5960, K.floor, qy(0, -X, X, F, 6));
  for (let i = 0; i < 24; i++) { const x = -X + i * 0.6; wInk(p, c, 5961 + i, [[x, 0.002, F], [x + 3, 0.002, F + 10]], {color: K.floorLine, weight: 0.6}); wInk(p, c, 5990 + i, [[x, 0.002, F], [x - 3, 0.002, F + 10]], {color: K.floorLine, weight: 0.6}); }
  wWash(p, c, 6020, K.glow, 30, flatCircle(c, [0, 0.003, -0.6], 3.2, 24).length ? Array.from({length: 24}, (_, i): V3 => { const a = (i / 24) * Math.PI * 2; return [3.2 * Math.cos(a), 0.003, -0.6 + 2.4 * Math.sin(a)]; }) : [], 0.3, 0.2);
  // Far dancers: flat painted couples (no rigs), dark with a warm edge.
  for (let i = 0; i < 5; i++) {
    const x = -4.2 + i * 2.1 + hash(i * 2.3) * 0.5, z = -3.3 - hash(i * 4.1) * 0.7, g = W(c, [x, 0, z]), u = camUnit(c, [x, 0, z]);
    for (const [k, dx, lady] of [[0, -0.22, true], [1, 0.22, false]] as const) {
      const bx = g[0] + dx * u, top = g[1] - 1.72 * u;
      const pts: Pt[] = lady
        ? [[bx - 0.32 * u, g[1]], [bx + 0.32 * u, g[1]], [bx + 0.1 * u, g[1] - 0.95 * u], [bx + 0.16 * u, top + 0.3 * u], [bx - 0.16 * u, top + 0.3 * u], [bx - 0.1 * u, g[1] - 0.95 * u]]
        : [[bx - 0.12 * u, g[1]], [bx + 0.12 * u, g[1]], [bx + 0.2 * u, top + 0.3 * u], [bx - 0.2 * u, top + 0.3 * u]];
      hardFill(p, 6030 + i * 10 + k * 3, mixColor(K.dancer, lady ? '#5a2a3a' : '#1a1a22', 0.4), pts);
      hardFill(p, 6031 + i * 10 + k * 3, K.dancer, ell(bx, top + 0.15 * u, 0.1 * u, 0.12 * u, 10));
      inkLine(p, 6032 + i * 10 + k * 3, pts.slice(1, 4), {closed: false, weight: 0.8, color: '#a8743a'});
    }
  }
  // Chandelier glow from above-centre (the fixture is above the frame at this push).
  const ch = W(c, BALL.chand), cu = camUnit(c, BALL.chand);
  for (let i = 0; i < 8; i++) washAt(p, 6090, K.glow, 4, ell(ch[0], Math.max(-120, ch[1]), (3.2 - i * 0.3) * cu, (1.8 - i * 0.16) * cu, 26), 0.5, 0.15);
  paintSorted(p, c, [...(o.extra ?? [])]);
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-BOOK
/** INSERT-BOOK in screen space (1080 x 1920, brief): the open book x 30..1050, y 260..1080, gutter x 540; lectern and candle glow below.
 *  SP47-2: engraved-manner drawings with `hatchIn` + ink line; text blocks are grey wavy lines (no script of any language). `page` 0: left page
 *  drawing only (SH01); `shine` 0..1 the wet highlight and bubble (SH02); `bundle` shows the right-page bundle (SH03). */
export const BOOK = {x0: 30, x1: 1050, y0: 260, y1: 1080, gutter: 540, pot: [300, 850] as Pt, tag: [430, 790] as Pt, bundle: [790, 720] as Pt};
const INK = '#221a14', PAPER = '#efe4c8';
const inside = (q: Pt, pts: Pt[]) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > q[1] !== yj > q[1] && q[0] < ((xj - xi) * (q[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
/** SP47-2 engraved hatching: parallel ink strokes clipped to `pts` (sampled every 3 px), angle in degrees, `gap` px apart; tapered weight. */
const engrave = (p: Painter, seed: number, pts: Pt[], deg: number, gap: number, weight = 1.3) => {
  const xs = pts.map((v) => v[0]), ys = pts.map((v) => v[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const R = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 2, a = (deg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
  let n = 0;
  for (let o = -R; o <= R; o += gap * (1 + 0.28 * ROUGH)) {
    let run: Pt[] = [];
    const flush = () => { if (run.length > 2) inkLine(p, seed + n++, run, {closed: false, weight, color: INK, still: true}); run = []; };
    for (let t = -R; t <= R; t += 3) { const w = ROUGH * 2.2 * Math.sin(t * 0.07 + o * 0.9), q: Pt = [cx + dx * t - dy * (o + w), cy + dy * t + dx * (o + w)]; if (inside(q, pts)) run.push(q); else flush(); }
    flush();
  }
};
const wavy = (p: Painter, seed: number, x0: number, x1: number, y: number) => {
  const pts: Pt[] = [];
  for (let x = x0, i = 0; x <= x1; x += 14, i++) pts.push([x, y + 2.2 * Math.sin(i * 1.3 + seed) + (hash(seed + i) - 0.5) * 1.5]);
  inkLine(p, seed, pts, {closed: false, weight: 1.1, color: '#8d8474'});
};
export type BookOpts = {
  shine?: number; bundle?: boolean; /** Tag centre once it has hopped (SH03 end); default on the pot's string. */ tag?: Pt;
  // W5.2 motion options; absent = the approved still.
  /** Seconds: matte bulges creep down the pitch ribbon. */ creep?: number;
  /** Tag turn about its string hole, radians (sway, bounce). */ tagRot?: number;
  /** The string has snapped (flight and landing): two loose ends, none to the tag. */ snapped?: boolean;
  /** Wet gloss sweeping down the pitch 0..1 (SH02; with it `shine` is not used). */ gloss?: number;
  /** One slow bubble 0..1 (swell); `pop` 0..1 the burst after it. */ bubble?: number; pop?: number;
  /** Right-page bundle drawn on 0..1 (default 1). */ draw?: number;
  /** Copying-chain generation 0..2: wobblier lines, wider hatching. */ rough?: number;
};
/** Centre of the tag hanging on the pot's string when it has turned `rot` about its string hole. */
export const bookTagCentre = (rot: number): Pt => [BOOK.tag[0] - 46 + 46 * Math.cos(rot), BOOK.tag[1] + 46 * Math.sin(rot)];
/** R4-06 (BOARD-R6 B04-SH03): half-widths (px) of the upright engraved mummy on the right page, by row y; centre x 790, head top 482. */
const MUMMY_W: [number, number][] = [[588, 28], [602, 30], [615, 88], [630, 88], [660, 83], [700, 76], [740, 69], [775, 62], [810, 56], [840, 49], [872, 41], [880, 50], [905, 50]];
/** Halfwidth of the mummy at row y (0 above the neck). */
export const mummyHalf = (y: number) => { for (let i = 1; i < MUMMY_W.length; i++) if (y <= MUMMY_W[i][0]) { const [y0, w0] = MUMMY_W[i - 1], [y1, w1] = MUMMY_W[i]; return w0 + ((w1 - w0) * (y - y0)) / (y1 - y0); } return 0; };
/** Outline of the mummy (head oval 84 x 100 at (790, 532), body by MUMMY_W), each point pushed by up to `j` px (copying-chain wobble). */
export const mummyShape = (j: number, cx = 790): Pt[] => {
  const right: Pt[] = [];
  for (let i = 0; i <= 8; i++) { const t = -Math.PI / 2 + (i / 8) * 2.1; right.push([cx + 42 * Math.cos(t), 532 + 50 * Math.sin(t)]); }
  MUMMY_W.forEach(([y, w]) => right.push([cx + w, y]));
  const all: Pt[] = [...right, ...right.slice().reverse().map(([x, y]): Pt => [2 * cx - x, y])];
  return all.map(([x, y], i) => [x + j * Math.sin(i * 2.9), y + j * 0.6 * Math.cos(i * 1.7)]);
};
let ROUGH = 0;
const clipX = (pts: Pt[], x1: number): Pt[] => {
  const out: Pt[] = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], ia = a[0] <= x1, ib = b[0] <= x1;
    if (ia) out.push(a);
    if (ia !== ib) out.push([x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]);
  });
  return out;
};
export const paintBook = (p: Painter, o: BookOpts = {}) => {
  ROUGH = o.rough ?? 0;
  paintBookAt(p, o);
  ROUGH = 0;
};
const paintBookAt = (p: Painter, o: BookOpts) => {
  const B = BOOK;
  hardFill(p, 6200, '#2a1a10', [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]]);
  for (let i = 0; i < 8; i++) washAt(p, 6201 + i * 0, '#ffb45a', 5, ell(860, 1420, 560 - i * 55, 420 - i * 40, 28), 0.5, 0.15);
  // Fix r1 (viewer check: candle lit nothing, quill missed the pot, no stand, empty lower half): the lectern's slanted board and front ledge
  // under the book, its turned post to the floor, floorboards; the candle on the ledge at the right page corner, its light on that page; the
  // ink pot on the ledge at left with the quill standing in it.
  hardFill(p, 6205, '#5a3a22', [[0, 1060], [1080, 1060], [1080, 1120], [0, 1120]]);
  hardFill(p, 6206, '#6e4a2c', [[0, 1120], [1080, 1120], [1080, 1150], [0, 1150]]);
  inkLine(p, 6207, [[0, 1120], [1080, 1120]], {closed: false, weight: 1.4, color: '#1a100a'});
  inkLine(p, 6208, [[0, 1150], [1080, 1150]], {closed: false, weight: 1.6, color: '#1a100a'});
  washAt(p, 6209, '#120a06', 90, [[0, 1150], [1080, 1150], [1080, 1230], [0, 1230]], 0.2, 0.2);
  const post: Pt[] = [[470, 1150], [610, 1150], [585, 1260], [625, 1300], [585, 1340], [575, 1560], [620, 1600], [580, 1640], [600, 1930], [480, 1930], [500, 1640], [460, 1600], [505, 1560], [495, 1340], [455, 1300], [495, 1260]];
  hardFill(p, 6240, '#4a2e1a', post); inkLine(p, 6241, post, {weight: 1.4, color: '#140c06'});
  washAt(p, 6242, '#a8743e', 50, [[500, 1170], [520, 1170], [515, 1900], [505, 1900]], 0.2, 0.2);
  for (let i = 0; i < 5; i++) { const y = 1700 + i * 55; inkLine(p, 6243 + i * 0.1, [[0, y], [1080, y + 6 * Math.sin(i)]], {closed: false, weight: 1, color: '#3e2a1a'}); }
  // Page stacks (edges) and the two pages with a soft curl at the top; gutter shadow.
  for (const [i, sd] of [[0, -1], [1, 1]] as const) {
    const xo = sd < 0 ? B.x0 : B.x1;
    hardFill(p, 6210 + i, '#d8caa8', [[B.gutter, B.y0 + 14], [xo, B.y0 + 24], [xo + sd * 6, B.y1 + 8], [B.gutter, B.y1 + 14]]);
    const pg: Pt[] = [[B.gutter, B.y0 + 6]];
    for (let k = 0; k <= 8; k++) { const t = k / 8; pg.push([B.gutter + sd * t * (B.gutter - B.x0 - 6), B.y0 - 10 * Math.sin(t * Math.PI * 0.9) + 12 * t]); }
    pg.push([xo - sd * 6, B.y1], [B.gutter, B.y1 + 6]);
    hardFill(p, 6212 + i, PAPER, pg);
    inkLine(p, 6214 + i, pg, {weight: 0.9, color: '#a8987a'});
    washAt(p, 6216 + i, '#8a7450', 30, [[B.gutter, B.y0 + 6], [B.gutter + sd * 70, B.y0 + 14], [B.gutter + sd * 70, B.y1], [B.gutter, B.y1 + 6]], 0.3, 0.3);
    // Ruled double border.
    const bx0 = sd < 0 ? B.x0 + 46 : B.gutter + 40, bx1 = sd < 0 ? B.gutter - 40 : B.x1 - 46;
    for (const [j, d] of [[0, 0], [1, 7]] as const) inkLine(p, 6218 + i * 2 + j, [[bx0 - d, B.y0 + 50 - d], [bx1 + d, B.y0 + 50 - d], [bx1 + d, B.y1 - 40 + d], [bx0 - d, B.y1 - 40 + d]], {weight: j ? 0.7 : 1.2, color: INK});
  }
  // Text blocks: illegible grey wavy lines (left page above and below the drawing; the right page full unless the bundle is drawn).
  for (let i = 0; i < 3; i++) wavy(p, 6300 + i * 3, 100, 490, 330 + i * 24);
  const rightRows = o.bundle ? [...Array.from({length: 6}, (_, i) => 330 + i * 24), ...Array.from({length: 5}, (_, i) => 930 + i * 24)] : Array.from({length: 28}, (_, i) => 330 + i * 24);
  rightRows.forEach((y, i) => wavy(p, 6360 + i * 3, 590, i % 9 === 8 ? 820 : 980, y));
  // Left-page drawing (fix r1: the small rock, separate seep and round pot read as a chess piece over a circle): a large cracked rock, one
  // continuous wavy ribbon of black pitch from the crack down into a pot drawn with rim, neck and belly, and the ground line.
  const rock: Pt[] = [[110, 650], [122, 530], [175, 460], [265, 425], [370, 432], [448, 480], [482, 560], [470, 650]];
  hardFill(p, 6500, '#e6dabd', rock);
  engrave(p, 6600, [[110, 650], [122, 530], [175, 460], [265, 425], [300, 520], [250, 650]], 35, 7);
  engrave(p, 6650, [[400, 470], [448, 480], [482, 560], [470, 650], [400, 650]], -40, 7);
  inkLine(p, 6503, rock, {weight: 2.4, color: INK});
  for (const [i, l] of [[0, [[160, 560], [210, 530], [230, 580]]], [1, [[420, 520], [450, 560]]], [2, [[260, 470], [300, 455]]]] as [number, Pt[]][]) inkLine(p, 6504 + i, l, {closed: false, weight: 1.3, color: INK});
  const crack: Pt[] = [[318, 440], [330, 480], [322, 510], [340, 545], [372, 552], [362, 520], [350, 488], [336, 450]];
  hardFill(p, 6508, '#141110', crack);
  const flow: Pt[] = [[356, 548], [380, 585], [368, 625], [330, 650], [304, 675], [300, 700], [300, 726]].map(([x, y], i) => [x + ROUGH * 5 * Math.sin(i * 2.1), y] as Pt);
  const ribbon: Pt[] = [];
  flow.forEach(([x, y], i) => { const [nx, ny] = flow[Math.min(i + 1, flow.length - 1)], [px0, py0] = flow[Math.max(i - 1, 0)], dx = nx - px0, dy = ny - py0, l = Math.hypot(dx, dy) || 1, w = 17 - i * 1.3; ribbon.push([x - (dy / l) * w, y + (dx / l) * w]); });
  for (let i = flow.length - 1; i >= 0; i--) { const [x, y] = flow[i], [nx, ny] = flow[Math.min(i + 1, flow.length - 1)], [px0, py0] = flow[Math.max(i - 1, 0)], dx = nx - px0, dy = ny - py0, l = Math.hypot(dx, dy) || 1, w = 17 - i * 1.3; ribbon.push([x + (dy / l) * w, y - (dx / l) * w]); }
  hardFill(p, 6510, '#141110', ribbon);
  if (o.creep !== undefined) for (let k = 0; k < 3; k++) {
    // A slow swelling that travels down the ribbon (matte: the first gloss is SH02's).
    const t = ((o.creep * 0.22 + k / 3) % 1) * (flow.length - 1), i = Math.min(flow.length - 2, Math.floor(t)), u = t - i;
    const at: Pt = [flow[i][0] + (flow[i + 1][0] - flow[i][0]) * u, flow[i][1] + (flow[i + 1][1] - flow[i][1]) * u], r = 19 - 1.2 * t;
    hardFill(p, 6460 + k, '#141110', ell(at[0], at[1], r, r * 1.25, 14));
  }
  if (o.creep === undefined) inkLine(p, 6511, flow.slice(0, 5).map(([x, y]) => [x - 6, y - 2] as Pt), {closed: false, weight: 2, color: '#e9dfc6', curve: 0.5});
  engrave(p, 6720, [[110, 985], [490, 985], [480, 1012], [120, 1012]], 8, 7, 1.1);
  inkLine(p, 6512, [[100, 985], [500, 985]], {closed: false, weight: 1.8, color: INK});
  // The pot: belly, neck and rim (pitch inside), contour hatching on the shade side, a pitch drip down the neck.
  const [px, py] = B.pot;
  const body = ell(px, py, 140, 118, 36);
  hardFill(p, 6520, '#e8dcc0', body);
  for (let i = 0; i < 13; i++) { const y = py - 90 + i * 15, w = 140 * Math.sqrt(Math.max(0, 1 - ((y - py) / 118) ** 2)); inkLine(p, 6740 + i, [[px + 0.25 * w, y + 2], [px + 0.6 * w, y + 5], [px + 0.95 * w, y + 2]], {closed: false, weight: 1.2, color: INK, curve: 0.6, still: true}); }
  engrave(p, 6760, ell(px + 75, py + 55, 52, 52, 14), -35, 6, 1.1);
  inkLine(p, 6523, body, {weight: 2.4, color: INK});
  const neck: Pt[] = [[px - 50, py - 124], [px + 50, py - 124], [px + 58, py - 100], [px - 58, py - 100]];
  hardFill(p, 6524, '#e8dcc0', neck); inkLine(p, 6521, [[px - 50, py - 124], [px - 58, py - 100]], {closed: false, weight: 2, color: INK}); inkLine(p, 6522, [[px + 50, py - 124], [px + 58, py - 100]], {closed: false, weight: 2, color: INK});
  engrave(p, 6780, [[px + 20, py - 124], [px + 50, py - 124], [px + 58, py - 100], [px + 22, py - 100]], -35, 6, 1);
  const rim = ell(px, py - 126, 66, 15, 24);
  hardFill(p, 6525, '#e8dcc0', ell(px, py - 126, 70, 18, 24)); inkLine(p, 6527, ell(px, py - 126, 70, 18, 24), {weight: 2, color: INK});
  hardFill(p, 6526, '#141110', rim);
  const drip = o.creep === undefined ? 0 : Math.min(26, o.creep * 6);
  hardFill(p, 6529, '#141110', [[px - 30, py - 118], [px - 18, py - 118], [px - 20, py - 92 + drip], [px - 25, py - 86 + drip], [px - 29, py - 92 + drip]]);
  const gl = o.gloss ?? 0;
  if (gl > 0) {
    // The only glossy black: a wet streak sweeping down the ribbon, a bright arc and a spot on the pot's mouth, a glint on the drip.
    const wet: Pt[] = flow.map(([x, y]) => [x - 7, y - 3] as Pt), n = Math.max(2, Math.ceil(gl * wet.length));
    inkLine(p, 6470, wet.slice(0, n), {closed: false, weight: 5, color: '#f4f6fa', curve: 0.5});
    inkLine(p, 6471, flow.slice(0, n).map(([x, y]) => [x + 8, y + 2] as Pt), {closed: false, weight: 2, color: '#8ea0b8', curve: 0.5});
    if (gl > 0.6) {
      const k = (gl - 0.6) / 0.4;
      hardFill(p, 6472, '#f4f6fa', ell(px - 30, py - 130, 20 * k, 4.5 * k, 12));
      inkLine(p, 6473, ell(px, py - 126, 56, 11, 24).slice(2, 10), {closed: false, weight: 2.4 * k, color: '#aebdd2', curve: 0.5});
      hardFill(p, 6474, '#f4f6fa', ell(px - 26, py - 94 + drip, 2.6 * k, 6 * k, 8));
    }
  }
  const bb = o.bubble ?? 0;
  if (bb > 0) {
    const bx = px + 22, by = py - 126, r = 24 * bb, dome: Pt[] = Array.from({length: 13}, (_, i): Pt => { const a = Math.PI + (i / 12) * Math.PI; return [bx + r * Math.cos(a), by + r * 1.05 * Math.sin(a)]; });
    hardFill(p, 6475, '#141110', [...dome, [bx + r, by + r * 0.2], [bx, by + r * 0.34], [bx - r, by + r * 0.2]]);
    inkLine(p, 6476, dome, {closed: false, weight: 1.6, color: '#8ea0b8', curve: 0.5});
    hardFill(p, 6477, '#f4f6fa', ell(bx - r * 0.36, by - r * 0.6, r * 0.2, r * 0.14, 10));
  }
  const pp = o.pop ?? 0;
  if (pp > 0 && pp < 1) {
    const bx = px + 22, by = py - 134;
    for (let i = 0; i < 6; i++) { const a = Math.PI * (1.05 + (i / 5) * 0.9), r = 20 + 26 * pp; hardFill(p, 6478 + i, '#141110', ell(bx + r * Math.cos(a), by + r * Math.sin(a) * 0.9, 4.5 * (1 - 0.6 * pp), 4.5 * (1 - 0.6 * pp), 8)); }
    inkLine(p, 6485, ell(bx, by + 8, 26 + 18 * pp, 6 + 4 * pp, 18), {weight: 1.6 * (1 - pp), color: '#aebdd2'});
  }
  const sh = o.shine ?? 0;
  if (sh > 0) { hardFill(p, 6527, '#f4efe2', ell(px - 22, py - 128, 18 * sh, 4 * sh, 10)); inkLine(p, 6528, ell(px + 26, py - 126, 9 * sh, 6 * sh, 10), {weight: 1.2, color: '#f4efe2'}); }
  // The tag on its string (the "mumia" lettering is the look's label layer: plain italic Latin, prop lettering).
  const rot = o.tagRot ?? 0, [tx, ty] = o.tag ?? bookTagCentre(rot);
  const T = (x: number, y: number): Pt => [tx + x * Math.cos(rot) - y * Math.sin(rot), ty + x * Math.sin(rot) + y * Math.cos(rot)];
  if (o.tag || o.snapped) {
    inkLine(p, 6530, [[px + 54, py - 110], [px + 72, py - 104], [px + 94, py - 118]], {closed: false, weight: 1.2, color: INK, curve: 0.5});
    if (o.snapped) inkLine(p, 6534, [T(-46, 0), T(-76, 8), T(-84, 22)], {closed: false, weight: 1.2, color: INK, curve: 0.5});
  } else inkLine(p, 6530, [[px + 54, py - 110], [px + 72, py - 104], T(-58, 4)], {closed: false, weight: 1.2, color: INK, curve: 0.5});
  const drawTag = () => {
    const tag: Pt[] = [T(-60, -30), T(60, -26), T(58, 32), T(-62, 28)];
    hardFill(p, 6531, '#f6eed8', tag);
    inkLine(p, 6532, tag, {weight: 1.4, color: INK});
    const h = T(-46, 0);
    inkLine(p, 6533, ell(h[0], h[1], 5, 5, 8), {weight: 1, color: INK});
  };
  if (!o.tag) drawTag();
  const dr = o.draw ?? 1;
  if (o.bundle && dr > 0) {
    // Right page (SH03; R4-06 BOARD-R6): an upright engraved mummy (the lying bundle read as a log): dark fill, hatching on the right third,
    // light wrap bands every 22 px, a lozenge on the shins, an X over the face, crossed forearm bands on the chest. Drawn on top to bottom.
    const j = ROUGH === 0 ? 0 : ROUGH === 1 ? 4 : 7, cx = 790, out = mummyShape(j, cx), y1 = 482 + (905 - 482) * dr + 1;
    const flipY = (pts: Pt[]) => pts.map(([x, y]): Pt => [y, x]), part = dr >= 1 ? out : flipY(clipX(flipY(out), y1));
    const mirX = (pts: Pt[]) => pts.map(([x, y]): Pt => [2 * cx - x, y]), right = mirX(clipX(mirX(part), cx - 30)); // the right third (x >= cx + 30)
    hardFill(p, 6540, '#4a3a28', part);
    if (right.length > 2) engrave(p, 6800, right, -35, 6, 1.3);
    const band = (id: number, pts: Pt[], w = 3) => { if (pts.every(([, y]) => y <= y1)) inkLine(p, id, pts, {closed: false, weight: w, color: '#cdb68e'}); };
    for (let k = 0, y = 600; y <= 868; y += 22, k++) { const w = mummyHalf(y) - 4; if (w > 0) band(6543 + k, [[cx - w + j * Math.sin(k), y + 5], [cx + w, y - 5 + j * Math.cos(k)]]); }
    band(6560, [[cx - 70, 640], [cx + 60, 700]], 4); band(6561, [[cx + 70, 640], [cx - 60, 700]], 4); // crossed forearm bands
    band(6562, [[cx, 815], [cx + 22, 840], [cx, 865], [cx - 22, 840], [cx, 815]], 3); // lozenge on the shins
    band(6563, [[cx - 26, 505], [cx + 26, 560]], 4); band(6564, [[cx + 26, 505], [cx - 26, 560]], 4); // X over the face
    inkLine(p, 6542, part, {weight: 4, color: INK});
  }
  if (o.tag) drawTag();
  // Candle, ink pot and quill on the ledge, in front of the page corners (painted after the pages).
  for (let i = 0; i < 6; i++) washAt(p, 6250 + i, '#ffb45a', 7, ell(950, 1010, 330 - i * 45, 260 - i * 36, 24), 0.4, 0.15);
  hardFill(p, 6230, '#8d8a86', ell(950, 1140, 60, 14, 16)); hardFill(p, 6231, '#efe6cf', [[934, 1136], [966, 1136], [964, 960], [936, 960]]); inkLine(p, 6232, [[934, 1136], [936, 960], [964, 960], [966, 1136]], {weight: 1, color: '#6a5a44'});
  hardFill(p, 6233, '#ffd27a', ell(950, 932, 11, 26, 12)); hardFill(p, 6234, '#fff3c8', ell(950, 938, 5, 11, 8));
  hardFill(p, 6235, '#1a1412', [[100, 1140], [200, 1140], [190, 1075], [110, 1075]]); hardFill(p, 6236, '#2c2420', ell(150, 1075, 42, 10, 14)); inkLine(p, 6237, [[100, 1140], [110, 1075], [190, 1075], [200, 1140]], {weight: 1, color: '#000000'});
  inkLine(p, 6238, [[158, 1078], [215, 960], [262, 860]], {closed: false, weight: 3, color: '#d9cdb4', curve: 0.3});
  const vane: Pt[] = [[205, 985], [190, 940], [215, 880], [262, 835], [255, 880], [238, 935]];
  hardFill(p, 6239, '#ece4d2', vane); inkLine(p, 6244, vane, {weight: 1, color: '#8a7c64'});
};
