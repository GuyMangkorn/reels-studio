import type {Brush} from '../BrushCanvas';
import {type Arm, type CastDef, type FigAnchors, PLAIN_ARM} from '../kit/cast';
import {seatedGround} from '../kit/car-seat';
import {clipConvex} from '../kit/clip-circle';
import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt} from '../kit/figure-at';
import {elbowIK, forwardFor, LANDMARKS, norm3, specHand, toneFromSkin} from '../kit/hand-place';
import type {HandMacro} from '../kit/hands';
import {hash} from '../kit/hash';
import type {FaceState} from '../kit/head';
import {openEyesT} from '../kit/mid-hands';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {NON_SHIRT} from './cast52';
import {paintCountdown} from './countdown';

// SET-TAXI, the back seat of the green-and-yellow Bangkok taxi (Film W3.1 look pass LF-TAXI, 28 Nov 2026; EDU-EP52-BRIEF-R2 set plan).
// Space Oₜ, metres: origin on the road under the car's centreline at Non's hip line, +x toward the car's front, +y up, +z toward the
// driver's side (road side); Non sits rear left (kerb side, -z). The cab is built at 1.12x a compact RHD sedan (VD52-01). The street beyond
// the glass is painted from Oₛ through the same camera (taxi at the stop line: Oₜ = Oₛ + (2.95, 0, 0)), wash-flat with haze (cost rule).
// Paint order: cab trim base, the street clipped to each glass quad, sheen, cab surfaces far to near, Non. The 3D cup and five-finger hands
// go on top in `cup52.tsx` through the same camera (SP52-3).

const DEG = Math.PI / 180;
export const CAB = {
  trim: '#6a645d', trimDark: '#4a4642', seat: '#8a8279', seatShade: '#5f5a54', seatLit: '#a0978b', lining: '#d8cfbf', liningShade: '#bdb3a2',
  door: '#7a736a', doorShade: '#58534d', floor: '#3c3936', shelf: '#3e3a36', bag: '#4a3a2e', bagLit: '#6a5442', chrome: '#c9ccd0',
};
export const STREET = {
  skyTop: '#cfe0e6', skyLow: '#f3ead2', fronts: ['#e8d6b0', '#d9b98a', '#eadcc0', '#cfae80'], shade: '#9a8a78', glass: '#7f8c8f',
  shutter: '#bdb5a8', asphalt: '#5c5c60', lane: '#e8e4d8', path: '#c9c0b0', kerb: '#d8d2c6', leaf: '#6f9a4e', leafDark: '#4f7a3a', haze: '#f7f0de',
};

/** CAM-FRONT (B01-SH01 and the cab close shots): orbit about `pivot`, yaw in degrees (kit convention), eye height, pitch in degrees. */
/** CAM-FRONT-WU, the waist-up cab lens (LF-TAXI and every cab shot on this lens from film-brief R3; user, 28 Nov 2026): the T3 orbit
 * (yaw -68, r 0.72, eye 1.12, pitch -6) zoomed 1.6x about its principal point (f 900 -> 1440, hy 640 -> 1014): Non's head top ≈ y 70, shirt
 * hem ≈ y 1830, thighs and knees below the frame. */
export const CAM_FRONT_WU = {yaw: -68, r: 0.72, f: 1440, hy: 1014};

export const camFront = (o: {yaw?: number; r?: number; eye?: number; pitch?: number; f?: number; hy?: number; pivot?: V3} = {}): YCam => {
  const [px, , pz] = o.pivot ?? [0.05, 1.0, -0.36], yaw = (o.yaw ?? -78) * DEG, r = o.r ?? 0.85;
  return {x: px - r * Math.sin(yaw), y: o.eye ?? 1.12, z: pz + r * Math.cos(yaw), yaw, pitch: (o.pitch ?? -6) * DEG, f: o.f ?? 900, hy: o.hy ?? 640, near: 0.08};
};

/** `camFront` fields. */
export type CamFrontOpts = NonNullable<Parameters<typeof camFront>[0]>;
/** A cab lens: start fields and the fields that change by the end of the shot (S3; BOARD-R4 front lens table). */
export type CabLens = {start: CamFrontOpts; end: Partial<CamFrontOpts>};
const ease = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** The lens at shot progress `t` (local / last local frame, 0..1), eased in-out as the board's retention camera; t outside 0..1 holds. */
export const lensAt = (lens: CabLens, t: number): YCam => {
  const u = ease(t), a = {pivot: [0.05, 1.0, -0.36] as V3, yaw: -78, r: 0.85, eye: 1.12, pitch: -6, f: 900, hy: 640, ...lens.start}, b = {...a, ...lens.end};
  const n = (k: 'yaw' | 'r' | 'eye' | 'pitch' | 'f' | 'hy') => a[k] + (b[k] - a[k]) * u;
  return camFront({pivot: mixV(a.pivot, b.pivot, u), yaw: n('yaw'), r: n('r'), eye: n('eye'), pitch: n('pitch'), f: n('f'), hy: n('hy')});
};
const WU = {pivot: [0.05, 1.0, -0.36] as V3, yaw: -68, r: 0.72, eye: 1.12, pitch: -6, f: 1440, hy: 1014};
/** CAM-FRONT-WU push (B01-SH01, B02-SH01a, B03-SH03b, B04-SH04): `short` r 0.69 / hy 1053, `long` r 0.67 / hy 1080; hy rises as the lens
 *  dollies in so the head-top row holds and the push crops from the bottom. */
export const CAM_FRONT_WU_PUSH = {short: {start: WU, end: {r: 0.69, hy: 1053}}, long: {start: WU, end: {r: 0.67, hy: 1080}}} satisfies Record<string, CabLens>;
export const camFrontWu = (t: number, push: 'short' | 'long' | 'none' = 'none'): YCam => (push === 'none' ? camFront(WU) : lensAt(CAM_FRONT_WU_PUSH[push], t));
/** CAM-FRONT-LEAN (B02-SH03, B05-SH01a): between the front seats at console height (seat backs and console not drawn: physical cheat). */
// hy +150 on the lean and close lenses (W5.2 S3, measured frames win): the board's head rows were projected from head anchors + 0.04 m, but
// the kit card's head stands higher on these up-pitched lenses (measured on LS-LEAN-START with hy 935: head top y 68 against the table's
// 265; the 3D cup and hands matched the table). At hy 935 the straw tip also sat in the caption band (y 1317 / 1326).
export const CAM_FRONT_LEAN: CabLens = {start: {pivot: [0.08, 1.1, -0.34], yaw: -72, r: 1.0, eye: 1.04, pitch: 4, f: 1800, hy: 1085}, end: {pivot: [0.34, 1.1, -0.26], yaw: -74, r: 0.86}};
/** CAM-FRONT-CLOSE (B02-SH05): NON-LEAN close, hair cropped at the top by design. */
export const CAM_FRONT_CLOSE: CabLens = {start: {pivot: [0.36, 1.2, -0.26], yaw: -75, r: 0.82, eye: 1.1, pitch: 0, f: 1800, hy: 1050}, end: {yaw: -76, r: 0.76, hy: 1010}};
/** CAM-CUP (B01-SH02): the cup insert on the lower front-lens grip. */
export const CAM_CUP: CabLens = {start: {pivot: [0.21, 0.82, -0.26], yaw: -62, r: 0.4, eye: 0.84, pitch: -2, f: 1400, hy: 580}, end: {yaw: -58, r: 0.35}};

// ------------------------------------------------------------------ side lens set, waist-up (W5.2 S6; BOARD-R5 "Side lens set")
// R4's CAM-SIDE (f 1000) and CAM-SIDE-LEAN (f 950, the box beside his head) are retired with the seated profile legs (D52-R5-01).

