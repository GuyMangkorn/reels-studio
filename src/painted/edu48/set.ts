import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, paintBox, paintSorted, qx, qy, qz, wFill, wInk, wWash, wp, type Item} from '../kit/world';

// EDU-EP48-SHORT sets, group A (Boss W3.1, 27 Nov 2026; EDU-EP48-BRIEF-R1 "Set plans", metres, kit ycam: +y up, yaw 0 looks toward -z).
// SET-HALL (exam classroom, morning), SET-CORRIDOR (hospital corridor), SET-BAY (curtained bay, afternoon) and their props (single desk, wall
// clock, wheelchair, bed, monitor, kettle). A finished set stays in its episode (ENV-P01); props become kit modules at kit intake.
// React-free (measure-looks.ts runs it headless).

export const C = {
  ink: '#2b2a30', cream: '#efe7d2', creamShade: '#d9cfb6', wood: '#c9a26b', steel: '#8d939b', floor: '#b9b2a4', board: '#f4f4ef',
  clock: '#c8453a', tree: '#8fbf88', treeDark: '#5e8f63', shirt: '#f4f1ea', navy: '#26334d', paper: '#f7f5ee', line: '#9a9ca3',
  hospGreen: '#cfe3d6', hospCream: '#f1ecdf', vinyl: '#d6d8d4', curtain: '#b9d3cc', curtainShade: '#93b3ab', sheet: '#f3f2ee', blanket: '#a9c4dd',
  warm: '#ffd9a0', cool: '#e9f1f4', trace: '#4fd18a',
};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx: 0});
export const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [-9999, -9999];
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const ok = (q: Pt[]) => q.length >= 3;

/** Vertical circle in the plane x = const ('x') or z = const ('z'), centre `v`. */
export const vcirc = (v: V3, r: number, axis: 'x' | 'z', n = 22, ry = r): V3[] =>
  Array.from({length: n}, (_, i): V3 => { const a = (i / n) * 2 * Math.PI, u = r * Math.cos(a), w = ry * Math.sin(a); return axis === 'z' ? [v[0] + u, v[1] + w, v[2]] : [v[0], v[1] + w, v[2] + u]; });
/** Soft radial glow at a picture point. */
export const glow = (p: Painter, seed: number, at: Pt, r: number, color: string, op: number) => {
  for (let i = 0; i < 3; i++) washAt(p, seed + i, color, op * (1 - i * 0.25), ell(at[0], at[1], r * (1 - i * 0.28), r * (1 - i * 0.28), 22), 0.3, 0.2);
};
/** Thin upright rod (desk leg, pole) as a box. */
const rod = (p: Painter, c: YCam, seed: number, x: number, z: number, y0: number, y1: number, w: number, color: string) =>
  paintBox(p, c, seed, {x0: x - w / 2, x1: x + w / 2, y0, y1, z0: z - w / 2, z1: z + w / 2}, color, {}, {ink: false});

// ------------------------------------------------------------------------------------------------------------------- SET-HALL
export const HALL = {x0: -4.5, x1: 4.5, z0: -4.0, z1: 4.0, ceil: 3.0, cols: [-2.6, -1.3, 0, 1.3, 2.6], rows: [-1.6, -0.4, 0.8, 2.0, 3.2], deskTop: 0.72, seat: 0.42, proctorDesk: [0, 0, -3.0] as V3};
/** Beam's desk centre: the desk sits in front of the seat (toward -z), the seat at the row z. */
export const deskCentre = (x: number, row: number): V3 => [x, HALL.deskTop, row - 0.28];

