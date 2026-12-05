import {ell, washAt} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {filler, h01, xq, yq, zq} from './cast62';

// EDU-EP62-SHORT SET-MALL (Film W3.1 look pass, 4 Dec 2026; EDU-EP62-BRIEF-R1 "Mall space Oᴹ", VD62-03). Origin on the mezzanine landing at
// the stopped flight's comb line, centre of its step band; +x right looking up the stopped flight, +y up, +z back to the landing (and the
// running flight). Kit yaw 0 looks up the stopped flight (-z). This look pass paints what LF-MALL (B01-SH01) and LF-AUTO (B04-SH03) see:
// the STOP flight (17 incline steps, riser 0.235, tread 0.40, two flat steps), its skirts, glass balustrades and black handrails, the comb
// and floor plate, the landing terrazzo, the level-1 slab and shopfront bands, the skylight, the yellow `ปิดปรับปรุง` A-frame and rail card
// (their Thai words are Remotion text layers placed at `MallAnchors.signs`). Not painted yet (Boss D2): the RUN flight (behind both look
// lenses), its animated ribs, riders and green lamp; the bench, bin, palm and the two named landing shops.
// Straight bars are crisp polygons (DF-20261030-painted-straight-bars); the glass sheen stays a low wash (DF-20261030-painted-glass-sheen-veil).

export const MALL_PAL = {
  paper: '#f3eee4', sky: '#e4f2f8', skyBar: '#b9c6cc', ceil: '#efece4', wall: '#efe5d3', wallShade: '#dccfb8', slab: '#e6dccb', slabEdge: '#cfc2ab',
  shopGlass: '#ffe0a6', shopGlass2: '#fff0cc', awning: ['#e0664a', '#3aa39b', '#efb447', '#7f74cf', '#e88aa6'], banner: '#f7f3ea',
  floor: '#ece2cf', floorGrid: '#d6c8ae', floorHi: '#f7f1e4',
  tread: '#cfd4d8', treadLine: '#a3abb2', riser: '#adb4bb', riserLine: '#878f97', yellow: '#f2c230', comb: '#e9b726',
  skirt: '#dfe3e7', skirtShade: '#bfc6cc', glass: '#cfe9df', glassEdge: '#9fc7b8', rail: '#1d2022', railHi: '#4a5055', clad: '#c6ccd2', cladShade: '#aab2ba',
  sign: '#f6c933', signRed: '#c8291f', light: '#fffaf0',
};
export type MallPal = typeof MALL_PAL;

/** STOP flight nosing line (m): 0 over the two flat steps, then 0.5875 per metre to 4.0 at z -7.6. */
export const nosingY = (z: number) => Math.min(4.0, Math.max(0, (-0.8 - z) * 0.5875));
export const RISER = 0.235, TREAD = 0.4, STEPS = 17;
/** Tread top of incline step k (1..17) and its z range [front, back]. */
export const stepY = (k: number) => RISER * k;
export const stepZ = (k: number): [number, number] => [-0.8 - TREAD * (k - 1), -0.8 - TREAD * k];
/** SIGN-RAIL: yellow card hung under the LEFT handrail facing down the flight (+z); LF62-03, moved from the RIGHT rail (0.6, 1.25, -1.6) by
 *  D62-W51-01 / D7 (Boss W5.2 M1, 4 Dec 2026) so it reads beside the stand in the CL02 frames. SIGN-STAND: A-frame on the landing. */
export const SIGN_RAIL = {c: [-0.6, 1.25, -1.6] as V3, w: 0.36, h: 0.26};
export const SIGN_STAND = {c: [-1.15, 0, 0.4] as V3, w: 0.45, h: 0.85, n: [0, 1] as [number, number]};
/** LF62-13 (fix round 1, TH-MALL-C): a second A-frame on the RIGHT of the comb, beside the right newel, its face turned toward the landing's
 *  left walkway (normal [x, z]), so the side lens from the left reads it behind Mild; out of frame from CAM-PROFILE (B01-SH02) and CAM-FLIGHT-LOW. */
export const SIGN_STAND_R = {c: [1.12, 0, 0.62] as V3, w: 0.45, h: 0.85, n: [-0.9, 0.44] as [number, number]};
/** Word line height on an A-frame face, as a share of its height (the words sit above the wrench). */
export const STAND_WORDS = 0.72;

/** `deferNearRail` (TH-MALL-C): the near handrail is not painted; call the returned `nearRail()` after the figure (it passes in front of her).
 *  `deferNear: 'all'` (W5.2 M1) defers the near glass balustrade too (B01-SH02: her legs read through the glass). The near side is the one on
 *  the camera's side of the flight (x < 0: LEFT; x >= 0: RIGHT); the far balustrade is painted before the steps, the near one after. */
