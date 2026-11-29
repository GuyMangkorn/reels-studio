import type {Brush} from '../BrushCanvas';
import {type Arm, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt} from '../kit/figure-at';
import {hash} from '../kit/hash';
import type {FaceState} from '../kit/head';
import {makePainter, mixColor, type Painter, type Pt} from '../kit/painter';
import {CAR, paintCarExterior, type Tone} from '../kit/sedan';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {paintCountdown} from './countdown';
import {STREET} from './set-taxi';

// SET-STREET, a Bangkok main road on a bright morning (Film W3.1 look pass LF-STREET, 28 Nov 2026; EDU-EP52-BRIEF-R2 set plan).
// Space Oₛ, metres: origin on the road at the stop line on the left lane's centreline, +x the direction of travel, +y up, +z toward the
// road's right (median side); kerb z -1.8 (0.15 high), footpath to the shopfronts at z -4.6. The corner café is x -27 … -21 (door x -22).
// The taxi is the kit `sedan` (`CAR`, its own space R) seen through a scaled copy of the shot camera, so it is built at 1.12x (5.0 m) and
// recoloured green (body) and yellow (roof and pillars) by a tone, with a roof sign painted here. Signs carry icons only; the one word on
// screen is `TAXI` on the roof sign. Paint order: street and café, taxi, Non (always on the footpath side, nearer the lens than the taxi).

const DEG = Math.PI / 180;
export const TAXI = {green: '#3f8f4e', greenShade: '#2c6a39', yellow: '#f2c43a', yellowShade: '#c99a26', scale: 1.12, sign: '#f6f3ea', ink: '#2a2a2e'};
/** Taxi centres in Oₛ (facing +x): at the kerb (B02-SH01, B04-SH02) and at the stop line (B02-SH02 on). */
// EP52 R3 (user: "is he getting in the wrong door? He must sit in the back seat"): the kerb stop moved 1.47 m forward (was -24.0) so the
// kit sedan's own REAR door (seams at R x -0.42 and -1.30, x 1.12 → -23.00 and -23.99) is exactly the door Non opens (TAXI_DOOR); his walk,
// stop point, the clip and the lens are unchanged, and the closed front door sits ahead of the open one
export const TAXI_AT = {kerb: [-22.53, -0.95] as [number, number], stop: [-2.55, 0] as [number, number]};
export const CAFE = {x0: -27, x1: -21, door: -22.0, front: '#eadcc0', awnA: '#c8553d', awnB: '#f4efe2', glass: '#5f7376', warm: '#e8b878'};

/** Street orbit camera: pivot, yaw in degrees (kit convention), radius, eye height, pitch in degrees. */
export const camStreet = (o: {pivot: V3; yaw: number; r: number; eye?: number; pitch?: number; f?: number; hy?: number}): YCam => {
  const [px, , pz] = o.pivot, yaw = o.yaw * DEG;
  return {x: px - o.r * Math.sin(yaw), y: o.eye ?? 1.4, z: pz + o.r * Math.cos(yaw), yaw, pitch: (o.pitch ?? -3) * DEG, f: o.f ?? 1000, hy: o.hy ?? 760, near: 0.1};
};