/** Single student desk (0.60 x 0.45, top 0.72, steel frame) with its exam paper; the chair at the row z behind it. `paper` false = no paper. */
export const paintDesk = (p: Painter, c: YCam, seed: number, x: number, row: number, o: {paper?: boolean; chair?: boolean | 'only'; num?: boolean} = {}) => {
  const d = deskCentre(x, row), t = HALL.deskTop;
  const chair = () => {
    const s = row + 0.02;
    paintBox(p, c, seed + 20, {x0: x - 0.2, x1: x + 0.2, y0: HALL.seat - 0.03, y1: HALL.seat, z0: s - 0.2, z1: s + 0.2}, C.wood, {}, {ink: true});
    paintBox(p, c, seed + 26, {x0: x - 0.19, x1: x + 0.19, y0: 0.62, y1: 0.86, z0: s + 0.18, z1: s + 0.21}, C.wood, {}, {ink: true});
    for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.19], [0.18, 0.19]]) rod(p, c, seed + 32 + dx * 10 + dz * 100, x + dx, s + dz, 0, dz > 0 ? 0.86 : HALL.seat - 0.03, 0.022, C.steel);
  };
  const desk = () => {
    for (const [dx, dz] of [[-0.27, -0.2], [0.27, -0.2], [-0.27, 0.2], [0.27, 0.2]]) rod(p, c, seed + 40 + dx * 10 + dz * 100, x + dx, d[2] + dz, 0, t - 0.03, 0.025, C.steel);
    paintBox(p, c, seed + 50, {x0: x - 0.28, x1: x + 0.28, y0: t - 0.14, y1: t - 0.04, z0: d[2] - 0.2, z1: d[2] + 0.2}, mixColor(C.steel, C.ink, 0.25), {}, {ink: false});
    paintBox(p, c, seed + 56, {x0: x - 0.3, x1: x + 0.3, y0: t - 0.03, y1: t, z0: d[2] - 0.225, z1: d[2] + 0.225}, C.wood, {top: -0.12}, {ink: true, grain: 18});
    if (o.paper !== false) {
      const pz = d[2] + 0.04;
      wFill(p, c, seed + 70, C.paper, qy(t + 0.001, x - 0.105, x + 0.105, pz - 0.148, pz + 0.148));
      for (let i = 0; i < 9; i++) { const z = pz - 0.1 + i * 0.026; wInk(p, c, seed + 72 + i, [[x - 0.08, t + 0.002, z], [x + (i % 3 === 2 ? 0.02 : 0.085), t + 0.002, z]], {color: C.line, weight: 0.5}); }
      if (o.num !== false) wFill(p, c, seed + 90, '#3a3c44', qy(t + 0.002, x - 0.085, x - 0.06, pz - 0.135, pz - 0.115));
    }
  };
  // `chair` 'only' paints the chair alone (its own depth item behind or in front of the sitter); default paints desk then chair by camera side.
  if (o.chair === 'only') { chair(); return; }
  if (o.chair === false) { desk(); return; }
  if (c.z < row) { chair(); desk(); } else { desk(); chair(); }
};

/** Flat painted student (no rig, VD48-03): billboard torso and head; `back` from HALL-BACK, else a soft frontal head with no features. */
export const paintFlatStudent = (p: Painter, c: YCam, seed: number, at: V3, o: {back?: boolean; girl?: boolean; soft?: number; eyes?: Pt} = {}) => {
  const hip = camPoint(c, [at[0], HALL.seat + 0.05, at[2]]), u = camUnit(c, [at[0], 1.0, at[2]]);
  if (!hip) return;
  const sh: Pt = [hip[0], hip[1] - 0.46 * u], hd: Pt = [hip[0], hip[1] - 0.66 * u], w0 = 0.19 * u, w1 = 0.16 * u, soft = o.soft ?? 0;
  const shirt = mixColor(C.shirt, '#9aa3ad', 0.15 + soft), hair = mixColor('#1d1b1c', '#8a8d93', soft * 0.8), skin = mixColor('#d6a57c', '#b9b2a4', soft);
  hardFill(p, seed, shirt, [[sh[0] - w0, sh[1] + 0.04 * u], [sh[0] - w0 * 0.7, sh[1] - 0.03 * u], [sh[0] + w0 * 0.7, sh[1] - 0.03 * u], [sh[0] + w0, sh[1] + 0.04 * u], [hip[0] + w1, hip[1]], [hip[0] - w1, hip[1]]]);
  hardFill(p, seed + 1, skin, ell(sh[0], sh[1] - 0.05 * u, 0.045 * u, 0.06 * u, 10));
  hardFill(p, seed + 2, o.back ? hair : skin, ell(hd[0], hd[1], 0.105 * u, 0.12 * u, 18));
  if (!o.back) hardFill(p, seed + 3, hair, [[hd[0] - 0.11 * u, hd[1] - 0.01 * u], [hd[0] - 0.1 * u, hd[1] - 0.09 * u], [hd[0], hd[1] - 0.13 * u], [hd[0] + 0.1 * u, hd[1] - 0.09 * u], [hd[0] + 0.11 * u, hd[1] - 0.01 * u], [hd[0], hd[1] - 0.06 * u]]);
  // W5.2 (opt-in): two small eye dashes on the frontal head, shifted by `eyes` [x, y] in head half-widths (blank-face note on LF-HALL;
  // B03-SH02 heads turning to Beam). Absent = the blank soft head as before.
  if (!o.back && o.eyes) { const ec = mixColor('#2a2422', '#8a8d93', soft * 0.7), ex = o.eyes[0] * 0.035 * u, ey = hd[1] + 0.01 * u + o.eyes[1] * 0.02 * u;
    for (const sx of [-1, 1]) hardFill(p, seed + 6 + sx, ec, ell(hd[0] + sx * 0.042 * u + ex, ey, 0.016 * u, 0.009 * u, 8)); }
  // The ponytail shows from behind only: painted over a frontal head it read as a beard or an open mouth (r3 viewer check).
  if (o.girl && o.back) hardFill(p, seed + 4, hair, ell(hd[0], hd[1] + 0.09 * u, 0.035 * u, 0.09 * u, 10));
  if (o.back) inkLine(p, seed + 5, [[sh[0], sh[1] - 0.02 * u], [hip[0], hip[1] - 0.05 * u]], {closed: false, weight: 0.5, color: mixColor(shirt, C.ink, 0.3)});
};

