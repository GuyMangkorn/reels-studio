import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, tintPainter, type Painter, type Pt} from '../kit/painter';
import {paintSkyBands} from '../kit/sky';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, type Item} from '../kit/world';

// SET-RING (EDU-EP57-SHORT VD57-02, Boss W3.1, 3 Dec 2026; EDU-EP57-BRIEF-R1 set plan). A temple-fair muay thai ring stage at dusk in world
// metres on the kit yaw camera: origin on the ring deck at the centre of the contest table's front edge, +x right from the FRONT camera,
// +y up, +z toward the audience. The deck is a 1.0 m stage: fairground ground at y -1.0. A finished set stays in its episode (ENV-P01).
// Light: warm string bulbs overhead (about 2700 K), a red flood at the red corner (strength per beat, VD57-03), cool blue-violet fill from the
// open sky on the blue side. Every lived-in prop has a contact shadow.

export const C = {
  skyTop: '#27235a', skyVia: '#7a4a88', skyLow: '#f08a46', ground: '#3b2a30', stallDark: '#4a3030',
  deck: '#41578a', deckDark: '#33466f', plank: '#6c5036', skirt: '#c4b9a8', skirtShade: '#a99d8a', red: '#c6402f', blue: '#3f6cb8', white: '#eee8dc',
  cloth: '#1d6c6b', clothShade: '#175352', gold: '#d9ad3c', bulb: '#ffd98a', steel: '#b9c0c6', steelShade: '#8c959d', pole: '#a98a5a', ink: '#2e2018',
  pink: '#f08aa6', glow: '#f2b788', cool: '#8a8ed8', chilli: '#d6301f',
};
export const TABLE = {x0: -1.3, x1: 1.3, z0: -0.65, z1: 0, top: 0.72};
export const SEAT_MIKE: V3 = [-0.75, 0, -0.85];
export const SEAT_YAI: V3 = [0.65, 0, -0.85];
export const MC_AT: V3 = [1.55, 0, 0.95];
export const BUCKET_AT: V3 = [-0.05, 0.72, -0.4];
/** Height 0.73 m (rim 1.45): VD57-04 sets the rim to Yai's measured seated head top (1.45 m on the 0.50 cushion), not the brief's 0.60 estimate. */
export const BUCKET = {rTop: 0.25, rBase: 0.2, h: 0.73};
export const PRIZE_AT: V3 = [2.05, 0, 0.45];
export const COOLER_AT: V3 = [-1.75, 0, -0.95];
const GROUND = -1.0;

const pt = (c: YCam, v: V3) => camPoint(c, v);
const all = (q: (Pt | null)[]): Pt[] | null => (q.every(Boolean) ? (q as Pt[]) : null);
const circle = (c: YCam, ctr: V3, r: number, n = 20): Pt[] | null => all(Array.from({length: n}, (_, i) => pt(c, [ctr[0] + r * Math.cos((i / n) * 2 * Math.PI), ctr[1], ctr[2] + r * Math.sin((i / n) * 2 * Math.PI)])));

/** A cone frustum (round drum) standing on `base`: hull of the two end circles, lit side strip and sheen. */
export const drum = (p: Painter, c: YCam, seed: number, base: V3, rb: number, rt: number, h: number, color: string, o: {top?: string; sheen?: number; ink?: string} = {}) => {
  const b = circle(c, base, rb), t = circle(c, [base[0], base[1] + h, base[2]], rt);
  if (!b || !t) return null;
  const body = hull([...b, ...t]);
  hardFill(p, seed, color, body);
  const xs = body.map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), ys = body.map((q) => q[1]);
  if (o.sheen) {
    const w = x1 - x0, y0 = Math.min(...ys), y1 = Math.max(...ys);
    washAt(p, seed + 1, '#ffffff', o.sheen * 90, [[x0 + 0.62 * w, y0], [x0 + 0.76 * w, y0], [x0 + 0.74 * w, y1], [x0 + 0.58 * w, y1]], 0.1, 0.2);
    washAt(p, seed + 2, '#2c3038', o.sheen * 50, [[x0 + 0.02 * w, y0], [x0 + 0.2 * w, y0], [x0 + 0.2 * w, y1], [x0 + 0.02 * w, y1]], 0.1, 0.2);
  }
  hardFill(p, seed + 3, o.top ?? mixColor(color, '#ffffff', 0.25), t);
  inkLine(p, seed + 4, t, {weight: 0.5, color: o.ink ?? mixColor(color, C.ink, 0.6)});
  return {x0, x1, top: Math.min(...t.map((q) => q[1])), bottom: Math.max(...b.map((q) => q[1])), topCtr: pt(c, [base[0], base[1] + h, base[2]]) as Pt};
};

const pole = (p: Painter, c: YCam, seed: number, x: number, z: number, top: number, weight = 4) => {
  const a = pt(c, [x, GROUND, z]), b = pt(c, [x, top, z]);
  if (a && b) inkLine(p, seed, [a, b], {closed: false, weight: Math.max(1.4, weight * camUnit(c, [x, 1, z]) / 300), color: C.pole});
};