/** A side lens key: the orbit fields that change; the camera point is fixed (`PanLens.cam`). */
export type PanKey = {yaw: number; r: number; pitch: number; f: number; hy: number};
/** Pan about a fixed camera (SB06): `keys` at local frames, eased between neighbours (in-out, or ease-in where `ease: 'in'`); each frame's
 *  pivot is recomputed from yaw about the camera, pivot = cam + r (sin yaw, -cos yaw) in x/z, so the camera point never moves. */
export type PanLens = {cam: V3; keys: {at: number; k: PanKey; ease?: 'in'}[]};
const easeIn = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * u; };
export const panLensAt = (lens: PanLens, local: number): YCam => {
  const ks = lens.keys;
  let a = ks[0], b = ks[0];
  for (let i = 0; i < ks.length; i++) { if (local >= ks[i].at) { a = ks[i]; b = ks[Math.min(i + 1, ks.length - 1)]; } }
  const span = b.at - a.at, t = span > 0 ? (local - a.at) / span : 0, u = b.ease === 'in' ? easeIn(t) : ease(t);
  const n = (key: keyof PanKey) => a.k[key] + (b.k[key] - a.k[key]) * u;
  const yaw = n('yaw'), r = n('r'), [cx, cy, cz] = lens.cam;
  return camFront({pivot: [cx + r * Math.sin(yaw * DEG), 1.2, cz - r * Math.cos(yaw * DEG)], yaw, r, eye: cy, pitch: n('pitch'), f: n('f'), hy: n('hy')});
};
const SIDE_WU: PanKey = {yaw: 0, r: 0.95, pitch: 4, f: 2050, hy: 1543};
export const BOX_KEY: PanKey = {yaw: 3.5, r: 0.95, pitch: 8, f: 2300, hy: 950};
/** The BOX insert (R6, D52-R6-02; B02-SH04 local 0–26, B05-SH02 local 0–19): `BOX_KEY` held from Oₜ (-0.30, 0.85, 0.55); = CK-WINDOW-PLATE-9. */
export const camBox = (): YCam => panLensAt({cam: [-0.3, 0.85, 0.55], keys: [{at: 0, k: BOX_KEY}]}, 0);
const NON_KEY: PanKey = {yaw: 29.5, r: 0.95, pitch: 4, f: 2300, hy: 1530};
/** CAM-SIDE-WU from the empty rear-right seat, low (eye 0.85), Non waist-up in profile facing screen right, per shot as the board's
 *  Camera lines: B02-SH02 slow zoom f 2050 -> 2150; B03-SH01 a 5.8 deg pan about the camera onto the stomach hand (local 0-12, while the
 *  hand climbs), then the fast zoom f 2050 -> 6000 (local 12-44, ease-in) into the dissolve; B04-SH03 the pivot x -0.10 variant, held to
 *  local 104, then f 2050 -> 2250. CAM-SIDE-LEAN-WU (B02-SH04, B05-SH02): the BOX key on his window, the pan to the NON key, B05-SH02's
 *  slow zoom f 2300 -> 2450 on the hold. */
export const SIDE_LENS = {
  'B02-SH02': {cam: [-0.15, 0.85, 0.59], keys: [{at: 0, k: SIDE_WU}, {at: 88, k: {...SIDE_WU, f: 2150}}]},
  'B03-SH01': {cam: [-0.15, 0.85, 0.59], keys: [{at: 0, k: SIDE_WU}, {at: 12, k: {...SIDE_WU, yaw: 5.8}}, {at: 44, k: {...SIDE_WU, yaw: 5.8, f: 6000}, ease: 'in'}]},
  'B04-SH03': {cam: [-0.1, 0.85, 0.59], keys: [{at: 0, k: SIDE_WU}, {at: 104, k: SIDE_WU}, {at: 170, k: {...SIDE_WU, f: 2250}}]},
  'B02-SH04': {cam: [-0.3, 0.85, 0.55], keys: [{at: 0, k: BOX_KEY}, {at: 22, k: BOX_KEY}, {at: 34, k: NON_KEY}]},
  'B05-SH02': {cam: [-0.3, 0.85, 0.55], keys: [{at: 0, k: BOX_KEY}, {at: 18, k: BOX_KEY}, {at: 30, k: NON_KEY}, {at: 40, k: NON_KEY}, {at: 92, k: {...NON_KEY, f: 2450}}]},
} satisfies Record<string, PanLens>;
export type SideShot = keyof typeof SIDE_LENS;
export const camSide = (shot: SideShot, local: number): YCam => panLensAt(SIDE_LENS[shot] as PanLens, local);

/** A painter whose marks stay inside a convex screen polygon (the glass), as the kit's `clipPainter` does for a circle. */
export const clipPoly = (p: Painter, poly: Pt[]): Painter => {
  const raw = p.brush as unknown as Record<string | symbol, unknown>;
  const n = poly.length, sgn = Math.sign((poly[1][0] - poly[0][0]) * (poly[2][1] - poly[0][1]) - (poly[1][1] - poly[0][1]) * (poly[2][0] - poly[0][0])) || 1;
  const inside = (q: Pt) => poly.every((a, i) => { const b = poly[(i + 1) % n]; return sgn * ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) >= 0; });
  const brush = new Proxy(raw, {get: (t, k) => {
    const v = Reflect.get(t, k, t);
    if (typeof v !== 'function') return v;
    if (k === 'polygon') return (pts: Pt[]) => { const q = clipConvex(pts, poly); if (q.length >= 3) v.call(t, q); };
    if (k === 'spline') return (pts: Pt[], curv?: number) => {
      let run: Pt[] = [];
      const flush = () => { if (run.length >= 2) v.call(t, run, curv); run = []; };
      for (const q of pts) { if (inside(q)) run.push(q); else flush(); }
      flush();
    };
    return v.bind(t);
  }}) as unknown as Brush;
  return {...p, brush, layer: (a, base) => clipPoly(p.layer(a, base), poly),
    wash: (col, op, pts, bleed, tex) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.wash(col, op, k, bleed, tex); },
    flat: (col, pts) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.flat(col, k); }};
};

const fill = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, seed, col, q); return q; };
const wash = (p: Painter, c: YCam, seed: number, col: string, op: number, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, seed, col, op, q, 0.3, 0.5); };
const line = (p: Painter, c: YCam, seed: number, a: V3, b: V3, color = '#3a3632', weight = 2) => {
  const q = camPoly(c, [a, b, b]);
  if (q.length >= 2) inkLine(p, seed, [q[0], q[1]], {closed: false, color, weight});
};

