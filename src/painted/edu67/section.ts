import {hardFill, inkLine, limb, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull, wFill, wInk, wWash} from '../kit/world';
import {shoePt, type Shoe} from './macro';
import {rec} from './measure';

// INSERT-SECTION SEC-B (Oˢ), EDU-EP67 VD67-06 (Boss W3.1, 4 Dec 2026): a painted cutaway on cream paper at real size, one camera
// (DF-20261029-zcondo-sp02-section-spike: no cut-plane magnification). Origin at the step tread's right edge in the cut plane (z 0), +x toward
// the panel, +y up, +z toward the camera. Only the step and the skirt panel are cut (hatched faces); the mint clog toe stands behind the cut
// plane in elevation and is never cut (no foot in section). The clog's rubber edge presses the panel face BELOW the bristles and leaves a
// smudge streak; it never enters the 4 mm gap.

export const SEC = {
  paper: '#efe6d2', cut: '#c9cdd3', cutDark: '#8f969f', hatch: '#6f7783', step: '#a3a9b0', stepTop: '#bfc4c9', cleat: '#7d848c',
  gap: '#3a2b24', panel: '#b7c0c8', panelLit: '#d3d9de', backing: '#9aa2ab', holder: '#232326', bristle: '#ffcc12', bristleDeep: '#e2a400',
  clog: '#8fd8c0', clogDark: '#5fae98', clogLine: '#2f5f52', smudge: '#55606a', ink: '#3a3430',
};

/** Clog contact state over the shot: lower outer edge height above the gap mouth (m, 0.006 -> 0.003) and the drawn-left offset (m). */
export type SecState = {edge: number; pull: number; smear: number};

/** Hatching of a rectangle in the cut plane z 0 (45 deg lines every `step` m). */
const hatchRect = (p: Painter, c: YCam, seed: number, x0: number, x1: number, y0: number, y1: number, step: number) => {
  let i = 0;
  for (let k = x0 - (y1 - y0); k < x1; k += step, i++) {
    // line x - y = k - y0 ... clipped to the rectangle
    const pts: V3[] = [];
    const a = Math.max(x0, k), b = Math.min(x1, k + (y1 - y0));
    if (b <= a) continue;
    pts.push([a, y0 + (a - k), 0.0005], [b, y0 + (b - k), 0.0005]);
    wInk(p, c, seed + (i % 300), pts, {closed: false, color: SEC.hatch, weight: 0.55});
  }
};

/** SEC-B camera at shot-local frame f (105 f): yaw 30 -> 24, a 0.03 m push along the view. */
export const secCam = (f: number): YCam => {
  const e = Math.min(1, Math.max(0, f / 105)), yaw = ((30 - 6 * e) * Math.PI) / 180, push = 0.03 * e;
  return {x: -0.2 + Math.sin(yaw) * push, y: 0.12, z: 0.3 - Math.cos(yaw) * push, yaw, pitch: (-12 * Math.PI) / 180, f: 900, hy: 700, near: 0.05};
};