/** Sky band, far Ferris wheel, temple gable, the fair lane (stalls) and the dark fairground ground. */
const paintFar = (p: Painter, c: YCam, S: number) => {
  paintSkyBands(p, {from: C.skyTop, via: C.skyVia, to: C.skyLow, viaAt: 0.55, horizon: c.hy + 4, width: 1080, bands: 12, style: 'wash'});
  wFill(p, c, S, C.ground, qy(GROUND, -80, 80, -70, 10));
  wWash(p, c, S + 1, '#f6a45a', 80, qy(GROUND + 0.01, -60, 60, -60, -14), 0.4, 0.3); // warm lane haze
  // Ferris wheel, far left: silhouette ring and spokes, small lit gondolas
  const wc: V3 = [-12, GROUND + 5, -30], R = 5;
  const rim = Array.from({length: 32}, (_, i): V3 => [wc[0] + R * Math.cos((i / 32) * 2 * Math.PI), wc[1] + R * Math.sin((i / 32) * 2 * Math.PI), wc[2]]);
  wInk(p, c, S + 2, rim, {color: '#6a3a58', weight: 1.6, closed: true});
  for (let i = 0; i < 8; i++) wInk(p, c, S + 3 + i, [wc, rim[i * 4]], {color: '#6a3a58', weight: 0.9});
  wInk(p, c, S + 12, [[wc[0] - 2.2, GROUND, wc[2]], wc, [wc[0] + 2.2, GROUND, wc[2]]], {color: '#6a3a58', weight: 1.4});
  for (let i = 0; i < 16; i++) { const q = pt(c, rim[i * 2]); if (q) hardFill(p, S + 14 + i, i % 2 ? '#ffd27a' : '#ff9a5a', ell(q[0], q[1], 0.28 * camUnit(c, wc), 0.28 * camUnit(c, wc), 8)); }
  // temple gable with ช่อฟ้า, far right (silhouette, deep violet), a lit window row
  const tx = 6, tz = -35, g0 = GROUND, g1 = GROUND + 8;
  const gable: V3[] = [[tx - 4.5, g0, tz], [tx - 4.5, g1 - 1, tz], [tx - 3, g1, tz], [tx - 1.2, g1 + 3.4, tz], [tx - 0.5, g1 + 4.6, tz], [tx, g1 + 6.2, tz], [tx + 0.5, g1 + 4.6, tz], [tx + 1.2, g1 + 3.4, tz], [tx + 3, g1, tz], [tx + 4.5, g1 - 1, tz], [tx + 4.5, g0, tz]];
  wFill(p, c, S + 40, '#4a2f55', gable);
  wFill(p, c, S + 41, '#5a3a62', qz(tz + 0.05, tx - 3.6, tx + 3.6, g0, g0 + 3));
  // stalls: awnings in warm light, dark bodies, two depth layers
  const stalls: [number, number, string][] = [[-7, -13, '#f0602f'], [-3.5, -13.5, '#f6b53a'], [0.5, -13, '#e8584a'], [4, -13.5, '#f08a3a'], [7.5, -13, '#f0c84a'], [-5.5, -9, '#e86a3a'], [2.5, -9.5, '#f06a3a'], [6, -9.2, '#f6c04a']];
  stalls.forEach(([x, z, aw], i) => {
    const far = z < -11;
    wFill(p, c, S + 60 + i * 6, mixColor(C.stallDark, C.skyLow, far ? 0.25 : 0.12), qz(z, x - 1.5, x + 1.5, GROUND, 1.6));
    wFill(p, c, S + 61 + i * 6, mixColor('#ffcf7a', C.skyLow, 0.2), qz(z + 0.02, x - 1.2, x + 1.2, 0.0, 1.1)); // lit counter window
    wFill(p, c, S + 62 + i * 6, mixColor(aw, '#3a2230', far ? 0.25 : 0.1), [[x - 1.7, 1.9, z + 0.6], [x + 1.7, 1.9, z + 0.6], [x + 1.5, 1.45, z + 1.0], [x - 1.5, 1.45, z + 1.0]]);
  });
  for (let i = 0; i < 28; i++) { const x = -10 + i * 0.75, y = 2.7 - 0.22 * Math.sin((i % 7) / 7 * Math.PI), q = pt(c, [x, y, -7.5]); if (q) hardFill(p, S + 120 + i, '#ffe9a8', ell(q[0], q[1], 0.06 * camUnit(c, [x, y, -7.5]), 0.06 * camUnit(c, [x, y, -7.5]), 8)); }
};

/** Deck, apron, skirt board, ring posts, ropes (front side open), chilli garlands. */
const paintRing = (p: Painter, c: YCam, S: number) => {
  // skirt boards (front z 2.2 and the two sides) from the ground to the deck
  wFill(p, c, S, C.skirt, qz(2.2, -3.6, 3.6, GROUND, 0));
  wWash(p, c, S + 1, C.skirtShade, 60, qz(2.21, -3.6, 3.6, GROUND, GROUND + 0.35), 0.2, 0.4);
  for (let i = 0; i < 6; i++) wInk(p, c, S + 2 + i, [[-3.6 + i * 1.2, GROUND, 2.21], [-3.6 + i * 1.2, 0, 2.21]], {color: C.skirtShade, weight: 0.8});
  wFill(p, c, S + 10, C.skirtShade, qx(-3.6, GROUND, 0, -3.6, 2.2));
  wFill(p, c, S + 11, C.skirtShade, qx(3.6, GROUND, 0, -3.6, 2.2));
  // plank apron and the faded blue canvas inside the ring
  wFill(p, c, S + 20, C.plank, qy(0, -3.6, 3.6, -3.6, 2.2));
  for (let i = 0; i < 8; i++) wInk(p, c, S + 21 + i, [[-3.6, 0.001, 1.9 + (i % 2) * 0.1 + 0.0 + (i > 3 ? 0.15 : 0)], [3.6, 0.001, 1.9 + (i % 2) * 0.1 + (i > 3 ? 0.15 : 0)]], {color: mixColor(C.plank, C.ink, 0.35), weight: 0.5});
  wFill(p, c, S + 30, C.deck, qy(0.002, -2.5, 2.5, -3.1, 1.9));
  wWash(p, c, S + 31, C.deckDark, 80, qy(0.003, -2.4, -0.4, -3.0, -1.5), 0.3, 0.5); // wear stains
  wWash(p, c, S + 32, '#8aa4c8', 60, qy(0.003, 0.4, 2.2, -2.0, 1.2), 0.3, 0.5);
  wWash(p, c, S + 33, '#3c4a6e', 70, qy(0.003, -1.6, 1.8, 0.6, 1.6), 0.3, 0.5);
  wInk(p, c, S + 34, [[-2.5, 0.004, -1.2], [2.5, 0.004, -1.2]], {color: '#cfd6e0', weight: 0.7}); // taped seam
  // posts: back-left red pad, back-right blue pad, front posts white
  const posts: [number, number, string][] = [[-2.5, -3.1, C.red], [2.5, -3.1, C.blue], [-2.5, 1.9, C.white], [2.5, 1.9, C.white]];
  posts.forEach(([x, z, pad], i) => {
    wFill(p, c, S + 40 + i * 6, C.white, qz(z + 0.05, x - 0.05, x + 0.05, 0, 1.45));
    wInk(p, c, S + 41 + i * 6, qz(z + 0.05, x - 0.05, x + 0.05, 0, 1.45), {color: C.skirtShade, weight: 0.6});
    if (pad !== C.white) { wFill(p, c, S + 42 + i * 6, pad, qz(z + 0.08, x - 0.12, x + 0.12, 0.35, 1.3)); wInk(p, c, S + 43 + i * 6, qz(z + 0.08, x - 0.12, x + 0.12, 0.35, 1.3), {color: mixColor(pad, C.ink, 0.5), weight: 0.8}); }
  });
  // ropes on the left, back and right sides (red, white, blue from the bottom); the front is open
  const ropeCol = [C.red, C.white, C.blue];
  [0.45, 0.85, 1.25].forEach((y, k) => {
    wInk(p, c, S + 70 + k * 3, [[-2.5, y, -3.1], [2.5, y, -3.1]], {color: ropeCol[k], weight: 3.2});
    wInk(p, c, S + 71 + k * 3, [[-2.5, y, -3.1], [-2.5, y, 1.9]], {color: ropeCol[k], weight: 3.2});
    wInk(p, c, S + 72 + k * 3, [[2.5, y, -3.1], [2.5, y, 1.9]], {color: ropeCol[k], weight: 3.2});
  });
  // bunches of dried red chillies every 0.6 m on the back and side ropes (the frame-0 red blur)
  let n = 0;
  const bunch = (x: number, y: number, z: number) => {
    const u = camUnit(c, [x, y, z]), a = pt(c, [x, y, z]);
    if (!a) return;
    for (let k = -1; k <= 1; k++) {
      const len = (0.16 - Math.abs(k) * 0.03) * u, sx = a[0] + k * 0.035 * u;
      const tri: Pt[] = [[sx - 0.018 * u, a[1] + 1], [sx + 0.018 * u, a[1] + 1], [sx + k * 0.01 * u, a[1] + len]];
      hardFill(p, S + 200 + n++, k === 0 ? '#e23a24' : C.chilli, tri);
    }
  };
  for (let x = -2.4; x <= 2.45; x += 0.6) { bunch(x, 1.25, -3.08); bunch(x + 0.3, 0.85, -3.08); }
  for (let z = -2.6; z <= 1.8; z += 0.6) { bunch(-2.48, 1.25, z); bunch(2.48, 1.25, z); }
};