export type MallLook = {cam: YCam; pal?: MallPal; deferNearRail?: boolean; deferNear?: 'rail' | 'all';
  /** World time in seconds (global frame / 30) for the RUN flight's moving steps and rail marks (D2); every shot that sees the RUN flight passes it. */
  t?: number;
  /** Defer the RUN flight's near glass and handrail (`runNear()` after the figure on the running steps). */
  deferRunNear?: boolean};
export type MallAnchors = {signs: {at: Pt; w: number; h: number; rot: number}[]; nearRail?: () => void; runNear?: () => void};

/** RUN flight (D2, brief "RUN flight"): static nosing line, 0 on the top flat (z <= 4.8), -0.5775 per metre down to -3.0 at z 10.0. */
export const runNosingY = (z: number) => Math.max(-3.0, Math.min(0, -(z - 4.8) * 0.5775));
export const RUN_V = 0.5;
/** Step offset of the running flight at world time t (s): the steps move up (-z) at 0.5 m/s, so the pattern repeats every tread (0.40 m). */
export const runPhase = (t: number) => (((RUN_V * t) % TREAD) + TREAD) % TREAD;

/** World corners of an A-frame: face (bottom L, bottom R, top R, top L) and back; `t` = the face's left-to-right axis. */
export const standGeom = (st: {c: V3; w: number; h: number; n: [number, number]}) => {
  const [sx, , sz] = st.c, l = Math.hypot(st.n[0], st.n[1]), nx = st.n[0] / l, nz = st.n[1] / l, tx = nz, tz = -nx, hw = st.w / 2, H = st.h;
  const at = (a: number, y: number, o: number): V3 => [sx + tx * a + nx * o, y, sz + tz * a + nz * o];
  const face: V3[] = [at(-hw, 0, 0.12), at(hw, 0, 0.12), at(hw * 0.85, H, -0.05), at(-hw * 0.85, H, -0.05)];
  const back: V3[] = [at(-hw * 0.85, H, -0.05), at(hw * 0.85, H, -0.05), at(hw, 0, -0.25), at(-hw, 0, -0.25)];
  return {at, face, back, hw, H};
};

