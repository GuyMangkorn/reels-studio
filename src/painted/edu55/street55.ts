import {type CastDef} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {add3, type V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circle3, filler, xq, yq, zq} from './cast55';
import {PORCH_PAL, keySvgFor, porchKeyHand, type PorchPal} from './set-porch';
import type {Vec55} from './shots55';

// EDU-EP55-SHORT W5.2 batch P2 (Boss, 30 Nov 2026; EDU-EP55-BOARD-R3): the porch seen looking OUT toward the street, the across-street
// house, the UNCLE (`man-elder + home-lounge, new: garden hose`) and his water arc (B04-SH03), plus the door-lens set for B03-SH01, B03-SH04
// and B04-SH02 (the lens behind the unpainted door leaf: SET-PORCH's facade would stand in front of that lens, so these shots paint this
// set instead). Same Oᴴ space, palette and coordinates as `set-porch.ts` (`paintPorchSet`), which stays the set for the shots that look at
// the door. Also the small Bank helpers the P2 porch shots share (key from a mitten fist, the key ring at figure scale, the door leaf over
// the B02-SH03 grade). Pure functions of their inputs; shot clocks come in as `local`.

// ------------------------------------------------------------------------------------------------ UNCLE and the hose
export const UNCLE: CastDef = dress(PEOPLE['man-elder'], 'home-lounge');
/** Feet on his front apron across the street (block: (-1.5, 0, 12.5)). */
export const UNCLE_AT: V3 = [-1.5, 0, 12.5];
/** Facing +x: profile to CAM-OTS-STREET, toward the pots and the arc (the block's "facing -x" would turn his back on the arc, which lands
 *  1.2 m to his +x: P2 deviation 1). */
export const UNCLE_FACING: [number, number] = [1, 0];
/** Nozzle in his two hands at 0.9 m, 0.4 m in front of him. */
export const NOZZLE: V3 = [-1.1, 0.9, 12.45];
/** The arc lands in the third pot on the apron edge (block: (-0.3, 0, 11.6)): the pots stand on the apron at z 11.9, and the block's 0.8 m
 *  throw read as a 50 px smudge at 12 m (P2 v2), so the throw is 1.4 m (deviation 2). */
export const ARC_END: V3 = [0.3, 0.24, 11.9];
export const ARC_TOP = 1.5;
const POTS: [number, number, number][] = [[-0.95, 0.26, 0.2], [-0.3, 0.32, 0.24], [0.3, 0.24, 0.18], [0.75, 0.28, 0.2]]; // x, height, radius

/** Where the hose man stands and waters: the across-street uncle (`FAR`, as built) or the fix-2 next-door neighbour (`NEAR`). */
export type HoseGeo = {at: V3; facing: [number, number]; nozzle: V3; arcEnd: V3; top: number; hose: V3[]};
export const FAR: HoseGeo = {at: UNCLE_AT, facing: UNCLE_FACING, nozzle: NOZZLE, arcEnd: ARC_END, top: ARC_TOP,
  hose: [add3(NOZZLE, [-0.12, -0.05, 0]), [-1.35, 0.35, 12.55], [-1.6, 0.01, 12.75], [-2.4, 0.01, 12.85], [-2.7, 0.6, 12.98]]};
/** Fix 2 (viewer check draft r1, B04-SH03: "no neighbour or hose readable, a few pixels inside a distant arch"): the neighbour waters the
 *  pots in the next-door front yard beyond a see-through side railing (x 1.3), about 3 m from the B04-SH03 lens, three-quarter toward it,
 *  the arc thrown toward screen right into the pots by the railing. Yard ground y -0.15. */
export const NEAR: HoseGeo = {at: [1.95, -0.15, 3.3], facing: [-0.8, -0.6], nozzle: [1.6, 0.78, 3.0], arcEnd: [1.02, 0.22, 2.85], top: 1.2,
  hose: [[1.48, 0.73, 3.02], [1.75, 0.35, 3.2], [1.95, -0.14, 3.55], [2.6, -0.14, 3.9], [2.9, 0.4, 4.3]]};