const fill = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, seed, col, q); return q; };
const wash = (p: Painter, c: YCam, seed: number, col: string, op: number, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, seed, col, op, q, 0.3, 0.5); };
const box = (x0: number, y0: number, x1: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const line = (p: Painter, c: YCam, seed: number, a: V3, b: V3, col: string, w: number) => { const A = camPoint(c, a), B = camPoint(c, b); if (A && B) inkLine(p, seed, [A, B], {closed: false, color: col, weight: w}); };
const blob = (p: Painter, c: YCam, seed: number, col: string, at: V3, rx: number, ry: number) => {
  const q = camPoint(c, at); if (!q) return; const u = camUnit(c, at); hardFill(p, seed, col, ell(q[0], q[1], rx * u, ry * u, 14));
};

/** One shophouse front (4.5 m bay) on the plane z = zf: wall, ground-floor glass or a shutter, an icon board, upper windows. */
const paintShophouse = (p: Painter, c: YCam, k: number, x0: number, zf: number, colIdx: number) => {
  const x1 = x0 + 4.5, h = 9.6 + 1.4 * hash(k);
  fill(p, c, k, STREET.fronts[colIdx % 4], box(x0, 0, x1, h, zf));
  const shop = hash(k + 1) > 0.45;
  fill(p, c, k + 1, shop ? STREET.glass : STREET.shutter, box(x0 + 0.3, 0.15, x1 - 0.3, 3.0, zf));
  if (!shop) for (let j = 0; j < 5; j++) { const q = camPoly(c, [[x0 + 0.3, 0.7 + j * 0.5, zf], [x1 - 0.3, 0.7 + j * 0.5, zf], [x1 - 0.3, 0.7 + j * 0.5, zf]]); if (q.length >= 2) inkLine(p, k + 2 + j, [q[0], q[1]], {closed: false, color: '#9a9284', weight: 1.2}); }
  else wash(p, c, k + 8, '#dfe9ee', 70, [[x0 + 0.6, 1.4, zf], [x0 + 1.6, 2.9, zf], [x0 + 2.2, 2.9, zf], [x0 + 1.2, 1.4, zf]]);
  fill(p, c, k + 9, hash(k + 3) > 0.5 ? '#c8553d' : '#2f6f7a', box(x0 + 0.6, 3.15, x1 - 0.6, 3.75, zf));
  blob(p, c, k + 10, '#f4efe2', [x0 + 2.25, 3.45, zf], 0.2, 0.2);
  for (const y of [4.3, 7.3]) for (const wx of [0.7, 2.6]) fill(p, c, k + 11 + y + wx, STREET.shade, box(x0 + wx, y, x0 + wx + 1.2, y + 1.4, zf));
  fill(p, c, k + 16, '#8c7d6c', box(x0, 3.9, x1, 4.05, zf));
};

/** The corner café (x -27 … -21 on the kerb-side front): cream three-storey front, glass shopfront with warm light inside, the door at
 *  x -22, a striped awning out to z -3.6, two stools and a round sign with a cup icon (no words). */
const paintCafe = (p: Painter, c: YCam, s: number) => {
  const zf = -4.6, {x0, x1} = CAFE;
  fill(p, c, s, CAFE.front, box(x0, 0, x1, 10.4, zf));
  for (const y of [4.4, 7.4]) for (const wx of [0.6, 2.4, 4.2]) fill(p, c, s + 1 + y + wx, STREET.shade, box(x0 + wx, y, x0 + wx + 1.2, y + 1.4, zf));
  fill(p, c, s + 20, CAFE.glass, box(x0 + 0.3, 0.15, x1 - 0.3, 2.85, zf));
  wash(p, c, s + 21, CAFE.warm, 150, box(x0 + 0.6, 0.6, x1 - 1.6, 2.3, zf));
  for (const [i, x] of [-26.2, -25.0, -23.8].entries()) blob(p, c, s + 22 + i, '#f2dca8', [x, 2.45, zf], 0.16, 0.06); // pendant lamps
  fill(p, c, s + 26, '#3a3430', box(x0 + 0.3, 0.85, x1 - 1.4, 0.95, zf)); // counter edge
  // door frame and handle at x -22
  fill(p, c, s + 27, '#2f2b28', box(CAFE.door - 0.5, 0.15, CAFE.door - 0.42, 2.4, zf + 0.01));
  fill(p, c, s + 28, '#2f2b28', box(CAFE.door + 0.42, 0.15, CAFE.door + 0.5, 2.4, zf + 0.01));
  fill(p, c, s + 29, '#2f2b28', box(CAFE.door - 0.5, 2.32, CAFE.door + 0.5, 2.4, zf + 0.01));
  fill(p, c, s + 30, '#c9ccd0', box(CAFE.door - 0.38, 1.0, CAFE.door - 0.33, 1.3, zf + 0.02));
  // awning: sloped stripes from the wall (y 3.0) out to z -3.6 (y 2.55), valance
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = x0 + 0.2 + i * (x1 - x0 - 0.4) / n, b = a + (x1 - x0 - 0.4) / n;
    fill(p, c, s + 40 + i, i % 2 ? CAFE.awnB : CAFE.awnA, [[a, 3.0, zf], [b, 3.0, zf], [b, 2.55, -3.6], [a, 2.55, -3.6]]);
    fill(p, c, s + 60 + i, mixColor(i % 2 ? CAFE.awnB : CAFE.awnA, '#5a3a2a', 0.25), [[a, 2.55, -3.6], [b, 2.55, -3.6], [b, 2.35, -3.6], [a, 2.35, -3.6]]);
  }
  wash(p, c, s + 80, '#4a3a2e', 70, [[x0, 0.16, zf], [x1, 0.16, zf], [x1, 0.16, -3.7], [x0, 0.16, -3.7]]); // awning shade on the footpath
  // round sign with a cup icon on a bracket out from the café wall to the awning's front edge (viewer check look r1, UT01: at
  // (x1 - 0.5, 3.6, -4.2) the T1 lens cut it at the left edge; at (-22.2, 2.9, -3.55) it sits 82 px in from the edge, under the watermark)
  const sg: V3 = [x1 - 1.2, 2.9, -3.55], q = camPoint(c, sg);
  line(p, c, s + 89, [sg[0], 3.35, -4.58], [sg[0], 3.35, sg[2]], '#2f2b28', 3);
  line(p, c, s + 88, [sg[0], 3.35, sg[2]], [sg[0], sg[1] + 0.34, sg[2]], '#2f2b28', 2.5);
  if (q) {
    const u = camUnit(c, sg);
    hardFill(p, s + 90, '#2f2b28', ell(q[0], q[1], 0.34 * u, 0.34 * u, 18));
    hardFill(p, s + 91, '#f4efe2', ell(q[0], q[1], 0.3 * u, 0.3 * u, 18));
    hardFill(p, s + 92, '#6a4026', [[q[0] - 0.12 * u, q[1] - 0.1 * u], [q[0] + 0.12 * u, q[1] - 0.1 * u], [q[0] + 0.08 * u, q[1] + 0.13 * u], [q[0] - 0.08 * u, q[1] + 0.13 * u]]);
    hardFill(p, s + 93, '#6a4026', [[q[0] - 0.14 * u, q[1] - 0.15 * u], [q[0] + 0.14 * u, q[1] - 0.15 * u], [q[0] + 0.14 * u, q[1] - 0.1 * u], [q[0] - 0.14 * u, q[1] - 0.1 * u]]);
  }
  // two small outdoor stools under the awning
  // (beside the door, against the glass: clear of Non's path and of the lenses on the footpath)
  for (const [i, x] of [-23.5, -22.9].entries()) {
    for (const lx of [-0.12, 0.12]) fill(p, c, s + 104 + i * 2 + lx, '#3a3430', [[x + lx - 0.015, 0.15, -4.3], [x + lx + 0.015, 0.15, -4.3], [x + lx + 0.015, 0.45, -4.3], [x + lx - 0.015, 0.45, -4.3]]);
    blob(p, c, s + 100 + i, '#8a5a3a', [x, 0.46, -4.3], 0.17, 0.05);
  }
};

export type StreetLook = {seed?: number; /** taxi centre [x, z] in Oₛ, or null for no taxi */ taxi?: [number, number] | null;
  /** SP-1 countdown box: false = no pole; null or absent = blank (lamp lit); a number = the digits (`countdown.ts`). */ countdown?: number | null | false};