export const paintMall = (p: Painter, o: MallLook): MallAnchors => {
  const c = o.cam, P = o.pal ?? MALL_PAL, S = 62000, {f, w, ink} = filler(p, c, S);
  const signs: MallAnchors['signs'] = [];
  // ---- skylight and ceiling (y 12) ----
  f(1, P.sky, yq(12, -6, 14, -14, 8));
  for (let i = 0; i <= 13; i++) ink(10 + i, [[-6 + i * 1.5, 11.98, -14], [-6 + i * 1.5, 11.98, 8]], {color: P.skyBar, weight: 2});
  for (let j = 0; j <= 14; j++) ink(30 + j, [[-6, 11.98, -14 + j * 1.5], [14, 11.98, -14 + j * 1.5]], {color: P.skyBar, weight: 2});
  // ---- back wall (z -12) and far right wall (x 12): three shop levels ----
  f(50, P.wall, zq(-12, -6, 14, -3, 12));
  f(51, P.wall, xq(12, -14, 8, -3, 12));
  const shops = (base: number, lvl: number, y0: number, along: 'z' | 'x', from: number, to: number, fixed: number) => {
    let k = 0;
    for (let a = from; a < to - 1; a += 3.2, k++) {
      const a1 = Math.min(to, a + 2.8), aw = P.awning[(k + lvl * 2) % P.awning.length];
      const quad = (y0q: number, y1q: number): V3[] => along === 'x' ? zq(fixed, a, a1, y0q, y1q) : xq(fixed, a, a1, y0q, y1q);
      f(base + k * 5, k % 2 ? P.shopGlass : P.shopGlass2, quad(y0, y0 + 2.4));
      f(base + k * 5 + 1, aw, quad(y0 + 2.4, y0 + 2.75));
      f(base + k * 5 + 2, P.banner, quad(y0 + 2.85, y0 + 3.15));
      ink(base + k * 5 + 3, quad(y0, y0 + 2.4).concat([quad(y0, y0 + 2.4)[0]]), {color: '#b89a6a', weight: 1.4});
    }
  };
  for (const [lvl, y0] of [[0, -3], [1, 4.2], [2, 8.0]] as const) { shops(100 + lvl * 40, lvl, y0, 'x', -6, 14, -11.98); shops(250 + lvl * 40, lvl, y0, 'z', -14, 8, 11.98); }
  // level slabs along the back wall and the far wall (edges 0.4 thick)
  for (const [k, y] of [[0, 4.0], [1, 7.8]] as const) {
    f(400 + k, P.slabEdge, zq(-10.4, -6, 14, y - 0.4, y));
    w(402 + k, P.light, 120, zq(-10.39, -6, 14, y, y + 1.0));
    f(404 + k, P.slabEdge, xq(10.4, -14, 8, y - 0.4, y));
  }
  // left wall (x -4) and the level-1 slab over the shop side (x -4..-0.9, z -12..-1), its edges toward the flight and the landing
  f(420, P.wallShade, xq(-4, -14, 8, 0, 12));
  shops(430, 1, 4.2, 'z', -14, 8, -3.98);
  f(460, P.slab, yq(3.6, -4, -0.9, -12, -1.0));
  f(461, P.slabEdge, xq(-0.9, -12, -1.0, 3.6, 4.0));
  f(462, P.slabEdge, zq(-1.0, -4, -0.9, 3.6, 4.0));
  w(463, P.glassEdge, 70, xq(-0.92, -12, -1.0, 4.0, 5.1));
  w(464, P.glassEdge, 70, zq(-1.02, -4, -0.9, 4.0, 5.1));
  // mezzanine shopfront under the slab, facing the landing (z -1.0)
  f(470, P.wall, zq(-1.0, -4, -0.9, 0, 3.6));
  f(471, P.shopGlass, zq(-0.99, -3.6, -1.3, 0.1, 2.5));
  f(472, P.awning[1], zq(-0.98, -3.7, -1.2, 2.5, 2.85));
  // ---- ground floor (y -3) under the void and the RUN flight, its walls and shopfronts (D2: seen from the RUN lenses) ----
  f(560, '#e3d7c1', yq(-3, -4, 12, -14, 16));
  f(561, P.wallShade, xq(-4, -14, 16, -3, 0));
  f(562, P.wallShade, xq(-4, 8, 16, 0, 12));
  f(563, P.wall, xq(12, 8, 16, -3, 12));
  f(564, P.wall, zq(16, -4, 12, -3, 12));
  shops(570, 0, -3, 'z', 4, 16, -3.97);
  shops(600 - 25, 2, 4.2, 'x', -4, 12, 15.97);
  // ---- landing floor (y 0) and the void railing at x 1.6; the floor stops at the RUN comb (z 4.0) over the flight's band (x -0.8..0.8) ----
  f(500, P.floor, yq(0, -4, 1.6, -1.0, 4.0));
  f(501, P.floor, yq(0, -4, -0.8, 4.0, 5.0));
  f(502, P.floor, yq(0, 0.8, 1.6, 4.0, 5.0));
  f(503, P.slabEdge, zq(5.0, -4, -0.8, -0.4, 0));
  f(504, P.slabEdge, zq(5.0, 0.8, 1.6, -0.4, 0));
  for (let i = 0; i <= 9; i++) { const x = -4 + i * 0.6; ink(510 + i, [[x, 0.001, -1.0], [x, 0.001, Math.abs(x) < 0.8 ? 4.0 : 5.0]], {color: P.floorGrid, weight: 1.4}); }
  for (let j = 0; j <= 10; j++) { const z = -1.0 + j * 0.6;
    if (z <= 4.0) ink(530 + j, [[-4, 0.001, z], [1.6, 0.001, z]], {color: P.floorGrid, weight: 1.4});
    else { ink(530 + j, [[-4, 0.001, z], [-0.8, 0.001, z]], {color: P.floorGrid, weight: 1.4}); ink(545 + j, [[0.8, 0.001, z], [1.6, 0.001, z]], {color: P.floorGrid, weight: 1.4}); } }
  w(550, P.floorHi, 110, yq(0.002, -2.4, 0.3, 1.2, 4.0), 0.4, 0.3);
  w(551, P.glass, 80, xq(1.6, -1.0, 5.0, 0, 1.1));
  f(552, P.railHi, xq(1.6, -1.0, 5.0, 1.08, 1.12));
  const runNear = paintRunFlight(p, c, P, o.t ?? 0, !!o.deferRunNear);
  // ---- STOP flight: truss cladding sides (x ±0.80) ----
  const prof = (n = 24) => Array.from({length: n + 1}, (_, i) => 0.2 - (8.8 * i) / n);
  for (const [k, X] of [[0, 0.8], [1, -0.8]] as const) {
    const zs = prof();
    const top: V3[] = zs.map((z) => [X, nosingY(z) + 0.06, z]), bot: V3[] = zs.slice().reverse().map((z) => [X, Math.max(0, nosingY(z) - 1.1), z]);
    f(600 + k, k ? P.clad : P.cladShade, [...top, ...bot]);
    ink(602 + k, top, {color: P.riserLine, weight: 1.4});
  }
  // the right balustrade first (behind the steps from a lens on the left), then the steps, then the left balustrade
  let nearRail: (() => void) | undefined;
  const nearX = c.x >= 0 ? 1 : -1, defer = o.deferNear ?? (o.deferNearRail ? 'rail' : undefined);
  const card = () => {
    // SIGN-RAIL card under the LEFT rail (D7); its back (grey-yellow, no words) when the lens is up the flight behind it
    const [cx, cy, cz] = SIGN_RAIL.c, hw = SIGN_RAIL.w / 2, hh = SIGN_RAIL.h / 2, front = c.z > cz;
    f(1960, front ? P.sign : '#c9a62a', zq(cz, cx - hw, cx + hw, cy - hh, cy + hh));
    ink(1961, [...zq(cz + 0.001, cx - hw, cx + hw, cy - hh, cy + hh), [cx - hw, cy - hh, cz + 0.001]], {color: '#7a5a10', weight: 1.4});
    ink(1962, [[cx - hw * 0.6, cy + hh, cz], [cx - hw * 0.5, cy + hh + 0.05, cz]], {color: '#555', weight: 1.4});
    ink(1963, [[cx + hw * 0.6, cy + hh, cz], [cx + hw * 0.5, cy + hh + 0.05, cz]], {color: '#555', weight: 1.4});
    const m = camPoint(c, SIGN_RAIL.c, 0.05);
    if (m && front) signs.push({at: m, w: SIGN_RAIL.w * camUnit(c, SIGN_RAIL.c), h: SIGN_RAIL.h * camUnit(c, SIGN_RAIL.c), rot: 0});
  };
  const balustrade = (k: number, X: number, R: number, deferRail = false, deferAll = false) => {
    const zs = Array.from({length: 31}, (_, i) => 1.15 - (9.6 * i) / 30);
    const sk = (z: number) => nosingY(z);
    const skirt: V3[] = [...zs.map((z): V3 => [X * 0.52 / 0.6, sk(z) + 0.1, z]), ...zs.slice().reverse().map((z): V3 => [X * 0.52 / 0.6, sk(z) - 0.25, z])];
    f(700 + k * 20, X > 0 ? P.skirtShade : P.skirt, skirt);
    // deck between skirt and glass (x 0.52..0.60)
    f(701 + k * 20, P.clad, [...zs.map((z): V3 => [X * 0.52 / 0.6, sk(z) + 0.1, z]), ...zs.slice().reverse().map((z): V3 => [X, sk(z) + 0.12, z])]);
    // glass panels (pale, see-through) and the newel end (the rail curls down over 1.3 m beyond the comb)
    const gl: V3[] = [...zs.map((z): V3 => [X, sk(z) + 0.12, z]), ...zs.slice().reverse().map((z): V3 => [X, sk(z) + 0.92, z])];
    const glass = () => {
      w(702 + k * 20, P.glass, 95, gl, 0.1, 0.1);
      for (let i = 0; i < 9; i++) { const z = -0.8 - i * 1.0; ink(703 + k * 20 + i, [[X, sk(z) + 0.12, z], [X, sk(z) + 0.92, z]], {color: P.glassEdge, weight: 1.2}); }
      const newel: V3[] = [[X, 0.12, 1.3], [X, 0.12, 0.0], [X, 0.92, 0.0], [X, 0.92, 0.9], [X, 0.78, 1.22], [X, 0.5, 1.36]];
      w(713 + k * 20, P.glass, 95, newel, 0.1, 0.1);
    };
    // handrail: a black band 0.07 high at nosing + 0.95, curling down at the newel
    const rz = [1.36, 1.3, 1.2, 1.05, 0.9, ...zs.filter((z) => z < 0.9)];
    const ry = (z: number) => (z > 0.9 ? 0.95 - ((z - 0.9) / 0.46) ** 1.6 * 0.5 : sk(z) + 0.95);
    // LF62-04: the rail is a box 0.08 wide and 0.06 thick (outer side, top and inner side faces as quads per segment), not a flat ribbon:
    // seen end-on near the lens the ribbon became a spike (LF-AUTO v2); round ink tubes beaded (v3)
    const si = -Math.sign(R), seg = (i: number, x: number, y0: number, y1: number, x1 = x): V3[] => [[x, ry(rz[i]) + y0, rz[i]], [x, ry(rz[i + 1]) + y0, rz[i + 1]], [x1, ry(rz[i + 1]) + y1, rz[i + 1]], [x1, ry(rz[i]) + y1, rz[i]]];
    const rail = () => {
      for (let i = 0; i + 1 < rz.length; i++) {
        f(714 + k * 20 + i * 0.001, P.rail, seg(i, R, -0.03, 0.03));
        f(714.0005 + k * 20 + i * 0.001, P.rail, seg(i, R + si * 0.08, -0.03, 0.03));
        f(714.0007 + k * 20 + i * 0.001, P.railHi, seg(i, R, 0.03, 0.03, R + si * 0.08));
      }
      ink(715 + k * 20, rz.map((z): V3 => [R, ry(z) + 0.03, z]), {color: P.railHi, weight: 1.4});
    };
    const after = () => { if (X < 0) card(); };
    if (deferAll) nearRail = () => { glass(); rail(); after(); };
    else { glass(); if (deferRail) nearRail = () => { rail(); after(); }; else { rail(); after(); } }
  };
  const bal = (near: boolean) => { const X = 0.6 * (near ? nearX : -nearX); balustrade(X > 0 ? 0 : 1, X, X > 0 ? 0.62 : -0.62, near && defer === 'rail', near && defer === 'all'); };
  bal(false);
  // steps, far to near: tread top (cleats along z), then its riser (vertical cleats), yellow at the tread's back and side edges
  const treadCleats = (s: number, y: number, z0: number, z1: number) => {
    for (let i = 0; i <= 12; i++) { const x = -0.46 + (0.92 * i) / 12; ink(s + i, [[x, y + 0.001, z0], [x, y + 0.001, z1]], {color: P.treadLine, weight: 1}); }
  };
  for (let k = STEPS; k >= 1; k--) {
    const y = stepY(k), [z0, z1] = stepZ(k), s = 1000 + k * 40;
    f(s, P.tread, yq(y, -0.5, 0.5, z0, z1));
    treadCleats(s + 1, y, z0, z1 + 0.04);
    f(s + 15, P.yellow, yq(y + 0.002, -0.5, 0.5, z1 + 0.035, z1));
    f(s + 16, P.yellow, yq(y + 0.002, -0.5, -0.47, z0, z1));
    f(s + 17, P.yellow, yq(y + 0.002, 0.47, 0.5, z0, z1));
    f(s + 18, P.riser, zq(z0, -0.5, 0.5, y - RISER, y));
    for (let i = 0; i <= 16; i++) { const x = -0.48 + (0.96 * i) / 16; ink(s + 19 + i, [[x, y - RISER, z0 + 0.001], [x, y - 0.012, z0 + 0.001]], {color: P.riserLine, weight: 1}); }
    ink(s + 36, [[-0.5, y, z0], [0.5, y, z0]], {color: '#e9edf0', weight: 1.8});
  }
  // the two flat steps and the comb plate (yellow teeth), then the steel floor plate on the landing
  for (const [k, z0, z1] of [[0, -0.4, -0.8], [1, 0, -0.4]] as const) {
    const s = 1800 + k * 40;
    f(s, P.tread, yq(0, -0.5, 0.5, z0, z1));
    treadCleats(s + 1, 0, z0, z1 + 0.04);
    f(s + 15, P.yellow, yq(0.002, -0.5, 0.5, z1 + 0.035, z1));
    f(s + 16, P.yellow, yq(0.002, -0.5, -0.47, z0, z1));
    f(s + 17, P.yellow, yq(0.002, 0.47, 0.5, z0, z1));
  }
  f(1900, P.comb, yq(0.004, -0.5, 0.5, 0.0, 0.1));
  for (let i = 0; i <= 20; i++) ink(1901 + i, [[-0.5 + i * 0.05, 0.005, 0.0], [-0.5 + i * 0.05, 0.005, 0.1]], {color: '#8a6a10', weight: 1});
  f(1930, P.clad, yq(0.003, -0.8, 0.8, 0.1, 1.3));
  for (let i = 0; i <= 10; i++) ink(1931 + i, [[-0.8, 0.004, 0.15 + i * 0.11], [0.8, 0.004, 0.15 + i * 0.11]], {color: P.cladShade, weight: 1});
  bal(true);
  // STOP newel lamps (D2; W5.2 K0-08, BOARD-R4): the unlit twin of the RUN flight's green arrow lamp, on the newel ends facing the landing
  // (+z): round 0.09 m, lens #3a463f, bezel #5b6266, the arrow at 35 % ink (white over the lens)
  for (const [k, X] of [[0, 0.6], [1, -0.6]] as const) {
    const disc = (r: number): V3[] => Array.from({length: 16}, (_, i): V3 => [X + r * Math.cos((i * Math.PI) / 8), 0.47 + r * Math.sin((i * Math.PI) / 8), 1.335]);
    f(1950 + k * 3, '#3a463f', disc(0.045));
    ink(1951 + k * 3, [...disc(0.045), disc(0.045)[0]], {color: '#5b6266', weight: 1.4});
    ink(1952 + k * 3, [[X - 0.025, 0.455, 1.336], [X, 0.49, 1.336], [X + 0.025, 0.455, 1.336]], {color: '#7f8782', weight: 1.4});
  }
  // A-frames (LF62-13: drawn by `standGeom`; SIGN-STAND keeps its r2 geometry, SIGN-STAND-R is the TH-MALL-C stand)
  for (const [k, st] of [[0, SIGN_STAND], [1, SIGN_STAND_R]] as const) {
    const {at, face, back, hw, H} = standGeom(st), s0 = 1970 + k * 10;
    f(s0, '#d9a91f', back);
    const q = f(s0 + 1, P.sign, face);
    // W5.2 M1-07 (BOARD-R4): words and wrench marks only on a face turned toward the lens (the `signWords` test), so a back stays plain yellow
    const toLens = (c.x - at(0, 0, 0)[0]) * st.n[0] + (c.z - at(0, 0, 0)[2]) * st.n[1] > 0;
    if (q.length >= 3 && toLens) {
      ink(s0 + 2, [...face, face[0]], {color: '#7a5a10', weight: 1.6});
      const mid = at(0, H * STAND_WORDS, 0.12 - 0.17 * STAND_WORDS + 0.02), m = camPoint(c, mid, 0.05);
      const e0 = camPoint(c, at(-hw * 0.9, H * STAND_WORDS, 0.12 - 0.17 * STAND_WORDS + 0.02), 0.05), e1 = camPoint(c, at(hw * 0.9, H * STAND_WORDS, 0.12 - 0.17 * STAND_WORDS + 0.02), 0.05);
      if (m && e0 && e1) signs.push({at: m, w: Math.abs(e1[0] - e0[0]), h: 0.2 * camUnit(c, mid), rot: 0});
      // wrench pictogram (two short strokes) below the words
      ink(s0 + 3, [at(-0.08, H * 0.3, 0.06), at(0.08, H * 0.42, 0.03)], {color: P.signRed, weight: 3});
      ink(s0 + 4, [at(0.06, H * 0.45, 0.03), at(0.1, H * 0.4, 0.03)], {color: P.signRed, weight: 3});
    }
    washAt(p, S + s0 + 5, '#3b3226', 40, [at(-hw, 0, 0.14), at(hw, 0, 0.14), at(hw, 0, -0.28), at(-hw, 0, -0.28)].map((v) => camPoint(c, v)).filter(Boolean) as Pt[], 0.3, 0.2);
  }
  // ---- skylight shafts: soft pale slants from +x high (light direction (-0.35, -0.85, +0.25)) ----
  for (let k = 0; k < 4; k++) {
    const x0 = 3 + k * 2.2, z0 = -10 + k * 2.6, d = 11.5 / 0.85, dx = -0.35 * d, dz = 0.25 * d;
    w(1990 + k, P.light, 26 + Math.round(h01(k) * 14), [[x0, 12, z0], [x0 + 1.0, 12, z0], [x0 + 1.0 + dx, 0.5, z0 + dz], [x0 + dx, 0.5, z0 + dz]], 0.5, 0.2);
  }
  return {signs, nearRail, runNear};
};