export const NEAR_POTS: [number, number, number, number][] = [[1.02, 2.85, 0.3, 0.17], [1.38, 2.6, 0.24, 0.14], [0.98, 3.35, 0.26, 0.15]]; // x, z, height, radius

/** A point on the water arc, u 0 (nozzle) .. 1 (pot): straight in plan, a parabola in height with its top at `g.top`. */
export const arcAt = (u: number, g: HoseGeo = FAR): V3 => {
  const NOZZLE = g.nozzle, ARC_END = g.arcEnd, ARC_TOP = g.top;
  const y0 = NOZZLE[1], y1 = ARC_END[1];
  // y(u) = y0 (1-u) + y1 u + k u (1-u), k so the top is ARC_TOP (closed form of the vertex height)
  let lo = 0, hi = 20;
  for (let i = 0; i < 40; i++) {
    const k = (lo + hi) / 2, us = Math.min(1, Math.max(0, (k + y1 - y0) / (2 * k))), top = y0 * (1 - us) + y1 * us + k * us * (1 - us);
    if (top > ARC_TOP) hi = k; else lo = k;
  }
  const k = (lo + hi) / 2;
  return [NOZZLE[0] + (ARC_END[0] - NOZZLE[0]) * u, y0 * (1 - u) + y1 * u + k * u * (1 - u), NOZZLE[2] + (ARC_END[2] - NOZZLE[2]) * u];
};

const hash = (k: number, s: number) => { const x = Math.sin(k * 91.7 + s * 47.3) * 43758.5453; return x - Math.floor(x); };

/** The uncle in profile watering, then the hose line and the bright arc with its 4-frame sparkle flicker and the splash on the pot. */
export const paintUncleHose = (p: Painter, c: YCam, local: number, S = 57000, g: HoseGeo = FAR) => {
  const NOZZLE = g.nozzle, ARC_END = g.arcEnd, arcAt_ = (t: number) => arcAt(t, g);
  const back3: V3 = add3(NOZZLE, [g.facing[0] * -0.12, -0.03, g.facing[1] * -0.12]);
  const u = camUnit(c, g.at), hand = camPoint(c, NOZZLE, 0.05), back = camPoint(c, back3, 0.05);
  // hose: from the nozzle down to the ground and back to a tap on his house wall (green rubber, slack)
  const hoseW = g.hose;
  const hq = hoseW.map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
  const a = paintFigureAt(p, c, UNCLE, {at: g.at, facing: g.facing, pose: 'P01', face: 'neutral', faceState: {look: [0.4, 0.4]}, t: local / 30 + 1.7, seed: S + 100,
    pitchCue: false, shadow: {op: 55},
    fig: {...(hand ? {rArm: {to: hand, exact: true, fist: mittenThumbSide('right', 'back')}} : {}), ...(back ? {lArm: {to: back, exact: true, fist: mittenThumbSide('left', 'back')}} : {})}});
  if (hq.length > 1) inkLine(p, S + 10, hq, {closed: false, weight: Math.max(2, 0.025 * u), color: '#3f7a3a', curve: 0.5});
  // the arc: a soft wide glow, the white core, then sparkle beads that jump every 4 frames
  const step = Math.floor(local / 4), N = 26, pts: Pt[] = [];
  for (let i = 0; i <= N; i++) { const q = camPoint(c, arcAt_(i / N), 0.05); if (q) pts.push(q); }
  const w = Math.max(4, 0.06 * u);
  if (pts.length > 1) {
    washAt(p, S + 19, '#fffaf0', 150, [...pts.map(([x, y]): Pt => [x, y - w * 2.5]), ...pts.slice().reverse().map(([x, y]): Pt => [x, y + w * 2.5])], 0.5, 0.1);
    // fix 2: the near arc gets a blue rim so the water reads against the peach sky (the far arc as built)
    inkLine(p, S + 20, pts, {closed: false, weight: w * 2.2, color: g === FAR ? '#fff3d6' : '#5aa9e0', curve: 0.4});
    inkLine(p, S + 21, pts, {closed: false, weight: w * 1.2, color: g === FAR ? '#ffffff' : '#eaf7ff', curve: 0.4});
    inkLine(p, S + 22, pts.slice(0, Math.ceil(pts.length * 0.7)), {closed: false, weight: Math.max(1.2, w * 0.3), color: '#d9f1ff', curve: 0.4});
  }
  for (let i = 0; i < 16; i++) {
    const t0 = hash(i, step), q = camPoint(c, add3(arcAt_(t0), [0, 0.03 * (hash(i, step + 7) - 0.5), 0.03 * (hash(i, step + 3) - 0.5)]), 0.05);
    if (q) hardFill(p, S + 30 + i, i % 3 ? '#ffffff' : '#fff1b8', ell(q[0], q[1], w * (0.5 + 0.6 * hash(i, step + 11)), w * (0.5 + 0.6 * hash(i, step + 11)), 8));
  }
  // splash on the pot leaves
  for (let i = 0; i < 8; i++) {
    const ang = Math.PI * (0.15 + 0.7 * hash(i, step + 5)), r = 0.08 + 0.1 * hash(i, step + 9);
    const q = camPoint(c, add3(ARC_END, [r * Math.cos(ang) * (i % 2 ? 1 : -1), r * Math.sin(ang) * 0.8, 0]), 0.05);
    if (q) hardFill(p, S + 50 + i, '#ffffff', ell(q[0], q[1], w * 0.55, w * 0.55, 8));
  }
  return {uncle: a, arcTop: camPoint(c, arcAt_(0.42), 0.05), nozzle: hand};
};