export type HallOpts = {extra?: Item[]; skip?: string[]; flat?: (x: number, row: number) => {back?: boolean; girl?: boolean; soft?: number; eyes?: Pt} | null};
/** SET-HALL: shell, front wall (whiteboard, clock), louvred windows on -x, notice board on +z, desks and flat students; `extra` items join the
 *  depth sort (rigged figures). `skip` = desk keys "x,row" painted by the caller; `flat` chooses which seats hold a flat student. */
export const paintHall = (p: Painter, c: YCam, o: HallOpts = {}) => {
  const H = HALL;
  wFill(p, c, 4800, C.cream, qz(H.z0, H.x0, H.x1, 0, H.ceil));
  wFill(p, c, 4801, mixColor(C.cream, C.creamShade, 0.6), qx(H.x0, 0, H.ceil, H.z0, H.z1));
  wFill(p, c, 4802, mixColor(C.cream, C.creamShade, 0.4), qx(H.x1, 0, H.ceil, H.z0, H.z1));
  wFill(p, c, 4803, mixColor(C.cream, C.creamShade, 0.2), qz(H.z1, H.x0, H.x1, 0, H.ceil));
  wFill(p, c, 4804, C.floor, qy(0, H.x0, H.x1, H.z0, H.z1));
  wFill(p, c, 4805, '#f2efe6', qy(H.ceil, H.x0, H.x1, H.z0, H.z1));
  // Skirting and floor tiles.
  for (const [i, pts] of [qz(H.z0 + 0.01, H.x0, H.x1, 0, 0.12), qz(H.z1 - 0.01, H.x0, H.x1, 0, 0.12), qx(H.x0 + 0.01, 0, 0.12, H.z0, H.z1), qx(H.x1 - 0.01, 0, 0.12, H.z0, H.z1)].entries()) wFill(p, c, 4806 + i, '#9b9384', pts);
  for (let i = 0; i <= 15; i++) { const x = H.x0 + i * 0.6; wInk(p, c, 4810 + i, [[x, 0.002, H.z0], [x, 0.002, H.z1]], {color: '#a9a294', weight: 0.4}); }
  for (let i = 0; i <= 13; i++) { const z = H.z0 + i * 0.6; wInk(p, c, 4830 + i, [[H.x0, 0.002, z], [H.x1, 0.002, z]], {color: '#a9a294', weight: 0.4}); }
  // Fluorescent tubes.
  for (const x of [-2, 2]) for (const z of [-2, 1.5]) wFill(p, c, 4850 + x * 3 + z * 5, '#ffffff', qy(H.ceil - 0.02, x - 0.6, x + 0.6, z - 0.06, z + 0.06));
  // Front wall: whiteboard (a faint wiped smear, no text) and the red-rimmed clock (the one warm accent).
  wFill(p, c, 4860, '#9da3a8', qz(H.z0 + 0.01, -2.05, 2.05, 0.85, 2.15));
  wFill(p, c, 4861, C.board, qz(H.z0 + 0.015, -2.0, 2.0, 0.9, 2.1));
  wWash(p, c, 4862, '#c9ced4', 0.25, qz(H.z0 + 0.016, -1.2, 0.6, 1.3, 1.7));
  paintClock(p, c, [0, 2.55, H.z0 + 0.03], 0);
  // Left wall: three louvred windows onto green trees.
  for (const [i, z] of [-2.6, -0.4, 1.8].entries()) {
    const z0 = z - 0.8, z1 = z + 0.8;
    wFill(p, c, 4870 + i * 10, '#e8e4d8', qx(H.x0 + 0.01, 0.95, 2.45, z0 - 0.05, z1 + 0.05));
    wFill(p, c, 4871 + i * 10, C.tree, qx(H.x0 + 0.015, 1.0, 2.4, z0, z1));
    wWash(p, c, 4872 + i * 10, C.treeDark, 0.5, qx(H.x0 + 0.016, 1.0, 1.7, z0, z1), 0.3, 0.6);
    wWash(p, c, 4873 + i * 10, '#f6f3e2', 0.55, qx(H.x0 + 0.016, 1.9, 2.4, z0 + 0.3, z1), 0.3, 0.4);
    for (let k = 0; k < 9; k++) wInk(p, c, 4874 + i * 10 + k * 100, [[H.x0 + 0.02, 1.05 + k * 0.16, z0], [H.x0 + 0.02, 1.05 + k * 0.16, z1]], {color: '#b8b4a6', weight: 0.7});
    // Window daylight on the floor (from -x).
    wWash(p, c, 4875 + i * 10, '#fffbea', 0.18, qy(0.003, H.x0, H.x0 + 2.2, z0 + 0.4, z1 + 0.6), 0.3, 0.3);
  }
  // Back wall: notice board with blank papers.
  wFill(p, c, 4900, '#a8875e', qz(H.z1 - 0.01, -1.6, 1.6, 1.0, 2.0));
  for (let i = 0; i < 7; i++) { const x = -1.45 + i * 0.42, y = 1.15 + (i % 2) * 0.35; wFill(p, c, 4901 + i, '#f4f1e6', qz(H.z1 - 0.015, x, x + 0.21, y, y + 0.3)); }
  // Proctor desk (front), facing +z.
  const pd = H.proctorDesk;
  const items: Item[] = [{at: [pd[0], 0, pd[2]], draw: (q, cc) => paintProctorDesk(q, cc)}];
  // Desks, flat students.
  H.cols.forEach((x, ci) => H.rows.forEach((row, ri) => {
    const key = `${x},${row}`, s = 5000 + ci * 200 + ri * 40;
    if (!o.skip?.includes(key)) {
      items.push({at: [x, 0, row - 0.28], draw: (q, cc) => paintDesk(q, cc, s, x, row, {chair: false})});
      items.push({at: [x, 0, row + 0.2], draw: (q, cc) => paintDesk(q, cc, s, x, row, {chair: 'only'})});
    }
    const f = o.flat?.(x, row);
    if (f) items.push({at: [x, 0, row + 0.01], draw: (q, cc) => paintFlatStudent(q, cc, s + 30, [x, 0, row], f)});
  }));
  paintSorted(p, c, [...items, ...(o.extra ?? [])]);
};

