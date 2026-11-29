// EDU-EP51-SHORT sets (Film, W3.1 look stills and look frames, 28 Nov 2026; EDU-EP51-BRIEF-R1 "Set plans"). World metres, +y up, yaw 0 looks toward -z.
// SET-SOFA: origin O on the floor at the centre of the sofa's front edge, +x to the sofa's right end as seen from the front, +z out toward the camera.
// SET-LINEUP: origin L on the floor at the line's centre, four armchairs facing +z. Boss hardens these after the look lock (look assets rule).
import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {flatCircle, paintBox, qx, qy, qz, wFill, wInk, wp, wWash} from '../kit/world';
import {camPoint, camUnit, orbitYCam, type YCam} from '../kit/ycam';

const D = Math.PI / 180;
/** Brief orbit camera: camera = pivot + r(-sin yaw, 0, cos yaw), y = eye; yaw and pitch in degrees (positive pitch looks up). */
export const orbit = (pivot: V3, r: number, yawDeg: number, eye: number, f: number, pitchDeg = 0, hy = 760): YCam =>
  ({...orbitYCam(pivot, r, -yawDeg * D, eye, f, hy), pitch: pitchDeg * D, near: 0.02});

export const C = {
  wall: '#e9dcc4', wallShade: '#cdb999', floor: '#a87650', floorDark: '#8a5f3e', rug: '#b8795a', rugEdge: '#9a5f44',
  sofa: '#5b6f86', sofaShade: '#3e4d60', sofaLit: '#7b8ea4', pillow: '#d9a43c', win: '#5d74a0', winLow: '#3f527a',
  frame: '#f0e6d4', curtain: '#c9b48e', lamp: '#ffd9a0', wood: '#7a5236', pot: '#b86a48', leaf: '#5f7d4a', leafDark: '#44603a',
  // SET-LINEUP
  voidFloor: '#e4d2b2', voidWall: '#d9b98c',
};

// ---------------------------------------------------------------------------------------------------------------- SET-SOFA
const sofaBoxes = {
  base: {x0: -1.0, x1: 1.0, y0: 0.08, y1: 0.36, z0: -0.86, z1: 0.0},
  back: {x0: -1.0, x1: 1.0, y0: 0.08, y1: 0.80, z0: -0.90, z1: -0.74},
  armL: {x0: -1.0, x1: -0.82, y0: 0.08, y1: 0.62, z0: -0.90, z1: 0.02},
  armR: {x0: 0.82, x1: 1.0, y0: 0.08, y1: 0.62, z0: -0.90, z1: 0.02},
};