/** String bulbs: four pole strands sagging over the ring centre and one along the back ropes, a bulb every 0.5 m with a warm halo. */
const paintBulbs = (p: Painter, c: YCam, S: number) => {
  const strands: [V3, V3, number][] = [
    [[-3.5, 4.5, -3.4], [3.5, 4.5, 2.1], 1.0], [[3.5, 4.5, -3.4], [-3.5, 4.5, 2.1], 1.0],
    [[-3.5, 4.5, -3.4], [-3.5, 4.5, 2.1], 0.5], [[3.5, 4.5, -3.4], [3.5, 4.5, 2.1], 0.5], [[-3.5, 2.6, -3.15], [3.5, 2.6, -3.15], 0.25],
  ];
  let k = 0;
  strands.forEach(([a, b, sag], s) => {
    const len = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.round(len / 0.5);
    const pts: V3[] = Array.from({length: n + 1}, (_, i) => { const t = i / n; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 1.2 * Math.sin(t * Math.PI), a[2] + (b[2] - a[2]) * t]; });
    wInk(p, c, S + s * 2, pts, {color: '#3a2a22', weight: 0.7});
    pts.forEach((v) => {
      const q = pt(c, v); if (!q) return;
      const u = camUnit(c, v), r = Math.max(2.5, 0.07 * u);
      if (q[1] < -40 || q[1] > 2000 || q[0] < -60 || q[0] > 1140) return;
      p.wash('#ffc870', 60, ell(q[0], q[1], r * 3.2, r * 3.2, 14), 0.5, 0.3);
      p.wash('#ffe2a0', 70, ell(q[0], q[1], r * 1.8, r * 1.8, 12), 0.4, 0.3);
      hardFill(p, S + 20 + k++, C.bulb, ell(q[0], q[1], r, r, 10));
    });
  });
  [[-3.5, 2.1], [3.5, 2.1], [-3.5, -3.4], [3.5, -3.4]].forEach(([x, z], i) => pole(p, c, S + 400 + i, x, z, 4.5, 6));
};

/** Contest table, back layer: contact shadow, the cloth's side faces and the teal top (figures sit over it; hands on the table read over it). */
const paintTableTop = (p: Painter, c: YCam, S: number) => {
  const {x0, x1, z0, z1, top} = TABLE;
  wWash(p, c, S, '#1c1620', 90, qy(0.004, x0 - 0.1, x1 + 0.3, z0 - 0.1, z1 + 0.35), 0.3, 0.3);
  wFill(p, c, S + 2, C.clothShade, qx(x1 + 0.003, 0, top, z0, z1));
  wFill(p, c, S + 3, C.clothShade, qx(x0 - 0.003, 0, top, z0, z1));
  wFill(p, c, S + 4, C.cloth, qy(top, x0, x1, z0, z1));
};
/** Contest table, front layer (VD57-10 pattern 2): the floor-length teal cloth with its folds, gold fringe at the hem and gold braid on the edge; drawn after the seated figures so it hides their legs. */
const paintTableFront = (p: Painter, c: YCam, S: number) => {
  const {x0, x1, z1, top} = TABLE;
  wFill(p, c, S + 1, C.clothShade, qz(z1 + 0.003, x0, x1, 0, top));
  wFill(p, c, S + 5, mixColor(C.cloth, '#ffe2a0', 0.1), qz(z1 + 0.005, x0, x1, top - 0.28, top));
  for (let i = 0; i < 9; i++) wInk(p, c, S + 10 + i, [[x0 + 0.1 + i * 0.3, 0.02, z1 + 0.006], [x0 + 0.1 + i * 0.3 + (i % 2 ? 0.02 : -0.02), top - 0.04, z1 + 0.006]], {color: mixColor(C.cloth, C.ink, 0.35), weight: 0.6});
  wFill(p, c, S + 30, C.gold, qz(z1 + 0.008, x0, x1, 0.0, 0.05));
  for (let i = 0; i < 26; i++) wInk(p, c, S + 31 + i, [[x0 + 0.05 + i * 0.1, 0.0, z1 + 0.009], [x0 + 0.05 + i * 0.1, 0.05, z1 + 0.009]], {color: '#8a6420', weight: 0.5});
  wFill(p, c, S + 60, C.gold, qz(z1 + 0.008, x0, x1, top - 0.045, top));
  wInk(p, c, S + 61, [[x0, top, z1 + 0.012], [x1, top, z1 + 0.012]], {color: '#8a6420', weight: 0.6});
};

export type WaterOpts = {/** Fraction of the 0.73 m bucket (VD57 level table). */ level?: number; ice?: number;
  /** W5.2 (additive): clock in frames for the ice bob (±0.01 m); `drip` 0..1 progress of the condensation drops running down the near side; `cube` = one ice cube circling the empty bottom (angle in radians, orbit radius 0.12 m) and `ice` 0. */
  t?: number; drip?: number; cube?: number};