/** Wall clock on a z-plane wall: red rim, white face, black hands at `hour` (0..12). */
export const paintClock = (p: Painter, c: YCam, at: V3, hour: number) => {
  const rim = wp(c, vcirc(at, 0.2, 'z', 28)), face = wp(c, vcirc(add(at, [0, 0, 0.005]), 0.17, 'z', 28));
  if (!ok(rim)) return;
  hardFill(p, 4920, C.clock, rim);
  hardFill(p, 4921, '#fbfaf6', face);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; wInk(p, c, 4922 + i, [add(at, [0.14 * Math.sin(a), 0.14 * Math.cos(a), 0.006]), add(at, [0.16 * Math.sin(a), 0.16 * Math.cos(a), 0.006])], {color: '#2b2a30', weight: 0.8}); }
  const ha = (hour / 12) * 2 * Math.PI, ma = ((hour % 1) * 60 / 60) * 2 * Math.PI;
  wInk(p, c, 4940, [add(at, [0, 0, 0.007]), add(at, [0.09 * Math.sin(ha), 0.09 * Math.cos(ha), 0.007])], {color: '#1b1a1e', weight: 2.2});
  wInk(p, c, 4941, [add(at, [0, 0, 0.007]), add(at, [0.14 * Math.sin(ma), 0.14 * Math.cos(ma), 0.007])], {color: '#1b1a1e', weight: 1.4});
  inkLine(p, 4942, rim, {weight: 0.7, color: '#7a2a24'});
};

/** The proctor's desk (1.20 x 0.60, top 0.75) with a paper stack and a pen holder. */
export const paintProctorDesk = (p: Painter, c: YCam) => {
  const [x, , z] = HALL.proctorDesk, t = 0.75;
  paintBox(p, c, 4950, {x0: x - 0.6, x1: x + 0.6, y0: 0.05, y1: t - 0.03, z0: z - 0.3, z1: z + 0.3}, mixColor(C.wood, '#7b5a3a', 0.35), {}, {ink: true});
  paintBox(p, c, 4956, {x0: x - 0.62, x1: x + 0.62, y0: t - 0.03, y1: t, z0: z - 0.31, z1: z + 0.31}, C.wood, {}, {ink: true});
  paintBox(p, c, 4962, {x0: x + 0.15, x1: x + 0.45, y0: t, y1: t + 0.08, z0: z - 0.15, z1: z + 0.06}, C.paper, {}, {ink: true});
  paintBox(p, c, 4968, {x0: x - 0.42, x1: x - 0.34, y0: t, y1: t + 0.1, z0: z - 0.1, z1: z - 0.02}, '#4a6a8e', {}, {ink: true});
};