/** The street seen through the glass (Oₜ, taxi at the stop line): sky, the kerb-side shophouse fronts, footpath, road, the far side, haze. */
export const paintStreetBeyond = (p: Painter, c: YCam, seed: number) => {
  hardFill(p, seed, STREET.skyLow, rectPts(-40, -40, 1120, 1960));
  washAt(p, seed + 1, STREET.skyTop, 200, rectPts(-40, -40, 1120, 420), 0.3, 0.35);
  const S = (x: number) => x + 2.95;
  // road, lane paint, kerb and footpath
  fill(p, c, seed + 2, STREET.asphalt, [[S(-80), 0, -1.8], [S(20), 0, -1.8], [S(20), 0, 12], [S(-80), 0, 12]]);
  for (let i = 0; i < 14; i++) fill(p, c, seed + 3 + i, STREET.lane, [[S(-60 + i * 5), 0.002, 1.35], [S(-57.5 + i * 5), 0.002, 1.35], [S(-57.5 + i * 5), 0.002, 1.47], [S(-60 + i * 5), 0.002, 1.47]]);
  fill(p, c, seed + 20, STREET.kerb, [[S(-80), 0, -1.8], [S(20), 0, -1.8], [S(20), 0.15, -1.8], [S(-80), 0.15, -1.8]]);
  fill(p, c, seed + 21, STREET.path, [[S(-80), 0.15, -1.8], [S(20), 0.15, -1.8], [S(20), 0.15, -4.6], [S(-80), 0.15, -4.6]]);
  // far-side footpath and fronts (seen through the rear glass)
  fill(p, c, seed + 22, STREET.path, [[S(-80), 0.15, 7.4], [S(20), 0.15, 7.4], [S(20), 0.15, 10], [S(-80), 0.15, 10]]);
  for (const side of [-1, 1] as const) {
    const zf = side < 0 ? -4.6 : 10;
    for (let i = 0; i < 16; i++) {
      const x0 = S(-60 + i * 4.5), x1 = x0 + 4.5, k = seed + 100 + (side + 1) * 400 + i * 24, h = 9.6 + 1.4 * hash(k);
      const col = STREET.fronts[(i + (side > 0 ? 2 : 0)) % 4];
      fill(p, c, k, col, [[x0, 0, zf], [x1, 0, zf], [x1, h, zf], [x0, h, zf]]);
      // ground-floor front: glass or a half-raised shutter, an icon board, two rows of upper windows
      const shop = hash(k + 1) > 0.45;
      fill(p, c, k + 1, shop ? STREET.glass : STREET.shutter, [[x0 + 0.3, 0.15, zf], [x1 - 0.3, 0.15, zf], [x1 - 0.3, 3.0, zf], [x0 + 0.3, 3.0, zf]]);
      if (!shop) for (let j = 0; j < 5; j++) line(p, c, k + 2 + j, [x0 + 0.3, 0.7 + j * 0.5, zf], [x1 - 0.3, 0.7 + j * 0.5, zf], '#9a9284', 1.2);
      else wash(p, c, k + 8, '#dfe9ee', 70, [[x0 + 0.6, 1.4, zf], [x0 + 1.6, 2.9, zf], [x0 + 2.2, 2.9, zf], [x0 + 1.2, 1.4, zf]]);
      fill(p, c, k + 9, hash(k + 3) > 0.5 ? '#c8553d' : '#2f6f7a', [[x0 + 0.6, 3.15, zf], [x1 - 0.6, 3.15, zf], [x1 - 0.6, 3.75, zf], [x0 + 0.6, 3.75, zf]]);
      const icon = camPoint(c, [x0 + 2.25, 3.45, zf]);
      if (icon) hardFill(p, k + 10, '#f4efe2', ell(icon[0], icon[1], Math.max(1.5, camUnit(c, [x0 + 2.25, 3.45, zf]) * 0.2), Math.max(1.5, camUnit(c, [x0 + 2.25, 3.45, zf]) * 0.2), 10));
      for (const y of [4.3, 7.3]) for (const wx of [0.7, 2.6]) fill(p, c, k + 11 + y + wx, STREET.shade, [[x0 + wx, y, zf], [x0 + wx + 1.2, y, zf], [x0 + wx + 1.2, y + 1.4, zf], [x0 + wx, y + 1.4, zf]]);
      fill(p, c, k + 16, '#8c7d6c', [[x0, 3.9, zf], [x1, 3.9, zf], [x1, 4.05, zf], [x0, 4.05, zf]]);
      // potted plants on the kerb-side footpath
      if (side < 0) {
        const pot = camPoint(c, [x0 + 0.5, 0.45, -4.3]);
        if (pot) { const u = camUnit(c, [x0 + 0.5, 0.45, -4.3]); hardFill(p, k + 17, STREET.leafDark, ell(pot[0], pot[1], u * 0.35, u * 0.4, 12)); hardFill(p, k + 18, STREET.leaf, ell(pot[0] - u * 0.06, pot[1] - u * 0.1, u * 0.25, u * 0.26, 12)); }
      }
    }
  }
  // street trees on the kerb-side footpath and a parked motorbike
  for (let i = 0; i < 6; i++) {
    const x = S(-40 + i * 9), z = -2.3, base = camPoint(c, [x, 0.15, z]), top = camPoint(c, [x, 3.4, z]);
    if (!base || !top) continue;
    const u = camUnit(c, [x, 2.5, z]);
    hardFill(p, seed + 900 + i * 4, '#6b5a48', [[base[0] - u * 0.08, base[1]], [base[0] + u * 0.08, base[1]], [top[0] + u * 0.05, top[1]], [top[0] - u * 0.05, top[1]]]);
    hardFill(p, seed + 901 + i * 4, STREET.leafDark, ell(top[0], top[1] - u * 0.6, u * 1.5, u * 1.1, 18));
    hardFill(p, seed + 902 + i * 4, STREET.leaf, ell(top[0] - u * 0.3, top[1] - u * 0.9, u * 1.0, u * 0.7, 16));
  }
  const mb = camPoint(c, [S(-6.2), 0.6, -3.1]);
  if (mb) {
    const u = camUnit(c, [S(-6.2), 0.6, -3.1]);
    hardFill(p, seed + 950, '#2b2b30', ell(mb[0] - u * 0.6, mb[1] + u * 0.3, u * 0.3, u * 0.3, 12));
    hardFill(p, seed + 951, '#2b2b30', ell(mb[0] + u * 0.6, mb[1] + u * 0.3, u * 0.3, u * 0.3, 12));
    hardFill(p, seed + 952, '#b2423a', [[mb[0] - u * 0.7, mb[1]], [mb[0] + u * 0.7, mb[1] - u * 0.1], [mb[0] + u * 0.4, mb[1] - u * 0.5], [mb[0] - u * 0.4, mb[1] - u * 0.4]]);
  }
  // morning haze: the street sits one value step above the cab
  washAt(p, seed + 990, STREET.haze, 95, rectPts(-40, -40, 1120, 1960), 0.2, 0.3);
};

export type CabLook = {seed?: number; /** darken the cab surfaces (0..1) for a lower-key variant */ dim?: number;
  /** SP52-2 (W5.2 S5): the SP-1 countdown box inside the kerb-side glass: null = blank (lamp lit), a number = the digits; absent = no box. */
  countdown?: number | null;
  /** W5.2 B02-SH01a (Boss): the street in the glass slid this many metres toward -x (the taxi pulling away); 0 = at the stop line. */
  slide?: number;
  /** W5.2 B02-SH01a: false = the laptop bag is not on the seat yet (still on his shoulder); default true. */
  bag?: boolean;
  /** W5.2: false = the countdown lamp disc unlit (BOX insert). */
  lamp?: boolean};

/** Glass quads in Oₜ: the kerb-side rear door glass behind Non and the rear windscreen. */
export const CAB_GLASS: {side: V3[]; rear: V3[]} = {
  side: [[-0.4, 1.02, -0.74], [0.55, 1.02, -0.74], [0.55, 1.46, -0.74], [-0.36, 1.48, -0.74]],
  rear: [[-0.62, 1.2, -0.6], [-0.62, 1.2, 0.6], [-0.95, 1.55, 0.54], [-0.95, 1.55, -0.54]],
};

