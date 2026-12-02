import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import {circle3, circlePts, filler, h01, lens56, paintHalo, paintRamp, W56} from './cast56';

// EDU-EP56-LONG SET01 BOAT (Oᴮ; Film W3.1 look pass, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Set plans"). Split out of sets56.ts by Boss A0
// (W5.2, EDU-EP56-BOARD-R2 "Boss batches"); owner from here: batch A2 (30 Nov 2026: setups A, B, D, H, marks, the seaward
// and high plates, high rail and splash; `paintBoatBack` / `paintBoatRail` / `paintBoatFore` unchanged). World metres, +x right as seen from setup A, +y up, +z toward
// setup A. Prop positions moved from the brief for the frame are noted at each prop (estimates; measured frames win).

/** Setup seeded by A0 from the approved look frames (the others are in `SET01` below). SET01-C at the board's dolly end (z -1.35), eye
 *  1.35 (LF56-01; EDU-EP56-BOARD-R2 "How to read": SET01-C eye is 1.35 in every SET01-C shot). */
export const SET01_C = lens56(-0.6, 1.35, -1.35, 180);

/** Marks (feet, world m; brief "SET01 BOAT"). `BUBBLE_DECK` is the bubble centre `o` for bubble.ts: its floor sits 0.35 m above the deck,
 *  so a figure inside stands at y 0.35. */
export const JO_RAIL: V3 = [-0.6, 0, 0.35], TOM_RAIL: V3 = [0.9, 0, 0.7], BUBBLE_DECK: V3 = [-0.6, 1.2, 1.0];
/** The band eyelet on deck, on the outboard (camera) side toward Tom, and where the cup hangs on deck (gravity, not water): 0.19 m below the
 *  eyelet with the 0.40 m string looped once, so its foot stays above the caption band in SET01-A (foot y about 860; a full drop put it at 927). */
export const DECK_EYELET: V3 = [0.21, 0.85, 0.19], DECK_CUP: V3 = [0.25, 0.66, 0.16];
/** Where the holding hand of the SET01-D insert sits (0.5 m from the lens, just above rail height). */
export const HAND_D: V3 = [-0.6, 1.15, 0.35];
/** The five boat setups. A, C, D: inboard; B: out to sea; H: hero over the rail. A to D are f 1300. H keeps the brief's position but takes
 *  f 1000, pitch -62, hy 500 (brief: f 1300, -60): at those the splash sat at y 1054, under the caption band; now about 800. */
export const SET01 = {
  A: lens56(0.2, 1.45, -3.2, 180),
  B: lens56(1.6, 1.5, 4.5, -10),
  C: SET01_C,
  D: lens56(HAND_D[0], 1.2, HAND_D[2] - 0.5, 180),
  H: lens56(-0.6, 3.8, -1.6, 180, 1000, -62, 500),
} as const;
/** The low sun's bearing: 8 degrees above the horizon, toward -z (out over the sea). */
const SUN_EL = (8 * Math.PI) / 180;

// ---------------- SET01 BOAT ----------------
export const BOAT = {sky0: '#86aed3', sky1: '#f3d3a0', wall: '#efe2c4', wallShade: '#d6c49e', trim: '#3d5a78', deck: '#9a8268', deckSeam: '#6e5a46',
  rail: '#f4f4f0', railShade: '#9aa6b2', ring: '#e8612c'} as const;
