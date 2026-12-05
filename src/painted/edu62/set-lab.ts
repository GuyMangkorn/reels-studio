import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {type FigAnchors} from '../kit/cast';
import {paintFigureAt} from '../kit/figure-at';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {RESEARCHER, VOLUNTEER, filler, xq, yq, zq} from './cast62';

// EDU-EP62-SHORT SET-LAB (Film W3.1 look pass, 4 Dec 2026; EDU-EP62-BRIEF-R1 "SET-LAB (Oᴸ)", VD62-07; LF-LAB = B03-SH01 mid). Origin on the
// floor at the fixed platform's front edge, centre; +x right (the walking direction), +y up, +z toward the lens. A plainly cartoon rig: the
// grey fixed platform, the sled on two steel rails with a yellow-black hazard stripe, a fake black escalator handrail on three posts along
// its far edge, a ceiling safety track with a trolley and a strap to the volunteer's harness, the control box with a red rocker and a green
// lamp, mint tiles, fluorescent panels and a whiteboard with stick figures and arrows only. No text anywhere.

export const LAB_PAL = {paper: '#e9f1ec', wall: '#cfe8dc', tile: '#b7d8c8', ceil: '#f2f4f1', panel: '#ffffff', panelEdge: '#c9d2cd', floor: '#c9c0b4', floorLine: '#b3a99b',
  plat: '#9aa1a8', platTop: '#b9bfc5', rail: '#8d959c', railHi: '#d6dadd', sled: '#c4cacf', stripeY: '#f4c21f', stripeK: '#24272a', black: '#1d2022',
  box: '#7d8790', board: '#fbfbf7', boardEdge: '#a3abb2', marker: '#2a5aa8', marker2: '#c8291f', lampOn: '#41d36b', rocker: '#d8322b', strap: '#2a2d30'};

/** Whiteboard shift along x (LF62-05: x 1.2..2.8, clear of the volunteer's head from CAM-LAB-WIDE). */
export const BX = 3.0;
export type LabLook = {cam: YCam; /** sled travel along +x, m */ sled?: number; /** volunteer feet x, m */ vx?: number; walk?: number; draft?: boolean;
  /** batch L: false = the set only (the shots paint the moving cast, `cast-lab62.ts`) */ figures?: boolean;
  /** batch L: green lamp lit (default) or dark (B03-SH03 from local 3) */ lamp?: boolean; /** batch L: rocker flipped to off */ switchOff?: boolean;
  /** batch L: motion streaks behind the sled (default on; off while it stands still) */ streaks?: boolean};
export type LabAnchors = {vol: FigAnchors | null; res: FigAnchors | null; sledEnd: Pt | null};

/** Yellow-black hazard stripe on a world quad (`a`→`b` along the strip, height `h` up from y0, on plane z = Z). */
const stripe = (p: Painter, c: YCam, S: number, Z: number, x0: number, x1: number, y0: number, h: number) => {
  const {f} = filler(p, c, S);
  f(0, LAB_PAL.stripeY, zq(Z, x0, x1, y0, y0 + h));
  const n = Math.floor((x1 - x0) / 0.16);
  for (let i = 0; i < n; i++) { const a = x0 + i * 0.16; f(1 + i, LAB_PAL.stripeK, [[a, y0, Z], [a + 0.07, y0, Z], [a + 0.07 + h * 0.6, y0 + h, Z], [a + h * 0.6, y0 + h, Z]].map(([x, y, z]) => [Math.min(x1, x), y, z]) as V3[]); }
};