/** The cab behind Non, far to near: trim base, street in the glass, roof lining, door, parcel shelf, rear seat, headrests, cushion, bag. */
export const paintCabBack = (p: Painter, c: YCam, o: CabLook = {}) => {
  const s = o.seed ?? 52100, dim = o.dim ?? 0;
  // `dim` lowers every cab surface toward a warm dark (the glass keeps its value, so the window carries the light)
  const mix = (hex: string, u: number) => { const q = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = q(hex), B = q('#2a2622');
    return `#${A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('')}`; };
  const C = Object.fromEntries(Object.entries(CAB).map(([k, v]) => [k, mix(v, dim * 0.55)])) as typeof CAB;
  hardFill(p, s, C.trim, rectPts(-40, -40, 1120, 1960));
  for (const [k, quad] of [CAB_GLASS.side, CAB_GLASS.rear].entries()) {
    const poly = camPoly(c, quad);
    if (poly.length < 3) continue;
    const cp = clipPoly(p, poly);
    paintStreetBeyond(cp, o.slide ? {...c, x: c.x + o.slide} : c, s + 1000 + k * 2000);
    // the box after the street, before the sheen: painted from Oₛ through the same camera (Oₛ = Oₜ − (2.95, 0, 0)), so it stays the
    // brightest red behind the glass (CK-WINDOW-180)
    if (k === 0 && o.countdown !== undefined) paintCountdown(cp, {...c, x: c.x - 2.95}, {value: o.countdown, seed: s + 6000, lamp: o.lamp});
    washAt(cp, s + 5000 + k, '#ffffff', 20, poly, 0.1, 0.2); // glass sheen about 8 %
  }
  // roof lining and the strip above the side glass
  fill(p, c, s + 10, C.lining, [[-1.1, 1.6, -0.76], [1.2, 1.62, -0.76], [1.2, 1.62, 0.76], [-1.1, 1.6, 0.76]]);
  fill(p, c, s + 11, C.liningShade, [[-0.5, 1.48, -0.74], [0.62, 1.47, -0.74], [0.62, 1.62, -0.74], [-0.5, 1.6, -0.74]]);
  // C pillar (kerb side) from the side glass to the rear glass, B pillar
  fill(p, c, s + 12, C.liningShade, [[-0.4, 1.02, -0.745], [-0.36, 1.5, -0.745], [-0.95, 1.58, -0.6], [-0.62, 1.2, -0.62]]);
  fill(p, c, s + 13, C.trimDark, [[0.55, 1.0, -0.745], [0.63, 1.0, -0.745], [0.63, 1.5, -0.745], [0.55, 1.48, -0.745]]);
  // door panel under the beltline, beltline trim, armrest and the handle
  fill(p, c, s + 14, C.door, [[-0.42, 0.32, -0.74], [0.9, 0.32, -0.74], [0.9, 1.02, -0.74], [-0.42, 1.02, -0.74]]);
  fill(p, c, s + 15, C.trimDark, [[-0.42, 0.99, -0.735], [0.9, 0.99, -0.735], [0.9, 1.04, -0.735], [-0.42, 1.04, -0.735]]);
  fill(p, c, s + 16, C.doorShade, [[-0.1, 0.76, -0.73], [0.8, 0.76, -0.73], [0.8, 0.83, -0.69], [-0.1, 0.83, -0.69]]);
  fill(p, c, s + 17, C.chrome, [[0.32, 0.9, -0.735], [0.46, 0.9, -0.735], [0.46, 0.93, -0.735], [0.32, 0.93, -0.735]]);
  // parcel shelf, floor
  fill(p, c, s + 18, C.shelf, [[-0.44, 1.2, -0.72], [-0.44, 1.2, 0.72], [-0.64, 1.2, 0.72], [-0.64, 1.2, -0.72]]);
  fill(p, c, s + 19, mix('#4a4641', dim * 0.55), [[-0.3, 0.32, -0.74], [1.2, 0.32, -0.74], [1.2, 0.32, 0.74], [-0.3, 0.32, 0.74]]);
  // rear seat back: three panels with seams, a lit top roll, shade toward the door
  fill(p, c, s + 20, C.seat, [[-0.3, 0.58, -0.72], [-0.3, 0.58, 0.72], [-0.44, 1.2, 0.72], [-0.44, 1.2, -0.72]]);
  wash(p, c, s + 21, C.seatShade, 120, [[-0.3, 0.58, -0.72], [-0.3, 0.58, -0.5], [-0.44, 1.2, -0.5], [-0.44, 1.2, -0.72]]);
  fill(p, c, s + 22, C.seatLit, [[-0.43, 1.16, -0.72], [-0.43, 1.16, 0.72], [-0.45, 1.22, 0.72], [-0.45, 1.22, -0.72]]);
  for (const [i, z] of [-0.25, 0.25].entries()) line(p, c, s + 23 + i, [-0.3, 0.6, z], [-0.43, 1.16, z], C.seatShade, 2.2);
  for (const [i, z] of [-0.4, 0.4].entries()) {
    line(p, c, s + 26 + i * 3, [-0.45, 1.2, z - 0.07], [-0.45, 1.27, z - 0.07], C.chrome, 2.5);
    line(p, c, s + 27 + i * 3, [-0.45, 1.2, z + 0.07], [-0.45, 1.27, z + 0.07], C.chrome, 2.5);
    fill(p, c, s + 28 + i * 3, C.seat, [[-0.44, 1.25, z - 0.13], [-0.44, 1.25, z + 0.13], [-0.47, 1.4, z + 0.12], [-0.47, 1.4, z - 0.12]]);
  }
  // cushion top and front face
  fill(p, c, s + 40, C.seatLit, [[-0.3, 0.58, -0.72], [0.22, 0.58, -0.72], [0.22, 0.58, 0.72], [-0.3, 0.58, 0.72]]);
  fill(p, c, s + 41, C.seatShade, [[0.22, 0.58, -0.72], [0.22, 0.58, 0.72], [0.24, 0.36, 0.72], [0.24, 0.36, -0.72]]);
  // laptop bag on the seat beside him (screen left), leaning on the seat back
  if (o.bag !== false) fill(p, c, s + 42, C.bag, [[-0.22, 0.6, -0.02], [-0.22, 0.6, 0.36], [-0.32, 0.92, 0.36], [-0.32, 0.92, -0.02]]);
  if (o.bag !== false) fill(p, c, s + 43, C.bagLit, [[-0.24, 0.66, 0.02], [-0.24, 0.66, 0.32], [-0.27, 0.76, 0.32], [-0.27, 0.76, 0.02]]);
  // roof grab handle over the kerb-side door, warm daylight from the road side and ahead on the cushion and seat
  line(p, c, s + 44, [0.02, 1.58, -0.73], [0.04, 1.52, -0.7], C.trimDark, 4);
  line(p, c, s + 45, [0.04, 1.52, -0.7], [0.22, 1.52, -0.7], C.trimDark, 4);
  line(p, c, s + 46, [0.22, 1.52, -0.7], [0.24, 1.58, -0.73], C.trimDark, 4);
  wash(p, c, s + 47, '#fff1d6', 70, [[-0.3, 0.585, -0.2], [0.22, 0.585, -0.2], [0.22, 0.585, 0.72], [-0.3, 0.585, 0.72]]);
  wash(p, c, s + 48, '#2a2622', 60, [[-1.1, 1.6, -0.76], [-0.5, 1.6, -0.76], [-0.5, 1.6, 0.76], [-1.1, 1.6, 0.76]]);
  // rubber seal round the side glass, the rear seat belt hanging from the C pillar to the buckle beside his hip
  const g = camPoly(c, CAB_GLASS.side);
  if (g.length >= 3) inkLine(p, s + 49, g, {closed: true, color: '#1f1d1b', weight: 3.5});
  fill(p, c, s + 50, '#3a3a3e', [[-0.38, 1.46, -0.69], [-0.33, 1.46, -0.69], [-0.27, 0.62, -0.62], [-0.32, 0.62, -0.62]]);
  fill(p, c, s + 51, C.chrome, [[-0.39, 1.4, -0.695], [-0.32, 1.4, -0.695], [-0.32, 1.46, -0.695], [-0.39, 1.46, -0.695]]);
};