/** SET01 back layers (sky, cabin wall, deck, props) for a camera looking inboard (yaw 180). */
export const paintBoatBack = (p: Painter, c: YCam, S = 57000) => {
  const F = filler(p, c, S);
  paintRamp(p, S, BOAT.sky0, BOAT.sky1, undefined, 14);
  for (let i = 0; i < 4; i++) washAt(p, S + 30 + i, '#fff3dc', 60, circlePts(200 + i * 480 + h01(S + i) * 200, 90 + h01(S + 9 + i) * 120, 220, 50, 20), 0.3, 0.3);
  // far sea seen past the cabin's ends, a gull
  F.f(40, '#2a6a98', [[-12, 1.35, 30], [12, 1.35, 30], [12, -2, 30], [-12, -2, 30]]);
  // cabin: wall at z 3.4, x -5..5, 0..2.3 m; roof slab; door; portholes; life ring; stains
  F.f(41, BOAT.wall, [[-5, 0, 3.4], [5, 0, 3.4], [5, 2.3, 3.4], [-5, 2.3, 3.4]]);
  for (let i = 0; i < 7; i++) { const x = -4.5 + i * 1.45 + h01(S + 50 + i) * 0.4; F.w(50 + i, BOAT.wallShade, 70, [[x, 2.25, 3.39], [x + 0.08, 2.25, 3.39], [x + 0.05, 0.6 + h01(S + 60 + i), 3.39], [x + 0.02, 0.6 + h01(S + 60 + i), 3.39]]); }
  F.w(70, '#fff4dc', 80, [[-5, 1.1, 3.39], [5, 1.4, 3.39], [5, 2.3, 3.39], [-5, 2.3, 3.39]]);
  F.f(71, BOAT.trim, [[-5.2, 2.3, 3.45], [5.2, 2.3, 3.45], [5.2, 2.42, 3.2], [-5.2, 2.42, 3.2]]);
  F.f(72, '#e9e3d3', [[-5.2, 2.42, 3.2], [5.2, 2.42, 3.2], [5.2, 2.5, 3.6], [-5.2, 2.5, 3.6]]);
  F.ink(73, [[-5, 2.95, 3.5], [5, 2.95, 3.5]], {color: '#8a9098', weight: 2, closed: false});
  for (let i = 0; i < 6; i++) F.ink(74 + i, [[-4.5 + i * 1.8, 2.5, 3.5], [-4.5 + i * 1.8, 2.95, 3.5]], {color: '#8a9098', weight: 2, closed: false});
  F.ink(80, [[-3.2, 2.5, 3.5], [-3.2, 3.6, 3.5]], {color: '#6a7078', weight: 3, closed: false});
  F.f(81, '#d8d0bf', [[0.1, 0, 3.39], [0.95, 0, 3.39], [0.95, 1.95, 3.39], [0.1, 1.95, 3.39]]);
  F.ink(82, [[0.1, 0, 3.38], [0.95, 0, 3.38], [0.95, 1.95, 3.38], [0.1, 1.95, 3.38]], {color: '#7c6a4c', weight: 1.6});
  F.f(83, '#5d4a2c', [[0.82, 0.95, 3.37], [0.9, 0.95, 3.37], [0.9, 1.0, 3.37], [0.82, 1.0, 3.37]]);
  for (const [k, x] of [[0, 1.6], [1, -2.6]] as const) {
    const port = circle3([x, 1.5, 3.38], 0.2, 'z', 24);
    F.f(84 + k * 3, '#2f4d6a', port); F.w(85 + k * 3, '#bfe0ff', 90, circle3([x - 0.05, 1.55, 3.37], 0.09, 'z', 16)); F.ink(86 + k * 3, port, {color: '#b98a3a', weight: 3});
  }
  // life ring (-1.6, 1.3, 3.39): orange with four white bands
  const ringO = circle3([-1.6, 1.3, 3.37], 0.34, 'z', 32), ringI = circle3([-1.6, 1.3, 3.36], 0.2, 'z', 24);
  F.f(95, BOAT.ring, ringO);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4, b = a + 0.32; F.f(96 + i, '#f6f1e6', [[-1.6 + 0.34 * Math.cos(a), 1.3 + 0.34 * Math.sin(a), 3.36], [-1.6 + 0.34 * Math.cos(b), 1.3 + 0.34 * Math.sin(b), 3.36], [-1.6 + 0.2 * Math.cos(b), 1.3 + 0.2 * Math.sin(b), 3.36], [-1.6 + 0.2 * Math.cos(a), 1.3 + 0.2 * Math.sin(a), 3.36]]); }
  F.f(100, BOAT.wall, ringI); F.ink(101, ringO, {color: '#7a2a10', weight: 1.6}); F.ink(102, ringI, {color: '#7a2a10', weight: 1.4});
  // deck y 0, boards along x
  F.f(110, BOAT.deck, [[-6, 0, -0.1], [6, 0, -0.1], [6, 0, 3.4], [-6, 0, 3.4]]);
  for (let i = 0; i < 9; i++) { const z = 0.2 + i * 0.36; F.ink(111 + i, [[-6, 0, z], [6, 0, z]], {color: BOAT.deckSeam, weight: 1.2, closed: false}); }
  F.w(125, '#5a4636', 90, [[-6, 0, 3.0], [6, 0, 3.0], [6, 0, 3.4], [-6, 0, 3.4]]);
  F.w(126, '#c9b08a', 70, [[-1.8, 0, 1.0], [0.6, 0, 1.0], [0.9, 0, 2.6], [-1.6, 0, 2.6]]); // wet patch catching the sky
  // R1 fix (LF56-01): the half-hidden blue cooler read as an unknown box and is gone; the wall carries plate seams, rivets and named props
  for (let i = 0; i < 8; i++) { const x = -4.4 + i * 1.24; F.ink(150 + i, [[x, 0.05, 3.385], [x, 2.28, 3.385]], {color: BOAT.wallShade, weight: 1.6, closed: false});
    for (let k = 0; k < 6; k++) F.f(200 + i * 6 + k, '#b8a67e', circle3([x + 0.05, 0.25 + k * 0.38, 3.38], 0.016, 'z', 8)); }
  F.f(160, '#c23a30', [[-0.75, 0.95, 3.36], [-0.5, 0.95, 3.36], [-0.5, 1.6, 3.36], [-0.75, 1.6, 3.36]]); // fire extinguisher
  F.f(161, '#2c2c2c', [[-0.69, 1.6, 3.35], [-0.56, 1.6, 3.35], [-0.56, 1.72, 3.35], [-0.69, 1.72, 3.35]]);
  F.ink(162, [[-0.56, 1.68, 3.34], [-0.44, 1.6, 3.34], [-0.45, 1.2, 3.34]], {color: '#222222', weight: 4, closed: false});
  F.f(163, '#f4ead0', [[-0.72, 1.2, 3.35], [-0.53, 1.2, 3.35], [-0.53, 1.36, 3.35], [-0.72, 1.36, 3.35]]);
  F.f(164, '#7c5a36', [[-3.9, 1.05, 3.37], [-3.0, 1.05, 3.37], [-3.0, 1.8, 3.37], [-3.9, 1.8, 3.37]]); // notice board with papers
  F.ink(163, [[-3.9, 1.05, 3.36], [-3.0, 1.05, 3.36], [-3.0, 1.8, 3.36], [-3.9, 1.8, 3.36]], {color: '#3f2a14', weight: 5});
  for (const [k, x, y] of [[0, -3.8, 1.32], [1, -3.45, 1.4], [2, -3.28, 1.1]] as const) { F.f(165 + k, '#f3eedd', [[x, y, 3.35], [x + 0.22, y + 0.02, 3.35], [x + 0.21, y + 0.31, 3.35], [x - 0.01, y + 0.29, 3.35]]);
    F.f(152 + k, '#c8302c', circle3([x + 0.1, y + 0.27, 3.34], 0.018, 'z', 8)); for (let j = 0; j < 4; j++) F.ink(400 + k * 5 + j, [[x + 0.03, y + 0.05 + j * 0.05, 3.34], [x + 0.18, y + 0.06 + j * 0.05, 3.34]], {color: '#8a8478', weight: 1.2, closed: false}); }
  for (let k = 0; k < 4; k++) F.ink(170 + k, circle3([2.35, 1.45, 3.35], 0.3 - k * 0.045, 'z', 24), {color: '#b8862e', weight: 5}); // coiled hose on a hook
  F.f(176, '#4a3a28', circle3([2.35, 1.76, 3.34], 0.05, 'z', 10));
  F.ink(177, [[-5, 2.12, 3.36], [5, 2.12, 3.36]], {color: '#8d98a2', weight: 7, closed: false}); // pipe run
  for (let i = 0; i < 7; i++) F.f(178 + i, '#5d6872', circle3([-4.2 + i * 1.4, 2.12, 3.34], 0.055, 'z', 10));
  const rope = circle3([0.9, 0.06, 2.8], 0.26, 'y', 22);
  F.f(133, '#c8a86a', rope); for (let i = 0; i < 3; i++) F.ink(134 + i, circle3([0.9, 0.07 + i * 0.03, 2.8], 0.22 - i * 0.06, 'y', 18), {color: '#7a5a2a', weight: 1.4});
  F.ink(140, [[2.4, 0, 3.3], [2.0, 2.6, 3.3]], {color: '#2a2a2a', weight: 3, closed: false});
  F.ink(141, [[2.0, 2.6, 3.3], [1.4, 3.4, 3.2]], {color: '#2a2a2a', weight: 1.5, closed: false});
};
/** SET01 front layer: the port rail at z 0 (top y 1.0) with stanchions every 0.5 m. */
export const paintBoatRail = (p: Painter, c: YCam, S = 57300) => {
  const F = filler(p, c, S);
  for (let i = 0; i < 13; i++) { const x = -3 + i * 0.5; F.f(i, BOAT.rail, [[x - 0.018, -0.2, 0], [x + 0.018, -0.2, 0], [x + 0.018, 1, 0], [x - 0.018, 1, 0]]); }
  F.f(20, BOAT.rail, [[-4, 0.97, 0], [4, 0.97, 0], [4, 1.03, 0], [-4, 1.03, 0]]);
  F.f(21, BOAT.railShade, [[-4, 0.97, 0], [4, 0.97, 0], [4, 0.985, 0], [-4, 0.985, 0]]);
  F.f(22, '#fffaf0', [[-4, 1.018, 0], [4, 1.018, 0], [4, 1.03, 0], [-4, 1.03, 0]]);
  F.f(23, BOAT.rail, [[-4, 0.5, 0], [4, 0.5, 0], [4, 0.53, 0], [-4, 0.53, 0]]);
};
/** SET01 near foreground (screen space, darker and low contrast, UT12a): a mooring line and net floats hanging at the frame edges. */
export const paintBoatFore = (p: Painter, S = 57360) => {
  // a coiled mooring line hanging from a cleat on the near side (lower left), rope tan with a dark twist
  for (let i = 0; i < 4; i++) {
    const loop = circlePts(170 + i * 9, 830 + i * 6, 120 - i * 10, 160 - i * 14, 36);
    inkLine(p, S + i * 3, loop, {weight: 24, color: '#4a3a24', curve: 0.2, still: true});
    inkLine(p, S + i * 3 + 1, loop, {weight: 15, color: '#8a7048', curve: 0.2, still: true});
  }
  hardFill(p, S + 30, '#2e2a26', [[96, 650], [250, 650], [236, 694], [110, 694]]);
  hardFill(p, S + 31, '#454038', [[80, 628], [266, 628], [250, 654], [96, 654]]);
};

