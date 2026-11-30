import {type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {type Hand3DArm, type Occluder3D} from '../kit/hand3d';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {OPERATOR, circle3, filler, lens, xq, yq, zq} from './cast55';
import {OPERATOR_HS, paintHeadset} from './cast-operator55';

// EDU-EP55-SHORT SET-BRAIN (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "SET-BRAIN (Oᵇ)", LF-BRAIN = B03-SH02 end frame).
// A toy control room inside Bank's head: dusty-pink folded walls (the "brain" read, no organ), teal console, the monitor showing Bank's own
// view of his teal front door, the water-tank gauge, the door -> toilet wall chart, the red mushroom button with its brass plate (the plate's
// Thai word is a Remotion text layer: `BRAIN_PLATE`). Space Oᵇ: origin on the floor at the room centre, +x right, +y up, +z toward the lens.
// The front wall (z +1.5) is cut away for CAM-ROOM.
// Boss W5.2 batch B (30 Nov 2026, EDU-EP55-BOARD-R2): hardened behind `w52` (the LF-BRAIN look path is unchanged without it):
//   - viewer check look r2 minors: the toilet icon dark on the chart (was white on cream), the console a solid machine (one teal per face,
//     panel seams, a lip and a kick plinth; it read as a pleated cloth from alternating strips), the mug gripped by a flat mitten fist with
//     the thumb over the mug (was a skin oval);
//   - OPERATOR_HS (headset, belt, pockets; `cast-operator55.ts`);
//   - the reverse view for CAM-BUTTON (`paintBrainReverse`): the front wall with the tank-gauge repeater `GAUGE_REP`, the console seen from
//     the monitor side, the raised panel as a box whose top slopes toward the operator (`PANEL`), its camera-side brass plate
//     (`PLATE_REV`), the button as a cylinder that depresses (`press`), and the red beacon sweep (`beacon`).

export const BRAIN_PAL = {wall: '#d99a9c', fold: '#b86f76', foldHi: '#ecb9b6', floor: '#6f5f74', ceil: '#c48a8f', console: '#2f8f8a', consoleTop: '#4fb3a8',
  consoleDark: '#1f625f', screen: '#fff1c9', glow: '#ffe2a0', bezel: '#2b2f38'};
export type BrainPal = typeof BRAIN_PAL;
/** TH-BRAIN-B: a darker room, the screens the brightest things. */
export const BRAIN_PAL_DARK: BrainPal = {...BRAIN_PAL, wall: '#a8707a', fold: '#844e5a', foldHi: '#c08b90', floor: '#4a3f52', ceil: '#8d5e68', console: '#24716e', consoleTop: '#3a8f87'};

/** CAM-ROOM end (BOARD-R1 B03-SH02): pos (0.55, 1.55, 2.30), yaw -5, pitch -2, f 900, hy 860. */
export const CAM_ROOM_END = lens(0.55, 1.55, 2.3, -5, -2, 900, 860);
/** CAM-ROOM start (BOARD-R2 B03-SH02): pos (0.10, 1.55, -0.30), yaw 0: the monitor overfills the frame. */
export const CAM_ROOM_START = lens(0.1, 1.55, -0.3, 0, -2, 900, 860);
/** CAM-BUTTON (BOARD-R2 B03-SH03, B06-SH03): start of B03-SH03, its end (= B06-SH03 start), B06-SH03 end. */
export const CAM_BUTTON_A = lens(0.3, 1.3, -1.45, 196, -2, 700, 760);
export const CAM_BUTTON_B = lens(0.29, 1.3, -1.41, 180, -2, 700, 760);
export const CAM_BUTTON_C = lens(0.28, 1.3, -1.33, 180, -2, 700, 760);
/** As built (LF55-03): BOARD-R1 (0.10, 0, -0.40) put his head over the monitor's door from CAM-ROOM; moved left of the monitor centre. */
export const OP_CONSOLE: V3 = [-0.45, 0, -0.4];
/** OP-SLAM (LF55-03, BOARD-R2 B03-SH03): where the two steps end, in reach of the button. */
export const OP_SLAM: V3 = [0.12, 0, -0.42];
export const BUTTON: V3 = [0.45, 1.15, -0.8];
/** The brass plate in front of the button (world centre) for the Remotion text layer "เตรียมตัว!". */
export const BRAIN_PLATE: V3 = [0.45, 1.0, -0.66];

/** LF-BRAIN r2 (viewer check look r1): the "เตรียมตัว!" sign as a wide board on the raised panel front, sized to read at 270 px. */
export const BRAIN_SIGN: V3 = [0.45, 0.98, -0.74];
export const BRAIN_SIGN_W = 0.8, BRAIN_SIGN_H = 0.2;
/** W5.2: the raised panel as a box, its top sloping up toward the monitor side (a control desk tilted to the operator): x span, the
 *  operator-side face z and top height, the camera-side face z and top height. The slope keeps the CAM-ROOM face as the look built it. */
export const PANEL = {x0: 0.25, x1: 0.65, zOp: -0.75, yOp: 1.08, zCam: -0.95, yCam: 1.16} as const;
/** The red mushroom button: centre on the panel, plinth top, cap top at rest (m), radius; `press` lowers the cap by `BUTTON_TRAVEL`. */
export const BTN = {x: 0.45, z: -0.85, base: 1.115, plinth: 1.13, top: 1.165, r: 0.085} as const;
export const BUTTON_TRAVEL = 0.02;
/** The camera-side brass plate (W5.2, CAM-BUTTON): centre and size on the panel's monitor-side face, for the text layer "เตรียมตัว!". */
export const PLATE_REV: V3 = [0.45, 1.1, -0.952];
export const PLATE_REV_W = 0.34, PLATE_REV_H = 0.12;
/** W5.2: the tank-gauge repeater on the front wall (the side screen at (1.40, 1.50, -1.30) is outside CAM-BUTTON's view). */
export const GAUGE_REP: V3 = [-1.15, 1.72, 1.49];
const BEACON: V3 = [0, 2.6, -0.5];

export type BrainLook = {cam: YCam; pal?: BrainPal; draft?: boolean; seed?: number;
  /** the wall chart lit (true = 1; 0..1 ramps the glow) */ lit?: boolean | number;
  /** r2: no hard-edged glow rectangles (monitor halo, floor glow, chart), the mug held out to his LEFT side, the wide sign board */ r2?: boolean;
  /** W5.2 hardening (viewer-check minors, OPERATOR_HS); implies r2 */ w52?: boolean;
  /** W5.2 operator body (CAM-ROOM, back view): lean toward screen right (rad), shoulder rise (m), head tilt up (rad); false = no operator */
  op?: {lean?: number; rise?: number; headTilt?: number} | false;
  /** W5.2: the monitor blip 0..1 (a white flash on the screen) */ blip?: number;
  /** W5.2: the tank gauge shows the wave icon (B06-SH03) */ wave?: boolean;
  /** W5.2: gauge level wobble phase (radians; 0 = still) */ wobble?: number;
};

const pal = (o: {pal?: BrainPal}) => o.pal ?? BRAIN_PAL;
const arc = (r: number, y: number, i: number, n = 12): V3 => { const a = -0.9 + (1.8 * i) / n; return [r * Math.sin(a), y, 0.5 - r * Math.cos(a)]; };
/** y of the panel's sloped top at depth z. */
const panelTop = (z: number) => PANEL.yOp + ((z - PANEL.zOp) / (PANEL.zCam - PANEL.zOp)) * (PANEL.yCam - PANEL.yOp);

/** Folded "brain" ridges on a wall: soft curves, darker under, lighter over. */
const ridges = (p: Painter, c: YCam, S: number, P: BrainPal, wall: 'back' | 'front' | 'side') => {
  const ridge = (s: number, pts: V3[], col: string, wgt: number) => { const q = camPoly(c, pts); if (q.length >= 2) inkLine(p, S + s, q, {closed: false, weight: wgt, color: col, curve: 0.6}); };
  if (wall === 'back' || wall === 'front') {
    const z = wall === 'back' ? -1.499 : 1.499, off = wall === 'back' ? 0 : 300;
    for (let k = 0; k < 9; k++) {
      const y0 = 0.25 + k * 0.3, pts: V3[] = Array.from({length: 13}, (_, i): V3 => [-2 + i * 0.333, y0 + 0.09 * Math.sin(i * 1.3 + k * 2.1 + off), z]);
      ridge(20 + k + off, pts, P.fold, 9); ridge(40 + k + off, pts.map(([x, y, zz]) => [x, y + 0.035, zz] as V3), P.foldHi, 4);
    }
    return;
  }
  for (const sx of [-1, 1]) for (let k = 0; k < 8; k++) {
    const pts: V3[] = Array.from({length: 9}, (_, i): V3 => [sx * 1.999, 0.3 + k * 0.32 + 0.08 * Math.sin(i * 1.5 + k), -1.5 + i * 0.375]);
    ridge(60 + k + (sx > 0 ? 10 : 0), pts, '#a65d66', 8); ridge(80 + k + (sx > 0 ? 10 : 0), pts.map(([x, y, z]) => [x, y + 0.03, z] as V3), P.wall, 3);
  }
};

/** The tank gauge face (circle with a wavy water level, or the wave icon) on a wall plane through `gc` (normal z, facing `+1` or `-1`). */
const gaugeFace = (p: Painter, c: YCam, S: number, gc: V3, r: number, o: {wave?: boolean; wobble?: number; face: 1 | -1}) => {
  const {f, ink} = filler(p, c, S), dz = (k: number) => gc[2] + o.face * 0.001 * k;
  f(1, '#e7f1f2', circle3([gc[0], gc[1], dz(1)], r, 'z', 22));
  const wob = o.wobble ?? 0, lvl0 = o.wave ? 0.45 : -0.12;
  const lvl = Array.from({length: 11}, (_, i): V3 => { const x = -r * 0.97 + i * r * 0.194; return [gc[0] + x, gc[1] + r * lvl0 + r * 0.1 * Math.sin(i * 1.4 + wob) + r * 0.08 * Math.sin(wob * 1.7) * (i / 10 - 0.5), dz(2)]; });
  const bottom = Array.from({length: 11}, (_, i): V3 => { const a = Math.PI * (i / 10); return [gc[0] + r * 0.97 * Math.cos(a), gc[1] - r * 0.97 * Math.sin(a), dz(2)]; });
  // the level line cut to the circle: keep the points inside the disc
  const inDisc = lvl.map(([x, y, z]): V3 => { const ddx = x - gc[0], h = Math.sqrt(Math.max(0, r * r * 0.94 - ddx * ddx)); return [x, Math.min(gc[1] + h, Math.max(gc[1] - h, y)), z]; });
  f(2, '#4aa3d8', [...inDisc, ...bottom]);
  if (o.wave) {
    // the wave icon: a white crest curl over the high water
    for (let k = 0; k < 2; k++) ink(3 + k, Array.from({length: 9}, (_, i): V3 => [gc[0] - r * 0.6 + i * r * 0.15, gc[1] - r * 0.05 - k * r * 0.32 + r * 0.12 * Math.sin(i * 0.9 + wob), dz(3)]), {weight: 3, color: '#ffffff', closed: false});
    ink(5, [[gc[0] + r * 0.05, gc[1] + r * 0.62, dz(3)], [gc[0] + r * 0.35, gc[1] + r * 0.72, dz(3)], [gc[0] + r * 0.5, gc[1] + r * 0.5, dz(3)], [gc[0] + r * 0.3, gc[1] + r * 0.38, dz(3)]], {weight: 3.4, color: '#1f5f9e', closed: false});
  }
  ink(6, circle3([gc[0], gc[1], dz(4)], r, 'z', 22), {weight: 2.2, closed: true, color: '#14161a'});
};

/** The console: faces (one teal each, panel seams), the top with its lip, the lamps. `rev`: seen from the monitor side (CAM-BUTTON). */
const paintConsole = (p: Painter, c: YCam, S: number, P: BrainPal, rev: boolean) => {
  const {f, ink} = filler(p, c, S);
  const face = (r: number, col: string, s: number) => {
    for (let i = 0; i < 12; i++) f(s + i, col, [arc(r, 0, i), arc(r, 0, i + 1), arc(r, 0.85, i + 1), arc(r, 0.85, i)]);
    // kick plinth and the seams every quarter
    for (let i = 0; i < 12; i++) f(s + 20 + i, '#173f3d', [arc(r, 0, i), arc(r, 0, i + 1), arc(r, 0.07, i + 1), arc(r, 0.07, i)]);
    for (const i of [0, 3, 6, 9, 12]) ink(s + 40 + i, [arc(r, 0, i), arc(r, 0.85, i)], {weight: 1.2, color: '#123533'});
    ink(s + 60, Array.from({length: 13}, (_, i) => arc(r, 0.07, i)), {weight: 0.9, color: '#123533'});
    // the monitor side (seen from CAM-BUTTON): a service hatch per quarter with vent slots and a cream label, so the face reads as a machine
    if (rev && r > 1.2) for (let q = 0; q < 4; q++) {
      const i0 = q * 3 + 0.35, i1 = q * 3 + 2.65, rr = r + 0.003, hatch = [arc(rr, 0.16, i0), arc(rr, 0.16, i1), arc(rr, 0.68, i1), arc(rr, 0.68, i0)];
      f(s + 70 + q, '#1d5a57', hatch);
      ink(s + 75 + q, hatch, {weight: 1.3, closed: true, color: '#0f2f2d'});
      for (let k = 0; k < 4; k++) ink(s + 80 + q * 4 + k, [arc(rr + 0.001, 0.56 - k * 0.035, i0 + 0.35), arc(rr + 0.001, 0.56 - k * 0.035, i1 - 0.35)], {weight: 2, color: '#123533'});
      f(s + 100 + q, '#efe6cf', [arc(rr + 0.001, 0.24, i0 + 0.3), arc(rr + 0.001, 0.24, i0 + 1.0), arc(rr + 0.001, 0.32, i0 + 1.0), arc(rr + 0.001, 0.32, i0 + 0.3)]);
    }
  };
  const top = () => {
    for (let i = 0; i < 12; i++) f(185 + i, P.consoleTop, [arc(1.4, 0.85, i), arc(1.4, 0.85, i + 1), arc(1.0, 0.85, i + 1), arc(1.0, 0.85, i)]);
    ink(198, Array.from({length: 13}, (_, i) => arc(1.4, 0.851, i)), {weight: 2, color: '#7fd0c4'});
    ink(199, Array.from({length: 13}, (_, i) => arc(1.0, 0.851, i)), {weight: 2, color: '#7fd0c4'});
    for (let i = 0; i < 10; i++) {
      const q = camPoint(c, arc(1.2, 0.86, i + 1.0), 0.05);
      if (q) { const k = camUnit(c, arc(1.2, 0.86, i + 1.0)) / 330; hardFill(p, S + 200 + i, ['#ffd84a', '#ff6a4a', '#7fe08a', '#ffffff'][i % 4], ell(q[0], q[1], 7 * k, 4 * k, 10)); }
    }
  };
  if (rev) { face(1.0, P.consoleDark, 300); top(); face(1.4, P.console, 330); } else { face(1.4, P.console, 300); top(); face(1.0, P.consoleDark, 330); }
};

/** The cylinder of a world circle stack (axis y) from `y0` to `y1`: the side as the hull of the two projected rims, then the cap. */
const cylinder = (p: Painter, c: YCam, S: number, ctr: [number, number], r: number, y0: number, y1: number, side: string, cap: string, edge = '#3a0e0b') => {
  const lo = camPoly(c, circle3([ctr[0], y0, ctr[1]], r, 'y', 18)), hi = camPoly(c, circle3([ctr[0], y1, ctr[1]], r, 'y', 18));
  if (lo.length < 3 || hi.length < 3) return;
  const ext = (q: Pt[]) => q.reduce((m, v) => [v[0] < m[0][0] ? v : m[0], v[0] > m[1][0] ? v : m[1]] as [Pt, Pt], [q[0], q[0]] as [Pt, Pt]);
  const [l0, r0] = ext(lo), [l1, r1] = ext(hi);
  const lower = lo.filter((v) => v[1] >= (l0[1] + r0[1]) / 2 - 1).sort((a, b) => b[0] - a[0]);
  hardFill(p, S, side, [l1, r1, r0, ...lower, l0]);
  hardFill(p, S + 1, cap, hi);
  inkLine(p, S + 2, hi, {closed: true, weight: 1.4, color: edge});
  inkLine(p, S + 3, [l1, l0], {closed: false, weight: 1.2, color: edge, curve: 0});
  inkLine(p, S + 4, [r1, r0], {closed: false, weight: 1.2, color: edge, curve: 0});
};

/** The raised panel (box with the sloped top), plinth stripes and the mushroom button pressed by `press` 0..1. */
const paintPanel = (p: Painter, c: YCam, S: number, P: BrainPal, rev: boolean, press: number, sign: boolean) => {
  const {f, ink} = filler(p, c, S);
  const opFace = zq(PANEL.zOp, PANEL.x0, PANEL.x1, 0.85, PANEL.yOp), camFace = zq(PANEL.zCam, PANEL.x0, PANEL.x1, 0.85, PANEL.yCam);
  const topQ: V3[] = [[PANEL.x0, PANEL.yOp, PANEL.zOp], [PANEL.x1, PANEL.yOp, PANEL.zOp], [PANEL.x1, PANEL.yCam, PANEL.zCam], [PANEL.x0, PANEL.yCam, PANEL.zCam]];
  const near = rev ? camFace : opFace;
  f(220, P.consoleTop, topQ);
  ink(221, topQ, {weight: 1.4, closed: true, color: '#123533'});
  f(222, '#1f625f', near);
  ink(223, near, {weight: 1.4, closed: true, color: '#123533'});
  // yellow-black hazard ring under the button, then the plinth and the cap (cap lowered by the press)
  const ring = Array.from({length: 12}, (_, k) => k);
  for (const k of ring) {
    const a0 = (k / 12) * Math.PI * 2, a1 = ((k + 1) / 12) * Math.PI * 2, R0 = BTN.r * 1.55, R1 = BTN.r * 1.2;
    const pt = (a: number, R: number): V3 => [BTN.x + R * Math.cos(a), panelTop(BTN.z + R * Math.sin(a)) + 0.002, BTN.z + R * Math.sin(a)];
    f(224 + k * 0.05, k % 2 ? '#26262a' : '#f2c230', [pt(a0, R0), pt(a1, R0), pt(a1, R1), pt(a0, R1)]);
  }
  cylinder(p, c, S + 240, [BTN.x, BTN.z], BTN.r * 1.18, BTN.base, BTN.plinth, '#1d1d21', '#3a3a40', '#0e0e10');
  const capTop = BTN.top - BUTTON_TRAVEL * Math.min(1, Math.max(0, press));
  cylinder(p, c, S + 250, [BTN.x, BTN.z], BTN.r, BTN.plinth, capTop, '#9e1f1a', '#d63a2f');
  const hi = camPoly(c, circle3([BTN.x - 0.02, capTop + 0.001, BTN.z - (rev ? -0.01 : 0.01)], 0.028, 'y', 10));
  if (hi.length >= 3) washAt(p, S + 256, '#ff9a86', 210, hi, 0.1, 0.1);
  if (sign) {
    const plate = rev ? zq(PANEL.zCam - 0.002, PLATE_REV[0] - PLATE_REV_W / 2, PLATE_REV[0] + PLATE_REV_W / 2, PLATE_REV[1] - PLATE_REV_H / 2, PLATE_REV[1] + PLATE_REV_H / 2)
      : zq(-0.74, BRAIN_SIGN[0] - BRAIN_SIGN_W / 2, BRAIN_SIGN[0] + BRAIN_SIGN_W / 2, BRAIN_SIGN[1] - BRAIN_SIGN_H / 2, BRAIN_SIGN[1] + BRAIN_SIGN_H / 2);
    f(233, '#f2c230', plate);
    ink(234, plate, {weight: 2.4, closed: true, color: '#3a2508'});
  }
};

/** The beacon's red sweep at `turn` (turns; undefined = off): a red spot on the wall the beam faces and a red wash when it faces the lens. */
const beaconSweep = (p: Painter, c: YCam, S: number, turn: number | undefined) => {
  if (turn === undefined) return;
  const a = turn * Math.PI * 2, dx = Math.sin(a), dz = Math.cos(a), {w} = filler(p, c, S);
  if (dz > 0.15) {
    const x = BEACON[0] + (dx / dz) * (1.5 - BEACON[2]);
    if (Math.abs(x) < 2.6) w(1, '#ff3b2a', 95 * dz, circle3([Math.max(-1.95, Math.min(1.95, x)), 2.1, 1.495], 1.0, 'z', 24, 0.75), 0.9, 0.2);
  }
  // the ceiling arc of the beam
  w(2, '#ff5a40', 90, [[BEACON[0], 2.795, BEACON[2]], [BEACON[0] + dx * 2.2 - dz * 0.35, 2.795, BEACON[2] + dz * 2.2 + dx * 0.35], [BEACON[0] + dx * 2.2 + dz * 0.35, 2.795, BEACON[2] + dz * 2.2 - dx * 0.35]], 0.5, 0.2);
  const toLens = Math.max(0, -dz);
  if (toLens > 0.05) washAt(p, S + 3, '#ff2a1a', 85 * toLens, [[-60, -60], [1140, -60], [1140, 1980], [-60, 1980]], 0.1, 0.1);
};

/** The mug in a LEFT mitten fist at `hand` (px), `u` px per metre: body, band, coffee, steam; the fist is repainted over it by the caller. */
const paintMug = (p: Painter, S: number, hand: Pt, u: number) => {
  const [mx, my] = hand, cw = 0.045 * u, top = my - 0.085 * u, bot = my + 0.035 * u;
  const body: Pt[] = [[mx - cw, top], [mx + cw, top], [mx + cw * 0.92, bot], [mx - cw * 0.92, bot]];
  inkLine(p, S + 605, ell(mx - cw - 0.018 * u, my - 0.03 * u, 0.022 * u, 0.03 * u, 12), {weight: 5, color: '#efe9dc', closed: true});
  hardFill(p, S + 600, '#efe9dc', body);
  hardFill(p, S + 602, '#c43b32', [[mx - cw, top + 0.025 * u], [mx + cw, top + 0.025 * u], [mx + cw * 0.98, top + 0.04 * u], [mx - cw * 0.98, top + 0.04 * u]]);
  hardFill(p, S + 603, '#4a2e1c', ell(mx, top, cw * 0.95, 0.012 * u, 14));
  inkLine(p, S + 601, body, {weight: 1.6, curve: 0, color: '#1a1a1e'});
  for (let k = 0; k < 2; k++) inkLine(p, S + 606 + k, [[mx - 0.012 * u + k * 0.02 * u, top - 0.02 * u], [mx + k * 0.02 * u, top - 0.06 * u], [mx - 0.01 * u + k * 0.02 * u, top - 0.1 * u]], {closed: false, weight: 2.4, color: '#f6f0e4', curve: 0.8});
};

export const paintBrain = (p: Painter, o: BrainLook) => {
  const c = o.cam, P = pal(o), S = (o.seed ?? 0) + 57000, {f, w, ink} = filler(p, c, S), W = !!o.w52, r2 = !!o.r2 || W;
  const litK = o.lit === true ? 1 : typeof o.lit === 'number' ? Math.max(0, Math.min(1, o.lit)) : 0;
  hardFill(p, S + 1, '#3a2a35', [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  // room shell: ceiling, back wall, side walls, floor
  f(2, P.ceil, yq(2.8, -2, 2, -1.5, 1.5));
  f(3, P.wall, zq(-1.5, -2, 2, 0, 2.8));
  f(4, P.fold, xq(-2, -1.5, 1.5, 0, 2.8));
  f(5, P.fold, xq(2, -1.5, 1.5, 0, 2.8));
  f(6, P.floor, yq(0, -2, 2, -1.5, 1.5));
  ridges(p, c, S, P, 'back');
  ridges(p, c, S, P, 'side');
  // floor: rubber tile grid
  if (!o.draft) for (let k = -3; k <= 3; k++) ink(100 + k, [[k * 0.5, 0.001, -1.5], [k * 0.5, 0.001, 1.5]], {weight: 0.8, color: '#5d4f63'});
  for (let k = 0; k < 6; k++) ink(110 + k, [[-2, 0.001, -1.5 + k * 0.5], [2, 0.001, -1.5 + k * 0.5]], {weight: 0.8, color: '#5d4f63'});
  // main monitor (0, 1.55, -1.45) 1.6 x 0.9: Bank's POV of his teal door, brass lock, a fisheye bow at the edges
  if (!r2) w(120, P.glow, 120, zq(-1.49, -1.1, 1.1, 0.9, 2.2), 0.5, 0.2);
  f(121, P.bezel, zq(-1.46, -0.86, 0.86, 1.06, 2.04));
  f(122, '#e8d7b6', zq(-1.449, -0.8, 0.8, 1.1, 2.0));
  f(123, '#efe9dc', zq(-1.448, -0.4, 0.4, 1.1, 2.0));
  f(124, '#1f6a6a', zq(-1.447, -0.34, 0.34, 1.1, 1.97));
  f(125, '#247676', zq(-1.446, -0.26, 0.2, 1.62, 1.9));
  f(126, '#247676', zq(-1.446, -0.26, 0.2, 1.17, 1.52));
  f(127, '#d9a531', zq(-1.445, 0.22, 0.28, 1.42, 1.6));
  f(128, '#1a1410', zq(-1.444, 0.243, 0.257, 1.5, 1.55));
  f(129, '#b8643f', zq(-1.447, -0.8, 0.8, 1.1, 1.16));
  w(130, '#ffffff', 50, zq(-1.443, -0.8, 0.8, 1.1, 2.0), 0.2, 0.1);
  if (W && (o.blip ?? 0) > 0) w(132, '#ffffff', 150 * (o.blip ?? 0), zq(-1.442, -0.8, 0.8, 1.1, 2.0), 0.15, 0.1);
  ink(131, zq(-1.445, -0.86, 0.86, 1.06, 2.04), {weight: 1.6, closed: true, color: '#14161a'});
  // side screen (1.40, 1.50, -1.30) 0.50 x 0.40: the water-tank gauge, a circle with a wavy level line, no organ
  f(140, P.bezel, xq(1.999, -1.55, -1.05, 1.28, 1.72).map(([, y, z]) => [1.4 + (z + 1.3) * 0.4, y, -1.44 + (z + 1.3) * 0.1] as V3));
  const gc: V3 = [1.4, 1.5, -1.43];
  if (W) gaugeFace(p, c, S + 700, gc, 0.16, {wave: o.wave, wobble: o.wobble, face: 1});
  else {
    f(141, '#e7f1f2', circle3(gc, 0.16, 'z', 22));
    const lvl = Array.from({length: 11}, (_, i): V3 => { const x = -0.155 + i * 0.031; return [gc[0] + x, gc[1] - 0.02 + 0.015 * Math.sin(i * 1.4), gc[2] + 0.001]; });
    const bottom = Array.from({length: 11}, (_, i): V3 => { const a = Math.PI * (i / 10); return [gc[0] + 0.155 * Math.cos(a), gc[1] - 0.155 * Math.sin(a) * 1.0, gc[2] + 0.001]; });
    f(142, '#4aa3d8', [...lvl, ...bottom]);
    ink(143, circle3([gc[0], gc[1], gc[2] + 0.002], 0.16, 'z', 22), {weight: 2.2, closed: true, color: '#14161a'});
  }
  // wall chart (-1.40, 1.50, -1.45): door pictogram -> arrow -> toilet pictogram, no words. fix2 (viewer check r1 H-M: "tiny, reads like an
  // exit sign"): with W5.2 the whole chart is 1.7x larger, grown from its right edge (x -1.10) about y 1.50; the toilet a side-view bowl
  // on its pedestal with the cistern behind and the lid up, the door pictogram with its knob.
  const CK = W ? 1.7 : 1, cv = (v: V3): V3 => [-1.1 + (v[0] + 1.1) * CK, 1.5 + (v[1] - 1.5) * CK, v[2]], cz = (Z: number, x0: number, x1: number, y0: number, y1: number) => zq(Z, x0, x1, y0, y1).map(cv);
  f(150, '#f6f0df', cz(-1.48, -1.7, -1.1, 1.28, 1.72));
  ink(151, cz(-1.479, -1.7, -1.1, 1.28, 1.72), {weight: 1.2, closed: true, color: '#5a4636'});
  f(152, '#1f6a6a', cz(-1.478, -1.64, -1.52, 1.38, 1.62));
  f(153, '#d9a531', cz(-1.477, -1.55, -1.535, 1.48, 1.51));
  f(154, '#c43b32', ([[-1.48, 1.5, -1.478], [-1.36, 1.5, -1.478], [-1.36, 1.53, -1.478], [-1.33, 1.49, -1.478], [-1.36, 1.45, -1.478], [-1.36, 1.48, -1.478], [-1.48, 1.48, -1.478]] as V3[]).map(cv));
  // toilet pictogram: W5.2 dark blue on the cream card (viewer check r2: the white icon was lost on the pale chart)
  const loo = W ? '#1f4f8f' : '#ffffff';
  f(155, loo, cz(-1.478, -1.28, -1.16, 1.36, 1.44));
  f(156, loo, circle3([-1.22, 1.5, -1.478], 0.05, 'z', 14, 0.03).map(cv));
  f(157, loo, cz(-1.478, -1.27, -1.2, 1.53, 1.62));
  if (W) { f(157.5, loo, cz(-1.478, -1.25, -1.19, 1.43, 1.48)); f(157.7, '#f6f0df', circle3([-1.22, 1.5, -1.4775], 0.028, 'z', 12, 0.014).map(cv)); }
  ink(158, ([[-1.28, 1.36, -1.477], [-1.16, 1.36, -1.477], [-1.16, 1.44, -1.477], [-1.28, 1.44, -1.477]] as V3[]).map(cv), {weight: 1.2, closed: true, color: '#5a4636'});
  if (W) {
    f(152.5, '#d9a531', circle3([-1.545, 1.49, -1.4775], 0.012, 'z', 10).map(cv));
    f(157.8, loo, cz(-1.4775, -1.29, -1.27, 1.44, 1.66));
  }
  if (litK > 0 && !r2) w(159, '#ffe36b', 110, cz(-1.476, -1.72, -1.08, 1.26, 1.74), 0.3, 0.1);
  // r2: the lit chart as a yellow frame (crisp) and a soft round glow, not a translucent rectangle
  if (litK > 0 && r2) { ink(159, cz(-1.476, -1.72, -1.08, 1.26, 1.74), {weight: 5, closed: true, color: '#ffe36b'}); w(158.5, '#ffe36b', 70 * litK, circle3([-1.4, 1.5, -1.475], 0.42, 'z', 22, 0.32).map(cv), 0.9, 0.1); }
  // ceiling beacon (0, 2.60, -0.50), red dome
  f(160, '#55545a', yq(2.79, -0.12, 0.12, -0.62, -0.38));
  f(161, '#d63a2f', circle3([0, 2.66, -0.5], 0.1, 'z', 16, 0.12));
  w(162, '#ff8a70', 200, circle3([-0.03, 2.69, -0.48], 0.03, 'z', 10));
  if (W) {
    paintConsole(p, c, S, P, false);
    paintPanel(p, c, S, P, false, 0, true);
  } else {
    // console: arc desk at z -0.9 (front face and top), knobs and lamps; raised panel at the right with the red mushroom button
    for (let i = 0; i < 12; i++) {
      f(170 + i, i % 2 ? P.console : P.consoleDark, [arc(1.4, 0, i), arc(1.4, 0, i + 1), arc(1.4, 0.85, i + 1), arc(1.4, 0.85, i)]);
      f(185 + i, P.consoleTop, [arc(1.4, 0.85, i), arc(1.4, 0.85, i + 1), arc(1.0, 0.85, i + 1), arc(1.0, 0.85, i)]);
    }
    for (let i = 0; i < 10; i++) {
      const k = arc(1.2, 0.86, i + 1.0);
      const q = camPoint(c, k, 0.05);
      if (q) { hardFill(p, S + 200 + i, ['#ffd84a', '#ff6a4a', '#7fe08a', '#ffffff'][i % 4], ell(q[0], q[1], 7, 4, 10)); }
    }
    // the coffee mug's home ring on the console (the mug is in his LEFT hand at this frame)
    w(212, '#6b4a33', 120, circle3([-0.4, 0.851, -0.95], 0.045, 'y', 12));
    // raised panel (0.45, 1.05, -0.80) with the yellow-black striped plinth and the red mushroom button, the brass plate in front
    f(220, '#1f625f', zq(-0.75, 0.25, 0.65, 0.85, 1.08));
    f(221, P.consoleTop, yq(1.08, 0.25, 0.65, -0.95, -0.75));
    for (let k = 0; k < 6; k++) f(222 + k * 0.1, k % 2 ? '#26262a' : '#f2c230', zq(-0.745, 0.36 + k * 0.03, 0.39 + k * 0.03, 1.08, 1.12));
    f(229, '#26262a', circle3([0.45, 1.12, -0.85], 0.1, 'y', 18));
    f(230, '#9e1f1a', zq(-0.85, 0.37, 0.53, 1.1, 1.14));
    f(231, '#d63a2f', circle3([0.45, 1.15, -0.85], 0.09, 'y', 18));
    w(232, '#ff9a86', 210, circle3([0.43, 1.152, -0.86], 0.03, 'y', 10));
    const plate = r2 ? zq(-0.74, BRAIN_SIGN[0] - BRAIN_SIGN_W / 2, BRAIN_SIGN[0] + BRAIN_SIGN_W / 2, BRAIN_SIGN[1] - BRAIN_SIGN_H / 2, BRAIN_SIGN[1] + BRAIN_SIGN_H / 2) : zq(-0.745, 0.33, 0.57, 0.93, 1.05);
    f(233, r2 ? '#f2c230' : '#c99a3a', plate);
    ink(234, plate, {weight: r2 ? 2.4 : 1.2, closed: true, color: '#3a2508'});
  }
  // screen glow on the floor in front of the monitor wall
  if (!r2) w(240, P.glow, 50, yq(0.002, -1.2, 1.2, -1.5, -0.6), 0.4, 0.2);
  // OPERATOR, back view, leaning toward the monitor: RIGHT hand flat on the console, LEFT hand holds the mug at chest height
  // r2: the LEFT hand holds the mug out to his left side at chest height, clear of the torso and head (r1 hid it behind his back)
  const MUG: V3 = r2 ? [-0.86, 1.08, -0.46] : [-0.56, 1.12, -0.52];
  const RH: V3 = [-0.22, 0.87, -0.72];
  const rh = camPoint(c, RH, 0.05), lh = camPoint(c, MUG, 0.05);
  // W5.2: skip the operator while the pull-back still has him off the left edge (his right shoulder projects left of the frame)
  const reach = camPoint(c, [OP_CONSOLE[0] + 0.45, 1.2, OP_CONSOLE[2]], 0.05);
  const show = o.op !== false && (!W || (reach !== null && reach[0] > -40));
  let a: FigAnchors | null = null, fist: ((q: Painter) => void) | null = null;
  if (show) {
    const ob = o.op || {};
    const lArm = lh ? {to: lh, exact: true, ...(W ? {fist: mittenThumbSide('left', 'back'), flatFist: true, onFlatFist: (r: (q: Painter) => void) => { fist = r; }} : {})} : undefined;
    a = paintFigureAt(p, c, W ? OPERATOR_HS : OPERATOR, {at: OP_CONSOLE, view: 'back', pose: 'P01', t: 0, seed: S + 500,
      fig: {lean: W ? ob.lean ?? 0.05 : 0.05, ...(W && ob.rise ? {rise: ob.rise} : {}), ...(W && ob.headTilt ? {headTilt: ob.headTilt} : {}), ...(rh ? {rArm: {to: rh, exact: true}} : {}), ...(lArm ? {lArm} : {})},
      ...(W ? {held: (q: Painter, an: FigAnchors) => paintHeadset(q, an, 'back')} : {})});
  }
  if (a) {
    // mug in his LEFT hand (screen left in the back view); headset band over the hard hat
    const [mx, my] = a.lHand, u = r2 ? camUnit(c, MUG) * 1.35 : 900 / 2.75; // r2: a big cartoon mug (1.35x) so it reads at phone size
    if (W) {
      // W5.2: the mug body sits in the fist (the fist holds it at its lower half, thumb over the near side), then the fist repaints over it
      // the flat fist sits about 0.055 m past the arm's end (`lHand`) toward screen right: the mug is centred on the fist so it covers the body's lower third
      paintMug(p, S, [mx + 0.05 * u, my + 0.005 * u], u);
      if (fist) (fist as (q: Painter) => void)(p);
    } else if (r2) {
      paintMug(p, S, [mx, my], u);
      // fingers wrap the near side of the mug (back view: the back of the LEFT hand)
      const cw = 0.045 * u;
      hardFill(p, S + 604, OPERATOR.head.skin, ell(mx + cw * 0.15, my, cw * 0.9, 0.03 * u, 12));
      inkLine(p, S + 608, ell(mx + cw * 0.15, my, cw * 0.9, 0.03 * u, 12), {weight: 1.2, color: '#3a2a20', closed: true});
    } else {
      hardFill(p, S + 600, '#e9e3d6', [[mx - 0.03 * u, my - 0.05 * u], [mx + 0.03 * u, my - 0.05 * u], [mx + 0.028 * u, my + 0.03 * u], [mx - 0.028 * u, my + 0.03 * u]]);
      inkLine(p, S + 601, [[mx - 0.03 * u, my - 0.05 * u], [mx + 0.03 * u, my - 0.05 * u], [mx + 0.028 * u, my + 0.03 * u], [mx - 0.028 * u, my + 0.03 * u]], {weight: 1.2, curve: 0});
    }
  }
  return {a, button: camPoint(c, BUTTON, 0.05), plate: camPoint(c, BRAIN_PLATE, 0.05), monitor: [camPoint(c, [-0.8, 2.0, -1.45]), camPoint(c, [0.8, 1.1, -1.45])] as (Pt | null)[]};
};

/** CAM-BUTTON look (W5.2): the operator is painted by `drawOp` between the room and the console, so the console hides his legs. */
export type BrainRev = {cam: YCam; pal?: BrainPal; seed?: number; press?: number; beacon?: number; wave?: boolean; wobble?: number;
  drawOp?: (p: Painter) => FigAnchors | null};

/** The control room seen from the monitor wall (CAM-BUTTON): front wall with the gauge repeater, the console's monitor side, the panel. */
export const paintBrainReverse = (p: Painter, o: BrainRev) => {
  const c = o.cam, P = pal(o), S = (o.seed ?? 0) + 58000, {f, ink} = filler(p, c, S);
  hardFill(p, S + 1, '#3a2a35', [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  f(2, P.ceil, yq(2.8, -2, 2, -1.5, 1.5));
  f(3, P.wall, zq(1.5, -2, 2, 0, 2.8));
  f(4, P.fold, xq(-2, -1.5, 1.5, 0, 2.8));
  f(5, P.fold, xq(2, -1.5, 1.5, 0, 2.8));
  f(6, P.floor, yq(0, -2, 2, -1.5, 1.5));
  ridges(p, c, S, P, 'front');
  ridges(p, c, S, P, 'side');
  for (let k = 0; k < 6; k++) ink(110 + k, [[-2, 0.001, -1.5 + k * 0.5], [2, 0.001, -1.5 + k * 0.5]], {weight: 0.8, color: '#5d4f63'});
  // the tank-gauge repeater on the front wall (faces -z)
  const g = GAUGE_REP;
  f(140, P.bezel, zq(g[2], g[0] - 0.33, g[0] + 0.33, g[1] - 0.27, g[1] + 0.27));
  ink(141, zq(g[2] - 0.001, g[0] - 0.33, g[0] + 0.33, g[1] - 0.27, g[1] + 0.27), {weight: 1.6, closed: true, color: '#14161a'});
  gaugeFace(p, c, S + 700, [g[0], g[1], g[2] - 0.002], 0.21, {wave: o.wave, wobble: o.wobble, face: -1});
  // the beacon's dome is above the frame; its sweep lights the wall and ceiling
  beaconSweep(p, c, S + 800, o.beacon);
  const a = o.drawOp?.(p) ?? null;
  paintConsole(p, c, S, P, true);
  paintPanel(p, c, S, P, true, o.press ?? 0, true);
  if (o.beacon !== undefined) {
    // red rim on the console lip and the panel when the beam passes the lens side
    const k = Math.max(0, -Math.cos(o.beacon * Math.PI * 2));
    if (k > 0.05) washAt(p, S + 900, '#ff2a1a', 45 * k, [[-60, -60], [1140, -60], [1140, 1980], [-60, 1980]], 0.1, 0.1);
  }
  return {a, button: camPoint(c, [BTN.x, BTN.top, BTN.z], 0.05), plate: camPoint(c, PLATE_REV, 0.05), gauge: camPoint(c, g, 0.05)};
};

/** The plate text layer for a camera: centre px, width px, font px (the look's ratio: font = 0.19 x the board width for the wide sign). */
export const plateText = (c: YCam, rev: boolean) => {
  const at = camPoint(c, rev ? PLATE_REV : BRAIN_SIGN, 0.05);
  if (!at) return undefined;
  const wpx = camUnit(c, rev ? PLATE_REV : BRAIN_SIGN) * (rev ? PLATE_REV_W : BRAIN_SIGN_W);
  return {at, w: wpx, font: Math.round(wpx * (rev ? 0.2 : 0.19)), text: 'เตรียมตัว!'};
};

/** Fix pass 1 (F05): the plate word is whole with >= 24 px to the frame's left edge, or not drawn (blank yellow board). When the board runs off
 *  the left edge the word slides right on the board and may shrink to 0.8; if that is not enough it is dropped for the frame. `EM` = the word's
 *  half width in font sizes (measured on the render, with a little air). */
export const fitPlate = (s: ReturnType<typeof plateText>) => {
  if (!s) return undefined;
  const EM = 2.4, L = 24, [x, y] = s.at;
  if (x - EM * s.font >= L) return s;
  const font = Math.min(s.font, Math.floor((x + s.w / 2 - 8 - L) / (2 * EM)));
  return font >= 0.8 * s.font ? {...s, font, at: [L + EM * font, y] as Pt} : undefined;
};

/**
 * The picture of one frame of a batch-B shot (W5.2): the shape the EP54 shot registry renders (`Pic`), plus `sign` (the plate's Thai
 * word as a Remotion text layer) and occluders for the three.js hands. P1 registers `shot` from `shots/<ID>.ts` in `shots-index.tsx`.
 */
export type BrainPic = {paper: string; label: boolean; paint: (p: Painter) => unknown;
  hands3d?: {cam: YCam; arms: Hand3DArm[]; occluders?: Occluder3D[]; ink?: number};
  sign?: {at: Pt; w: number; font: number; text: string; op?: number};
  /** measured anchors for the QA log */ log?: Record<string, unknown>};
export type BrainShotFn = (local: number) => BrainPic;
/** The occluder of the panel's camera-side face for the three.js hands (CAM-BUTTON): fingers past the lip go behind it. */
export const PANEL_OCCLUDER: Occluder3D = {frame: {o: [(PANEL.x0 + PANEL.x1) / 2, (0.85 + PANEL.yCam) / 2, PANEL.zCam - 0.005], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1]},
  half: [(PANEL.x1 - PANEL.x0) / 2, (PANEL.yCam - 0.85) / 2, 0.006]};
export const BRAIN_PAPER = BRAIN_PAL_DARK.wall;