// ------------------------------------------------------------------------------------------------ NON seated (NON-SIT), SP52-3 hands

/** Non's seated anchors in Oₜ (brief NON-SIT). His right is +z. */
/** S2 (BOARD-R4): the front-lens cup grip (0.21, 0.80, -0.26), the belly hand (0.13, 0.78, -0.45) and the right elbow pole (0.25, -1, 0.08)
 * are the defaults (were the T1 grip (0.27, 0.95, -0.25) and belly (0.13, 0.76, -0.41); LF-TAXI-T1..T3 thumbnails now draw these too). */
export const NON_SIT = {hip: [0, 0.54, -0.36] as V3, cupGrip: [0.21, 0.80, -0.26] as V3, belly: [0.13, 0.78, -0.45] as V3, rPole: [0.25, -1, 0.08] as V3};
/** NON-LEAN (BOARD-R4 Cast and continuity): hip, torso 20 deg forward and 5 deg toward the driver (+z), the cup grip and belly hand. */
export const NON_LEAN = {hip: [0.1, 0.54, -0.32] as V3, pitch: 20, roll: 5, cupGrip: [0.36, 0.8, -0.2] as V3, belly: [0.24, 0.78, -0.4] as V3,
  // elbow poles for the leaning torso: the shoulders come over the hands, so the SIT poles (down) lie along the arm and the IK flips the
  // elbow sideways out of frame (W5.2 S3 LEAN1: elbows at x 795 / 1053); here both elbows go back behind the shoulder-wrist line and a little out
  rPole: [-1, -0.4, 0.05] as V3, lPole: [-1, -0.3, -0.4] as V3};
/** NON-LEAN on the side lenses (S6, BOARD-R5 profile anchors, SB02): the NON-SIT card translated by this offset, upright, no tilt. */
export const NON_LEAN_SIDE: V3 = [0.33, -0.03, 0.1];
/** Side lenses: the profile card's shoulder joint x relative to the hip point (Oₜ, m). */
export const SIDE_SHOULDER_X = -0.15;
/** Iced-coffee cup in world metres, 0.86 of a 16 oz cup so it sits right in the kit's 1.1 hand (KIT-HAND-SIZE): h, top and base radii. */
export const CUP52 = {h: 0.14, rTop: 0.042, rBase: 0.031, gripAt: 0.45};

export type NonRig = {at: V3; hip: V3; side: boolean; lean: number; r: {hand: HandMacro; S: V3; E: V3}; l: {hand: HandMacro; S: V3; E: V3}; cup: {base: V3; axis: V3; toward: V3}; rArm: Arm; lArm: Arm};

/** A unit direction pitched up by `a` radians in its vertical plane. */
const pitchUp = ([x, y, z]: V3, a: number): V3 => {
  const h = Math.hypot(x, z) || 1, p = Math.atan2(y, h) + a;
  return [(x / h) * Math.cos(p), Math.sin(p), (z / h) * Math.cos(p)];
};
/** NON-SIT with the cup in his RIGHT hand (grip, thumb up the cup, back of the hand outward) and the LEFT palm flat on the belly. The world
 * shoulders are the four-head card's seated shoulders (car-seat: 0.4535 m over the hip, 0.1275 m out, for a 1.66 m card) scaled to 1.80 m. */
export const nonRig = (c: YCam, def: CastDef, o: {lift?: number; cupGrip?: V3; belly?: V3; rPole?: V3; lPole?: V3; lean?: number; side?: boolean; lThigh?: V3; lHang?: V3;
  /** W5.2 (Boss): the cup axis (unit, default up) for a tipped cup (B04-SH03 toast); the RIGHT grip turns with it. */ cupAxis?: V3;
  /** W5.2 B02-SH01a: paint the LEFT (far) arm over the torso (kit `Arm.over`) while its hand crosses in front of the chest. */ lOver?: boolean;
  /** EP52 F09: the LEFT belly hand's fingertips tipped up by this angle (radians), for the pats. */ lTip?: number;
  /** W5.2 B02-SH01a: the LEFT hand grips the bag strap at this point (fist round a 0.008 m strap) instead of resting on the belly. */ lGrip?: V3} = {}): NonRig | null => {
  // `lean` 0..1 (S3): one eased blend NON-SIT -> NON-LEAN of the hip, torso pitch and both hand targets (the caller eases it). The card stays
  // upright: it is moved so its shoulders land where the pitched torso puts them (hip + shoulder height along the pitch), the roll toward the
  // driver is the kit's picture-plane `lean` (screen left on the front lenses); the arms are re-solved every frame from those shoulders.
  const k = def.height / 1.66, lu = Math.min(1, Math.max(0, o.lean ?? 0));
  // side lenses (S6, SB02): NON-LEAN is the NON-SIT card translated by NON_LEAN_SIDE, no torso pitch and no kit profile tilt
  const hip0 = o.side ? mixV(NON_SIT.hip, [NON_SIT.hip[0] + NON_LEAN_SIDE[0], NON_SIT.hip[1] + NON_LEAN_SIDE[1], NON_SIT.hip[2] + NON_LEAN_SIDE[2]], lu) : mixV(NON_SIT.hip, NON_LEAN.hip, lu);
  const hip: V3 = [hip0[0], hip0[1] + (o.lift ?? 0), hip0[2]];
  // +0.03 m: measured on LF-TAXI t1, the rig paints the seated shoulder about 29 px (0.03 m) above the car-seat estimate; the IK starts there
  const Ls = 0.4535 * k + 0.03, pt = o.side ? 0 : NON_LEAN.pitch * lu * DEG, dx = Ls * Math.sin(pt), dy = Ls * (Math.cos(pt) - 1);
  // `side` (S6, CAM-SIDE-WU / CAM-SIDE-LEAN-WU): the card is in profile and stays upright on its (translated) hip; no pitch, no tilt (SB02).
  const g0 = seatedGround(def, hip, o.side ? 'right' : 'front'), at: V3 = o.side ? g0 : [g0[0] + dx, g0[1] + dy, g0[2]];
  // side lenses: the profile card's shoulders stand 0.15 m behind the hip point (BOARD-R5 profile anchors: shoulder top x -0.15, torso
  // -0.22 .. -0.07, calibrated on the card); the IK starts there so the painted upper arm keeps its bone length (AN04)
  const S = (side: 1 | -1): V3 => [hip[0] + dx + (o.side ? SIDE_SHOULDER_X : 0), hip[1] + Ls + dy, hip[2] + side * 0.1275 * k];
  const tone = toneFromSkin(def.head.skin, NON_SHIRT), bone = 0.26 * (def.armScale ?? 1);
  // RIGHT: grip round the cup's middle; elbow down by the ribs (pole down and back), palm toward his midline (AN13)
  const g = o.cupGrip ?? mixV(NON_SIT.cupGrip, NON_LEAN.cupGrip, lu), axis: V3 = o.cupAxis ? norm3(o.cupAxis) : [0, 1, 0], rr = CUP52.rBase + (CUP52.rTop - CUP52.rBase) * CUP52.gripAt;
  const fr = forwardFor('right', axis, norm3([0.35, 0, 1]));
  const rHand = specHand({gesture: 'grip', side: 'right', ...fr, put: {landmark: (sk) => LANDMARKS.grip(sk, rr), at: g}, tone, base: 5200, size: 1.1});
  const rS = S(1), rE = elbowIK(rS, rHand.wrist, o.rPole ?? mixV(NON_SIT.rPole, NON_LEAN.rPole, lu), bone, bone);
  // LEFT: flat palm on the belly, fingers toward his midline and a little down, back of the hand to the lens; elbow out and back (hand-drawing 8.7)
  // `lThigh`: the LEFT palm flat on his thigh instead (B02-SH02 local 0-36), fingers forward along the thigh, back of the hand up
  // `lHang` (S6 side lenses): the LEFT hand resting low at his far side, below the frame, fingers down ("other arm out of frame")
  const lHand = o.lGrip ? specHand({gesture: 'grip', side: 'left', ...forwardFor('left', [0.2, 1, 0.3], norm3([0.4, 0, -1])), put: {landmark: (sk) => LANDMARKS.grip(sk, 0.008), at: o.lGrip}, tone, base: 5440, size: 1.1})
    : o.lHang ? specHand({gesture: 'stop', side: 'left', forward: [0.15, -1, 0], back: [0, 0, -1], put: {landmark: LANDMARKS.palm, at: o.lHang}, tone, base: 5440, size: 1.1})
    : o.lThigh ? specHand({gesture: 'stop', side: 'left', forward: [1, 0, 0], back: [0, 1, 0], put: {landmark: LANDMARKS.palm, at: o.lThigh}, tone, base: 5440, size: 1.1})
    // side lenses: the hand turned 24 deg toward the lens (back of the hand partly to the camera), so the far palm on the belly reads as a hand
    // and not as a column of fingertips seen edge-on
    : specHand({gesture: 'stop', side: 'left', forward: o.side ? norm3([-0.35, -0.4, 0.8]) : pitchUp(norm3([-0.1, -0.35, 1]), o.lTip ?? 0), back: o.side ? norm3([0.92, 0, 0.4]) : [1, 0, 0], put: {landmark: LANDMARKS.palm, at: o.belly ?? mixV(NON_SIT.belly, NON_LEAN.belly, lu)}, tone, base: 5440, size: 1.1});
  const lS = S(-1), lE = elbowIK(lS, lHand.wrist, o.lPole ?? mixV([-0.45, -0.8, -0.6], NON_LEAN.lPole, lu), bone, bone);
  const base: V3 = [g[0] - axis[0] * CUP52.gripAt * CUP52.h, g[1] - axis[1] * CUP52.gripAt * CUP52.h, g[2] - axis[2] * CUP52.gripAt * CUP52.h];
  const arm = (E: V3, W: V3): Arm | null => { const via = camPoint(c, E), to = camPoint(c, W); return via && to ? {via, to, noHand: true, exact: true} : null; };
  const rArm = arm(rE, rHand.wrist), lArm0 = arm(lE, lHand.wrist), lArm = lArm0 && o.side && !o.lHang ? {...lArm0, overFore: true} : lArm0 && o.lOver ? {...lArm0, over: true} : lArm0; // SB03
  if (!rArm || !lArm) return null;
  return {at, hip, side: !!o.side, lean: o.side ? 0 : -NON_LEAN.roll * lu * DEG, r: {hand: rHand, S: rS, E: rE}, l: {hand: lHand, S: lS, E: lE}, cup: {base, axis, toward: hip}, rArm, lArm};
};