// ------------------------------------------------------------------------------------------------ the street side of the porch
export type LookOut = {cam: YCam; pal?: PorchPal; seed?: number; /** B04-SH03: the uncle, the pots' water and the arc at this local frame */ uncle?: number;
  /** fix 2, B04-SH03: the next-door neighbour (`NEAR`) watering at this local frame, instead of the far uncle */ neighbour?: number;
  /** door-lens shots: the inside face of the door frame and the hall wall round the opening (the leaf itself is not painted) */ portal?: boolean};

/**
 * The porch seen from the door looking out (sky, the across-street houses with the uncle's front, his pots, the street, the yard wall
 * and gate, the yard, the porch roof and tiles), back to front. `portal` adds the door frame's inside face and the hall wall round it,
 * painted last (nearest the lens).
 */
export const paintLookOut = (p: Painter, o: LookOut) => {
  const c = o.cam, P = o.pal ?? PORCH_PAL, S = (o.seed ?? 0) + 56000, {f, w, ink} = filler(p, c, S);
  hardFill(p, S + 1, P.sky, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  washAt(p, S + 2, P.skyLow, 120, [[-50, 700], [1130, 700], [1130, 1300], [-50, 1300]], 0.4, 0.2);
  // power pole and wires over the soi (a Thai street read at a glance)
  f(3, '#9d978c', zq(11.6, 2.3, 2.5, -0.15, 7.5));
  for (const [k, y] of [6.9, 7.1, 7.25].entries()) ink(4 + k, [[-14, y - 0.5, 12.2], [2.4, y, 11.6], [14, y - 0.4, 11.0]], {weight: 1.2, color: '#5e564c', closed: false});
  // across-street row (z 13): four fronts, the uncle's (x -4 .. 0.6) cream with a green gate and a tap
  const fronts: [number, number, string, number][] = [[-14, -4, '#e3cba7', 4.2], [-4, 0.6, '#efe2c8', 3.6], [0.6, 4.6, '#d9c3a8', 4.0], [4.6, 10, '#e7d3b2', 3.8]];
  for (const [k, [x0, x1, col, h]] of fronts.entries()) {
    f(10 + k, col, zq(13, x0, x1, 0, h));
    f(14 + k, '#a2654a', zq(12.9, x0 - 0.1, x1 + 0.1, h, h + 0.25));
    w(18 + k, P.farShade, 120, zq(12.99, x0, x1, 0, 1.0), 0.3, 0.2);
    for (let j = 0; j < 2; j++) {
      const wx = x0 + (x1 - x0) * (0.2 + 0.45 * j), win = zq(12.98, wx, wx + 1.1, 1.5, 2.5);
      f(22 + k * 2 + j, '#6f6a62', win);
      for (let b = 1; b < 5; b++) ink(30 + k * 10 + j * 5 + b, [[wx + b * 0.22, 1.5, 12.97], [wx + b * 0.22, 2.5, 12.97]], {weight: 1, color: '#3c3a36', closed: false});
    }
  }
  // the uncle's shaded carport opening behind the pots (a dark ground so the white arc reads as the brightest thing over there)
  f(68, '#6d5c4b', zq(12.975, -1.6, 1.3, 0, 2.3));
  w(69, '#4e4134', 160, zq(12.974, -1.6, 1.3, 1.6, 2.3), 0.3, 0.2);
  // the uncle's gate (open leaf folded back) and his tap on the wall
  f(70, '#4f7d55', zq(12.96, -3.6, -2.8, 0, 1.4));
  for (let b = 0; b < 5; b++) ink(71 + b, [[-3.55 + b * 0.18, 0.05, 12.95], [-3.55 + b * 0.18, 1.35, 12.95]], {weight: 1, color: '#2e4a33', closed: false});
  f(77, '#9a9a94', zq(12.95, -2.78, -2.62, 0.5, 0.66));
  // frangipani over the wall, a mango tree to the right
  w(80, '#6f8a4e', 200, circle3([-5.2, 3.6, 12.9], 1.5, 'z', 18, 1.1));
  w(81, '#f4efe2', 160, circle3([-5.0, 3.8, 12.85], 0.5, 'z', 12, 0.35));
  w(82, '#5b7a40', 210, circle3([6.0, 4.0, 12.9], 1.8, 'z', 18, 1.3));
  // his apron (y 0, z 11.8 .. 13) and the kerb face down to the street
  f(85, '#bdb3a4', yq(0, -14, 10, 11.8, 12.99));
  f(86, '#a59c90', zq(11.8, -14, 10, -0.15, 0));
  // street (asphalt, y -0.15) with a sun band
  f(90, P.street, yq(-0.15, -14, 10, 5.0, 11.8));
  w(91, P.sun, 70, yq(-0.149, -14, 10, 7.5, 10.5), 0.3, 0.2);
  // uncle and arc between the apron and the pots (pots nearer the lens)
  if (o.uncle !== undefined) paintUncleHose(p, c, o.uncle, S + 1000);
  for (const [k, [x, h, r]] of POTS.entries()) {
    const z = 11.9;
    w(100 + k, '#3b2a1e', 80, yq(0.002, x - r * 1.2, x + r * 1.2, z - 0.1, z + 0.1), 0.3, 0.2);
    f(104 + k, '#b5653e', [[x - r, 0, z], [x + r, 0, z], [x + r * 1.2, h, z], [x - r * 1.2, h, z]]);
    f(108 + k, '#9a5233', [[x - r * 1.25, h - 0.04, z - 0.001], [x + r * 1.25, h - 0.04, z - 0.001], [x + r * 1.25, h, z - 0.001], [x - r * 1.25, h, z - 0.001]]);
    w(112 + k, k % 2 ? '#4f8a3a' : '#5d9a44', 230, circle3([x, h + r * 0.9, z - 0.01], r * 1.3, 'z', 14, r * 1.0), 0.15, 0.2);
  }
  if (o.uncle !== undefined) {
    // the arc lands in the second pot: wet sheen on the leaves (drawn over the pot)
    const q = camPoint(c, ARC_END, 0.05);
    if (q) washAt(p, S + 120, '#e9f6ff', 150, ell(q[0], q[1], 0.18 * camUnit(c, ARC_END), 0.06 * camUnit(c, ARC_END), 12), 0.2, 0.2);
  }
  // yard wall with the low steel gate (z 5), yard and its sun, as SET-PORCH
  f(130, P.yardWall, zq(5.0, -6, 6, -0.15, 1.0));
  f(131, '#bda98a', zq(4.98, -6, 6, 0.9, 1.0));
  for (let k = 0; k < 9; k++) f(132 + k * 0.1, '#5b5a57', zq(4.97, -1.0 + k * 0.25, -0.97 + k * 0.25, -0.15, 0.95));
  f(140, P.yard, yq(-0.15, -6, 6, 2.0, 5.0));
  w(141, P.sun, 120, yq(-0.149, -6, 6, 2.2, 4.9), 0.3, 0.2);
  f(142, '#9d8f7c', zq(2.05, -2.4, 2.4, -0.15, 0));
  if (o.neighbour !== undefined) paintNeighbour(p, c, o.neighbour, S + 3000);
  // porch tiles (z 0 .. 2.05) with the sun band and grout, roof soffit (y 2.7) and its edge beam
  f(150, P.tile, yq(0, -2.4, 2.4, 0, 2.05));
  w(151, P.sun, 140, [[-2.4, 0.001, 0.9], [2.4, 0.001, 0.5], [2.4, 0.001, 2.05], [-2.4, 0.001, 2.05]], 0.3, 0.2);
  for (let k = 1; k < 7; k++) ink(160 + k, [[-2.4, 0.002, k * 0.3], [2.4, 0.002, k * 0.3]], {weight: 0.9, color: P.grout});
  for (let k = -7; k <= 7; k++) ink(180 + k, [[k * 0.3, 0.002, 0], [k * 0.3, 0.002, 2.05]], {weight: 0.9, color: P.grout});
  f(200, P.soffit, yq(2.7, -2.4, 2.4, 0, 2.05));
  f(201, '#8c7560', zq(2.05, -2.4, 2.4, 2.55, 2.7));
  for (let k = 0; k < 5; k++) ink(202 + k, [[-2.4, 2.699, 0.4 * k + 0.2], [2.4, 2.699, 0.4 * k + 0.2]], {weight: 0.9, color: '#8a705a', closed: false});
  if (!o.portal && c.z < 0) {
    // door-lens shots without the frame (F04): the porch floor and roof carry on behind the threshold, so no sky shows under or over
    f(210, P.tile, yq(0, -2.4, 2.4, -2.2, 0));
    for (let k = -7; k < 0; k++) ink(211 + k + 7, [[-2.4, 0.002, k * 0.3], [2.4, 0.002, k * 0.3]], {weight: 0.9, color: P.grout});
    for (let k = -7; k <= 7; k++) ink(230 + k + 7, [[k * 0.3, 0.002, -2.2], [k * 0.3, 0.002, 0]], {weight: 0.9, color: P.grout});
    // and out past its +-2.4 ends, which these wider lenses see
    f(250, P.soffit, yq(2.7, -4.5, 4.5, -2.2, 2.05));
    f(251, '#8c7560', zq(2.05, -4.5, 4.5, 2.55, 2.7));
    for (let k = 0; k < 5; k++) ink(252 + k, [[-4.5, 2.699, 0.4 * k + 0.2], [4.5, 2.699, 0.4 * k + 0.2]], {weight: 0.9, color: '#8a705a', closed: false});
  }
  if (o.portal) {
    // inside face of the door frame (jambs 0.45 .. 0.53, head 2.1 .. 2.18, 0.12 deep) and the hall wall round it, in the house's shade
    f(220, '#6e5a48', zq(-0.12, 0.53, 2.6, -0.2, 3.2));
    f(221, '#6e5a48', zq(-0.12, -2.6, -0.53, -0.2, 3.2));
    f(222, '#6e5a48', zq(-0.12, -0.53, 0.53, 2.18, 3.2));
    f(223, '#b9b1a3', xq(0.45, -0.12, 0.004, 0, 2.1));
    f(224, '#b9b1a3', xq(-0.45, -0.12, 0.004, 0, 2.1));
    f(225, '#a69e90', yq(2.1, -0.45, 0.45, -0.12, 0.004));
    f(226, '#cfc7b8', zq(-0.121, 0.45, 0.53, 0, 2.18));
    f(227, '#cfc7b8', zq(-0.121, -0.53, -0.45, 0, 2.18));
    f(228, '#cfc7b8', zq(-0.121, -0.53, 0.53, 2.1, 2.18));
  }
};

// ------------------------------------------------------------------------------------------------ Bank helpers for the P2 porch shots
/** The big brass key from a mitten fist (`fist`, world) to its tip, as crisp vector marks over the canvas (the LF55-04 pattern). */
export const fistKeyVec = (c: YCam, fist: V3, tip: V3, scale = 1): Vec55[] => {
  const key = keySvgFor(c, {...porchKeyHand(), pinch: fist, tip}, scale);
  return key ? [{pts: key.blade, fill: PORCH_PAL.brass, stroke: '#4a3510', w: Math.max(1.5, 3 * scale)}, {pts: [key.hi[0], key.hi[1]], stroke: PORCH_PAL.brassHi, w: Math.max(1.5, 4 * scale), closed: false}] : [];
};

/** Bank's 13-key ring hanging under a fist at figure scale (the B01-SH01 drawing, weights scaled by the camera's px per metre at the ring). */
export const paintFigureRing = (p: Painter, c: YCam, ringC: V3, local: number, S: number, swing = 1) => {
  const k0 = camUnit(c, ringC) / 1046;
  for (let k = 0; k < 13; k++) {
    const ang = -0.9 + k * (2.07 / 13), r0: V3 = add3(ringC, [0, -0.022 * Math.cos(ang), 0.022 * Math.sin(ang)]);
    const sw = 0.006 * swing * Math.sin(local * 1.3 + k);
    const r1: V3 = add3(r0, [0.004 * (k % 3) + sw, (-0.05 - 0.006 * (k % 2)) * 1.35, 0.018 * Math.sin(ang)]);
    const a0 = camPoint(c, r0, 0.05), a1 = camPoint(c, r1, 0.05);
    if (a0 && a1) inkLine(p, S + k, [a0, a1], {closed: false, weight: Math.max(2, 10 * k0), color: PORCH_PAL.brass, curve: 0});
    if (a1) hardFill(p, S + 20 + k, PORCH_PAL.brass, ell(a1[0], a1[1], Math.max(1.5, 6 * k0), Math.max(1.5, 6 * k0), 8));
  }
  const ring = circle3(ringC, 0.022, 'x', 18).map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];
  inkLine(p, S + 40, ring, {weight: Math.max(1.5, 3.5 * k0), color: '#b88f2a', closed: true});
};