/** Back wall, floor, rug, window, plant, side table and lamp (everything behind the sofa). `draft` = thumbnails: flat washes, no texture marks. */
export const paintRoomBack = (p: Painter, c: YCam, {draft = false}: {draft?: boolean} = {}) => {
  const tex = draft ? 0 : 0.35;
  // wall (wash-flat at distance, DF-20261030-p5brush-large-fill-mottle) and a warm lamp pool on it
  wFill(p, c, 51001, C.wall, qz(-1.2, -6, 6, 0, 3.2));
  wFill(p, c, 51002, C.wallShade, qz(-1.199, -6, 6, 0, 0.12));
  washAt(p, 51003, '#f6e2bb', 150, (() => { const q = camPoint(c, [1.3, 1.25, -1.19]); return q ? ell(q[0], q[1], 420 * camUnit(c, [1.3, 1.25, -1.19]) / 600, 520 * camUnit(c, [1.3, 1.25, -1.19]) / 600, 22) : []; })(), 0.4, 0);
  if (!draft) for (let i = 0; i < 3; i++) { const x = -0.2 + i * 0.7 + hash(i + 11) * 0.3, y = 0.4 + hash(i + 13) * 1.6; wWash(p, c, 51010 + i, C.wallShade, 50, qz(-1.198, x, x + 0.25, y, y + 0.18), 0.5, 0.6); }
  // floor and boards
  wFill(p, c, 51020, C.floor, qy(0, -6, 6, -1.2, 5));
  if (!draft) for (let i = 0; i < 14; i++) { const z = -1.2 + i * 0.22; wInk(p, c, 51030 + i, [[-6, 0.001, z], [6, 0.001, z]], {color: C.floorDark, weight: 0.5, closed: false}); }
  // window: evening blue (does not change in the film), frame, sill, bunched curtain
  wFill(p, c, 51060, C.frame, qz(-1.195, -1.76, -0.44, 0.89, 2.21));
  const pane = wp(c, qz(-1.19, -1.70, -0.50, 0.95, 2.15));
  if (pane.length > 2) { hardFill(p, 51061, C.win, pane); washAt(p, 51062, C.winLow, 200, wp(c, qz(-1.189, -1.70, -0.50, 0.95, 1.45)), 0.3, 0); }
  wFill(p, c, 51063, C.frame, qz(-1.188, -1.13, -1.07, 0.95, 2.15));
  wFill(p, c, 51064, C.frame, qz(-1.188, -1.70, -0.50, 1.52, 1.57));
  // far city: a few warm windows in the dusk
  if (!draft) for (let i = 0; i < 7; i++) { const x = -1.6 + hash(i + 31) * 1.0, y = 1.0 + hash(i + 37) * 0.35; wFill(p, c, 51070 + i, '#f2c67a', qz(-1.187, x, x + 0.03, y, y + 0.04)); }
  paintBox(p, c, 51080, {x0: -1.80, x1: -0.44, y0: 0.86, y1: 0.89, z0: -1.2, z1: -1.12}, C.frame);
  wWash(p, c, 51085, C.curtain, 255, [[-2.05, 2.3, -1.15], [-1.62, 2.3, -1.15], [-1.58, 1.4, -1.12], [-1.66, 0.0, -1.10], [-2.05, 0.0, -1.10]], 0.1, tex);
  if (!draft) for (let i = 0; i < 3; i++) wInk(p, c, 51088 + i, [[-1.95 + i * 0.1, 2.25, -1.13], [-1.92 + i * 0.11, 1.2, -1.11], [-1.96 + i * 0.1, 0.05, -1.10]], {color: mixColor(C.curtain, INK, 0.4), weight: 0.5, closed: false});
  // a framed picture over the sofa (lived-in, UT12; at the wall's value, UT12a)
  wFill(p, c, 51095, '#b39a78', qz(-1.19, 0.05, 0.55, 1.35, 1.72));
  wFill(p, c, 51096, '#c9b896', qz(-1.188, 0.09, 0.51, 1.39, 1.68));
  wWash(p, c, 51097, '#9fb0a0', 200, [[0.12, 1.42, -1.187], [0.30, 1.60, -1.187], [0.48, 1.42, -1.187]], 0.05, 0);
  // plant at the back left
  paintBox(p, c, 51100, {x0: -1.47, x1: -1.23, y0: 0, y1: 0.30, z0: -1.07, z1: -0.83}, C.pot);
  [[-1.35, 1.10, 0], [-1.55, 0.85, 1], [-1.15, 0.9, 2], [-1.42, 0.65, 3], [-1.25, 0.7, 4]].forEach(([x, y, i]) => {
    const q = camPoint(c, [x, y, -0.95]); if (!q) return; const u = camUnit(c, [x, y, -0.95]);
    washAt(p, 51110 + i, i % 2 ? C.leafDark : C.leaf, 255, ell(q[0], q[1], 0.16 * u, 0.24 * u, 14, (hash(i + 3) - 0.5)), 0.15, tex);
  });
  // rug in front of the sofa
  const rug = wFill(p, c, 51130, C.rug, qy(0.005, -1.4, 1.4, 0.05, 1.7));
  if (!draft && rug.length > 2) { washAt(p, 51131, C.rugEdge, 90, rug, 0.1, 0.7); wInk(p, c, 51132, qy(0.006, -1.3, 1.3, 0.12, 1.62), {color: '#e2b48e', weight: 0.6}); }
  // side table and lamp (the key light, screen right of the sofa)
  paintBox(p, c, 51140, {x0: 1.075, x1: 1.525, y0: 0.50, y1: 0.55, z0: -0.625, z1: -0.175}, C.wood);
  paintBox(p, c, 51144, {x0: 1.10, x1: 1.14, y0: 0, y1: 0.50, z0: -0.22, z1: -0.18}, mixColor(C.wood, INK, 0.2));
  paintBox(p, c, 51148, {x0: 1.46, x1: 1.50, y0: 0, y1: 0.50, z0: -0.22, z1: -0.18}, mixColor(C.wood, INK, 0.2));
  paintBox(p, c, 51152, {x0: 1.285, x1: 1.315, y0: 0.55, y1: 0.98, z0: -0.415, z1: -0.385}, '#6a5a48');
  const sh = camPoint(c, [1.3, 1.15, -0.4]);
  if (sh) {
    const u = camUnit(c, [1.3, 1.15, -0.4]);
    washAt(p, 51156, '#fff1cf', 120, ell(sh[0], sh[1], 0.75 * u, 0.70 * u, 24), 0.5, 0);
    hardFill(p, 51157, C.lamp, [[sh[0] - 0.13 * u, sh[1] - 0.14 * u], [sh[0] + 0.13 * u, sh[1] - 0.14 * u], [sh[0] + 0.21 * u, sh[1] + 0.14 * u], [sh[0] - 0.21 * u, sh[1] + 0.14 * u]]);
    hardFill(p, 51158, '#fff6e2', ell(sh[0], sh[1] + 0.14 * u, 0.21 * u, 0.03 * u, 14));
  }
};