/** S1 (Boss, 29 Nov 2026): the kit's opt-in arm form shade on Non's white sleeves. Key from the window, picture upper right; the shade is
 * the shirt's cool shade value. `join` (user, 29 Nov 2026): the sleeves grow out of the shoulders; the grey contact pad is gone. */
export const NON_ARM_SHADE = {key: [0.55, -0.83] as Pt, shade: '#c3c5cb', join: true};

/** `knees`: the seated profile legs' knee gap in metres (side lenses; day-1 clutch 0.08, day-2 smug 0.25; default 0.12). */
export type NonLook = {def: CastDef; face: ExpressionId; faceState?: Partial<FaceState>; lift?: number; legs?: boolean; knees?: number;
  /** W5.2 shot builds (Boss): shoulder rise (m, kit `rise`) and a head nod [dx, dy] in head units (kit `nod`; + dy = down). */ rise?: number; nod?: Pt;
  /** W5.2 B04-SH03: his RIGHT eye (screen left on the front lenses) shut: the face is painted again with `eyes: 'shut'` inside a clip
   *  round that eye, so the open eye, the brows and the mouth stay as they are. */ wink?: boolean};

/** Paint Non seated (P31 body, facing +x, squared to the lens through the views) with hand-less arms ending on the 3D wrists. */
export const paintNonSeated = (p: Painter, c: YCam, n: NonLook, rig: NonRig) => {
  // Viewer check look r1 (UT17): the kit's front P31 legs hung the feet in front of the seat face and laid the knees as dark discs over the
  // shirt. `seated` drops the kit legs (the body keeps its P31 seat height); `paintNonLegs` paints the lap and legs after the body.
  const a = paintFigureAt(p, c, n.def, {
    at: rig.at, ...(rig.side ? {view: 'right' as const} : {facing: [1, 0] as [number, number]}), pose: 'P31', face: n.face, faceState: n.faceState, t: openEyesT(n.def.seed), shadow: false, pitchCue: false,
    fig: {sit: 1, seated: true, rArm: rig.rArm, lArm: rig.lArm, armShade: NON_ARM_SHADE, ...(rig.lean ? {lean: rig.lean} : {}), ...(n.rise ? {rise: n.rise} : {}), ...(n.nod ? {nod: n.nod} : {})},
  });
  if (n.wink && a) {
    // eye row ≈ 0.45 of head top → chin, screen-left eye ≈ 0.2 of that span left of the head centre (kit front head, measured on LS-LEAN-START)
    const K = a.chin - a.headTop, ey = a.headTop + 0.47 * K, x0 = a.head[0] - 0.36 * K, x1 = a.head[0] - 0.02 * K;
    const cp = clipPoly(p, [[x0, ey - 0.09 * K], [x1, ey - 0.09 * K], [x1, ey + 0.08 * K], [x0, ey + 0.08 * K]]);
    paintFigureAt(cp, c, n.def, {
      at: rig.at, facing: [1, 0], pose: 'P31', face: n.face, faceState: {...n.faceState, eyes: 'shut'}, t: openEyesT(n.def.seed), shadow: false, pitchCue: false,
      fig: {sit: 1, seated: true, rArm: rig.rArm, lArm: rig.lArm, armShade: NON_ARM_SHADE, ...(rig.lean ? {lean: rig.lean} : {}), ...(n.rise ? {rise: n.rise} : {}), ...(n.nod ? {nod: n.nod} : {})},
    });
  }
  if (n.legs !== false) { if (rig.side) paintNonLegsProfile(p, c, n.def, rig.hip, {knees: n.knees}); else paintNonLegs(p, c, n.def); }
  // paintArmVolume off: its crease lines read as drawing faults (coordinator, 2026-11-28)
  return a;
};

/**
 * Line work on the kit's hand-less seated arms (viewer check look r2 A-M: "upper arms are rounded-end white tubes"; LF-TAXI waist-up):
 * a crease and a shade wedge inside each elbow bend, one cloth fold on the forearm, a sleeve seam arc over each shoulder cap and an armpit
 * shadow where the upper arm joins the torso. Picture-plane overlay from the kit's 2D shoulder anchors and the rig's elbow/wrist points.
 */