/** The front door leaf with its panels, lock plate, keyhole and knob (SET-PORCH seeds 80..98): repainted over the B02-SH03 cream grade so
 *  the leaf and the lock stay fully painted. */
export const paintDoorLeaf = (p: Painter, c: YCam, P: PorchPal = PORCH_PAL, seed = 0) => {
  const {f, w, ink} = filler(p, c, seed + 55000);
  f(81, P.door, zq(0.008, -0.45, 0.45, 0, 2.1));
  w(82, P.doorShade, 120, zq(0.009, -0.45, 0.45, 1.85, 2.1), 0.2, 0.1);
  for (const [k, [y0, y1]] of ([[0.2, 0.9], [1.15, 1.95]] as const).entries()) {
    f(83 + k * 2, P.doorPanel, zq(0.012, -0.33, 0.27, y0, y1));
    ink(84 + k * 2, zq(0.013, -0.33, 0.27, y0, y1), {weight: 1.1, closed: true, color: '#0f3a3a'});
  }
  ink(88, zq(0.009, -0.45, 0.45, 0, 2.1), {weight: 1.4, closed: true, color: '#0f3a3a'});
  const plate = zq(0.014, 0.35, 0.41, 0.92, 1.12);
  f(90, P.brassShade, plate.map(([x, y, z]) => [x + 0.004, y - 0.004, z] as V3));
  f(91, P.brass, plate);
  f(92, P.brassHi, zq(0.015, 0.355, 0.37, 0.94, 1.1));
  ink(93, plate, {weight: 1.2, closed: true, color: '#4a3510'});
  f(94, '#1a1410', [[0.375, 1.06, 0.016], [0.385, 1.06, 0.016], [0.383, 1.035, 0.016], [0.377, 1.035, 0.016]]);
  f(95, '#1a1410', circle3([0.38, 1.062, 0.016], 0.007, 'z', 10));
  f(96, P.brassShade, circle3([0.38, 0.945, 0.03], 0.034, 'z', 18));
  f(97, P.brass, circle3([0.38, 0.95, 0.04], 0.032, 'x', 18));
};