// ---------------- SET01-B (out to sea) and SET01-H (hero, from above) ----------------
export const SEA56 = {far: '#2c6f96', near: '#174a70', glit: '#ffd78a', hull: '#eef0ec', stripe: '#3d5a78'} as const;
/** SET01-B back layers: late sky, low sun and gulls, the sea with its glitter path, the deck out to the rail. Order for B (the camera is
 *  inboard, so the rail is behind the figures): this, `paintBoatRail`, then figures and the bubble. */
export const paintBoatSeaward = (p: Painter, c: YCam, S = 57500) => {
  const F = filler(p, c, S), hz = c.hy, sun = camPoint(c, [c.x, c.y + 400 * Math.tan(SUN_EL), c.z - 400])!;
  paintRamp(p, S, '#7fa7c9', '#f6c98a', undefined, 12, W56, hz);
  paintHalo(p, S + 20, sun, 230, '#ffe6b0', 120, 6);
  hardFill(p, S + 30, '#fff2cc', circlePts(sun[0], sun[1], 48));
  for (let i = 0; i < 5; i++) washAt(p, S + 31 + i, i % 2 ? '#fbe3c0' : '#c9a6a0', 75, circlePts(140 + i * 430 + h01(S + i) * 160, hz - 60 - h01(S + 9 + i) * 220, 190 + h01(S + 20 + i) * 90, 16, 20), 0.3, 0.3);
  for (const [i, [x, y, r]] of ([[420, 190, 26], [492, 232, 17], [1500, 140, 21]] as const).entries()) inkLine(p, S + 40 + i, [[x - r, y + r * 0.2], [x - r * 0.4, y - r * 0.35], [x, y], [x + r * 0.4, y - r * 0.35], [x + r, y + r * 0.2]], {closed: false, weight: 3, color: '#4a5a6a', curve: 0.3, still: true});
  for (let i = 0; i < 10; i++) { const y0 = hz + ((1080 - hz) * i * i) / 100, y1 = hz + ((1080 - hz) * (i + 1) * (i + 1)) / 100;
    hardFill(p, S + 50 + i, mixColor(SEA56.far, SEA56.near, i / 9), [[-20, y0], [W56 + 20, y0], [W56 + 20, y1 + 2], [-20, y1 + 2]]); }
  inkLine(p, S + 61, [[-20, hz], [W56 + 20, hz]], {closed: false, weight: 2, color: '#f8e2b8', curve: 0, still: true});
  for (let i = 0; i < 60; i++) { const e = h01(S + 100 + i), y = hz + 8 + e * e * 420, w = 12 + e * 70, x = sun[0] + (h01(S + 200 + i) - 0.5) * (70 + e * 420);
    hardFill(p, S + 100 + i, i % 3 ? SEA56.glit : '#fff4d4', [[x - w / 2, y], [x, y - 2 - e * 4], [x + w / 2, y], [x, y + 2 + e * 3]]); }
  for (let i = 0; i < 28; i++) { const e = h01(S + 300 + i), y = hz + 20 + e * 400, x = h01(S + 330 + i) * W56; inkLine(p, S + 300 + i, [[x, y], [x + 25 + e * 60, y - 3], [x + 55 + e * 120, y]], {closed: false, weight: 2 + e * 2, color: '#5f9abc', curve: 0.3, still: true}); }
  // deck y 0 from the rail inboard, boards along x, a wet patch, a coil by the rail and a bucket
  F.f(400, BOAT.deck, [[-6, 0, -0.1], [6, 0, -0.1], [6, 0, 4.4], [-6, 0, 4.4]]);
  for (let i = 0; i < 11; i++) F.ink(401 + i, [[-6, 0, 0.2 + i * 0.36], [6, 0, 0.2 + i * 0.36]], {color: BOAT.deckSeam, weight: 1.4, closed: false});
  F.w(415, '#e8c690', 80, [[-0.4, 0, 0.1], [1.4, 0, 0.1], [1.1, 0, 2.2], [-0.1, 0, 2.0]]);
  F.f(416, '#c8a86a', circle3([-2.2, 0.05, 0.8], 0.28, 'y', 24));
  for (let i = 0; i < 3; i++) F.ink(417 + i, circle3([-2.2, 0.07 + i * 0.025, 0.8], 0.24 - i * 0.065, 'y', 20), {color: '#7a5a2a', weight: 2});
  F.f(420, '#3d6a8c', [[1.75, 0, 0.45], [2.05, 0, 0.45], [2.09, 0.32, 0.45], [1.71, 0.32, 0.45]]);
  F.f(421, '#2a4a66', circle3([1.9, 0.32, 0.45], 0.19, 'y', 18));
};
/** SET01-H back layers, seen from outboard looking down: sea, hull side, deck, cabin foot. Then the deck figures (Tom), then
 *  `paintBoatRailHigh`, then the bubble (it hops the rail toward the lens) and `paintBoatSplash` when it hits the water. */