export const paintArmVolume = (p: Painter, c: YCam, a: FigAnchors, rig: NonRig, o: {seed?: number} = {}) => {
  const s = o.seed ?? 52600, shade = mixHex(NON_SHIRT, '#8a8274', 0.22), deep = mixHex(NON_SHIRT, '#3a342c', 0.5), crease = mixHex(NON_SHIRT, '#2a2622', 0.55);
  const sub = (u: Pt, v: Pt): Pt => [u[0] - v[0], u[1] - v[1]], add = (u: Pt, v: Pt, k = 1): Pt => [u[0] + v[0] * k, u[1] + v[1] * k];
  const unit = (v: Pt): Pt => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const centre: Pt = [(a.rShoulder[0] + a.lShoulder[0]) / 2, (a.rShoulder[1] + a.lShoulder[1]) / 2];
  const span = Math.hypot(a.rShoulder[0] - a.lShoulder[0], a.rShoulder[1] - a.lShoulder[1]);
  for (const [i, side] of (['r', 'l'] as const).entries()) {
    const arm = side === 'r' ? rig.rArm : rig.lArm, Sh = side === 'r' ? a.rShoulder : a.lShoulder, E = arm.via, W = arm.to;
    if (!E || !W) continue;
    // half-width from the kit's own card scale: seated shoulder span on screen over the card's 0.255 m shoulder spacing (x1.084, NON 1.80 m)
    // (x1.3 on the far arm: the kit paints his left sleeve wider in this three-quarter view, measured on taxi-wu6)
    const hw = 0.5 * PLAIN_ARM.elbow * (span / (0.255 * 1.084)) * (side === 'l' ? 1.3 : 1.08), sd = s + i * 40;
    // No shade band: washAt/hardFill lay jittered passes, so a band down the arm read as stacked translucent tape (taxi-wu2..wu8). The shade
    // side belongs to the kit arm (`InteriorLight.shaped` or a sleeve shade in cast.ts, Boss); this overlay keeps the line work only.
    // elbow fold: a crease and a shade wedge on the inside of the bend (toward the bisector of the two segments)
    const du = unit(sub(Sh, E)), df = unit(sub(W, E)), bis = unit(add(du, df)), perp: Pt = [-bis[1], bis[0]];
    washAt(p, sd + 8, deep, 110, [add(E, perp, -hw * 0.5), add(E, bis, hw * 1.0), add(E, perp, hw * 0.5)], 0.15, 0.2);
    const ce = add(E, bis, hw * 0.25);
    inkLine(p, sd + 9, [add(ce, perp, -hw * 0.55), add(ce, bis, -hw * 0.12), add(ce, perp, hw * 0.55)], {color: crease, weight: 2.2});
    // cloth folds off the elbow: one on the forearm, one on the upper arm, from the inner edge of the bend
    for (const [k, dir] of [df].entries()) {
      const base = add(E, dir, hw * 1.5), nn: Pt = [-dir[1], dir[0]], inner = (nn[0] * bis[0] + nn[1] * bis[1]) > 0 ? nn : ([-nn[0], -nn[1]] as Pt);
      inkLine(p, sd + 10 + k, [add(base, inner, hw * 0.75), add(add(base, inner, hw * 0.1), dir, hw * 0.45)], {color: crease, weight: 1.8});
    }
    // shoulder join: the sleeve seam arcs over the cap; a shadow where the upper arm's inner side meets the torso
    const d0 = unit(sub(E, Sh)), n0: Pt = [-d0[1], d0[0]], cap = add(Sh, d0, hw * 0.8);
    inkLine(p, sd + 13, [-0.9, -0.45, 0, 0.45, 0.9].map((t) => add(add(cap, n0, t * hw), d0, -0.28 * (1 - t * t) * hw)), {color: crease, weight: 1.8});
    const inward = unit(sub(centre, Sh)), toBody: Pt = n0[0] * inward[0] + n0[1] * inward[1] > 0 ? n0 : [-n0[0], -n0[1]];
    const pit = add(Sh, d0, hw * 1.6);
    washAt(p, sd + 14, shade, 130, [add(pit, toBody, hw * 0.8), add(add(pit, d0, hw * 2.2), toBody, hw * 0.9), add(add(pit, d0, hw * 2.2), toBody, hw * 1.5), add(pit, toBody, hw * 1.4)], 0.2, 0.2);
  }
};

/** Cushion front edge (top) and the seat-floor junction in Oₜ, x and y; the cushion face runs between them (paintCabBack s+41). */
export const SEAT_EDGE = {x: 0.22, y: 0.58, footX: 0.24, floorY: 0.36};

/**
 * NON-SIT legs, seen from CAM-FRONT (viewer check look r1). Picture convention, not a full 3D leg: the hips and knees are projected from Oₜ
 * (thighs run forward over the cushion, so they foreshorten and widen toward the lens), the knee width is held to 1.25x the hip width
 * (true perspective at 0.4 m doubles it), and the shins drop in the picture plane to ankles `drop` px below the seat-floor junction
 * (a true shin lands under the lens, out of frame). Shoes face the lens on the floor with a contact shadow each. His RIGHT leg (+z) is
 * the near one from this lens (screen left), so it paints last.
 */
export const paintNonLegs = (p: Painter, c: YCam, def: CastDef, o: {drop?: number; seed?: number} = {}) => {
  const s = o.seed ?? 52300, drop = o.drop ?? 70, pants = def.outfit.pants ?? '#2d3138', shoes = def.outfit.shoes ?? '#2a2523';
  const lit = mixHex(pants, '#ffffff', 0.12), dark = mixHex(pants, '#000000', 0.3), k = def.height / 1.66;
  for (const side of [-1, 1] as const) {
    // taxi-r2a: knees projected from 0.3 m forward splayed 140 px apart in height and width; the lap is laid out in the picture plane from
    // the projected hip centre and its px-per-metre instead (both knees level, a little apart, over the cushion's front edge).
    const z = NON_SIT.hip[2] + side * 0.085 * k, hy = NON_SIT.hip[1] + 0.02;
    const hc = camPoint(c, [0.0, hy, NON_SIT.hip[2]]), hcE = camPoint(c, [0.0, hy, NON_SIT.hip[2] + 0.1]), hp = camPoint(c, [0.0, hy, z]);
    const seam = camPoint(c, [SEAT_EDGE.footX, SEAT_EDGE.floorY, z + side * 0.03]);
    if (!hc || !hcE || !hp || !seam) continue;
    const ppm = Math.hypot(hcE[0] - hc[0], hcE[1] - hc[1]) / 0.1, hw = 0.062 * k * ppm, kw = hw * 1.25, aw = hw * 0.6;
    const hip: Pt = [hc[0] - side * 0.085 * k * ppm, hp[1]];
    const knee: Pt = [hip[0] - side * 0.025 * ppm, hc[1] + 0.16 * ppm];
    const ankle: Pt = [knee[0] - side * 0.02 * ppm, Math.max(seam[1], knee[1] + 0.3 * ppm) + drop];
    const sd = s + (side + 1) * 20;
    // contact shadow on the floor, then the shoe (toe toward the lens), then the shin with its hem over the shoe top
    washAt(p, sd, '#141210', 120, ell(ankle[0], ankle[1] + aw * 0.95, aw * 2.3, aw * 0.6, 18), 0.2, 0.2);
    hardFill(p, sd + 1, '#1a1816', ell(ankle[0], ankle[1] + aw * 0.85, aw * 1.8, aw * 0.36, 16));
    const shoe = ell(ankle[0], ankle[1] + aw * 0.3, aw * 1.6, aw * 0.72, 18);
    hardFill(p, sd + 2, shoes, shoe);
    hardFill(p, sd + 3, mixHex(shoes, '#ffffff', 0.25), ell(ankle[0] - aw * 0.3, ankle[1] + aw * 0.05, aw * 0.45, aw * 0.16, 10));
    inkLine(p, sd + 4, shoe, {closed: true, color: '#141210', weight: 2});
    const shin: Pt[] = [[knee[0] - kw * 0.85, knee[1]], [knee[0] + kw * 0.85, knee[1]], [ankle[0] + aw, ankle[1]], [ankle[0] - aw, ankle[1]]];
    hardFill(p, sd + 5, pants, shin);
    // the inner side of each shin (toward his midline: screen +x for his right leg) a step darker
    hardFill(p, sd + 6, dark, [[knee[0] + side * kw * 0.85, knee[1]], [knee[0] + side * kw * 0.3, knee[1]], [ankle[0] + side * aw * 0.2, ankle[1]], [ankle[0] + side * aw, ankle[1]]]);
    inkLine(p, sd + 7, shin, {closed: true, color: '#1a1a1e', weight: 2.2});
    // thigh from the hip to the knee, one trouser shape, then the knee top (lit, nearest) closing it round
    const thigh: Pt[] = [[hip[0] - hw, hip[1]], [hip[0] + hw, hip[1]], [knee[0] + kw, knee[1]], [knee[0] - kw, knee[1]]];
    hardFill(p, sd + 8, pants, thigh);
    const cap = ell(knee[0], knee[1], kw, kw * 0.55, 20);
    hardFill(p, sd + 9, pants, cap);
    hardFill(p, sd + 10, lit, [[hip[0] - hw * 0.6, hip[1] + 6], [hip[0] + hw * 0.2, hip[1] + 6], [knee[0] + kw * 0.2, knee[1] - kw * 0.2], [knee[0] - kw * 0.7, knee[1] - kw * 0.15]]);
    inkLine(p, sd + 11, [[hip[0] - hw, hip[1]], [knee[0] - kw, knee[1]]], {color: '#1a1a1e', weight: 2.2});
    inkLine(p, sd + 12, [[hip[0] + hw, hip[1]], [knee[0] + kw, knee[1]]], {color: '#1a1a1e', weight: 2.2});
    inkLine(p, sd + 13, cap.filter(([, y]) => y >= knee[1] - 1), {color: '#1a1a1e', weight: 2.2});
  }
};