/** Galvanised bucket: frustum, sheen, rim, water with ice, two side handles, fine condensation beads and a drip or two, contact shadow. */
export const paintBucket = (p: Painter, c: YCam, S: number, at: V3 = BUCKET_AT, w: WaterOpts = {}) => {
  const {rTop, rBase, h} = BUCKET, level = w.level ?? 0.9;
  wWash(p, c, S, '#1c1620', 110, qy(0.0, at[0] - 0.3, at[0] + 0.42, at[2] - 0.28, at[2] + 0.3).map(([x, , z]) => [x, at[1] + 0.003, z] as V3), 0.25, 0.3);
  // handles: dark side loops
  for (const sx of [-1, 1]) {
    const a = pt(c, [at[0] + sx * (rTop + 0.0), at[1] + h - 0.06, at[2]]), b = pt(c, [at[0] + sx * (rTop + 0.07), at[1] + h - 0.1, at[2]]), d = pt(c, [at[0] + sx * (rTop - 0.01), at[1] + h - 0.17, at[2]]);
    if (a && b && d) inkLine(p, S + 1 + (sx > 0 ? 1 : 0), [a, b, d], {closed: false, weight: 2.4, color: '#4a5058', curve: 0.5});
  }
  const m = drum(p, c, S + 10, at, rBase, rTop, h, C.steel, {top: '#6c747c', sheen: 1});
  if (!m) return null;
  // hoops: two rolled ridges
  for (const f of [0.25, 0.8]) {
    const ring = circle(c, [at[0], at[1] + h * f, at[2]], rBase + (rTop - rBase) * f); if (!ring) continue;
    inkLine(p, S + 20 + (f > 0.5 ? 1 : 0), ring.slice(1, 11), {closed: false, weight: 0.8, color: C.steelShade});
  }
  // water seen over the rim: a pale ellipse a little under the rim line plus ice cubes
  const empty = level <= 0, wy = empty ? at[1] + 0.012 : at[1] + h * (0.1 + 0.9 * level), surf = circle(c, [at[0], wy, at[2]], empty ? rBase - 0.012 : rTop - 0.012, 24);
  if (empty) { // empty bucket: the inner wall in a lighter steel, a dark floor
    const wall = hull([...(circle(c, [at[0], at[1] + h, at[2]], rTop - 0.006, 24) ?? []), ...(surf ?? [])]);
    if (wall.length > 2) hardFill(p, S + 28, '#7d868e', wall);
  }
  if (surf) {
    hardFill(p, S + 30, empty ? '#4a525a' : '#5a8aa8', surf);
    const rim = circle(c, [at[0], at[1] + h, at[2]], rTop - 0.006, 24);
    if (rim) { inkLine(p, S + 31, rim, {weight: 1.1, color: '#4a5058'}); inkLine(p, S + 32, rim.slice(0, 13), {closed: false, weight: 0.9, color: '#f4f6f8'}); }
    const cubes = empty ? 0 : w.ice ?? 5;
    if (w.cube !== undefined) {
      const v: V3 = [at[0] + 0.12 * Math.cos(w.cube), wy + 0.02, at[2] + 0.12 * Math.sin(w.cube)], q = pt(c, v), u = camUnit(c, v);
      if (q) { hardFill(p, S + 38, '#e6f4fa', [[q[0] - 0.02 * u, q[1] - 0.02 * u], [q[0] + 0.02 * u, q[1] - 0.02 * u], [q[0] + 0.02 * u, q[1] + 0.02 * u], [q[0] - 0.02 * u, q[1] + 0.02 * u]]); inkLine(p, S + 39, [[q[0] - 0.02 * u, q[1] - 0.02 * u], [q[0] + 0.02 * u, q[1] - 0.02 * u], [q[0] + 0.02 * u, q[1] + 0.02 * u]], {closed: false, weight: 0.8, color: '#7fa8bc'}); }
    }
    for (let i = 0; i < cubes; i++) {
      const bob = 0.01 * Math.sin(((w.t ?? 0) / 30) * 5 + i * 1.7);
      const v: V3 = [at[0] + (((i * 0.37) % 1) - 0.5) * 0.3, wy + 0.012 + bob, at[2] + (((i * 0.61 + 0.2) % 1) - 0.5) * 0.3], q = pt(c, v), u = camUnit(c, v);
      if (q) { hardFill(p, S + 40 + i * 2, '#e6f4fa', [[q[0] - 0.03 * u, q[1]], [q[0] + 0.03 * u, q[1] - 0.012 * u], [q[0] + 0.035 * u, q[1] + 0.012 * u], [q[0] - 0.02 * u, q[1] + 0.014 * u]]); inkLine(p, S + 41 + i * 2, [[q[0] - 0.03 * u, q[1]], [q[0] + 0.03 * u, q[1] - 0.012 * u]], {closed: false, weight: 0.5, color: '#9fc4d4'}); }
    }
  }
  // fine condensation beads and drips on the body: pale droplets in the lower three quarters
  for (let i = 0; i < 26; i++) {
    const a = ((i * 0.618) % 1) * 2 - 1, y = at[1] + h * (0.08 + 0.7 * ((i * 0.381 + 0.13) % 1)), r = rBase + (rTop - rBase) * ((y - at[1]) / h);
    const v: V3 = [at[0] + a * r * 0.92, y, at[2] + r * Math.sqrt(Math.max(0, 1 - a * a * 0.85))], q = pt(c, v), u = camUnit(c, v);
    if (q) hardFill(p, S + 60 + i, i % 3 ? '#e8f2f8' : '#ffffff', ell(q[0], q[1], 0.007 * u, 0.009 * u, 6));
  }
  for (const [dx, y0, len] of [[-0.09, 0.4, 0.14], [0.1, 0.3, 0.1]] as [number, number, number][]) {
    const a = pt(c, [at[0] + dx, at[1] + y0 * h * 1.3, at[2] + rBase * 0.95]), b = pt(c, [at[0] + dx, at[1] + (y0 * 1.3 - len) * h, at[2] + rBase * 0.97]);
    if (a && b) inkLine(p, S + 90 + dx * 100, [a, b], {closed: false, weight: 1.6, color: '#e8f2f8'});
  }
  if (w.drip !== undefined) { // three fat drops running down the near side, each with a short wet trail (comic-small, brief B01-SH01)
    [[-0.12, 0.0], [0.04, 0.2], [0.13, 0.45]].forEach(([dx, d0], i) => {
      const u = Math.min(1, Math.max(0, (w.drip! - d0) / 0.55)), y = at[1] + h * (0.78 - 0.5 * u), r = rBase + (rTop - rBase) * ((y - at[1]) / h);
      const v: V3 = [at[0] + dx, y, at[2] + r * 0.97], t0: V3 = [at[0] + dx, y + 0.07 * Math.min(1, u * 3), at[2] + r * 0.97], q = pt(c, v), t1 = pt(c, t0), k = camUnit(c, v);
      if (q && t1 && u > 0) { inkLine(p, S + 95 + i * 3, [t1, q], {closed: false, weight: 1.4, color: '#dcecf4'}); hardFill(p, S + 96 + i * 3, '#f4fafc', ell(q[0], q[1], 0.012 * k, 0.016 * k, 8)); inkLine(p, S + 97 + i * 3, ell(q[0], q[1], 0.012 * k, 0.016 * k, 8), {weight: 0.6, color: '#8fb8cc'}); }
    });
  }
  return m;
};