// ------------------------------------------------------------------------------------------------------------------- SET-CORRIDOR
export const CORR = {x0: -1.3, x1: 1.3, z0: -14, z1: 4, ceil: 2.8, rail: 0.9, kettle: [0.7, 1.05, 0.55] as V3, counter: {x0: 0.45, x1: 0.85, z0: -0.4, z1: 1.4, top: 1.05}};
export const paintCorridor = (p: Painter, c: YCam, o: {extra?: Item[]; front?: Item[]} = {}) => {
  const K = CORR;
  wFill(p, c, 5600, '#e9ece6', qz(K.z0, K.x0, K.x1, 0, K.ceil));
  for (const [i, x] of [K.x0, K.x1].entries()) {
    wFill(p, c, 5601 + i * 4, K === CORR ? C.hospCream : C.hospCream, qx(x, K.rail, K.ceil, K.z0, K.z1));
    wFill(p, c, 5602 + i * 4, C.hospGreen, qx(x, 0, K.rail, K.z0, K.z1));
    wInk(p, c, 5603 + i * 4, [[x + (i ? -0.04 : 0.04), K.rail, K.z0], [x + (i ? -0.04 : 0.04), K.rail, K.z1]], {color: '#9fb4a8', weight: 1.6});
  }
  wFill(p, c, 5610, C.vinyl, qy(0, K.x0, K.x1, K.z0, K.z1));
  wWash(p, c, 5611, '#ffffff', 0.35, qy(0.002, -0.35, 0.35, K.z0, K.z1), 0.4, 0.2); // long floor reflection
  wFill(p, c, 5612, '#f4f5f2', qy(K.ceil, K.x0, K.x1, K.z0, K.z1));
  for (let i = 0; i < 7; i++) { const z = 2 - i * 2.5; wFill(p, c, 5613 + i, '#ffffff', qy(K.ceil - 0.01, -0.45, 0.45, z - 0.3, z + 0.3)); }
  // Doors with small windows, both sides, every 4 m.
  for (let i = 0; i < 4; i++) for (const [s, x] of [[0, K.x0 + 0.01], [1, K.x1 - 0.01]] as const) {
    const z = -2.5 - i * 4 + s * 1.6;
    if (s === 1 && z > K.counter.z0 - 1) continue;
    wFill(p, c, 5630 + i * 10 + s, '#a9bfb6', qx(x, 0, 2.1, z - 0.5, z + 0.5));
    wFill(p, c, 5632 + i * 10 + s, '#dfe9ee', qx(x + (s ? -0.002 : 0.002), 1.3, 1.7, z - 0.15, z + 0.15));
  }
  paintSorted(p, c, o.extra ?? []);
  // Nurse station on +x (foreground): counter, kettle with its warm indicator, folder rack. `front` items (the nurse) paint before the counter.
  paintSorted(p, c, o.front ?? []);
  const k = K.counter;
  paintBox(p, c, 5700, {x0: k.x0, x1: k.x1, y0: 0, y1: k.top - 0.04, z0: k.z0, z1: k.z1}, '#e3e9e4', {left: 0.08}, {ink: true});
  paintBox(p, c, 5706, {x0: k.x0 - 0.04, x1: k.x1, y0: k.top - 0.04, y1: k.top, z0: k.z0 - 0.03, z1: k.z1}, '#8fb0a6', {}, {ink: true});
  // Folder rack first, so the kettle is never behind it (r3 viewer check).
  paintBox(p, c, 5720, {x0: 0.47, x1: 0.65, y0: k.top, y1: k.top + 0.26, z0: -0.38, z1: -0.14}, '#5d7f9e', {}, {ink: true});
  paintKettle(p, c, K.kettle);
};

/** White electric kettle (Ø 0.16 x 0.22) with a warm indicator light. */
export const paintKettle = (p: Painter, c: YCam, at: V3) => {
  const b = flatCircle(c, at, 0.08, 18), t = flatCircle(c, add(at, [0, 0.22, 0]), 0.065, 18);
  if (!ok(b) || !ok(t)) return;
  const body = hull([...b, ...t]);
  hardFill(p, 5730, '#f6f6f3', body);
  hardFill(p, 5731, '#e3e4e0', t);
  const h = wp(c, [add(at, [0.06, 0.04, 0.03]), add(at, [0.11, 0.06, 0.03]), add(at, [0.11, 0.2, 0.03]), add(at, [0.06, 0.2, 0.03])]);
  if (ok(h)) inkLine(p, 5732, h, {closed: false, weight: 2.4, color: '#c9cbc6'});
  inkLine(p, 5733, body, {weight: 0.8, color: '#8d918c'});
  const led = camPoint(c, add(at, [-0.03, 0.035, 0.075]));
  if (led) { glow(p, 5734, led, 0.03 * camUnit(c, at), '#ff9a3a', 0.6); hardFill(p, 5737, '#ff7a2a', ell(led[0], led[1], 0.008 * camUnit(c, at), 0.006 * camUnit(c, at), 8)); }
};

/** Wheelchair at ground `at` heading +z (toward a yaw-0 camera): seat 0.48, wheels Ø 0.60 at the sides, push handles at 0.95 behind the back.
 *  `spin` turns the spokes (rad). `part`: 'back' (back rest, handles, seat and the two footplates, under the sitter) or 'front'
 *  (wheels, frame tubes, armrests, castors). `feet`: the sitter's measured soles, so each plate touches its foot (AN10). */