export const paintBoatHigh = (p: Painter, c: YCam, S = 57700) => {
  const F = filler(p, c, S);
  paintRamp(p, S, SEA56.far, SEA56.near, undefined, 10);
  for (let i = 0; i < 34; i++) { const x = -3.4 + h01(S + 20 + i) * 5.6, z = -0.15 - h01(S + 60 + i) * 1.5, w = 0.12 + h01(S + 100 + i) * 0.3;
    F.ink(20 + i, [[x, -1.6, z], [x + w / 2, -1.6, z - 0.05], [x + w, -1.6, z]], {color: i % 4 ? '#5f9abc' : SEA56.glit, weight: 3, closed: false}); }
  // hull side from the deck edge to the water
  F.f(70, SEA56.hull, [[-6, 0, -0.1], [6, 0, -0.1], [6, -1.6, -0.1], [-6, -1.6, -0.1]]);
  F.f(71, SEA56.stripe, [[-6, -0.5, -0.11], [6, -0.5, -0.11], [6, -0.75, -0.11], [-6, -0.75, -0.11]]);
  F.w(72, '#8fa0b0', 110, [[-6, -1.1, -0.11], [6, -1.1, -0.11], [6, -1.6, -0.11], [-6, -1.6, -0.11]]);
  F.ink(73, [[-6, -1.6, -0.12], [6, -1.6, -0.12]], {color: '#e8f4ff', weight: 6, closed: false});
  // deck, boards, wet patch, coil, cabin wall foot with the life ring
  F.f(80, BOAT.deck, [[-6, 0, -0.1], [6, 0, -0.1], [9, 0, 3.4], [-9, 0, 3.4]]);
  for (let i = 0; i < 9; i++) F.ink(81 + i, [[-6, 0, 0.2 + i * 0.36], [6, 0, 0.2 + i * 0.36]], {color: BOAT.deckSeam, weight: 1.6, closed: false});
  F.w(95, '#c9b08a', 80, [[-1.8, 0, 0.5], [0.6, 0, 0.5], [0.9, 0, 2.2], [-1.6, 0, 2.2]]);
  F.f(96, '#c8a86a', circle3([1.6, 0.04, 2.0], 0.28, 'y', 24));
  for (let i = 0; i < 3; i++) F.ink(97 + i, circle3([1.6, 0.06 + i * 0.02, 2.0], 0.24 - i * 0.065, 'y', 20), {color: '#7a5a2a', weight: 2});
  F.f(100, BOAT.wall, [[-9, 0, 3.4], [9, 0, 3.4], [9, 2.3, 3.4], [-9, 2.3, 3.4]]);
  F.ink(101, [[-9, 0, 3.38], [9, 0, 3.38]], {color: '#7c6a4c', weight: 3, closed: false});
  F.f(102, BOAT.ring, circle3([-1.6, 1.0, 3.37], 0.34, 'z', 28));
  F.f(103, BOAT.wall, circle3([-1.6, 1.0, 3.36], 0.2, 'z', 22));
};
/** The port rail seen from above: stanchions and a top rail with a visible top face. */
export const paintBoatRailHigh = (p: Painter, c: YCam, S = 57850) => {
  const F = filler(p, c, S);
  for (let i = 0; i < 13; i++) { const x = -3 + i * 0.5; F.f(i, BOAT.railShade, [[x - 0.018, 0, 0], [x + 0.018, 0, 0], [x + 0.018, 1, 0], [x - 0.018, 1, 0]]); }
  F.f(20, BOAT.railShade, [[-4, 0.95, -0.035], [4, 0.95, -0.035], [4, 1.02, -0.035], [-4, 1.02, -0.035]]);
  F.f(21, BOAT.rail, [[-4, 1.02, -0.035], [4, 1.02, -0.035], [4, 1.02, 0.035], [-4, 1.02, 0.035]]);
  F.ink(22, [[-4, 1.02, -0.035], [4, 1.02, -0.035]], {color: '#6a7686', weight: 2, closed: false});
  F.f(23, BOAT.rail, [[-4, 0.5, -0.02], [4, 0.5, -0.02], [4, 0.52, 0.02], [-4, 0.52, 0.02]]);
};
/** The splash where the bubble meets the sea (picture px `at`, half width `r`): `u` 0..1 crown rising, then rings spreading. */
export const paintBoatSplash = (p: Painter, at: Pt, r: number, u: number, S = 57900) => {
  if (u <= 0 || u >= 1) return;
  const [x, y] = at;
  for (let k = 0; k < 3; k++) { const rr = r * (0.6 + u * (1 + k * 0.45)); inkLine(p, S + k, circlePts(x, y, rr, rr * 0.34, 40), {weight: 2 + 6 * (1 - u), color: '#e8f4ff', curve: 0, still: true}); }
  const h = Math.sin(Math.min(1, u * 1.6) * Math.PI);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, d = r * (0.8 + u * 0.7), px = x + d * Math.cos(a), py = y + d * 0.34 * Math.sin(a) - h * r * (0.5 + h01(S + 10 + i) * 0.7);
    hardFill(p, S + 10 + i, '#f4fbff', circlePts(px, py, r * 0.05 * (1 - u * 0.5), r * 0.09 * (1 - u * 0.5), 10)); }
};