/** Pink plastic dipper (ขัน) hooked on the bucket rim by its handle, the bowl floating in the water inside near the left rim (B01-SH01/SH05 state). W5.2: a thick
 *  handle over the rim with a hook down the outside, and the bowl's pink rim and inside showing above the water. */
export const paintDipperOnRim = (p: Painter, c: YCam, S: number, at: V3 = BUCKET_AT, level = 0.9) => {
  const z = at[2] + 0.05, rimX = at[0] - BUCKET.rTop + 0.03, wy = at[1] + BUCKET.h * (0.1 + 0.9 * level), u = camUnit(c, [rimX, at[1] + BUCKET.h, z]);
  const bowl = circle(c, [at[0] - 0.1, wy + 0.004, z], 0.075, 20);
  if (bowl) { hardFill(p, S, '#f26ea0', bowl); inkLine(p, S + 1, bowl, {weight: 1.1, color: '#9a3560'}); const inn = circle(c, [at[0] - 0.1, wy + 0.002, z], 0.062, 20); if (inn) hardFill(p, S + 2, '#c04c80', inn); }
  const path: V3[] = [[at[0] - 0.1 - 0.06, wy + 0.01, z], [rimX + 0.02, at[1] + BUCKET.h + 0.045, z], [rimX - 0.03, at[1] + BUCKET.h + 0.02, z], [rimX - 0.045, at[1] + BUCKET.h - 0.09, z + 0.01]];
  const pts = all(path.map((v) => pt(c, v)));
  if (pts) { inkLine(p, S + 3, pts, {closed: false, weight: Math.max(3.6, 0.02 * u), color: '#9a3560', curve: 0.6}); inkLine(p, S + 4, pts, {closed: false, weight: Math.max(2.4, 0.014 * u), color: '#f26ea0', curve: 0.6}); }
};

/** Pink plastic dipper (ขัน) as a prop: a shallow round bowl (Ø 0.19 m) and a flat handle 0.22 m long, `at` = bowl centre, handle along `dir` (x, z unit). `lying` = on the table, bowl up; otherwise held with the bowl `tilt` rad. Optional drops at `drips` (0..1 phase). */
export const paintDipper = (p: Painter, c: YCam, S: number, at: V3, o: {dir?: [number, number]; drips?: number; tilt?: number} = {}) => {
  const [dx, dz] = o.dir ?? [1, 0], r = 0.095, tilt = o.tilt ?? 0;
  const bowl = circle(c, at, r, 22), inside = circle(c, [at[0], at[1] - 0.005, at[2]], r - 0.012, 22);
  const tip: V3 = [at[0] + dx * (r + 0.22), at[1] + 0.05 + tilt * 0.1, at[2] + dz * (r + 0.22)], root: V3 = [at[0] + dx * r * 0.9, at[1] + 0.005, at[2] + dz * r * 0.9];
  const rootP = pt(c, root), tipP = pt(c, tip);
  const wall = circle(c, [at[0], at[1] - 0.07, at[2]], r * 0.62, 22);
  if (bowl && wall) { const body = hull([...bowl, ...wall]); hardFill(p, S, '#d85a8a', body); }
  if (bowl) { hardFill(p, S + 1, '#f26ea0', bowl); inkLine(p, S + 2, bowl, {weight: 1.1, color: '#9a3560'}); }
  if (inside) { hardFill(p, S + 3, '#b8467a', inside); inkLine(p, S + 4, inside.slice(2, 12), {closed: false, weight: 0.8, color: '#f7a9c6'}); }
  if (rootP && tipP) { inkLine(p, S + 5, [rootP, tipP], {closed: false, weight: 9 * camUnit(c, root) / 700, color: '#f26ea0'}); inkLine(p, S + 6, [rootP, tipP], {closed: false, weight: 1.2, color: '#9a3560'}); }
  if (o.drips !== undefined) { // a drop every 12 f falling from the bowl's lowest point
    const base: V3 = [at[0], at[1] - 0.075, at[2]];
    for (let k = 0; k < 2; k++) {
      const u = (o.drips + k * 0.5) % 1, v: V3 = [base[0], base[1] - 0.45 * u * u - 0.01, base[2]], q = pt(c, v), s = camUnit(c, v);
      if (q) { hardFill(p, S + 10 + k, '#eaf6fc', ell(q[0], q[1], 0.011 * s, 0.017 * s, 8)); inkLine(p, S + 12 + k, ell(q[0], q[1], 0.011 * s, 0.017 * s, 8), {weight: 0.7, color: '#7fb0c8'}); }
    }
  }
};