export const paintLab = (p: Painter, o: LabLook): LabAnchors => {
  const c = o.cam, P = LAB_PAL, S = 64000, {f, w, ink} = filler(p, c, S);
  const sled = o.sled ?? 0.6, vx = o.vx ?? 0.25;
  // ---- room shell: back wall tiles, side wall, ceiling with fluorescent panels, floor ----
  f(1, P.ceil, yq(3.0, -4, 5.5, -3, 5));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x0 = -3.2 + i * 2.2, z0 = -2.4 + j * 2.2;
    f(10 + i * 3 + j, P.panel, yq(2.995, x0, x0 + 1.2, z0, z0 + 0.6));
    ink(30 + i * 3 + j, [...yq(2.994, x0, x0 + 1.2, z0, z0 + 0.6), [x0, 2.994, z0]], {color: P.panelEdge, weight: 1.2});
  }
  f(50, P.wall, zq(-3, -4, 5.5, 0, 3));
  for (let i = 0; i <= 63; i++) ink(51 + i, [[-4 + i * 0.15, 0, -2.999], [-4 + i * 0.15, 3, -2.999]], {color: P.tile, weight: 1});
  for (let j = 0; j <= 20; j++) ink(120 + j, [[-4, j * 0.15, -2.999], [5.5, j * 0.15, -2.999]], {color: P.tile, weight: 1});
  f(150, P.wall, xq(-4, -3, 5, 0, 3));
  f(151, P.floor, yq(0, -4, 5.5, -3, 5));
  for (let i = 0; i <= 15; i++) ink(152 + i, [[-4 + i * 0.6, 0.001, -3], [-4 + i * 0.6, 0.001, 5]], {color: P.floorLine, weight: 1.2});
  for (let j = 0; j <= 13; j++) ink(170 + j, [[-4, 0.001, -3 + j * 0.6], [5.5, 0.001, -3 + j * 0.6]], {color: P.floorLine, weight: 1.2});
  // whiteboard: stick figure on a platform, an arrow, a wobbly stick figure (no words)
  f(200, P.board, zq(-2.98, -1.8 + BX, -0.2 + BX, 1.05, 1.95));
  ink(201, [...zq(-2.975, -1.8 + BX, -0.2 + BX, 1.05, 1.95), [-1.8 + BX, 1.05, -2.975]], {color: P.boardEdge, weight: 2});
  const bz = -2.97, mk = (s: number, pts: [number, number][], col = P.marker) => ink(s, pts.map(([x, y]): V3 => [x + BX, y, bz]), {color: col, weight: 2.4});
  mk(210, [[-1.62, 1.25], [-1.25, 1.25]]); mk(211, [[-1.48, 1.27], [-1.48, 1.5]]); mk(212, [[-1.48, 1.5], [-1.54, 1.27]]); mk(213, [[-1.48, 1.45], [-1.38, 1.36]]);
  const hc = camPoint(c, [-1.48 + BX, 1.56, bz]), hu = camUnit(c, [-1.48 + BX, 1.56, bz]);
  if (hc) inkLine(p, S + 214, ell(hc[0], hc[1], 0.05 * hu, 0.05 * hu, 12), {closed: true, weight: 2.4, color: P.marker});
  mk(215, [[-1.15, 1.5], [-0.85, 1.5]], P.marker2); mk(216, [[-0.92, 1.56], [-0.85, 1.5], [-0.92, 1.44]], P.marker2);
  mk(217, [[-0.72, 1.25], [-0.36, 1.25]]); mk(218, [[-0.52, 1.27], [-0.44, 1.48]]); mk(219, [[-0.44, 1.48], [-0.58, 1.3]]); mk(220, [[-0.46, 1.42], [-0.3, 1.5]]);
  const hc2 = camPoint(c, [-0.4 + BX, 1.56, bz]);
  if (hc2) inkLine(p, S + 221, ell(hc2[0], hc2[1], 0.05 * hu, 0.05 * hu, 12), {closed: true, weight: 2.4, color: P.marker});
  mk(222, [[-0.62, 1.66], [-0.55, 1.72]], P.marker2); mk(223, [[-0.26, 1.66], [-0.32, 1.72]], P.marker2);
  // ---- ceiling safety track along x at y 2.9, z 0, with the trolley over the volunteer ----
  f(250, P.rail, [[-3.5, 2.92, -0.05], [5.2, 2.92, -0.05], [5.2, 2.82, -0.05], [-3.5, 2.82, -0.05]]);
  for (let i = 0; i < 6; i++) ink(251 + i, [[-3 + i * 1.6, 3.0, -0.05], [-3 + i * 1.6, 2.92, -0.05]], {color: P.rail, weight: 2});
  // ---- control box with the rocker switch and the green lamp ----
  f(300, P.box, zq(-1.1, -1.65, -1.15, 0, 1.0));
  f(301, '#6a737c', xq(-1.15, -1.1, -1.5, 0, 1.0));
  f(302, '#9aa3ab', yq(1.0, -1.65, -1.15, -1.5, -1.1));
  f(303, P.rocker, o.switchOff ? [[-1.5, 1.0, -1.25], [-1.32, 1.0, -1.25], [-1.32, 1.04, -1.3], [-1.5, 1.08, -1.3]] : [[-1.5, 1.0, -1.25], [-1.32, 1.0, -1.25], [-1.32, 1.08, -1.3], [-1.5, 1.04, -1.3]]);
  const lamp = camPoint(c, [-1.25, 0.82, -1.099]), lu = camUnit(c, [-1.25, 0.82, -1.1]);
  if (lamp && o.lamp !== false) { washAt(p, S + 304, P.lampOn, 90, ell(lamp[0], lamp[1], 0.07 * lu, 0.07 * lu, 14), 0.4, 0.2); hardFill(p, S + 305, P.lampOn, ell(lamp[0], lamp[1], 0.03 * lu, 0.03 * lu, 12)); }
  else if (lamp) { hardFill(p, S + 305, '#2f4a39', ell(lamp[0], lamp[1], 0.03 * lu, 0.03 * lu, 12)); inkLine(p, S + 307, ell(lamp[0], lamp[1], 0.03 * lu, 0.03 * lu, 12), {closed: true, weight: 1.2, color: '#1d2022'}); }
  ink(306, [[-1.4, 0, -1.3], [-1.4, 0, 0.5], [-0.3, 0, 0.5]], {color: P.black, weight: 2}); // cable to the sled drive
  // ---- rails (z ±0.45) to x 5.0, the fixed platform and the sled ----
  for (const [k, Z] of [[0, -0.45], [1, 0.45]] as const) { f(350 + k, P.rail, yq(0.03, -0.1, 5.0, Z - 0.04, Z + 0.04)); ink(352 + k, [[-0.1, 0.031, Z - 0.04], [5.0, 0.031, Z - 0.04]], {color: P.railHi, weight: 1.4}); }
  f(360, P.platTop, yq(0.15, -2.5, 0, -0.6, 0.6));
  f(361, P.plat, zq(0.6, -2.5, 0, 0, 0.15));
  stripe(p, c, S + 370, 0.601, -2.5, 0, 0.0, 0.15);
  const sx0 = sled, sx1 = sled + 2.0;
  f(400, P.sled, yq(0.15, sx0, sx1, -0.6, 0.6));
  for (let i = 1; i < 10; i++) ink(401 + i, [[sx0 + i * 0.2, 0.151, -0.6], [sx0 + i * 0.2, 0.151, 0.6]], {color: '#a6adb3', weight: 1});
  f(420, P.plat, zq(0.6, sx0, sx1, 0.04, 0.15));
  stripe(p, c, S + 430, 0.601, sx0, sx1, 0.04, 0.11);
  f(460, '#8d959c', xq(sx0, -0.6, 0.6, 0.04, 0.15));
  // fake escalator handrail along the sled's far edge (z -0.65): three posts and the black rubber rail at 0.95 above the sled
  for (let i = 0; i < 3; i++) { const x = sx0 + 0.15 + i * 0.85; f(470 + i, '#5f676e', zq(-0.65, x - 0.035, x + 0.035, 0.15, 1.08)); }
  f(480, P.black, [[sx0 + 0.02, 1.14, -0.65], [sx1 - 0.02, 1.14, -0.65], [sx1 + 0.04, 1.125, -0.65], [sx1 + 0.06, 1.08, -0.65], [sx1 + 0.04, 1.035, -0.65], [sx1 - 0.02, 1.02, -0.65], [sx0 + 0.02, 1.02, -0.65], [sx0 - 0.04, 1.035, -0.65], [sx0 - 0.06, 1.08, -0.65], [sx0 - 0.04, 1.125, -0.65]]);
  ink(481, [[sx0 - 0.05, 1.135, -0.65], [sx1 + 0.05, 1.135, -0.65]], {color: '#4a5055', weight: 1.6});
  // motion streaks behind the sled (it glides; the platform stays)
  if (o.streaks !== false) for (let i = 0; i < 3; i++) ink(490 + i, [[sx0 - 0.15 - i * 0.12, 0.08 + i * 0.03, 0.62], [sx0 - 0.5 - i * 0.2, 0.08 + i * 0.03, 0.62]], {color: '#7f878e', weight: 1.4});
  if (o.figures === false) return {vol: null, res: null, sledEnd: camPoint(c, [sx1, 0.15, 0.6])};
  // ---- researcher at the control box, profile facing +x, clipboard and tally counter ----
  const res = paintFigureAt(p, c, RESEARCHER, {at: [-1.3, 0, -1.2], view: 'right', pose: 'P10', face: 'neutral', t: 0.4, seed: S + 600, held: (q, a, u) => {
    // clipboard over the phone of P10: a brown board with a white sheet, held up at the chest
    const h: Pt = a.rHand, cb: Pt[] = [[h[0] - 0.03 * u, h[1] - 0.2 * u], [h[0] + 0.06 * u, h[1] - 0.19 * u], [h[0] + 0.07 * u, h[1] + 0.07 * u], [h[0] - 0.02 * u, h[1] + 0.06 * u]];
    hardFill(q, S + 650, '#a87a48', cb);
    hardFill(q, S + 651, '#fbfbf7', [[cb[0][0] + 0.012 * u, cb[0][1] + 0.03 * u], [cb[1][0] - 0.008 * u, cb[1][1] + 0.03 * u], [cb[2][0] - 0.008 * u, cb[2][1] - 0.012 * u], [cb[3][0] + 0.012 * u, cb[3][1] - 0.012 * u]]);
    inkLine(q, S + 652, cb, {closed: true, weight: 1.4, color: '#4a3520', curve: 0.1});
    const cnt: Pt = a.lHand;
    hardFill(q, S + 653, '#c9cfd4', ell(cnt[0] + 0.01 * u, cnt[1], 0.025 * u, 0.025 * u, 12));
    inkLine(q, S + 654, ell(cnt[0] + 0.01 * u, cnt[1], 0.025 * u, 0.025 * u, 12), {closed: true, weight: 1.2, color: '#3a4046', curve: 0.4});
  }});
  // ---- volunteer: harness strap to the trolley, walking onto the gliding sled (profile facing +x) ----
  const vAt: V3 = [vx, 0.15, 0];
  const troll = camPoint(c, [vx - 0.16, 2.84, 0]), tu = camUnit(c, [vx, 2.84, 0]);
  // LF62-12: the trolley strap is painted before the volunteer (it hung in front of his helmet when drawn as a held prop); it meets the
  // harness ring between his shoulder blades, behind the body
  const back3: V3 = [vx - 0.16, 0.15 + 1.38, 0], bq = camPoint(c, back3);
  if (troll && bq) inkLine(p, S + 752, [troll, bq], {closed: false, weight: 0.03 * tu, color: '#e05a2a', curve: 0});
  const vol = paintFigureAt(p, c, VOLUNTEER, {at: vAt, view: 'right', face: 'neutral', t: 0.6, seed: S + 700, fig: {walk: o.walk ?? 0.3, lean: 0.06, rArm: undefined, lArm: undefined}, held: (q, a, u) => {
    // harness: shoulder strap and waist belt (black webbing), a ring between the shoulder blades
    const sh = a.rShoulder, hip: Pt = [a.feet[0] - 0.02 * u, a.feet[1] - 0.95 * u], back: Pt = [sh[0] - 0.09 * u, sh[1] + 0.02 * u];
    inkLine(q, S + 750, [[sh[0] + 0.02 * u, sh[1] - 0.01 * u], [sh[0] + 0.05 * u, sh[1] + 0.2 * u], [hip[0] + 0.04 * u, hip[1]]], {closed: false, weight: 0.035 * u, color: '#e05a2a', curve: 0.4});
    inkLine(q, S + 751, [[hip[0] - 0.12 * u, hip[1] + 0.01 * u], [hip[0] + 0.13 * u, hip[1]]], {closed: false, weight: 0.04 * u, color: '#e05a2a', curve: 0.2});
    void back;
  }});
  if (troll) { hardFill(p, S + 760, '#5f676e', [[troll[0] - 0.12 * tu, troll[1] - 0.04 * tu], [troll[0] + 0.12 * tu, troll[1] - 0.04 * tu], [troll[0] + 0.1 * tu, troll[1] + 0.05 * tu], [troll[0] - 0.1 * tu, troll[1] + 0.05 * tu]]); }
  return {vol, res, sledEnd: camPoint(c, [sx1, 0.15, 0.6])};
};