/** The `ปิดปรับปรุง` word anchors for the Remotion text layer (W5.2 M1; the look pass's `signText` moved here): SIGN-RAIL and both A-frames,
 *  each only when its face turns toward the lens (more than `minW` px wide) and it fits the frame. `skip` drops a card a figure covers in that
 *  shot (a Remotion layer is never occluded by paint). */
export const signWords = (c: YCam, skip: ('rail' | 'stand' | 'standR')[] = [], minW = 40): {at: Pt; w: number}[] => {
  const out: {at: Pt; w: number}[] = [];
  const fits = (q: Pt | null, w: number) => !!q && w >= minW && q[0] - w / 2 > 0 && q[0] + w / 2 < 1080 && q[1] > 0 && q[1] < 1920;
  if (!skip.includes('rail') && c.z > SIGN_RAIL.c[2]) {
    const [cx, cy, cz] = SIGN_RAIL.c, hw = SIGN_RAIL.w * 0.42;
    const q = camPoint(c, SIGN_RAIL.c, 0.05), e0 = camPoint(c, [cx - hw, cy, cz], 0.05), e1 = camPoint(c, [cx + hw, cy, cz], 0.05);
    const w = e0 && e1 ? Math.abs(e1[0] - e0[0]) : 0;
    if (fits(q, w)) out.push({at: q!, w});
  }
  for (const [id, st] of [['stand', SIGN_STAND], ['standR', SIGN_STAND_R]] as const) {
    if (skip.includes(id)) continue;
    const {at, hw, H} = standGeom(st), o = 0.12 - 0.17 * STAND_WORDS + 0.02, mid = at(0, H * STAND_WORDS, o);
    if ((c.x - mid[0]) * st.n[0] + (c.z - mid[2]) * st.n[1] <= 0) continue;
    const q = camPoint(c, mid, 0.05), e0 = camPoint(c, at(-hw * 0.9, H * STAND_WORDS, o), 0.05), e1 = camPoint(c, at(hw * 0.9, H * STAND_WORDS, o), 0.05);
    const w = q && e0 && e1 ? Math.abs(e1[0] - e0[0]) : 0;
    if (fits(q, w)) out.push({at: q!, w});
  }
  return out;
};