export const WHEELCHAIR = {seat: 0.48, wheelR: 0.3, halfW: 0.3, backZ: -0.22, handleY: 0.95, handleX: 0.31};
export const wheelchairHandles = (at: V3): [V3, V3] => [add(at, [-WHEELCHAIR.handleX, WHEELCHAIR.handleY, WHEELCHAIR.backZ - 0.1]), add(at, [WHEELCHAIR.handleX, WHEELCHAIR.handleY, WHEELCHAIR.backZ - 0.1])];
export type Soles = {xs: [number, number]; y: number; z: number};
export const paintWheelchair = (p: Painter, c: YCam, seed: number, at: V3, part: 'back' | 'front', spin: number, feet: Soles) => {
  const Wc = WHEELCHAIR, frame = '#5b6470', grey = '#2e3036';
  const wheel = (sx: number, k: number) => {
    const ctr = add(at, [sx * Wc.halfW, Wc.wheelR, -0.05]), tyre = wp(c, vcirc(ctr, Wc.wheelR, 'x', 26)), rim = wp(c, vcirc(add(ctr, [sx * 0.01, 0, 0]), Wc.wheelR * 0.86, 'x', 26));
    if (!ok(tyre)) return;
    hardFill(p, seed + k, grey, tyre);
    hardFill(p, seed + k + 1, '#c7ccd3', rim);
    hardFill(p, seed + k + 2, mixColor(C.vinyl, '#ffffff', 0.2), wp(c, vcirc(add(ctr, [sx * 0.012, 0, 0]), Wc.wheelR * 0.8, 'x', 26)));
    for (let i = 0; i < 8; i++) { const a = spin + (i / 8) * Math.PI * 2; wInk(p, c, seed + k + 3 + i, [ctr, add(ctr, [0, Wc.wheelR * 0.8 * Math.sin(a), Wc.wheelR * 0.8 * Math.cos(a)])], {color: '#8a9099', weight: 0.6}); }
    hardFill(p, seed + k + 12, '#8a9099', wp(c, vcirc(ctr, 0.03, 'x', 10)));
  };
  if (part === 'back') {
    // Back rest canvas and push handles; the far wheel first.
    paintBox(p, c, seed, {x0: at[0] - 0.22, x1: at[0] + 0.22, y0: Wc.seat + 0.05, y1: 0.9, z0: at[2] + Wc.backZ - 0.03, z1: at[2] + Wc.backZ}, '#30343c', {}, {ink: true});
    for (const s of [-1, 1]) {
      const grip = s * Wc.handleX, foot = add(at, [grip, Wc.handleY - 0.075, Wc.backZ - 0.1]), head = add(at, [grip, Wc.handleY + 0.075, Wc.backZ - 0.1]);
      wInk(p, c, seed + 5 + s, [add(at, [s * 0.22, Wc.seat, Wc.backZ]), add(at, [s * 0.235, Wc.handleY - 0.1, Wc.backZ]), foot], {color: frame, weight: 3});
      // The rubber grip stands upright at the handle end, so it shows above and below each fist closed round it (AN07).
      const g0 = camPoint(c, foot), g1 = camPoint(c, head), r = 0.018 * camUnit(c, foot);
      if (g0 && g1) {
        hardFill(p, seed + 9 + s, '#23252b', [[g0[0] - r, g0[1]], [g0[0] + r, g0[1]], [g1[0] + r, g1[1]], [g1[0] - r, g1[1]]]);
        hardFill(p, seed + 12 + s, '#23252b', ell(g1[0], g1[1], r, r, 12));
        hardFill(p, seed + 15 + s, '#23252b', ell(g0[0], g0[1], r, r, 12));
      }
    }
    // Seat and the two footplates lie under the sitter.
    paintBox(p, c, seed + 60, {x0: at[0] - 0.22, x1: at[0] + 0.22, y0: Wc.seat - 0.04, y1: Wc.seat, z0: at[2] - 0.22, z1: at[2] + 0.2}, '#4a505a', {}, {ink: true});
    feet.xs.forEach((x, i) => paintBox(p, c, seed + 80 + i * 6, {x0: x - 0.08, x1: x + 0.08, y0: feet.y - 0.015, y1: feet.y, z0: feet.z - 0.06, z1: feet.z + 0.06}, '#8a9099', {}, {ink: true}));
    return;
  }
  // Front part: the two big wheels (beside the sitter's hips), frame tubes down to the footplates, armrests, small castors.
  wheel(-1, 20); wheel(1, 40);
  for (const s of [-1, 1]) {
    const foot = feet.xs[s < 0 ? 0 : 1];
    wInk(p, c, seed + 66 + s, [add(at, [s * 0.22, Wc.seat, 0.2]), [foot + s * 0.08, feet.y - 0.008, feet.z + 0.06]], {color: frame, weight: 2});
    // A short vertical stem down from under the plate's outer front corner to the castor (fixlist R5).
    const cx = foot + s * 0.08, cz = feet.z + 0.06;
    wInk(p, c, seed + 76 + s, [[cx, feet.y - 0.015, cz], [cx, 0.09, cz]], {color: frame, weight: 2});
    wInk(p, c, seed + 70 + s, [add(at, [s * 0.24, 0.66, -0.2]), add(at, [s * 0.24, 0.66, 0.15])], {color: frame, weight: 2.4}); // armrest
    const cast = camPoint(c, [cx, 0.05, cz]);
    if (cast) hardFill(p, seed + 74 + s, grey, ell(cast[0], cast[1], 0.02 * camUnit(c, at), 0.05 * camUnit(c, at), 10));
  }
};