/** Round white enamel plate with a blue rim, a heap of som tam and `chillies` red bird's-eye chillies on top. */
export const paintPlate = (p: Painter, c: YCam, S: number, at: V3, chillies: number, empty = false) => {
  const rim = circle(c, at, 0.12, 22), inner = circle(c, [at[0], at[1] + 0.006, at[2]], 0.1, 22);
  if (!rim || !inner) return;
  wWash(p, c, S, '#1c1620', 70, qy(at[1] + 0.001, at[0] - 0.12, at[0] + 0.14, at[2] - 0.1, at[2] + 0.15), 0.2, 0.3);
  hardFill(p, S + 1, C.white, rim); inkLine(p, S + 2, rim, {weight: 0.6, color: '#8c98a8'});
  inkLine(p, S + 3, rim, {weight: 1.6, color: '#3f6cb8'});
  hardFill(p, S + 4, '#f6f2ea', inner);
  if (empty) return; // W5.2 hard batch: a clean plate (B05-SH02)
  const heap = [['#8fb860', -0.03, 0.0, 0.05], ['#e56a3a', 0.035, 0.0, 0.04], ['#d9c15a', 0.0, -0.025, 0.04], ['#7ea84c', -0.015, 0.02, 0.04], ['#e8e0b8', 0.04, 0.02, 0.025]] as [string, number, number, number][];
  heap.forEach(([col, dx, dz, r], i) => { const v: V3 = [at[0] + dx, at[1] + 0.03, at[2] + dz], q = pt(c, v), u = camUnit(c, v); if (q) hardFill(p, S + 10 + i, col, ell(q[0], q[1], r * 1.2 * u, r * 0.95 * u, 10)); });
  for (let i = 0; i < chillies; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.4, v: V3 = [at[0] + Math.cos(a) * 0.045, at[1] + 0.052 + 0.006 * Math.sin(a), at[2] + Math.sin(a) * 0.03], q = pt(c, v), u = camUnit(c, v);
    if (!q) continue;
    // a bird's-eye chilli: a slim curved pod, wide at a green calyx, tapering to a bent tip, a pale gloss line
    const th = (((i * 137) % 360) * Math.PI) / 180 * 0.35 + (i % 2 ? 0.25 : -0.45), L = (0.036 + 0.006 * ((i * 7) % 3)) * u, W = 0.0085 * u, bend = (i % 2 ? 1 : -1) * 0.28;
    const spine = Array.from({length: 7}, (_, k) => { const t = k / 6, a = th + bend * t * t; return [q[0] + Math.cos(th) * L * t * 0.9 - Math.sin(th) * bend * L * t * t * 0.5, q[1] + Math.sin(th) * L * t * 0.9 * 0.6 + Math.cos(a) * 0 + bend * L * t * t * 0.3] as [number, number]; });
    const half = (t: number) => W * Math.sin(Math.PI * Math.min(1, 0.22 + 0.78 * (1 - t) ** 0.8) * 0.5) * (1 - 0.85 * t ** 3);
    const nx = -Math.sin(th), ny = Math.cos(th) * 0.6, pod = [...spine.map(([x, y], k) => [x + nx * half(k / 6), y + ny * half(k / 6)] as [number, number]), ...spine.map(([x, y], k) => [x - nx * half(k / 6), y - ny * half(k / 6)] as [number, number]).reverse()];
    hardFill(p, S + 30 + i, i % 3 === 0 ? '#e23a24' : '#c9261a', pod); inkLine(p, S + 50 + i, pod, {weight: 0.5, color: '#7a1410'});
    inkLine(p, S + 70 + i, spine.slice(1, 4).map(([x, y]) => [x + nx * W * 0.25, y + ny * W * 0.25] as [number, number]), {closed: false, weight: 0.7, color: '#ff9a7a'});
    hardFill(p, S + 90 + i, '#4f8a2c', ell(spine[0][0] - Math.cos(th) * W * 0.3, spine[0][1] - Math.sin(th) * W * 0.2, W * 0.55, W * 0.45, 8));
  }
};

/** Woven bamboo sticky-rice basket (กระติบ), lid open. */
export const paintRiceBasket = (p: Painter, c: YCam, S: number, at: V3) => {
  wWash(p, c, S, '#1c1620', 70, qy(at[1] + 0.001, at[0] - 0.09, at[0] + 0.11, at[2] - 0.07, at[2] + 0.11), 0.2, 0.3);
  const m = drum(p, c, S + 1, at, 0.065, 0.07, 0.15, '#c9a35c', {top: '#f4ecd8', ink: '#6a4a24'});
  if (m) for (let i = 1; i < 5; i++) { const ring = circle(c, [at[0], at[1] + i * 0.03, at[2]], 0.067, 18); if (ring) inkLine(p, S + 10 + i, ring.slice(0, 10), {closed: false, weight: 0.5, color: '#8a6a34'}); }
  const lid = circle(c, [at[0] + 0.07, at[1] + 0.16, at[2] - 0.03], 0.06, 16);
  if (lid) { hardFill(p, S + 20, '#b58f48', lid); inkLine(p, S + 21, lid, {weight: 0.5, color: '#6a4a24'}); }
};

/** Plain school UHT milk box: white with one plain blue band, a straw, no text. */
export const paintMilkBox = (p: Painter, c: YCam, S: number, at: V3, o: {shadow?: boolean} = {}) => {
  if (o.shadow !== false) wWash(p, c, S, '#1c1620', 70, qy(at[1] + 0.001, at[0] - 0.04, at[0] + 0.07, at[2] - 0.03, at[2] + 0.06), 0.2, 0.3);
  const b = {x0: at[0] - 0.02, x1: at[0] + 0.02, y0: at[1], y1: at[1] + 0.105, z0: at[2] - 0.0325, z1: at[2] + 0.0325};
  paintBox(p, c, S + 1, b, '#f6f4ee', {top: -0.1, left: 0.1, right: 0.12}, {ink: true});
  wFill(p, c, S + 20, '#3f6cb8', qz(b.z1 + 0.001, b.x0, b.x1, at[1] + 0.035, at[1] + 0.065));
  const a = pt(c, [at[0] + 0.004, b.y1, at[2]]), t = pt(c, [at[0] + 0.012, b.y1 + 0.06, at[2] + 0.004]);
  if (a && t) { const k = camUnit(c, at); inkLine(p, S + 21, [a, t], {closed: false, weight: Math.max(2.4, 0.006 * k) + 1.6, color: '#8a98b4'}); inkLine(p, S + 22, [a, t], {closed: false, weight: Math.max(1.4, 0.006 * k), color: '#fbfaf4'}); }
};

/** Light on the milk box (W5.2): washes over its faces, no glints. `cool` blue-violet on the left face (Yai's side), `rim` warm bulb line along the top edge and the front-top, `warm` a gentle warm key over the front face. */
export const paintMilkLight = (p: Painter, c: YCam, S: number, at: V3, o: {cool?: number; rim?: number; warm?: number}) => {
  const x0 = at[0] - 0.02, x1 = at[0] + 0.02, y1 = at[1] + 0.105, z1 = at[2] + 0.0325, z0 = at[2] - 0.0325;
  if (o.cool) wWash(p, c, S, '#6a78d8', 40, qx(x0, at[1], y1, z0, z1), 0.7 * o.cool, 0.2);
  if (o.warm) wWash(p, c, S + 1, '#ffc27a', 60, qz(z1 + 0.001, x0, x1, at[1] + 0.005, y1), 0.5 * o.warm, 0.2);
  if (o.rim) { const a = pt(c, [x0, y1, z1]), b = pt(c, [x1, y1, z1]); if (a && b) inkLine(p, S + 2, [a, b], {closed: false, weight: 2.4, color: '#ffd98a'}); const e = pt(c, [x1, y1, z0]); if (b && e) inkLine(p, S + 3, [b, e], {closed: false, weight: 1.6, color: '#ffd98a'}); }
};