export const paintSection = (p: Painter, c: YCam, st: SecState, id: string) => {
  // ground shadow under the block (a drawing's soft cast shadow on the paper)
  wWash(p, c, 67801, '#b9ab90', 90, [[-0.32, -0.25, 0.04], [0.06, -0.25, 0.04], [0.06, -0.25, -0.4], [-0.32, -0.25, -0.4]], 0.3, 0.2);
  // skirt panel face (x 0.004 plane) running back into depth, with its backing and screw heads
  const face: V3[] = [[0.004, -0.06, 0], [0.004, -0.06, -0.38], [0.004, 0.3, -0.38], [0.004, 0.3, 0]];
  wFill(p, c, 67802, SEC.panel, face);
  wWash(p, c, 67803, SEC.panelLit, 140, [[0.004, 0.14, 0], [0.004, 0.14, -0.38], [0.004, 0.24, -0.38], [0.004, 0.24, 0]], 0.1, 0.15);
  for (const z of [-0.12, -0.32]) {
    const q = camPoint(c, [0.004, 0.22, z]);
    if (q) hardFill(p, 67804 + Math.round(-z * 100), '#6d757e', [[q[0] - 4, q[1]], [q[0], q[1] - 4], [q[0] + 4, q[1]], [q[0], q[1] + 4]]);
  }
  // smudge streak on the panel face, below the bristles, trailing into depth from the contact
  if (st.smear > 0) {
    const zc = -0.07, len = 0.22 * st.smear;
    wWash(p, c, 67805, '#3f4650', 170, [[0.0039, 0.003, zc], [0.0039, 0.003, zc - len], [0.0039, 0.012, zc - len * 0.9], [0.0039, 0.02, zc + 0.01]], 0.25, 0.3);
    wWash(p, c, 67806, '#3f4650', 110, [[0.0039, 0.005, zc - len * 0.2], [0.0039, 0.006, zc - len * 1.15], [0.0039, 0.01, zc - len * 1.1], [0.0039, 0.014, zc - len * 0.2]], 0.3, 0.3);
  }
  // step body: tread top (cleat ridges along z) from the cut plane back, then the cut face
  wFill(p, c, 67810, SEC.stepTop, [[-0.3, 0, 0], [0, 0, 0], [0, 0, -0.35], [-0.3, 0, -0.35]]);
  for (let x = -0.296; x < 0; x += 0.008) wInk(p, c, 67811 + Math.round((x + 0.3) * 1000), [[x, 0.0002, 0], [x, 0.0002, -0.35]], {closed: false, color: SEC.cleat, weight: 0.45});
  // the gap: a thin dark line between the tread end and the panel, x 0..0.004
  wFill(p, c, 67850, SEC.gap, [[0, 0, 0], [0.004, 0, 0], [0.004, 0, -0.38], [0, 0, -0.38]]);
  // clog (behind the cut plane, toe at z -0.02, facing +z), drawn left by `pull`
  const clog: Shoe = {kind: 'clog', heel: [-0.05 - st.pull, 0, -0.31], yaw: Math.PI};
  paintClogElevation(p, c, clog, st);
  // bristles over the clog's top: holder on the panel face, strands to x -0.065, tips at y ~0.05, bent up where they ride over the toe
  wFill(p, c, 67860, SEC.holder, [[0.0035, 0.055, 0], [0.0035, 0.055, -0.38], [0.0035, 0.07, -0.38], [0.0035, 0.07, 0]]);
  let i = 0;
  for (let z = -0.002; z > -0.38; z -= 0.0045, i++) {
    // over the clog the tips ride up onto its top (6 cm strands keep their length: the tip comes in toward the panel as it rises)
    const zz = z, u = (zz + 0.31) / 0.28, cTop = st.pull < 0.04 && u > 0 && u < 1 ? clogTop(u) * 0.93 + 0.004 : 0;
    const bend = Math.max(0, cTop - 0.05);
    const root: V3 = [0.0035, 0.06 + (i % 3) * 0.003, zz], tip: V3 = [-0.065 + (i % 4) * 0.003 + bend * 0.45, 0.05 + bend, zz + ((i % 5) - 2) * 0.001];
    const mid: V3 = [(root[0] + tip[0]) / 2, (root[1] + tip[1]) / 2 + 0.003 + bend * 0.2, zz];
    const a = camPoint(c, root), m = camPoint(c, mid), t = camPoint(c, tip);
    if (a && m && t) {
      // flat opaque strands, as SET-ESC macros (a textured ink line read olive over the steel)
      const w = Math.max(1.4, 0.0026 * camUnit(c, mid)), col = i % 3 === 1 ? '#ffe14a' : SEC.bristle;
      hardFill(p, 67870 + (i % 200) * 2, col, limb(a, m, w, w * 0.85));
      hardFill(p, 67871 + (i % 200) * 2, col, limb(m, t, w * 0.85, w * 0.5));
    }
  }
  // cut faces in the plane z 0: step body (toothed top), panel and backing, all hatched; ink outlines make it read as a drawing
  const teeth: Pt[] = [];
  for (let x = -0.3; x <= 0.0001; x += 0.008) {
    for (const [dx, y] of [[0, 0], [0.004, 0], [0.004, -0.008], [0.008, -0.008]] as const) {
      const q = camPoint(c, [Math.min(0, x + dx), y, 0]);
      if (q) teeth.push(q);
    }
  }
  const body: V3[] = [[0, -0.008, 0], [0, -0.25, 0], [-0.3, -0.25, 0], [-0.3, -0.008, 0]];
  wFill(p, c, 67900, SEC.cut, body);
  const tq = teeth.length ? teeth : [];
  if (tq.length) { const bl = camPoint(c, [-0.3, -0.008, 0]), br = camPoint(c, [0, -0.008, 0]); if (bl && br) hardFill(p, 67901, SEC.cut, [...tq, br, bl]); }
  hatchRect(p, c, 67910, -0.3, 0, -0.25, -0.01, 0.018);
  if (tq.length) inkLine(p, 67902, tq, {closed: false, color: SEC.ink, weight: 0.8, curve: 0});
  wInk(p, c, 67903, [[0, -0.008, 0], [0, -0.25, 0], [-0.3, -0.25, 0]], {closed: false, color: SEC.ink, weight: 1.1});
  wInk(p, c, 67904, [[0, 0, 0], [0, 0, -0.35]], {closed: false, color: SEC.ink, weight: 0.9});
  // break line on the left end of the step (a drawing convention: the step continues)
  wInk(p, c, 67905, [[-0.3, 0, 0], [-0.31, -0.06, 0], [-0.29, -0.12, 0], [-0.31, -0.19, 0], [-0.3, -0.25, 0]], {closed: false, color: SEC.ink, weight: 0.9});
  wFill(p, c, 67920, SEC.cutDark, [[0.004, -0.06, 0], [0.006, -0.06, 0], [0.006, 0.3, 0], [0.004, 0.3, 0]]);
  wFill(p, c, 67921, SEC.cut, [[0.006, -0.06, 0], [0.03, -0.06, 0], [0.03, 0.3, 0], [0.006, 0.3, 0]]);
  hatchRect(p, c, 67930, 0.006, 0.03, -0.06, 0.3, 0.012);
  wInk(p, c, 67922, [[0.004, -0.06, 0], [0.03, -0.06, 0], [0.03, 0.3, 0], [0.004, 0.3, 0]], {color: SEC.ink, weight: 1.0});
  wInk(p, c, 67923, [[0.004, 0.3, 0], [0.004, 0.3, -0.38]], {closed: false, color: SEC.ink, weight: 0.8});
  // measured: gap and contact in picture px
  const g0 = camPoint(c, [0, 0, -0.07]), g1 = camPoint(c, [0.004, 0, -0.07]), e = camPoint(c, [0.004, st.edge, -0.07]);
  if (g0 && g1 && e) rec(id, {'gap width px': +Math.hypot(g1[0] - g0[0], g1[1] - g0[1]).toFixed(1), 'edge above gap px': +Math.hypot(e[0] - g1[0], e[1] - g1[1]).toFixed(1), 'contact x': Math.round(e[0]), 'contact y': Math.round(e[1]), 'px per mm': +(camUnit(c, [0.004, 0, -0.07]) / 1000).toFixed(2)});
};