// ------------------------------------------------------------------------------------------------------------------- SET-BAY
export const BAY = {bed: {x0: -1.0, x1: 1.0, z0: -0.45, z1: 0.45, top: 0.65}, curtainZ: -0.9, curtainX: 1.6, monitor: [-0.95, 1.45, -0.55] as V3};
/** SET-BAY: curtain walls with a warm window gap at the back left, bed with raised back, monitor on a pole, exam lamp; `extra` items sorted. */
export const paintBay = (p: Painter, c: YCam, o: {extra?: Item[]; beforeBlanket?: Item[]; t?: number} = {}) => {
  const B = BAY, b = B.bed, t = o.t ?? 0;
  wFill(p, c, 6000, '#e9e4d8', qy(2.8, -4, 4, -3, 4));
  wFill(p, c, 6001, '#d9d6cc', qy(0, -4, 4, -3, 4));
  for (let i = 0; i < 8; i++) wInk(p, c, 6002 + i, [[-4 + i * 1.0, 0.002, -3], [-4 + i * 1.0, 0.002, 4]], {color: '#c9c5ba', weight: 0.4});
  // Window behind the curtain gap (warm afternoon), then the back curtain with folds; the gap at x -2.4 .. -1.7.
  wFill(p, c, 6010, '#fff0d0', qz(-1.4, -3.4, -1.4, 0.6, 2.5));
  glow(p, 6011, W(c, [-2.05, 1.6, -1.4]), 0.9 * camUnit(c, [-2.05, 1.6, -1.4]), C.warm, 0.7);
  const curtain = (seed: number, x0: number, x1: number) => {
    wFill(p, c, seed, C.curtain, qz(B.curtainZ, x0, x1, 0.12, 2.6));
    for (let i = 0; x0 + i * 0.22 < x1; i++) wWash(p, c, seed + 1 + i, C.curtainShade, 0.35, qz(B.curtainZ + 0.005, x0 + i * 0.22, x0 + i * 0.22 + 0.08, 0.12, 2.6), 0.2, 0.3);
  };
  curtain(6020, -4, -2.4); curtain(6060, -1.7, B.curtainX);
  wFill(p, c, 6100, mixColor(C.curtain, C.curtainShade, 0.3), qx(B.curtainX, 0.12, 2.6, B.curtainZ, 3));
  for (let i = 0; i < 16; i++) wWash(p, c, 6101 + i, C.curtainShade, 0.3, qx(B.curtainX - 0.005, 0.12, 2.6, B.curtainZ + i * 0.25, B.curtainZ + i * 0.25 + 0.09), 0.2, 0.3);
  wInk(p, c, 6130, [[-4, 2.62, B.curtainZ + 0.02], [B.curtainX, 2.62, B.curtainZ + 0.02], [B.curtainX, 2.62, 3]], {color: '#9aa3a6', weight: 1.4});
  // Warm window light on the floor and the curtain (from -x / frame left).
  wWash(p, c, 6131, C.warm, 0.28, qy(0.003, -2.6, 0.6, -0.9, 1.6), 0.4, 0.3);
  // Monitor on its pole with a calm green trace.
  const m = B.monitor;
  rod(p, c, 6140, m[0], m[2], 0, m[1] - 0.12, 0.03, '#9aa0a8');
  paintBox(p, c, 6146, {x0: m[0] - 0.17, x1: m[0] + 0.17, y0: m[1] - 0.13, y1: m[1] + 0.13, z0: m[2] - 0.06, z1: m[2] + 0.06}, '#4a4f58', {}, {ink: true});
  wFill(p, c, 6152, '#14231c', qz(m[2] + 0.062, m[0] - 0.15, m[0] + 0.15, m[1] - 0.11, m[1] + 0.11));
  const tr: V3[] = Array.from({length: 24}, (_, i) => { const x = m[0] - 0.14 + i * 0.0122, ph = (i + t * 30) % 12; return [x, m[1] + (ph === 5 ? 0.06 : ph === 6 ? -0.04 : 0), m[2] + 0.064]; });
  wInk(p, c, 6153, tr, {color: C.trace, weight: 1.6});
  // Exam lamp on an arm (from the wall side), folded up.
  wInk(p, c, 6160, [[-0.9, 2.4, -0.88], [-0.75, 2.05, -0.6], [-0.6, 1.95, -0.3]], {color: '#c3c7cc', weight: 2.4});
  const lamp = wp(c, vcirc([-0.6, 1.9, -0.3], 0.09, 'z', 14, 0.05));
  if (ok(lamp)) hardFill(p, 6161, '#e6e8ea', lamp);
  // Bed: frame, mattress, raised back (steep, from x -0.36 at y 0.65 to x -0.52 at y 1.30, BOARD-R3), pillow, sheet; items (Beam, the doctor) sorted with it.
  // Order (so the seated figure's P31 shins hide inside the mattress): raised back + pillow, the sitter (`beforeBlanket`), mattress and frame,
  // blanket over the legs from the hip to the foot.
  const bedBack = (q: Painter, cc: YCam) => {
    const back: V3[] = [[-0.36, 0.65, b.z0], [-0.36, 0.65, b.z1], [-0.52, 1.3, b.z1], [-0.52, 1.3, b.z0]];
    wFill(q, cc, 6236, mixColor(C.sheet, '#c9ced4', 0.25), back);
    wFill(q, cc, 6237, '#ffffff', [[-0.4, 1.0, -0.37], [-0.4, 1.0, 0.37], [-0.5, 1.32, 0.37], [-0.5, 1.32, -0.37]]);
  };
  const bed = (q: Painter, cc: YCam) => {
    paintBox(q, cc, 6200, {x0: b.x0, x1: b.x1, y0: 0.25, y1: 0.5, z0: b.z0, z1: b.z1}, '#c9ced4', {}, {ink: true});
    for (const [dx, dz] of [[-0.95, -0.4], [0.95, -0.4], [-0.95, 0.4], [0.95, 0.4]]) rod(q, cc, 6210 + dx * 10 + dz * 100, dx, dz, 0.05, 0.27, 0.04, '#8a9099');
    paintBox(q, cc, 6230, {x0: b.x0 + 0.55, x1: b.x1, y0: 0.5, y1: b.top, z0: b.z0, z1: b.z1}, C.sheet, {}, {ink: true});
  };
  const blanket = (q: Painter, cc: YCam) => {
    paintBox(q, cc, 6250, {x0: -0.36, x1: b.x1 + 0.02, y0: b.top - 0.02, y1: b.top + 0.22, z0: b.z0 - 0.02, z1: b.z1 + 0.04}, C.blanket, {}, {ink: true});
    wFill(q, cc, 6256, mixColor(C.blanket, '#ffffff', 0.4), qy(b.top + 0.222, -0.36, -0.25, b.z0, b.z1 + 0.04));
  };
  paintSorted(p, c, [{at: [0, 0, 0], draw: (q, cc) => { bedBack(q, cc); paintSorted(q, cc, o.beforeBlanket ?? []); bed(q, cc); blanket(q, cc); }}, ...(o.extra ?? [])]);
};