/** The sofa without the pillow: base, back cushions, arms, seat cushions (paint before the figure). */
export const paintSofa = (p: Painter, c: YCam, {draft = false}: {draft?: boolean} = {}) => {
  const tex = draft ? 0 : 0.5;
  // floor shadow under the sofa
  washAt(p, 51200, '#5a3a24', 110, wp(c, qy(0.004, -1.05, 1.05, -0.92, 0.12)), 0.3, 0);
  paintBox(p, c, 51210, sofaBoxes.back, C.sofaShade, {front: 0.15});
  // back cushions, two, soft tops
  [[-0.80, -0.02], [0.02, 0.80]].forEach(([x0, x1], i) => {
    const pts: V3[] = [[x0, 0.40, -0.66], [x1, 0.40, -0.66], [x1 + 0.01, 0.80, -0.72], [(x0 + x1) / 2, 0.86, -0.73], [x0 - 0.01, 0.80, -0.72]];
    const q = wFill(p, c, 51220 + i * 5, C.sofa, pts);
    if (q.length > 2 && tex) washAt(p, 51221 + i * 5, C.sofaLit, 70, wp(c, [[x0 + 0.1, 0.62, -0.69], [x1 - 0.1, 0.62, -0.69], [x1 - 0.12, 0.80, -0.72], [x0 + 0.12, 0.80, -0.72]]), 0.3, tex);
    wInk(p, c, 51223 + i * 5, pts, {color: mixColor(C.sofa, INK, 0.5), weight: 0.6});
  });
  paintBox(p, c, 51240, sofaBoxes.base, C.sofa, {front: 0.18});
  // seat cushions, split at x 0
  [[-0.82, 0.0], [0.0, 0.82]].forEach(([x0, x1], i) => {
    const top: V3[] = [[x0 + 0.01, 0.45, -0.66], [x1 - 0.01, 0.45, -0.66], [x1 - 0.01, 0.46, 0.02], [x0 + 0.01, 0.46, 0.02]];
    wFill(p, c, 51250 + i * 6, mixColor(C.sofa, '#fff4dc', 0.08), top);
    wFill(p, c, 51251 + i * 6, mixColor(C.sofa, '#3a2418', 0.12), qz(0.02, x0 + 0.01, x1 - 0.01, 0.34, 0.46));
    if (tex) washAt(p, 51252 + i * 6, C.sofaLit, 60, wp(c, top), 0.3, tex);
    wInk(p, c, 51253 + i * 6, [[x0 + 0.01, 0.46, 0.02], [x1 - 0.01, 0.46, 0.02]], {color: mixColor(C.sofa, INK, 0.55), weight: 0.6, closed: false});
  });
  paintBox(p, c, 51270, sofaBoxes.armL, C.sofa, {front: 0.12, left: 0.2, right: 0.05});
  paintBox(p, c, 51275, sofaBoxes.armR, C.sofa, {front: 0.12, left: 0.05, right: 0.2});
  if (tex) { wWash(p, c, 51280, C.sofaLit, 80, qy(0.621, 0.84, 0.98, -0.85, -0.05), 0.3, tex); wWash(p, c, 51281, C.sofaLit, 60, qy(0.621, -0.98, -0.84, -0.85, -0.05), 0.3, tex); }
  // legs
  for (const [x, z] of [[-0.95, -0.05], [0.95, -0.05]]) paintBox(p, c, 51290 + x * 10, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.08, z0: z - 0.03, z1: z + 0.03}, C.wood);
};