/** The mint clog in elevation (whole, never cut), its rubber edge bulging onto the panel face `st.edge` above the gap mouth. */
const clogTop = (u: number) => (u < 0.35 ? 0.06 : u < 0.6 ? 0.06 + 0.03 * ((u - 0.35) / 0.25) : 0.09 - 0.045 * ((u - 0.6) / 0.4) ** 1.4);
const paintClogElevation = (p: Painter, c: YCam, s: Shoe, st: SecState) => {
  const us = Array.from({length: 25}, (_, i) => i / 24), P = (v: V3) => camPoint(c, v), top = clogTop;
  const pts: Pt[] = [];
  for (const u of us) for (let j = 0; j <= 4; j++) {
    const h = top(u) * (j / 4), k = Math.sqrt(Math.max(0, 1 - 0.55 * (j / 4) ** 2));
    for (const v of [-k, k]) { const q = P(shoePt(s, u, v, h)); if (q) pts.push(q); }
  }
  const sh = us.flatMap((u) => [P(shoePt(s, u, -1.15, 0.0003)), P(shoePt(s, u, 1.15, 0.0003))]).filter((q): q is Pt => !!q);
  if (sh.length > 2) washAt(p, 67840, '#5a5650', 70, hull(sh), 0.2, 0.2);
  if (pts.length < 3) return;
  const H = hull(pts);
  hardFill(p, 67841, SEC.clog, H);
  const sole = us.flatMap((u) => [P(shoePt(s, u, -1, 0)), P(shoePt(s, u, 1, 0)), P(shoePt(s, u, -1, 0.012)), P(shoePt(s, u, 1, 0.012))]).filter((q): q is Pt => !!q);
  if (sole.length > 2) hardFill(p, 67842, SEC.clogDark, hull(sole));
  // the opening (dark) near the heel end, and the soft shading on the near flank
  const op = Array.from({length: 16}, (_, i) => { const a = (i / 16) * 6.283; return P(shoePt(s, 0.26 + 0.18 * Math.cos(a), 0.7 * Math.sin(a), 0.06 + 0.008 * Math.cos(a))); }).filter((q): q is Pt => !!q);
  if (op.length > 2) hardFill(p, 67843, SEC.clogLine, hull(op));
  // rubber edge bulge pressed onto the panel face: outer side (+x) near the toe, from the tread-top line up to the bristle underside
  if (st.pull < 0.01) {
    // the bulge grows out of the clog's lower flank (inner edge inside the body) and flattens on the panel face st.edge above the gap mouth
    const zA = -0.06, zB = -0.17, bulge: V3[] = [[-0.012, 0.006, zA + 0.01], [0.0039, st.edge, zA - 0.005], [0.0039, st.edge, zB + 0.005], [-0.012, 0.006, zB - 0.01], [-0.016, 0.034, zB - 0.01], [0.0039, 0.026, zB + 0.01], [0.0039, 0.026, zA - 0.01], [-0.016, 0.034, zA + 0.01]];
    wFill(p, c, 67844, mixColor(SEC.clog, SEC.clogDark, 0.55), bulge);
    wInk(p, c, 67845, bulge, {color: SEC.clogLine, weight: 0.9});
  }
  inkLine(p, 67846, H, {color: SEC.clogLine, weight: 1.2, curve: 0.1});
};

export {wWash};