/** Sky, road, kerb, footpaths, the shophouse rows (café on the kerb side), the junction past the stop line, trees, the countdown pole. */
export const paintStreetSet = (p: Painter, c: YCam, o: StreetLook = {}) => {
  const s = o.seed ?? 52300;
  hardFill(p, s, STREET.skyLow, rectPts(-40, -40, 1120, 1960));
  washAt(p, s + 1, STREET.skyTop, 200, rectPts(-40, -40, 1120, 520), 0.3, 0.35);
  fill(p, c, s + 2, STREET.asphalt, [[-90, 0, -1.8], [60, 0, -1.8], [60, 0, 7.4], [-90, 0, 7.4]]);
  fill(p, c, s + 3, STREET.asphalt, [[0, 0, -40], [14, 0, -40], [14, 0, 40], [0, 0, 40]]); // cross street
  for (let i = 0; i < 18; i++) { const x = -70 + i * 4; if (x > -3 && x < 15) continue; fill(p, c, s + 4 + i, STREET.lane, [[x, 0.002, 1.35], [x + 2.5, 0.002, 1.35], [x + 2.5, 0.002, 1.47], [x, 0.002, 1.47]]); }
  fill(p, c, s + 30, STREET.lane, [[-0.4, 0.003, -1.8], [0, 0.003, -1.8], [0, 0.003, 1.4], [-0.4, 0.003, 1.4]]); // stop line
  for (let i = 0; i < 7; i++) fill(p, c, s + 31 + i, STREET.lane, [[1 + i * 0.9, 0.003, -1.7], [1.5 + i * 0.9, 0.003, -1.7], [1.5 + i * 0.9, 0.003, 7.2], [1 + i * 0.9, 0.003, 7.2]].map(([x, y, z]) => [x, y, z] as V3)); // zebra (bars across x)
  for (const [zk, zp] of [[-1.8, -4.6], [7.4, 10]] as const) for (const [xa, xb] of [[-90, 0], [14, 60]] as const) {
    fill(p, c, s + 40 + zk + xa, STREET.kerb, [[xa, 0, zk], [xb, 0, zk], [xb, 0.15, zk], [xa, 0.15, zk]]);
    fill(p, c, s + 41 + zk + xa, STREET.path, [[xa, 0.15, zk], [xb, 0.15, zk], [xb, 0.15, zp], [xa, 0.15, zp]]);
  }
  // far-side row (z 10), the far corner past the junction, then the kerb-side row with the café
  for (let i = 0; i < 20; i++) { const x0 = -66 + i * 4.5; if (x0 > -4.5 && x0 < 14) continue; paintShophouse(p, c, s + 1000 + i * 24, x0, 10, i + 2); }
  for (let i = 0; i < 8; i++) paintShophouse(p, c, s + 1600 + i * 24, 14.5 + i * 4.5, -4.6, i + 1);
  fill(p, c, s + 1590, '#f0ece2', box(14.5, 0, 19, 3.2, -4.59)); // corner-shop fascia, no logo
  fill(p, c, s + 1591, '#3f8f8a', box(14.5, 2.6, 19, 3.2, -4.58));
  wash(p, c, s + 1592, STREET.haze, 150, [[0, 0, -40], [60, 0, -40], [60, 14, -4.5], [0, 14, -4.5]]);
  for (let i = 0; i < 13; i++) { const x0 = -60 + i * 4.5; if (x0 + 4.5 > CAFE.x0 && x0 < CAFE.x1) continue; if (x0 > -4.6) continue; paintShophouse(p, c, s + 2000 + i * 24, x0, -4.6, i); }
  fill(p, c, s + 2400, STREET.fronts[2], box(-21, 0, -1.2, 9.8, -4.6)); // filler behind the bays east of the café
  for (let i = 0; i < 4; i++) paintShophouse(p, c, s + 2410 + i * 24, -21 + i * 4.5, -4.6, i + 3);
  paintCafe(p, c, s + 3000);
  // potted plants and street trees (none on Non's path x -26 … -21), overhead cables
  for (const x of [-34.5, -29.2, -19.5, -15.2, -9.8]) { blob(p, c, s + 3200 + x, STREET.leafDark, [x, 0.5, -4.3], 0.35, 0.4); blob(p, c, s + 3201 + x, STREET.leaf, [x - 0.05, 0.62, -4.3], 0.25, 0.26); }
  for (const [i, x] of [-38, -31, -14, -6].entries()) {
    const b = camPoint(c, [x, 0.15, -2.3]), t = camPoint(c, [x, 3.4, -2.3]); if (!b || !t) continue;
    const u = camUnit(c, [x, 2.5, -2.3]);
    hardFill(p, s + 3300 + i * 4, '#6b5a48', [[b[0] - u * 0.08, b[1]], [b[0] + u * 0.08, b[1]], [t[0] + u * 0.05, t[1]], [t[0] - u * 0.05, t[1]]]);
    hardFill(p, s + 3301 + i * 4, STREET.leafDark, ell(t[0], t[1] - u * 0.6, u * 1.5, u * 1.1, 18));
    hardFill(p, s + 3302 + i * 4, STREET.leaf, ell(t[0] - u * 0.3, t[1] - u * 0.9, u * 1.0, u * 0.7, 16));
  }
  // (no parked motorbike: from the footpath lenses it is seen end-on and read as two loose wheels, street-v2)
  for (let k = 0; k < 3; k++) { const q = camPoly(c, [[-80, 7.6 + k * 0.25, -4.0 + k * 0.2], [40, 7.0 + k * 0.25, -4.0 + k * 0.2], [40, 7.0 + k * 0.25, -4.0 + k * 0.2]]); if (q.length >= 2) inkLine(p, s + 3500 + k, [q[0], q[1]], {closed: false, color: '#4a4844', weight: 1.4}); }
  // morning haze over the whole street (the far junction flattens most; DF-20261030-p5brush-large-fill-mottle: wash, no large mottled fill)
  washAt(p, s + 3990, STREET.haze, 60, rectPts(-40, -40, 1120, 1960), 0.2, 0.3);
  // the box after the haze: the one emitting element keeps its black and its red at every distance
  if (o.countdown !== false) paintCountdown(p, c, {value: o.countdown ?? null, seed: s + 3600});
  if (o.taxi !== null) paintTaxi(p, c, o.taxi ?? TAXI_AT.kerb, s + 4000);
};