/** Glass-door drinks cooler: red body, lit inside, bottle silhouettes, no logo. */
export const paintCooler = (p: Painter, c: YCam, S: number, at: V3 = COOLER_AT) => {
  const w = 0.62, d = 0.6, h = 1.95;
  wWash(p, c, S, '#1c1620', 100, qy(0.004, at[0] - w / 2 - 0.1, at[0] + w / 2 + 0.25, at[2] - d / 2, at[2] + d / 2 + 0.1), 0.25, 0.3);
  paintBox(p, c, S + 1, {x0: at[0] - w / 2, x1: at[0] + w / 2, y0: 0, y1: h, z0: at[2] - d / 2, z1: at[2] + d / 2}, '#c23a30', {front: 0.02}, {ink: true});
  const zf = at[2] + d / 2 + 0.004;
  wFill(p, c, S + 10, '#ffeab0', qz(zf, at[0] - w / 2 + 0.05, at[0] + w / 2 - 0.05, 0.28, h - 0.12));
  const cols = ['#4a7a3a', '#c8742a', '#3a6aa8', '#c8b03a'];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) wFill(p, c, S + 20 + r * 4 + k, cols[(r + k) % 4], qz(zf + 0.002, at[0] - w / 2 + 0.08 + k * 0.125, at[0] - w / 2 + 0.15 + k * 0.125, 0.4 + r * 0.38, 0.72 + r * 0.38));
  wFill(p, c, S + 50, '#8a2a24', qz(zf, at[0] - w / 2, at[0] + w / 2, 0, 0.26));
};

/** The prize: a small draped stand with an open red velvet box holding a gold chain that catches the bulbs. */
export const paintPrize = (p: Painter, c: YCam, S: number, at: V3 = PRIZE_AT) => {
  wWash(p, c, S, '#1c1620', 90, qy(0.004, at[0] - 0.3, at[0] + 0.4, at[2] - 0.28, at[2] + 0.3), 0.25, 0.3);
  paintBox(p, c, S + 1, {x0: at[0] - 0.22, x1: at[0] + 0.22, y0: 0, y1: 1.0, z0: at[2] - 0.22, z1: at[2] + 0.22}, '#efe3cc', {top: -0.12}, {ink: true});
  wFill(p, c, S + 10, C.gold, qz(at[2] + 0.222, at[0] - 0.22, at[0] + 0.22, 0.88, 0.92));
  for (let i = 0; i < 9; i++) wInk(p, c, S + 11 + i, [[at[0] - 0.2 + i * 0.05, 0.84, at[2] + 0.223], [at[0] - 0.2 + i * 0.05, 0.88, at[2] + 0.223]], {color: '#8a6420', weight: 0.5});
  // open red velvet box: body, lid standing behind, chain in the tray
  const by = 1.0;
  paintBox(p, c, S + 30, {x0: at[0] - 0.13, x1: at[0] + 0.13, y0: by, y1: by + 0.07, z0: at[2] - 0.08, z1: at[2] + 0.08}, '#a8283a', {top: 0.1}, {ink: true});
  wFill(p, c, S + 40, '#7a1c2a', [[at[0] - 0.13, by + 0.07, at[2] - 0.08], [at[0] + 0.13, by + 0.07, at[2] - 0.08], [at[0] + 0.13, by + 0.2, at[2] - 0.14], [at[0] - 0.13, by + 0.2, at[2] - 0.14]]);
  const g = pt(c, [at[0], by + 0.075, at[2] + 0.005]), u = camUnit(c, [at[0], by, at[2]]);
  if (g) {
    p.wash('#ffd470', 110, ell(g[0], g[1], 0.42 * u, 0.3 * u, 18), 0.6, 0.3);
    p.wash('#ffe58a', 110, ell(g[0], g[1], 0.26 * u, 0.17 * u, 16), 0.5, 0.3);
    p.wash('#fff6c8', 100, ell(g[0], g[1], 0.14 * u, 0.09 * u, 14), 0.4, 0.3);
    const chain: Pt[] = Array.from({length: 13}, (_, i) => { const t = i / 12; return [g[0] + (t - 0.5) * 0.2 * u, g[1] - 0.012 * u + Math.sin(t * Math.PI) * 0.03 * u] as Pt; });
    inkLine(p, S + 50, chain, {closed: false, weight: 2.4, color: '#e8bd48'});
    inkLine(p, S + 51, chain, {closed: false, weight: 1.0, color: '#fff2b8'});
    for (const [dx, dy] of [[-0.07, -0.02], [0.05, -0.035], [0.0, 0.0]] as [number, number][]) { const sx = g[0] + dx * u, sy = g[1] + dy * u; inkLine(p, S + 52 + dx * 100, [[sx - 0.03 * u, sy], [sx + 0.03 * u, sy]], {closed: false, weight: 0.9, color: '#ffffff'}); inkLine(p, S + 60 + dx * 100, [[sx, sy - 0.03 * u], [sx, sy + 0.03 * u]], {closed: false, weight: 0.9, color: '#ffffff'}); }
  }
};

/** PA: a bamboo pole on the ground with two horn speakers at y 3.0. */
export const paintPA = (p: Painter, c: YCam, S: number, at: V3 = [2.9, GROUND, 1.6]) => {
  pole(p, c, S, at[0], at[2], 3.1, 5);
  for (const sx of [-1, 1]) {
    const q = pt(c, [at[0] + sx * 0.04, 3.0, at[2]]); if (!q) continue;
    const u = camUnit(c, [at[0], 3.0, at[2]]);
    hardFill(p, S + 2 + (sx > 0 ? 1 : 0), '#9aa0a4', [[q[0], q[1] - 0.04 * u], [q[0] + sx * 0.3 * u, q[1] - 0.15 * u], [q[0] + sx * 0.3 * u, q[1] + 0.15 * u], [q[0], q[1] + 0.04 * u]]);
    hardFill(p, S + 4 + (sx > 0 ? 1 : 0), '#6e7478', ell(q[0] + sx * 0.3 * u, q[1], 0.035 * u, 0.15 * u, 10));
  }
};

