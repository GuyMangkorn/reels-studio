import {hardFill} from '../../kit/draw';
import {Hands3D} from '../../kit/hand3d';
import type {V3} from '../../kit/space';
import {camUnit} from '../../kit/ycam';
import {qy, wFill, wInk} from '../../kit/world';

import {BEAM} from '../cast48';
import {REST, W_ELBOW, PAPER_Z, penOf, proj, writeAt} from '../beam48';
import {facing} from '../hands48';
import {PEN, paintPenSmall} from '../inserts';
import {rec} from '../measure';
import {easeInOut, frameOf, lerp, lin, shot48} from '../shot48';
import {C, HALL, add, paintHall, ycam} from '../set';

// B02-SH03 (Boss W5.2 batch B; BOARD-R4; 27 f): DESK-TOP over the exam paper. Question 17 is a wall of tiny grey wavy lines (no legible text)
// over the page; Beam's pen tip hovers 3 cm above it and trembles about 2 px at 8 Hz; slow push down. Beam's shirt front shows along the top
// edge and the cap's shadow falls on the far edge of the page (his chin and mouth are above this frame at pitch -80; Film note).
const SHOULDER_R: V3 = [1.47, 1.0, 0.8], SHOULDER_L: V3 = [1.13, 1.0, 0.8], L_ELBOW: V3 = [1.1, 0.81, 0.73];
const Y0 = 1.0, Y1 = 0.94, Z0 = 0.49, Z1 = 0.48, HY = 860;
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 26));
  // Departure (sheet y 1.25 -> 1.10, z 0.50 -> 0.46, hy 700; built x 1.37, y 1.00 -> 0.94, z 0.49 -> 0.48, hy 860; x keeps his RIGHT hand in frame): that page was about 400 px wide with desk and floor in the caption band; nearer, the
  // page fills the frame and the band holds paper only.
  return {...ycam(1.37, lerp(Y0, Y1, u), lerp(Z0, Z1, u), 180, 1000, HY, -80), near: 0.03};
};
const HOVER: V3 = [1.33, HALL.deskTop + 0.03, PAPER_Z - 0.01];
export const stateAt = (f: number) => {
  const c = camAt(f), u = camUnit(c, HOVER), sec = f / 30, a = 2 / u;
  const w = writeAt(add(HOVER, [a * Math.sin(2 * Math.PI * 8 * sec), 0, a * 0.7 * Math.sin(2 * Math.PI * 8 * sec + 1.7)]));
  return {c, w};
};
export const arms = (w: ReturnType<typeof writeAt>) => [
  {...w.arm, elbow: W_ELBOW, shoulder: SHOULDER_R, sleeve: BEAM.head.skin, cuff: 1},
  {...REST, elbow: L_ELBOW, shoulder: SHOULDER_L, sleeve: BEAM.head.skin, cuff: 1},
];
export const shot = shot48('B02-SH03', C.cream, (p, f) => {
  const {c, w} = stateAt(f), x0 = 1.195, x1 = 1.405, z0 = PAPER_Z - 0.148, z1 = PAPER_Z + 0.148, y = HALL.deskTop + 0.0025;
  paintHall(p, c, {flat: () => null});
  // Question 17: the page repainted clean, a dark number block, then dense wavy grey lines (Beam reads from +z: lines run along x).
  wFill(p, c, 4890, C.paper, qy(y, x0, x1, z0, z1));
  wFill(p, c, 4891, '#3a3c44', qy(y + 0.0003, x1 - 0.03, x1 - 0.012, z1 - 0.03, z1 - 0.018));
  for (let i = 0; i < 26; i++) {
    const z = z1 - 0.04 - i * 0.0095, xa = x1 - (i % 5 === 0 ? 0.035 : 0.015), xb = x0 + (i % 7 === 6 ? 0.07 : 0.015), pts: V3[] = [];
    for (let k = 0; k <= 30; k++) { const x = lerp(xa, xb, k / 30); pts.push([x, y + 0.0004, z + 0.0012 * Math.sin(k * 1.9 + i * 0.7)]); }
    wInk(p, c, 4900 + i, pts, {color: '#6f727d', weight: 1.8});
  }
  // The cap's shadow (cap in his teeth, wide end toward his LEFT = screen right) on the far edge of the page; his shirt front across the top.
  wFill(p.layer(0.22, 4940), c, 4941, '#2c3046', [[1.27, y + 0.0006, z1 - 0.01], [1.2, y + 0.0006, z1 - 0.022], [1.2, y + 0.0006, z1 - 0.034], [1.27, y + 0.0006, z1 - 0.018]]);
  const shirt = [[1.08, 0.74, 0.74], [1.52, 0.74, 0.74], [1.52, 1.02, 0.79], [1.08, 1.02, 0.79]].map((q) => proj(c, q as V3));
  hardFill(p, 4945, '#f4f1ea', shirt);
  // Hover cue: the pen tip's soft shadow on the page, 3 cm below it (ceiling light).
  const sh = [0, 1, 2, 3, 4, 5, 6, 7].map((i): V3 => [w.tip[0] + 0.006 * Math.cos(i * Math.PI / 4), y + 0.0005, w.tip[2] + 0.004 * Math.sin(i * Math.PI / 4)]);
  wFill(p.layer(0.25, 4946), c, 4947, '#5a5d66', sh);
  const pen = penOf(w);
  paintPenSmall(p, c, pen.tip, pen.tail, PEN.r);
  const fr = facing(c, w.arm.hand), fl = facing(c, REST.hand), tip = proj(c, w.tip);
  rec('B02-SH03', {'pen tip': tip.map(Math.round).join(','), 'paper near y': Math.round(proj(c, [1.3, y, z0])[1]), 'paper far y': Math.round(proj(c, [1.3, y, z1])[1]), 'R shows': fr.shows, 'R thumb': fr.thumbOnScreen, 'L shows': fl.shows, 'L thumb': fl.thumbOnScreen, 'shirt bottom y': Math.round(Math.max(shirt[0][1], shirt[1][1]))});
}, {
  Overlay: ({tl}) => { const {c, w} = stateAt(frameOf('B02-SH03', tl)); return <Hands3D cam={c} arms={arms(w)} />; },
});