/**
 * S4 (BOARD-R4 "Seated read on the side lenses"): NON's legs in profile from CAM-SIDE / CAM-SIDE-LEAN. Each leg is ONE polygon (thigh top
 * along the cushion -> round knee -> shin front down to the ankle -> shin back -> knee pit -> thigh underside), filled once and inked once,
 * so the knee is one round curve with no line across it (AN15). Thigh level on the cushion (top y ~0.68), shin to the floor (y 0.32), shoe
 * flat with the toe at x +0.58; a cast shadow of the thigh on the cushion top and the cushion's front face drawn under the knee. His RIGHT
 * leg (+z) is the near one from these lenses and paints last; the far leg is a value step darker.
 */
export const paintNonLegsProfile = (p: Painter, c: YCam, def: CastDef, hip: V3, o: {knees?: number; seed?: number} = {}) => {
  const s = o.seed ?? 52700, gap = o.knees ?? 0.12, pants = def.outfit.pants ?? '#2d3138', shoes = def.outfit.shoes ?? '#2a2523';
  const P = (v: V3) => camPoint(c, v), floor = 0.32, cushion = SEAT_EDGE.y;
  // cushion front face (seat front edge -> floor) across both legs, then a soft cast shadow of the thighs on the cushion top
  const zf = hip[2] - 0.2, zn = hip[2] + 0.2;
  const face = [P([SEAT_EDGE.x, cushion, zf]), P([SEAT_EDGE.x, cushion, zn]), P([SEAT_EDGE.footX, SEAT_EDGE.floorY, zn]), P([SEAT_EDGE.footX, SEAT_EDGE.floorY, zf])];
  if (face.every(Boolean)) { hardFill(p, s, CAB.seatShade, face as Pt[]); inkLine(p, s + 1, [face[0]!, face[1]!], {color: '#2a2622', weight: 2}); }
  for (const side of [-1, 1] as const) {
    const z = hip[2] + side * gap / 2, far = side < 0, sd = s + 10 + (side + 1) * 20;
    const col = far ? mixHex(pants, '#000000', 0.18) : pants, lit = mixHex(col, '#ffffff', 0.14);
    // world profile of the leg (x forward, y up) at depth z
    const hipX = hip[0] - 0.06, knee: [number, number] = [hip[0] + 0.44, 0.625], kr = 0.068, ankle: [number, number] = [hip[0] + 0.47, floor + 0.07];
    const top: [number, number][] = [[hipX, 0.705], [hip[0] + 0.2, 0.7], [knee[0] - 0.04, knee[1] + kr - 0.002]];
    const arc: [number, number][] = Array.from({length: 9}, (_, i) => { const a = Math.PI / 2 - (i / 8) * (Math.PI * 0.75); return [knee[0] + kr * Math.cos(a), knee[1] + kr * Math.sin(a)]; });
    const shinFront: [number, number][] = [[knee[0] + kr * 0.72, knee[1] - kr * 0.75], [ankle[0] + 0.045, ankle[1] + 0.03]];
    const shinBack: [number, number][] = [[ankle[0] - 0.045, ankle[1] + 0.03], [knee[0] - 0.05, knee[1] - kr * 0.85]];
    const under: [number, number][] = [[knee[0] - 0.09, cushion + 0.003], [hipX, cushion + 0.003]];
    const ring = [...top, ...arc, ...shinFront, ...shinBack, ...under].map(([x, y]) => P([x, y, z]));
    if (!ring.every(Boolean)) continue;
    const pts = ring as Pt[];
    // cast shadow on the cushion top beside/under the thigh, then the shoe and its floor shadow
    const sh = [P([hipX, cushion, z - 0.07]), P([SEAT_EDGE.x, cushion, z - 0.07]), P([SEAT_EDGE.x, cushion, z + 0.07]), P([hipX, cushion, z + 0.07])];
    if (sh.every(Boolean)) washAt(p, sd, '#2a2622', 110, sh as Pt[], 0.15, 0.2);
    const shoe = [[ankle[0] - 0.06, floor + 0.075], [ankle[0] + 0.05, floor + 0.07], [hip[0] + 0.58, floor + 0.035], [hip[0] + 0.585, floor], [ankle[0] - 0.07, floor]].map(([x, y]) => P([x, y, z]));
    const fl = [P([ankle[0] - 0.1, floor, z - 0.05]), P([hip[0] + 0.62, floor, z - 0.05]), P([hip[0] + 0.62, floor, z + 0.05]), P([ankle[0] - 0.1, floor, z + 0.05])];
    if (fl.every(Boolean)) washAt(p, sd + 1, '#141210', 120, fl as Pt[], 0.2, 0.2);
    if (shoe.every(Boolean)) { hardFill(p, sd + 2, far ? mixHex(shoes, '#000000', 0.2) : shoes, shoe as Pt[]); inkLine(p, sd + 3, shoe as Pt[], {closed: true, color: '#141210', weight: 2}); }
    // the leg: one fill, the lit thigh-top plane as one opaque band (no line), one outline
    hardFill(p, sd + 4, col, pts);
    const band = [...top, ...arc.slice(0, 4)].map(([x, y]) => P([x, y - 0.012, z])), bandLow = [...arc.slice(0, 4)].reverse().concat(top.slice().reverse()).map(([x, y]) => P([x, y - 0.045, z]));
    if (band.every(Boolean) && bandLow.every(Boolean)) hardFill(p, sd + 5, lit, [...band, ...bandLow] as Pt[]);
    inkLine(p, sd + 6, pts, {closed: true, color: '#1a1a1e', weight: 2.2});
  }
};

const mixHex = (a: string, b: string, u: number) => {
  const q = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = q(a), B = q(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('')}`;
};