// ------------------------------------------------------------------------------------------------------------------- clip
type Box = [number, number, number, number];
const clipRect = (pts: Pt[], [x0, y0, x1, y1]: Box): Pt[] => {
  const edge = (q: Pt[], inside: (a: Pt) => boolean, cut: (a: Pt, b: Pt) => Pt) => {
    const out: Pt[] = [];
    q.forEach((b, i) => { const a = q[(i + q.length - 1) % q.length]; if (inside(b)) { if (!inside(a)) out.push(cut(a, b)); out.push(b); } else if (inside(a)) out.push(cut(a, b)); });
    return out;
  };
  const atX = (x: number) => (a: Pt, b: Pt): Pt => [x, a[1] + (b[1] - a[1]) * (x - a[0]) / ((b[0] - a[0]) || 1e-9)];
  const atY = (y: number) => (a: Pt, b: Pt): Pt => [a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) || 1e-9), y];
  let q = pts;
  q = edge(q, (a) => a[0] >= x0, atX(x0)); if (!q.length) return q;
  q = edge(q, (a) => a[0] <= x1, atX(x1)); if (!q.length) return q;
  q = edge(q, (a) => a[1] >= y0, atY(y0)); if (!q.length) return q;
  return edge(q, (a) => a[1] <= y1, atY(y1));
};
/** A painter that only paints inside the picture boxes (polygons clipped, ink splines kept inside): repaints part of a figure over a nearer
 *  prop, e.g. the proctor's hands over her desk top (CK-PROCTOR, AN07). */
export const clipPainter = (p: Painter, boxes: Box[]): Painter => {
  const b = p.brush as unknown as Record<string, (...a: unknown[]) => unknown>;
  const inAny = (q: Pt) => boxes.some(([x0, y0, x1, y1]) => q[0] >= x0 && q[0] <= x1 && q[1] >= y0 && q[1] <= y1);
  const brush = new Proxy(b, {get: (t, k) => k === 'polygon' ? (pts: Pt[]) => { for (const bx of boxes) { const q = clipRect(pts, bx); if (q.length >= 3) t.polygon(q); } }
    : k === 'spline' ? (pts: Pt[], cv?: number) => { let run: Pt[] = []; const go = () => { if (run.length >= 2) t.spline(run, cv); run = []; }; for (const q of pts) { if (inAny(q)) run.push(q); else go(); } go(); }
      : (typeof t[k as string] === 'function' ? (t[k as string] as (...a: unknown[]) => unknown).bind(t) : t[k as string])});
  return {...p, brush: brush as unknown as Painter['brush'], layer: (a: number, sd: number) => clipPainter(p.layer(a, sd), boxes)};
};