// ------------------------------------------------------------------------------------------------ taxi exterior (LS-TAXI)

const hsl = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1)), h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};
const fromHsl = (h: number, s: number, l: number) => {
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n: number) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return `#${[0, 8, 4].map((n) => f(n).toString(16).padStart(2, '0')).join('')}`;
};
/** The kit car's colour mixes that paint its greenhouse frame (roof panel, pillars and rails) go yellow; every other red goes green. */
const FRAME = new Map<string, string>([
  [mixColor(CAR.red, '#7d8a9c', 0.3), TAXI.yellow], [mixColor(CAR.red, CAR.shade, 0.25), TAXI.yellowShade],
]);
export const taxiTone: Tone = (col) => {
  const hit = FRAME.get(col); if (hit) return hit;
  if (!/^#[0-9a-f]{6}$/i.test(col)) return col;
  const [h, s, l] = hsl(col);
  return s > 0.22 && (h < 28 || h > 335) ? fromHsl(132, Math.min(0.55, s * 0.68), Math.min(0.62, l * 0.92)) : col;
};

/** The shot camera seen from the taxi's own space R (kit `sedan`, centred, facing +x): translate by the centre, scale by 1/1.12. */
export const taxiCam = (c: YCam, at: [number, number]): YCam => {
  const k = TAXI.scale;
  return {...c, x: (c.x - at[0]) / k, y: c.y / k, z: (c.z - at[1]) / k, near: (c.near ?? 0.1) / k};
};

/** EP52 R3 round 2 (fixlist R2-01: the tail read as a flat box): the rear end the kit sedan leaves blank, in R coords 0.006 outside its rear
 *  profile: shade face, trunk lip, a red-over-amber lamp pair each side and a bumper band. Only for a lens behind the tail. */
const paintTaxiTail = (p: Painter, c: YCam, s: number) => {
  const across = (a: [number, number], b: [number, number], z0: number, z1: number): V3[] => [[a[0], a[1], z0], [a[0], a[1], z1], [b[0], b[1], z1], [b[0], b[1], z0]];
  fill(p, c, s, TAXI.greenShade, [[-2.209, 0.85, -0.84], [-2.256, 0.7, -0.84], [-2.249, 0.5, -0.84], [-2.249, 0.5, 0.84], [-2.256, 0.7, 0.84], [-2.209, 0.85, 0.84]]);
  line(p, c, s + 1, [-2.21, 0.86, -0.84], [-2.21, 0.86, 0.84], TAXI.ink, 3);
  for (const [i, k] of [-1, 1].entries()) {
    const red = across([-2.21, 0.85], [-2.25, 0.72], k * 0.56, k * 0.82), amber = across([-2.256, 0.72], [-2.256, 0.65], k * 0.56, k * 0.82);
    fill(p, c, s + 2 + i * 4, '#d23a32', red);
    fill(p, c, s + 3 + i * 4, '#e8a23a', amber);
    const g = camPoly(c, [red[0], red[1], red[2], amber[2], amber[3], red[3]]);
    if (g.length >= 3) inkLine(p, s + 4 + i * 4, g, {closed: true, color: TAXI.ink, weight: 2, curve: 0});
  }
  fill(p, c, s + 12, '#2a2d31', across([-2.26, 0.5], [-2.26, 0.3], -0.84, 0.84));
  line(p, c, s + 13, [-2.26, 0.49, -0.84], [-2.26, 0.49, 0.84], '#9aa0a6', 4);
};

/** The green-and-yellow taxi: low-sun cast shadow, the kit sedan through `taxiCam` with `taxiTone`, the roof sign with `TAXI`. */
export const paintTaxi = (p: Painter, c: YCam, at: [number, number], s: number) => {
  const [cx, cz] = at, L = 2.5, W = 1.0;
  // cast shadow toward -x and -z (sun right-front, 25 deg up), soft, under the kit's own contact shadow
  const d: [number, number] = [-0.5 * 1.2, -0.76 * 1.2];
  wash(p, c, s, '#2a2c33', 70, [[cx - L, 0.005, cz - W], [cx + L, 0.005, cz - W], [cx + L + d[0], 0.005, cz - W + d[1]], [cx - L + d[0], 0.005, cz - W + d[1]]]);
  paintCarExterior(p, taxiCam(c, at), {tone: taxiTone, dry: true, softShadow: true, glassOp: 50, seed: s});
  if (c.x < cx - 2.6) paintTaxiTail(p, taxiCam(c, at), s + 970);
  // roof sign: a white box 0.6 x 0.2 m across the roof, dark `TAXI` on both long faces (strokes, so it stays a sign at any size)
  const k = TAXI.scale, y0 = 1.49 * k, y1 = y0 + 0.2, sx = cx + 0.15, hz = 0.12;
  const faces: V3[][] = [
    [[sx - 0.3, y0, cz - hz], [sx + 0.3, y0, cz - hz], [sx + 0.3, y1, cz - hz], [sx - 0.3, y1, cz - hz]],
    [[sx - 0.3, y0, cz + hz], [sx + 0.3, y0, cz + hz], [sx + 0.3, y1, cz + hz], [sx - 0.3, y1, cz + hz]],
    [[sx + 0.3, y0, cz - hz], [sx + 0.3, y0, cz + hz], [sx + 0.3, y1, cz + hz], [sx + 0.3, y1, cz - hz]],
    [[sx - 0.3, y0, cz - hz], [sx - 0.3, y0, cz + hz], [sx - 0.3, y1, cz + hz], [sx - 0.3, y1, cz - hz]],
  ];
  const back = (f: V3[]) => { const m = f.reduce((a, v) => [a[0] + v[0] / 4, a[1] + v[1] / 4, a[2] + v[2] / 4], [0, 0, 0]); return (c.x - m[0]) * (m[0] - sx) + (c.z - m[2]) * (m[2] - cz) < 0; };
  faces.filter(back).forEach((f, i) => fill(p, c, s + 900 + i, mixColor(TAXI.sign, '#b8b2a4', 0.3), f));
  fill(p, c, s + 905, TAXI.sign, [[sx - 0.3, y1, cz - hz], [sx + 0.3, y1, cz - hz], [sx + 0.3, y1, cz + hz], [sx - 0.3, y1, cz + hz]]);
  for (const [i, f] of faces.slice(0, 2).entries()) {
    if (back(f)) continue;
    const z = f[0][2], g = camPoly(c, f); if (g.length < 3) continue;
    fill(p, c, s + 910 + i, TAXI.sign, f);
    inkLine(p, s + 912 + i, g, {closed: true, color: '#5a564e', weight: 1.2});
    // T A X I strokes, 0.12 m tall, letters 0.09 m wide; reading direction follows the face seen
    const dir = z < cz ? -1 : 1, a0 = sx - dir * 0.2, h0 = y0 + 0.04, h1 = y0 + 0.16;
    const L4: [number, number, number, number][][] = [
      [[0, 1, 0.09, 1], [0.045, 1, 0.045, 0]], [[0, 0, 0.045, 1], [0.045, 1, 0.09, 0], [0.02, 0.4, 0.07, 0.4]],
      [[0, 0, 0.09, 1], [0, 1, 0.09, 0]], [[0.045, 0, 0.045, 1]],
    ];
    L4.forEach((strokes, li) => strokes.forEach(([u0, v0, u1, v1], si) => {
      const P = (uu: number, vv: number): V3 => [a0 + dir * (li * 0.11 + uu), h0 + vv * (h1 - h0), z + (z < cz ? -0.002 : 0.002)];
      const q = camPoly(c, [P(u0, v0), P(u1, v1), P(u1, v1)]);
      if (q.length >= 2) inkLine(p, s + 920 + li * 8 + si, [q[0], q[1]], {closed: false, color: TAXI.ink, weight: Math.max(1.2, camUnit(c, P(0, 0.5)) * 0.018)});
    }));
  }
};

// ------------------------------------------------------------------------------------------------ NON walking (B02-SH01)

/** A painter that draws nothing: a first pass through `paintFigureAt` to read the figure's anchors before its arms are set. */
const nullPainter = (p: Painter): Painter => {
  const brush = new Proxy({}, {get: (_t, k) => (k === 'width' ? 1080 : k === 'height' ? 1920 : () => undefined)}) as unknown as Brush;
  const q = makePainter(brush, {t: 0, frame: 0});
  return {...q, layer: () => nullPainter(p)};
};

export type WalkLook = {def: CastDef; at: V3; facing: [number, number]; walk: number; stride?: number; face: ExpressionId; faceState?: Partial<FaceState>; t?: number; pitchCue?: boolean;
  /** A fixed four-view instead of `facing` (the kit's quarter views swing the legs along the lens axis, so a stride needs the profile). */
  view?: 'front' | 'back' | 'left' | 'right';
  /** W5.2 B02-SH01 (Boss): the LEFT mitten leaves the strap for this world point (the door handle), blended by `lReachU` 0..1; the elbow
   *  is solved in screen space with the arm's two bones (kept ≤ 1.0 × bone, AN04). */
  lReach?: V3; lReachU?: number;
  /** W5.2 B02-SH01: duck into the car, metres the whole figure sinks (the shot clips it to the door opening). */
  sink?: number;
  /** W5.2 B04-SH02: the RIGHT mitten raises the cup so the hand goes to this world point, blended by `rRaiseU`; elbow under the hand. */
  rRaise?: V3; rRaiseU?: number;
  /** W5.2 B04-SH02: the DECAF sticker on the cup. */
  decaf?: boolean};

/** NON walking to the taxi: the cup in his RIGHT mitten in front of the chest (forearm forward, elbow by the waist), the LEFT mitten on the
 *  laptop-bag strap at his left shoulder, the bag at his left hip. Arms are set from the figure's own shoulder anchors (first pass). */
export const paintNonWalking = (p: Painter, c: YCam, n: WalkLook): {a: FigAnchors | null; arms: {r: number; l: number}} => {
  const base = {at: (n.sink ? [n.at[0], n.at[1] - n.sink, n.at[2]] : n.at) as V3, ...(n.view ? {view: n.view} : {facing: n.facing}), pose: 'P01' as const, face: n.face, faceState: n.faceState, t: n.t ?? 0.4, pitchCue: n.pitchCue, fig: {walk: n.walk, stride: n.stride ?? 0.9}};
  const a0 = paintFigureAt(nullPainter(p), c, n.def, base);
  if (!a0) return {a: null, arms: {r: 0, l: 0}};
  const u = camUnit(c, [n.at[0], 1.0, n.at[2]]), bone = 0.26 * (n.def.height / 1.66), side = Math.sign(a0.lShoulder[0] - a0.rShoulder[0]) || 1;
  // RIGHT: elbow down by the waist (a little out), the hand forward at chest height; the hand point is the projected world point
  const [fx, fz] = n.facing, R: [number, number] = [-fz, fx];
  // (0.2 m forward of the body axis: at 0.3 m the profile forearm measured 1.19 x bone, street-v8)
  // (viewer check look r1: 0.26 m forward with the elbow 0.05 m ahead of the shoulder, so the 1.5x cup clears the torso; bone ratio measured below)
  const hw: V3 = [n.at[0] + fx * 0.26 + R[0] * 0.06, 1.12, n.at[2] + fz * 0.26 + R[1] * 0.06], hp = camPoint(c, hw);
  const rTo: Pt = hp ?? [a0.rShoulder[0], a0.rShoulder[1] + 0.22 * u];
  // (fwd: the screen side his chest faces, from the projected cup hand; in a profile the far hand sits on the strap in front of the chest)
  const fwd = Math.sign(rTo[0] - a0.rShoulder[0]) || side;
  const rVia: Pt = [a0.rShoulder[0] + fwd * 0.05 * u, a0.rShoulder[1] + 0.26 * u];
  // LEFT: hand on the strap in front of the left chest, elbow down and out
  const lVia: Pt = [a0.lShoulder[0] - fwd * 0.03 * u, a0.lShoulder[1] + 0.26 * u];
  const lTo0: Pt = [a0.lShoulder[0] + fwd * 0.07 * u, a0.lShoulder[1] + 0.15 * u];
  const reach = n.lReach && n.lReachU ? camPoint(c, n.lReach) : null, ru = n.lReachU ?? 0;
  let lTo: Pt = reach ? [lTo0[0] + (reach[0] - lTo0[0]) * ru, lTo0[1] + (reach[1] - lTo0[1]) * ru] : lTo0;
  if (reach) {
    // clamp to two bones and put the elbow below the shoulder–hand line (bends down, toward his back side)
    const S0 = a0.lShoulder, dx = lTo[0] - S0[0], dy = lTo[1] - S0[1], d = Math.hypot(dx, dy) || 1, L = 2 * bone * u * 0.98;
    if (d > L) lTo = [S0[0] + dx / d * L, S0[1] + dy / d * L];
    const dd = Math.min(d, L), h = Math.sqrt(Math.max(0, (bone * u) ** 2 - (dd / 2) ** 2)), mx = (S0[0] + lTo[0]) / 2, my = (S0[1] + lTo[1]) / 2;
    const nx = -dy / d, ny = dx / d, sg = ny > 0 ? 1 : -1; // the normal pointing down the screen
    const rest: Pt = [lVia[0], lVia[1]], k = n.rRaise ? ru : 1; // B04-SH02: the elbow leaves its strap pose with the hand, no swing behind
    lVia[0] = rest[0] + (mx + nx * sg * h - rest[0]) * k; lVia[1] = rest[1] + (my + ny * sg * h - rest[1]) * k;
    if (n.rRaise) for (let i = 0; i < 6; i++) for (const J of [S0, lTo]) { // the blended elbow stays within one bone of both ends (AN04)
      const ex = lVia[0] - J[0], ey = lVia[1] - J[1], el = Math.hypot(ex, ey);
      if (el > bone * u) { lVia[0] = J[0] + ex / el * bone * u; lVia[1] = J[1] + ey / el * bone * u; }
    }
  }
  const up = n.rRaise ? camPoint(c, n.rRaise) : null, uu2 = n.rRaiseU ?? 0;
  if (up && uu2 > 0) {
    const S0 = a0.rShoulder, L = bone * u;
    let to: Pt = [rTo[0] + (up[0] - rTo[0]) * uu2, rTo[1] + (up[1] - rTo[1]) * uu2];
    const dx = to[0] - S0[0], dy = to[1] - S0[1], d = Math.hypot(dx, dy) || 1;
    if (d > 1.96 * L) to = [S0[0] + dx / d * 1.96 * L, S0[1] + dy / d * 1.96 * L];
    const dd = Math.min(d, 1.96 * L), h = Math.sqrt(Math.max(0, L * L - (dd / 2) ** 2)), mx = (S0[0] + to[0]) / 2, my = (S0[1] + to[1]) / 2;
    const nx = -dy / d, ny = dx / d, sg = ny > 0 ? 1 : -1; // the elbow below the shoulder-hand line
    // "elbow down, forearm vertical": the elbow straight under the hand while the upper arm still reaches it (shorter = out toward the lens)
    const under: Pt = [to[0], to[1] + L], solved: Pt = [mx + nx * sg * h, my + ny * sg * h];
    const el = Math.hypot(under[0] - S0[0], under[1] - S0[1]) <= L ? under : solved;
    rTo[0] = to[0]; rTo[1] = to[1]; rVia[0] = solved[0] + (el[0] - solved[0]) * uu2; rVia[1] = solved[1] + (el[1] - solved[1]) * uu2;
  }
  const rArm: Arm = {via: rVia, to: rTo, exact: true}, lArm: Arm = {via: lVia, to: lTo, exact: true};
  const len = (A: Pt, B: Pt) => Math.hypot(A[0] - B[0], A[1] - B[1]);
  const arms = {r: Math.max(len(a0.rShoulder, rVia), len(rVia, rTo)) / (bone * u), l: Math.max(len(a0.lShoulder, lVia), len(lVia, lTo)) / (bone * u)};
  const a = paintFigureAt(p, c, n.def, {...base, fig: {...base.fig, rArm, lArm}, held: (q, an, uu) => {
    // laptop bag at the left hip (behind the hand line), strap from the left shoulder
    const bag: Pt = [an.lShoulder[0] + side * 0.1 * uu, an.lShoulder[1] + 0.62 * uu];
    const st = an.lShoulder;
    hardFill(q, 52700, '#3a2c22', [[st[0] - 0.025 * uu, st[1]], [st[0] + 0.025 * uu, st[1]], [bag[0] + 0.02 * uu, bag[1] - 0.1 * uu], [bag[0] - 0.03 * uu, bag[1] - 0.1 * uu]]);
    hardFill(q, 52701, '#4a3a2e', rectPts(bag[0] - 0.17 * uu, bag[1] - 0.12 * uu, bag[0] + 0.17 * uu, bag[1] + 0.14 * uu));
    hardFill(q, 52702, '#6a5442', rectPts(bag[0] - 0.15 * uu, bag[1] - 0.1 * uu, bag[0] + 0.15 * uu, bag[1] - 0.04 * uu));
    // the black iced coffee in the right mitten: clear cup, dark coffee a finger below the lid, flat lid, black straw
    // viewer check look r1: 1.5x (a 22 oz street cup, 0.21 m), held at its lower half with the cup ahead of the mitten (clear of the torso)
    const ch = 0.21 * uu, rt = 0.063 * uu, rb = 0.046 * uu, h: Pt = [an.rHand[0] + fwd * rt * 0.75, an.rHand[1] - ch * 0.1], top = h[1] - ch * 0.55, bot = h[1] + ch * 0.45;
    hardFill(q, 52710, '#dfe9ee', [[h[0] - rt, top], [h[0] + rt, top], [h[0] + rb, bot], [h[0] - rb, bot]]);
    hardFill(q, 52711, '#1e130d', [[h[0] - rt * 0.92, top + ch * 0.14], [h[0] + rt * 0.92, top + ch * 0.14], [h[0] + rb * 0.9, bot - 1], [h[0] - rb * 0.9, bot - 1]]);
    hardFill(q, 52712, '#7a4520', [[h[0] - rt * 0.9, top + ch * 0.14], [h[0] + rt * 0.9, top + ch * 0.14], [h[0] + rt * 0.88, top + ch * 0.2], [h[0] - rt * 0.88, top + ch * 0.2]]);
    hardFill(q, 52713, '#eef3f5', ell(h[0], top, rt * 1.05, rt * 0.28, 12));
    hardFill(q, 52716, '#ffffff', [[h[0] - rt * 0.75, top + ch * 0.22], [h[0] - rt * 0.55, top + ch * 0.22], [h[0] - rb * 0.5, bot - ch * 0.12], [h[0] - rb * 0.68, bot - ch * 0.12]]); // plastic glint
    inkLine(q, 52714, [[h[0] + rt * 0.15, top], [h[0] + rt * 0.5, top - ch * 0.42]], {closed: false, color: '#111', weight: Math.max(3, 0.014 * uu)});
    inkLine(q, 52715, [[h[0] - rt, top], [h[0] + rt, top], [h[0] + rb, bot], [h[0] - rb, bot]], {closed: true, color: '#4a5a62', weight: 1.6});
    // EP52 legs pass (draft fault B02-SH01 local 58–66): the cup covered the whole RIGHT mitten, so with the LEFT mitten reaching below it
    // the cup read as floating above that hand; the right mitten is painted again over the cup's back edge (fingers round the cup). Not on
    // the DECAF cup (B04-SH02), where it would cover the sticker's D.
    if (!n.decaf) {
      const m = ell(an.rHand[0] + fwd * 0.006 * uu, an.rHand[1] + 0.004 * uu, 0.036 * uu, 0.031 * uu, 14);
      hardFill(q, 52717, n.def.head.skin, m);
      inkLine(q, 52718, m, {closed: true, weight: 1.2});
    }
    if (n.decaf) { // a comic-size white sticker wider than the cup, the word stroked letter by letter (the brush cannot set type)
      // EP52 F11: card and letters x 1.35, growing right and up; the left edge moved 0.03 uu right of the old one for >= 10 px from his nose
      const w = 0.365 * uu, hh = 0.128 * uu, x0 = h[0] - 0.105 * uu, cy = top + ch * 0.36 + 0.0475 * uu - hh / 2, mid = x0 + w / 2;
      const card: Pt[] = rectPts(x0, cy - hh / 2, x0 + w, cy + hh / 2);
      hardFill(q, 52720, '#f7f3ea', card);
      inkLine(q, 52721, card, {closed: true, color: '#3a2c22', weight: 1.9});
      const G: Record<string, Pt[][]> = {D: [[[0, 0], [0, 1], [0.6, 1], [1, 0.7], [1, 0.3], [0.6, 0], [0, 0]]], E: [[[1, 0], [0, 0], [0, 1], [1, 1]], [[0, 0.5], [0.8, 0.5]]],
        C: [[[1, 0.15], [0.7, 0], [0.2, 0.1], [0, 0.5], [0.2, 0.9], [0.7, 1], [1, 0.85]]], A: [[[0, 1], [0.5, 0], [1, 1]], [[0.2, 0.65], [0.8, 0.65]]], F: [[[1, 0], [0, 0], [0, 1]], [[0, 0.5], [0.8, 0.5]]]};
      const lw = w * 0.13, gap = w * 0.055, lh = hh * 0.66, left = mid - (5 * lw + 4 * gap) / 2;
      [...'DECAF'].forEach((ch2, i) => G[ch2].forEach((line, j) => inkLine(q, 52730 + i * 4 + j, line.map(([a, b]) => [left + i * (lw + gap) + a * lw, cy - lh / 2 + b * lh] as Pt), {closed: false, color: '#22140c', weight: Math.max(2.7, 0.0162 * uu), curve: 0})));
    }
  }});
  return {a, arms};
};

// ------------------------------------------------------------------------------------------------ rear door (W5.2 B02-SH01, Boss)

/** The taxi's kerb-side rear door in Oₛ at the kerb stop: front hinge x, rear edge x (EP52 R3: the kit sedan's rear-door seams at
 *  TAXI_AT.kerb, R x -0.42 / -1.30), the side plane z, sill / belt / window-top heights. Opens with the rear edge swinging out toward -z.
 *  `arch`: the rear wheel arch (centre x = rear edge, y, radius) cut out of the door's lower rear corner, as on the kit body. */
export const TAXI_DOOR = {hinge: -23.0, rear: -23.99, arch: {y: 0.35, r: 0.4}, z: -1.96, y0: 0.38, y1: 1.0, y2: 1.42, inner: '#55585e', innerShade: '#3e4146', glass: '#9fb3b8', dark: '#1b1d21'};
const doorPt = (deg: number, a: number, y: number): V3 => {
  const L = TAXI_DOOR.hinge - TAXI_DOOR.rear, th = deg * DEG;
  return [TAXI_DOOR.hinge - a * L * Math.cos(th), y, TAXI_DOOR.z - a * L * Math.sin(th)];
};
/** EP52 R3: a point on the door at angle `deg`, `a` 0 hinge … 1 rear edge, height y, `out` m off its outer face (+) or inner face (-). */
export const taxiDoorPoint = (deg: number, a: number, y: number, out = 0): V3 => {
  const q = doorPt(deg, a, y), th = deg * DEG;
  return [q[0] + out * Math.sin(th), q[1], q[2] - out * Math.cos(th)]; // outer normal (sin th, 0, -cos th): -z when shut
};
/** The door outline below the belt with the wheel-arch notch: hinge sill → arch start → arc → rear edge at the arch top. */
const doorLower = (deg: number): V3[] => {
  const D = TAXI_DOOR, L = D.hinge - D.rear, aA = 1 - D.arch.r / L;
  const arc = Array.from({length: 7}, (_, i) => { const t = Math.PI - (i / 6) * (Math.PI / 2); return doorPt(deg, 1 + (D.arch.r * Math.cos(t)) / L, Math.max(D.y0, D.arch.y + D.arch.r * Math.sin(t))); });
  return [doorPt(deg, 0, D.y0), doorPt(deg, aA, D.y0), ...arc.slice(1)];
};
/** EP52 R3: the open door's bottom edge on screen (hinge → rear point at the sill height), for the stepping-in clip: below it, his legs are
 *  behind the door or already inside the car. */
export const doorBottomLine = (c: YCam, deg: number): [Pt, Pt] | null => {
  const a = camPoint(c, doorPt(deg, 0, TAXI_DOOR.y0)), b = camPoint(c, doorPt(deg, 1, TAXI_DOOR.y0));
  return a && b ? [a, b] : null;
};
/** Screen quad of the door opening (sill to window top), for the dark interior and the duck-in clip. */
// EP52 R3: with the wheel-arch notch (the duck-in clip showed his bag over the tyre); the last two points are the window top, rear then hinge
export const doorOpening = (c: YCam): Pt[] => camPoly(c, [...doorLower(0), doorPt(0, 1, TAXI_DOOR.y2), doorPt(0, 0, TAXI_DOOR.y2)]);
/** The opening's interior: the dark cab. */
export const paintDoorOpening = (p: Painter, c: YCam, s: number) => {
  fill(p, c, s, TAXI_DOOR.dark, [...doorLower(0), doorPt(0, 1, TAXI_DOOR.y2), doorPt(0, 0, TAXI_DOOR.y2)]);
};
/** The open door, inner face toward the lens (`deg` 0 = shut: nothing painted, the kit car's own door shows). EP52 F02: a 0.07 m rim in
 *  the car's colours (body green below the window line, roof yellow round the window), grey trim inside, 3 px ink. */
export const paintTaxiDoor = (p: Painter, c: YCam, deg: number, s: number) => {
  if (deg <= 0.5) return;
  const D = TAXI_DOOR, A = 0.07 / (D.hinge - D.rear), R = 0.07;
  const quad = (q: V3[], col: string, seed: number, weight = 0) => {
    fill(p, c, seed, col, q);
    const g = camPoly(c, q); if (weight && g.length >= 3) inkLine(p, seed + 1, g, {closed: true, color: TAXI.ink, weight, curve: 0});
  };
  const P = (a: number, y: number) => doorPt(deg, a, y);
  quad([...doorLower(deg), P(1, D.y1), P(0, D.y1)], TAXI.green, s);
  const aA = 1 - D.arch.r / (D.hinge - D.rear); // the trim panel steps over the wheel-arch notch (EP52 R3)
  quad([P(A, D.y0 + R), P(aA - A, D.y0 + R), P(1 - A, D.arch.y + D.arch.r + R), P(1 - A, D.y1 - R), P(A, D.y1 - R)], '#6b6f76', s + 2, 1.4);
  quad([P(0.1, D.y1 - 0.2), P(0.9, D.y1 - 0.2), P(0.9, D.y1 - 0.12), P(0.1, D.y1 - 0.12)], '#585c62', s + 4);
  quad([P(0, D.y1), P(1, D.y1), P(0.94, D.y2), P(0.02, D.y2)], TAXI.yellow, s + 6);
  quad([P(A, D.y1 + 0.02), P(1 - A, D.y1 + 0.02), P(0.94 - A, D.y2 - R), P(0.02 + A, D.y2 - R)], D.glass, s + 8, 1.4);
  const g = camPoly(c, [...doorLower(deg), P(1, D.y1), P(0.94, D.y2), P(0.02, D.y2), P(0, D.y1)]);
  if (g.length >= 3) inkLine(p, s + 10, g, {closed: true, color: TAXI.ink, weight: 3, curve: 0});
};