/** Fix 2, B04-SH03: the next-door yard beyond a see-through steel side railing (x 1.3, z 2.05 .. 5), its pots, and the neighbour (the kit
 *  `man-elder + home-lounge`, as the uncle was) watering them; the bright arc lands in the nearest pot by the railing. */
export const paintNeighbour = (p: Painter, c: YCam, local: number, S = 59000) => {
  const {f, w, ink} = filler(p, c, S);
  for (const [k, [x, z, h, r]] of NEAR_POTS.entries()) {
    const y = -0.15;
    w(10 + k, '#3b2a1e', 80, yq(y + 0.002, x - r * 1.3, x + r * 1.3, z - 0.12, z + 0.12), 0.3, 0.2);
    f(20 + k, '#b5653e', [[x - r, y, z], [x + r, y, z], [x + r * 1.2, y + h, z], [x - r * 1.2, y + h, z]]);
    f(30 + k, '#9a5233', [[x - r * 1.25, y + h - 0.04, z - 0.001], [x + r * 1.25, y + h - 0.04, z - 0.001], [x + r * 1.25, y + h, z - 0.001], [x - r * 1.25, y + h, z - 0.001]]);
    w(40 + k, k % 2 ? '#4f8a3a' : '#5d9a44', 235, circle3([x, y + h + r * 0.9, z - 0.01], r * 1.4, 'z', 14, r * 1.1), 0.15, 0.2);
  }
  const g = paintUncleHose(p, c, local, S + 100, NEAR);
  // wet sheen on the leaves where the arc lands
  const q = camPoint(c, NEAR.arcEnd, 0.05);
  if (q) washAt(p, S + 60, '#e9f6ff', 160, ell(q[0], q[1], 0.16 * camUnit(c, NEAR.arcEnd), 0.06 * camUnit(c, NEAR.arcEnd), 12), 0.2, 0.2);
  // the side railing between the yards (posts every 0.5 m, two rails), see-through, nearer the lens than him
  for (let k = 0; k <= 6; k++) ink(70 + k, [[1.3, -0.15, 2.05 + k * 0.5], [1.3, 0.85, 2.05 + k * 0.5]], {weight: 3, color: '#5b5a57', closed: false});
  for (const [k, y] of [0.45, 0.85].entries()) ink(80 + k, [[1.3, y, 2.05], [1.3, y, 5.0]], {weight: 3, color: '#5b5a57', closed: false});
  return g;
};