/** A fist's centre on a handrail at depth z (W5.2 M1): RIGHT (side 1) or LEFT (-1) rail, `lift` above the rail's centre line so the fist sits on
 *  the top face and a near rail painted after the figure covers only its lower part (the fingers wrapping round). */
export const railGrip = (z: number, side: 1 | -1 = 1, lift = 0.035): V3 => [0.62 * side, nosingY(z) + 0.95 + lift, z];

/**
 * The RUN flight (D2; brief VD62-03 "running cues"): 13 incline steps from the top flat (z 4.0..4.8, y 0) down to y -3.0 at z 10.0, bottom flat
 * to 10.8, painted with its truss sides, skirts, glass balustrades and black handrails. Running cues, all pure functions of `t` (world s):
 * the steps (treads, risers, cleats, yellow edges) move up at 0.5 m/s (`runPhase`), pale dashes every 0.6 m travel along both handrails at the
 * same speed, and a green arrow lamp lights each newel end (z 2.72, facing the landing). Far balustrade, steps far to near, near balustrade;
 * `defer` returns the near glass and rail to paint after a figure on the steps. Seeds 62000 + 2100..2990.
 */
export const paintRunFlight = (p: Painter, c: YCam, P: MallPal, t: number, defer: boolean): (() => void) | undefined => {
  const {f, w, ink} = filler(p, c, 62000), ph = runPhase(t), sk = runNosingY, nearX = c.x >= 0 ? 1 : -1;
  const zs = Array.from({length: 33}, (_, i) => 2.7 + (8.5 * i) / 32);
  // truss sides (x ±0.8), the far one first
  for (const X of [-0.8 * nearX, 0.8 * nearX]) {
    const top: V3[] = zs.map((z) => [X, sk(z) + 0.06, z]), bot: V3[] = zs.slice().reverse().map((z) => [X, sk(z) - 1.1, z]);
    if ((c.x - X) * X > 0 || X === -0.8 * nearX) { f(2100 + (X > 0 ? 0 : 1), X > 0 ? P.cladShade : P.clad, [...top, ...bot]); ink(2102 + (X > 0 ? 0 : 1), top, {color: P.riserLine, weight: 1.4}); }
  }
  const bal = (k: number, X: number) => {
    const R = X > 0 ? 0.62 : -0.62, si = -Math.sign(R), xs = X * 0.52 / 0.6;
    const parts = {
      skirt: () => {
        f(2110 + k * 30, X > 0 ? P.skirtShade : P.skirt, [...zs.map((z): V3 => [xs, sk(z) + 0.1, z]), ...zs.slice().reverse().map((z): V3 => [xs, sk(z) - 0.25, z])]);
        f(2111 + k * 30, P.clad, [...zs.map((z): V3 => [xs, sk(z) + 0.1, z]), ...zs.slice().reverse().map((z): V3 => [X, sk(z) + 0.12, z])]);
      },
      glass: () => {
        w(2112 + k * 30, P.glass, 95, [...zs.map((z): V3 => [X, sk(z) + 0.12, z]), ...zs.slice().reverse().map((z): V3 => [X, sk(z) + 0.92, z])], 0.1, 0.1);
        for (let i = 0; i < 7; i++) { const z = 4.8 + i * 1.0; ink(2113 + k * 30 + i, [[X, sk(z) + 0.12, z], [X, sk(z) + 0.92, z]], {color: P.glassEdge, weight: 1.2}); }
        // newel end on the landing side and its green arrow lamp (facing -z, the landing)
        w(2120 + k * 30, P.glass, 95, [[X, 0.12, 2.7], [X, 0.12, 4.0], [X, 0.92, 4.0], [X, 0.92, 3.1], [X, 0.78, 2.78], [X, 0.5, 2.64]], 0.1, 0.1);
        f(2121 + k * 30, '#2fbf5a', zq(2.69, X - 0.05, X + 0.05, 0.42, 0.52));
        washAt(p, 62000 + 2122 + k * 30, '#9dffb8', 70, (() => { const q = camPoint(c, [X, 0.47, 2.68]), u = camUnit(c, [X, 0.47, 2.68]); return q ? ell(q[0], q[1], 0.09 * u, 0.09 * u, 16) : []; })(), 0.4, 0.2);
        ink(2123 + k * 30, [[X - 0.03, 0.45, 2.685], [X, 0.49, 2.685], [X + 0.03, 0.45, 2.685]], {color: '#ffffff', weight: 1.6});
      },
      rail: () => {
        const rz = [2.64, 2.7, 2.8, 2.95, 3.1, ...zs.filter((z) => z > 3.1)];
        const ry = (z: number) => (z < 3.1 ? 0.95 - ((3.1 - z) / 0.46) ** 1.6 * 0.5 : sk(z) + 0.95);
        for (let i = 0; i + 1 < rz.length; i++) {
          const q = (x: number, y0: number, y1: number, x1 = x): V3[] => [[x, ry(rz[i]) + y0, rz[i]], [x, ry(rz[i + 1]) + y0, rz[i + 1]], [x1, ry(rz[i + 1]) + y1, rz[i + 1]], [x1, ry(rz[i]) + y1, rz[i]]];
          f(2125 + k * 30 + i * 0.001, P.rail, q(R, -0.03, 0.03));
          f(2125.0005 + k * 30 + i * 0.001, P.rail, q(R + si * 0.08, -0.03, 0.03));
          f(2125.0007 + k * 30 + i * 0.001, P.railHi, q(R, 0.03, 0.03, R + si * 0.08));
        }
        // travelling marks: 0.12 m pale dashes every 0.6 m on the rail top, moving up (-z) with the steps
        const mp = ((RUN_V * t) % 0.6 + 0.6) % 0.6;
        for (let i = 0; i < 15; i++) {
          const z0 = 3.2 + i * 0.6 - mp, z1 = z0 + 0.12;
          if (z0 < 3.1 || z1 > 11.1) continue;
          ink(2126 + k * 30 + i * 0.01, [[R + si * 0.04, ry(z0) + 0.032, z0], [R + si * 0.04, ry(z1) + 0.032, z1]], {color: '#d9e2e6', weight: 2.2});
        }
      },
    };
    return parts;
  };
  const far = bal(1, -0.6 * nearX), near = bal(0, 0.6 * nearX);
  far.skirt(); far.glass(); far.rail();
  near.skirt();
  // comb plates: top (z 3.9..4.0 on the landing) and bottom (z 10.8 on the ground floor)
  f(2190, P.comb, yq(0.004, -0.5, 0.5, 3.9, 4.0));
  f(2191, P.clad, yq(0.003, -0.8, 0.8, 2.7, 3.9));
  f(2192, P.comb, yq(-2.996, -0.5, 0.5, 10.8, 10.9));
  // moving steps, far to near from the lens: nosing n_j = 4.8 + 0.4 j - ph, tread back to n_j - 0.4 (clipped at the comb), riser below n_j
  const steps = Array.from({length: 19}, (_, i) => i - 2).map((j) => ({j, n: 4.8 + 0.4 * j - ph}))
    .filter(({n}) => n > 4.0 && n - 0.4 < 10.8).map((s) => ({...s, d: Math.hypot(c.x, c.y - sk(s.n), c.z - (s.n - 0.2))})).sort((a, b) => b.d - a.d);
  for (const {j, n} of steps) {
    const y = sk(n - 0.001 < 4.8 ? 4.8 : n), z1 = Math.max(4.0, n - 0.4), yn = sk(n + 0.4), s0 = 2200 + (j + 2) * 40;
    const yT = n <= 4.8 ? 0 : n >= 10.4 ? -3.0 : Math.max(-3.0, -(n - 4.8) * 0.5775);
    f(s0, P.tread, yq(yT, -0.5, 0.5, n, z1));
    for (let i = 0; i <= 12; i++) { const x = -0.46 + (0.92 * i) / 12; ink(s0 + 1 + i * 0.01, [[x, yT + 0.001, n], [x, yT + 0.001, z1 + 0.04]], {color: P.treadLine, weight: 1}); }
    f(s0 + 2, P.yellow, yq(yT + 0.002, -0.5, 0.5, z1 + 0.035, z1));
    f(s0 + 3, P.yellow, yq(yT + 0.002, -0.5, -0.47, n, z1));
    f(s0 + 4, P.yellow, yq(yT + 0.002, 0.47, 0.5, n, z1));
    const drop = yT - Math.max(-3.0, yn);
    if (drop > 0.01 && c.z > n) {
      f(s0 + 5, P.riser, zq(n, -0.5, 0.5, yT - drop, yT));
      for (let i = 0; i <= 16; i++) { const x = -0.48 + (0.96 * i) / 16; ink(s0 + 6 + i * 0.01, [[x, yT - drop, n + 0.001], [x, yT - 0.012, n + 0.001]], {color: P.riserLine, weight: 1}); }
      ink(s0 + 7, [[-0.5, yT, n], [0.5, yT, n]], {color: '#e9edf0', weight: 1.8});
    }
    void y;
  }
  const nearPaint = () => { near.glass(); near.rail(); };
  if (defer) return nearPaint;
  nearPaint();
  return undefined;
};

/** QA (W5.2 batch R, K0-02 acceptance): screen y of the near RUN handrail top where it crosses screen x `sx` (null if it does not), sampled
 *  along the flight; compare with a figure's shoulder line (a larger y = below the shoulders). */
export const runRailYAt = (c: YCam, sx: number): number | null => {
  const X = c.x >= 0 ? 0.62 : -0.62;
  let best: [number, number] | null = null;
  for (let z = 2.7; z <= 10; z += 0.02) {
    const q = camPoint(c, [X, runNosingY(z) + 0.98, z]);
    if (q && (!best || Math.abs(q[0] - sx) < Math.abs(best[0] - sx))) best = [q[0], q[1]];
  }
  return best && Math.abs(best[0] - sx) < 12 ? Math.round(best[1]) : null;
};