/** Crowd silhouettes, warm dark, heads and shoulders only, at ground level in front of the stage (no faces). */
export const paintCrowd = (p: Painter, c: YCam, S: number, rec?: (kv: Record<string, number>) => void) => {
  const heads: [number, number, number][] = [[-1.7, 2.6, -0.1], [-1.2, 2.55, -0.18], [-0.55, 2.62, -0.08], [0.05, 2.55, -0.2], [0.7, 2.6, -0.12], [1.3, 2.58, -0.06], [1.85, 2.55, -0.17], [2.4, 2.6, -0.1], [-2.3, 2.58, -0.14]];
  let top = 9999;
  heads.forEach(([x, z, y], i) => {
    const q = pt(c, [x, y, z]), u = camUnit(c, [x, y, z]); if (!q) return;
    const col = mixColor('#2a1c24', '#4a2c30', (i % 3) * 0.12);
    hardFill(p, S + i * 3, col, [[q[0] - 0.3 * u, q[1] + 0.4 * u], [q[0] - 0.24 * u, q[1] + 0.12 * u], [q[0] + 0.24 * u, q[1] + 0.12 * u], [q[0] + 0.3 * u, q[1] + 0.4 * u]]);
    hardFill(p, S + i * 3 + 1, col, ell(q[0], q[1] + 0.02 * u, 0.1 * u, 0.12 * u, 12));
    p.wash('#ffb36a', 50, ell(q[0] + 0.02 * u, q[1] - 0.06 * u, 0.1 * u, 0.04 * u, 10), 0.3, 0.3); // warm rim from the bulbs on the crown
    top = Math.min(top, q[1] - 0.1 * u);
  });
  rec?.({'crowd head top y': Math.round(top)});
};

export type RingOpts = {
  /** Figures and shot props, depth-sorted with the set's own items. */
  extra?: Item[];
  /** Red flood strength at the red corner (VD57-03: B01 0.25, B02 0.45, B03 0.65, B04 0.80, B05 0.30). */
  red?: number;
  water?: WaterOpts; mikeChillies?: number; /** W5.2: dipper lying on the table at this point instead of hooked on the rim. */ dipperAt?: V3; /** W5.2: light on the milk box (cool fill on its left face, warm rim on the top edge, 0..1) and `warm` key (B04-SH03). */ milkLight?: {cool?: number; rim?: number; warm?: number}; /** W5.2: darkens the far set and the ring by this much (B04-SH03: one step darker behind the box). */ dim?: number; /** W5.2: draw the seats and the `extra` figures before the table top (bias +3 m) so the top hides laps and legs when the lens is above table height (build note 03). */ behind?: boolean; yaiChillies?: number; /** W5.2 hard batch: no box on the table (it is in a hand) / Yai's plate emptied. */ milkBox?: false; yaiEmpty?: boolean; dipper?: 'rim' | false; crowd?: boolean;
  rec?: (kv: Record<string, number | string>) => void;
};

/** SET-RING at dusk: sky, far fair, ring, stage props, the contest table and its props, bulbs and the red flood; `extra` carries the figures. */
export const paintRingSet = (p: Painter, c: YCam, o: RingOpts = {}) => {
  const S = 70000, q = tintPainter(p, '#2c2864', 0.14, {brush: true}), red = o.red ?? 0.25;
  const qd = o.dim ? tintPainter(q, '#100a1c', o.dim, {brush: true}) : q;
  paintFar(qd, c, S);
  paintRing(qd, c, S + 2000);
  const items: Item[] = [
    {at: [COOLER_AT[0], 0, COOLER_AT[2]], draw: (pp, cc) => paintCooler(pp, cc, S + 5000)},
    {at: [0, 0, -1.4], draw: (pp, cc) => paintTableTop(pp, cc, S + 6000)},
    {at: [0, 0, -0.3], draw: (pp, cc) => {
      paintPlate(pp, cc, S + 6200, [-0.75, TABLE.top, -0.45], o.mikeChillies ?? 10);
      paintPlate(pp, cc, S + 6300, [0.55, TABLE.top, -0.45], o.yaiChillies ?? 10, o.yaiEmpty);
      paintRiceBasket(pp, cc, S + 6400, [0.33, TABLE.top, -0.5]);
      if (o.milkBox !== false) paintMilkBox(pp, cc, S + 6500, [0.8, TABLE.top, -0.3]);
      if (o.milkLight && o.milkBox !== false) paintMilkLight(pp, cc, S + 6550, [0.8, TABLE.top, -0.3], o.milkLight);
      const m = paintBucket(pp, cc, S + 6600, BUCKET_AT, o.water);
      if (m) o.rec?.({'bucket rim top y': Math.round(m.top), 'bucket base y': Math.round(m.bottom), 'bucket rim x': Math.round(m.topCtr[0])});
      if (o.dipperAt) paintDipper(pp, cc, S + 6900, o.dipperAt, {dir: [-1, 0]});
      else if (o.dipper !== false) paintDipperOnRim(pp, cc, S + 6900, BUCKET_AT, o.water?.level ?? 0.9);
    }},
    {at: [0, 0, -0.01], draw: (pp, cc) => paintTableFront(pp, cc, S + 6950)},
    {at: [SEAT_MIKE[0], 0, SEAT_MIKE[2] - 0.1], bias: o.behind ? 3.2 : undefined, draw: (pp, cc) => { drum(pp, cc, S + 7000, SEAT_MIKE, 0.15, 0.17, 0.45, C.steel, {top: '#d4dade'}); }},
    {at: [SEAT_YAI[0], 0, SEAT_YAI[2] - 0.1], bias: o.behind ? 3.2 : undefined, draw: (pp, cc) => { drum(pp, cc, S + 7100, SEAT_YAI, 0.15, 0.17, 0.45, C.steel, {top: '#d4dade'}); drum(pp, cc, S + 7110, [SEAT_YAI[0], 0.45, SEAT_YAI[2]], 0.17, 0.17, 0.05, '#b8503a', {top: '#c8604a'}); }},
    {at: PRIZE_AT, draw: (pp, cc) => paintPrize(pp, cc, S + 8000)},
    {at: [2.9, 0, 1.6], draw: (pp, cc) => paintPA(pp, cc, S + 8500)},
    ...(o.extra ?? []).map((it) => (o.behind ? {...it, bias: (it.bias ?? 0) + 3} : it)),
  ];
  paintSorted(q, c, items);
  // red flood at the red corner: soft concentric red glows on the corner post and over the table's left half (no hard edges), strength per beat
  const glow = (v: V3, rx: number, ry: number, op: number) => {
    const g = pt(c, v); if (!g) return;
    for (let k = 0; k < 4; k++) p.wash('#ff3a2a', op * red * (0.5 + k * 0.25), ell(g[0], g[1], rx * (1 - k * 0.22), ry * (1 - k * 0.22), 22), 0.9, 0.1);
  };
  glow([-2.5, 0.8, -3.1], 200, 260, 40);
  glow([-1.2, 1.05, -0.6], 330, 230, 22);
  paintBulbs(p, c, S + 9500);
  if (o.crowd !== false) paintCrowd(q, c, S + 9800, (kv) => o.rec?.(kv));
};