/** Pillow PL-1 (mustard) leaning on the right arm. */
export const paintPillow = (p: Painter, c: YCam, at: V3 = [0.72, 0.62, -0.50], {draft = false}: {draft?: boolean} = {}) => {
  const q = camPoint(c, at); if (!q) return;
  const u = camUnit(c, at);
  const pts: Pt[] = [[q[0] - 0.2 * u, q[1] - 0.2 * u], [q[0] + 0.02 * u, q[1] - 0.25 * u], [q[0] + 0.2 * u, q[1] - 0.17 * u], [q[0] + 0.18 * u, q[1] + 0.17 * u], [q[0] - 0.02 * u, q[1] + 0.21 * u], [q[0] - 0.2 * u, q[1] + 0.15 * u]];
  hardFill(p, 51300, C.pillow, pts);
  if (!draft) washAt(p, 51301, '#b9842a', 120, [[q[0] + 0.02 * u, q[1] - 0.2 * u], [q[0] + 0.19 * u, q[1] - 0.15 * u], [q[0] + 0.17 * u, q[1] + 0.16 * u], [q[0] + 0.0 * u, q[1] + 0.2 * u]], 0.3, 0.4);
  inkLine(p, 51302, pts, {color: mixColor(C.pillow, INK, 0.55), weight: 0.7, curve: 0.3});
};

/** Soft contact shade under a world point (bowl on the rug, feet). */
export const contact = (p: Painter, c: YCam, seed: number, at: V3, r: number, op = 90) => {
  const q = flatCircle(c, at, r, 18); if (q.length > 2) washAt(p, seed, '#4a2c1c', op, q, 0.35, 0);
};

/** Warm lamp grade over the room (screen right warmer), painted last under the figure layer's own light. */
export const lampGlow = (p: Painter, c: YCam) => {
  const q = camPoint(c, [1.3, 1.15, -0.4]); if (!q) return;
  washAt(p, 51400, '#ffcf8a', 34, ell(q[0], q[1], 900, 1100, 24), 0.6, 0);
};

