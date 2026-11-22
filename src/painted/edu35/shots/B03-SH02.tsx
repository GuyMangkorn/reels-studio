import type {Painter, Pt} from '../../kit/painter';
import type {YCam} from '../../kit/ycam';
import {awning, DM, flakeStand, longShadow, paintAnimals, paintDM1Back} from '../dm1';
import {street} from '../looks2';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {paintScribe} from '../village-cast';
import {camKeys, DEG, lin} from '../village35';

// SCENES-R1.6. The seated scribe drops his shoulders, holds, and nods. The board covers his pen stroke.

const cam = (f: number): YCam => camKeys([
  [446, {x: -1.25, y: 0.8, z: 0.75, yaw: 62 * DEG, f: 1000, hy: 600}],
  [500, {x: -1.15, y: 0.8, z: 0.7, yaw: 64 * DEG, f: 1000, hy: 600}],
], f);

/** Shoulder drop (m) and nod (head units) at scene frame f. */
export const scribeAct = (f: number) => {
  const drop = lin(f, 448, 457);
  const nodU = f < 485 ? 0 : f <= 489 ? lin(f, 485, 489) : 1 - lin(f, 489, 493);
  const stroke = lin(f, 493, 500);
  return {rise: -0.03 * drop, nod: [0, 0.03 * drop + 0.13 * nodU] as Pt, stroke}; // kit `nod` +y lowers the head (measured W5.2)
};

export const paintB03SH02 = (p: Painter, L: number) => {
  const f = 446 + L, c = cam(f), t = 19.3, key = 'B03-SH02';
  // the set runs on the scene clock; the figure keeps one clock (t 19.3: no blink or idle), so f459–470 is one pose
  const tc = f / 30;
  paintDM1Back(p, c, {t: tc, inStreet: street(tc)});
  longShadow(p, c, 36028, [0.15, 0, -0.05], 1.07, 0.3, 45);
  paintAnimals(p, c, tc);
  flakeStand(p, c, {rows: 3, u: 1});
  const a = scribeAct(f);
  const o = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'front', act: 'write', face: 'tired', t, seed: 36900,
    fig: {rise: a.rise, nod: a.nod},
    arms: (R, Lsh, u) => ({
      rArm: {to: [R[0] + (0.07 + 0.06 * Math.sin(Math.PI * a.stroke)) * u, R[1] + (0.3 + 0.015 * a.stroke) * u], via: [R[0] - 0.02 * u, R[1] + 0.21 * u], behind: 'upper', exact: true, flatFist: true, fist: 1},
      lArm: {to: [Lsh[0] - 0.08 * u, Lsh[1] + 0.31 * u], via: [Lsh[0] + 0.02 * u, Lsh[1] + 0.21 * u], behind: 'upper', exact: true},
    })});
  awning(p, c, 'front');
  awning(p, c, 'roof');
  if (o) MEASURE[`${key}-L${L}`] = {headTop: Math.round(o.a.headTop), chin: Math.round(o.a.chin), headPx: Math.round(o.a.chin - o.a.headTop), headY: Math.round(o.a.head[1]), top: Math.round(o.top), bottom: Math.round(o.bottom), rShoulderY: Math.round(o.a.rShoulder[1])};
};

export default defineEp35Plate('B03-SH02', {paper: DM.ground, paint: paintB03SH02});