// ---------------------------------------------------------------------------------------------------------------- SET-LINEUP
export const CHAIR_X = [-1.35, -0.45, 0.45, 1.35];
export const paintLineupBack = (p: Painter, c: YCam, {draft = false}: {draft?: boolean} = {}) => {
  wFill(p, c, 51500, C.voidWall, qz(-3.0, -12, 12, 0, 6));
  wFill(p, c, 51501, C.voidFloor, qy(0, -12, 12, -3.0, 6));
  // soft horizon blend
  washAt(p, 51502, mixColor(C.voidWall, C.voidFloor, 0.5), 200, wp(c, qy(0.001, -12, 12, -3.0, -2.2)), 0.6, 0);
  if (!draft) washAt(p, 51503, '#f7eedd', 90, wp(c, qy(0.002, -3, 3, -1.2, 1.4)), 0.6, 0.2);
};
/** One armchair (seat y 0.44, width 0.70, back top 0.90), front edge at z 0, facing +z. */
export const paintArmchair = (p: Painter, c: YCam, x: number, seed: number, {draft = false}: {draft?: boolean} = {}) => {
  washAt(p, seed, '#8b7656', 90, wp(c, qy(0.003, x - 0.42, x + 0.42, -0.72, 0.10)), 0.35, 0);
  paintBox(p, c, seed + 10, {x0: x - 0.35, x1: x + 0.35, y0: 0.10, y1: 0.86, z0: -0.70, z1: -0.56}, C.sofaShade, {front: 0.12});
  const back: V3[] = [[x - 0.27, 0.42, -0.53], [x + 0.27, 0.42, -0.53], [x + 0.28, 0.86, -0.58], [x, 0.90, -0.59], [x - 0.28, 0.86, -0.58]];
  wFill(p, c, seed + 20, C.sofa, back);
  wInk(p, c, seed + 21, back, {color: mixColor(C.sofa, INK, 0.5), weight: 0.6});
  paintBox(p, c, seed + 30, {x0: x - 0.35, x1: x + 0.35, y0: 0.10, y1: 0.36, z0: -0.66, z1: 0}, C.sofa, {front: 0.18});
  wFill(p, c, seed + 40, mixColor(C.sofa, '#fff4dc', 0.08), [[x - 0.27, 0.45, -0.55], [x + 0.27, 0.45, -0.55], [x + 0.27, 0.46, 0.02], [x - 0.27, 0.46, 0.02]]);
  wFill(p, c, seed + 41, mixColor(C.sofa, '#3a2418', 0.12), qz(0.02, x - 0.27, x + 0.27, 0.34, 0.46));
  paintBox(p, c, seed + 50, {x0: x - 0.35, x1: x - 0.27, y0: 0.10, y1: 0.60, z0: -0.70, z1: 0.02}, C.sofa, {front: 0.12});
  paintBox(p, c, seed + 60, {x0: x + 0.27, x1: x + 0.35, y0: 0.10, y1: 0.60, z0: -0.70, z1: 0.02}, C.sofa, {front: 0.12});
  if (!draft) wWash(p, c, seed + 70, C.sofaLit, 60, back, 0.3, 0.5);
};
/** Comic spotlight pool on a chair (fix round L2: floor pool peak 0.5, cone 0.3; was 0.3 / 0.22 and did not read at 270 px): a warm floor ellipse, a
 *  faint cone and a soft glow on the chair back. The other chairs are dimmed by looks.ts `dimOthers`. */
export const paintSpot = (p: Painter, c: YCam, x: number, amt = 1) => {
  const floor = flatCircle(c, [x, 0.004, -0.2], 0.62, 28);
  if (floor.length > 2) washAt(p, 51600, '#fff8e6', 0.5 * 255 * amt, floor, 0.35, 0);
  const top = camPoint(c, [x, 3.2, -0.3]), l = camPoint(c, [x - 0.62, 0.0, -0.2]), r = camPoint(c, [x + 0.62, 0.0, -0.2]);
  if (top && l && r) washAt(p, 51601, '#fffaf0', 0.3 * 255 * amt, [[top[0] - 30, top[1]], [top[0] + 30, top[1]], r, l], 0.5, 0);
};
export {qx};
