import {hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import type {Painter, Pt} from '../kit/painter';
import {paintCarExterior} from '../kit/sedan';
import type {V3} from '../kit/space';
import {camPoint, camPoly, type YCam} from '../kit/ycam';
import {TEE} from './cast54';

// EDU-EP54-SHORT INSERT-CARPARK (Film W3.1 look pass, 29 Nov 2026; EDU-EP54-BRIEF-R1 "INSERT-CARPARK (Oᶜ)", B03-SH07). Look-defining
// prototype in its production owner module; Boss hardens it at W5.2. Space Oᶜ: origin at the shared line between two bays at the kerb end,
// +x right, +z toward the lens. Bays 2.5 wide, 5.0 deep; concrete pillar 0.6 x 0.6 at (1.6, 0, -4.6); low ceiling 2.6, two tubes.
// Tee's car is the kit `sedan-red` (car space R: centred, facing +x, right side +z), reversed in crooked across the bay line, its rear
// LEFT corner (world +x side) on the pillar's front face: centre CAR_AT, heading CAR_HEAD (deg; 0 = nose toward +z, positive turns the nose toward -x: 25 deg).
// The camera is moved into car space (not `YCam.body`): the sedan's back-face culling reads the raw camera position.

export const PILLAR: V3 = [1.6, 0, -4.6];
export const CAR_AT: [number, number] = [-0.22, -2.61];
export const CAR_HEAD = 25;
const COL = {concrete: '#9a9a96', concreteDark: '#6e6e6b', line: '#e6c23a', ceil: '#b9b9b4', tube: '#f4f8f2', pillar: '#a9a8a3', scrape: '#5d5c58'};

/** The shot camera in the car's own space R. Car +x (nose) maps to world (-sin h, 0, cos h); car +z (its right) to (-cos h, 0, -sin h). */
export const carCam = (c: YCam, at = CAR_AT, head = CAR_HEAD): YCam => {
  const h = (head * Math.PI) / 180, fx = -Math.sin(h), fz = Math.cos(h), rx = -Math.cos(h), rz = -Math.sin(h);
  const dx = c.x - at[0], dz = c.z - at[1];
  const toCar = (wx: number, wz: number): [number, number] => [wx * fx + wz * fz, wx * rx + wz * rz];
  const [px, pz] = toCar(dx, dz), [vx, vz] = toCar(Math.sin(c.yaw), -Math.cos(c.yaw));
  return {...c, x: px, z: pz, yaw: Math.atan2(vx, -vz), near: c.near ?? 0.1};
};

const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];
const xq = (X: number, z0: number, z1: number, y0: number, y1: number): V3[] => [[X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0]];

export type CarparkLook = {cam: YCam; draft?: boolean; seed?: number;
  /** Boss W5.2 easy (B03-SH07), viewer notes M7-M11; absent = the look frame as approved. `back`: m the car sits behind (negative = short
   *  of) its parked place, along its own axis; `hit` 0..1: the contact burst at the pillar. */
  notes?: {back: number; hit: number}};

const SHADE = '#121519', TYRE_SHADE = '#0d0f12', NONE = '#010203';
/** The kit soft shadow's stacked footprints made invisible (M9): its two colours go to a sentinel the wrapped brush fills at opacity 0. */
const noKitShadow = (p: Painter): Painter => ({...p, brush: new Proxy(p.brush, {get: (t, k) => k === 'fill'
  ? (col: string, op: number) => t.fill(col, col === NONE ? 0 : op) : Reflect.get(t, k)}) as Painter['brush']});

export const paintCarpark = (p: Painter, o: CarparkLook) => {
  const c = o.cam, S = (o.seed ?? 0) + 56000;
  const f = (s: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, S + s, col, q); };
  f(1, COL.ceil, yq(2.6, -9, 9, -5.2, 6));
  f(2, COL.concrete, yq(0, -9, 9, -5.2, 6));
  f(3, '#8c8c88', zq(-5.2, -9, 9, 0, 2.6));
  f(4, '#7f7f7b', zq(-5.19, -9, 9, 0, 0.25));
  if (!o.draft) for (let k = 0; k < 12; k++) { const q = camPoly(c, yq(0.001, -6 + k * 1.1, -5.4 + k * 1.1, -4.8 + (k % 3) * 1.6, -4.0 + (k % 3) * 1.6)); if (q.length >= 3) washAt(p, S + 10 + k, COL.concreteDark, 30, q, 0.4, 0.5); }
  // bay lines: the shared line x 0 and the outer lines x -2.5, +2.5, from the back wall to the aisle (z -5.0 .. 0); a kerb stop line at z -4.9
  for (const lx of [-5, -2.5, 0, 2.5, 5]) f(30 + lx * 2, COL.line, yq(0.002, lx - 0.07, lx + 0.07, -5.0, 0));
  f(50, COL.line, yq(0.002, -5, 5, -4.95, -4.85));
  // two fluorescent tubes
  for (const tz of [-3.4, -0.8]) f(60 + tz, COL.tube, yq(2.58, -1.2, 1.2, tz - 0.05, tz + 0.05));
  if (o.notes) {
    // M11: a stencilled bay number on the floor (07) and a conduit with brackets and a junction box on the back wall
    const stencil = (seed: number, x0: number, x1: number, z0: number, z1: number) => f(seed, '#dedcd2', yq(0.004, x0, x1, z0, z1));
    const dz0 = 0.28, dz1 = 0.88, t = 0.07;
    [[-0.98, 'o'], [-0.58, '7']].forEach(([x, d], i) => {
      const x0 = x as number, x1 = x0 + 0.28;
      stencil(80 + i * 8, x0, x1, dz0, dz0 + t);
      stencil(81 + i * 8, x1 - t, x1, dz0, dz1);
      if (d === 'o') { stencil(82, x0, x0 + t, dz0, dz1); stencil(83, x0, x1, dz1 - t, dz1); }
    });
    f(95, '#5f625f', zq(-5.17, -5, 5, 1.86, 1.93));
    for (let k = -4; k <= 4; k++) f(96 + k * 0.1, '#45474a', zq(-5.16, k * 0.9 - 0.03, k * 0.9 + 0.03, 1.83, 1.96));
    f(97, '#5f625f', zq(-5.168, -1.75, -1.68, 0.9, 1.9));
    f(98, '#7d807b', zq(-5.15, -1.9, -1.53, 0.78, 1.12));
    f(99, '#45474a', zq(-5.14, -1.78, -1.65, 0.9, 1.0));
  }
  // pillar with old scrape marks (painted after the floor, before the car: the car is nearer for both lenses)
  const [px, , pz] = PILLAR, hw = 0.3;
  f(70, COL.pillar, zq(pz + hw, px - hw, px + hw, 0, 2.6));
  f(71, '#8e8d88', xq(px - hw, pz - hw, pz + hw, 0, 2.6));
  f(72, '#c2c1bb', xq(px + hw, pz - hw, pz + hw, 0, 2.6));
  // fix round 1 (F6): yellow and black hazard bands on the lower 1.2 m of the two faces the lens sees, so the pillar stands out of the
  // grey wall and the bumper's contact reads against it
  for (let k = 0; k < 6; k++) {
    const y0 = k * 0.2, col = k % 2 ? '#26262a' : '#e2bd2f';
    f(73 + k * 0.1, col, zq(pz + hw + 0.001, px - hw, px + hw, y0, y0 + 0.2));
    f(73.05 + k * 0.1, col, xq(px + hw + 0.001, pz - hw, pz + hw, y0, y0 + 0.2));
  }
  for (let k = 0; k < 4; k++) f(74 + k, COL.scrape, zq(pz + hw + 0.002, px - 0.25 + k * 0.06, px - 0.05 + k * 0.08, 0.3 + k * 0.05, 0.33 + k * 0.05));
  // fix round 1 (F6): fresh red paint rubbed onto the pillar face where the rear-left corner (world (1.46, 0.5, -4.30)) meets it
  f(78, '#a8352d', zq(pz + hw + 0.003, 1.3, 1.62, 0.42, 0.6));
  f(79, '#c9564a', zq(pz + hw + 0.004, 1.36, 1.7, 0.5, 0.54));
  // Tee's car, reversed in crooked; Tee in the driver's seat (car right, +z: right-hand drive), torso turned to look back over his LEFT
  // shoulder through the rear window (fix round 1, F7: at r1 he looked over his RIGHT shoulder, left-hand-drive logic). His LEFT arm lies
  // over the passenger seat back (car space (-0.30, 1.02, -0.30), the hand at the headrest), RIGHT hand on the wheel (hidden by the body).
  const n = o.notes, h = (CAR_HEAD * Math.PI) / 180, back = n?.back ?? 0;
  const at: [number, number] = [CAR_AT[0] + Math.sin(h) * back, CAR_AT[1] - Math.cos(h) * back];
  const cc = carCam(c, at);
  const car = (pt: V3[]) => camPoly(cc, pt);
  if (n) { // M9: one soft contact shadow and the four tyre patches
    const foot = Array.from({length: 40}, (_, i): V3 => { const a = (i / 40) * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); return [2.35 * Math.sign(x) * Math.abs(x) ** 0.5, 0.003, 0.98 * Math.sign(z) * Math.abs(z) ** 0.5]; });
    washAt(p, S + 400, SHADE, 105, car(foot), 0.12, 0.2);
    for (const x of [1.3, -1.3]) for (const z of [0.76, -0.76]) washAt(p, S + 401 + (x > 0 ? 0 : 2) + (z > 0 ? 0 : 1), TYRE_SHADE, 120, car(Array.from({length: 14}, (_, i): V3 => [x + Math.cos((i / 14) * 6.283) * 0.36, 0.004, z + Math.sin((i / 14) * 6.283) * 0.14])), 0.2, 0.2);
  }
  const quad = (cam: YCam, pts: V3[]) => { const q = pts.map((v) => camPoint(cam, v, 0.05)); return q.every(Boolean) ? (q as Pt[]) : null; };
  paintCarExterior(n ? noKitShadow(p) : p, cc, {softShadow: true, dry: true, glassOp: 60, seed: S, ...(n ? {tone: (col: string) => (col === SHADE || col === TYRE_SHADE ? NONE : col)} : {}), inside: (q, cam) => {
    if (n) { // M7: the passenger seat back with its headrest, under his LEFT arm
      const slab = (seed: number, col: string, x: number, y0: number, y1: number, z0: number, z1: number) => {
        const pts = quad(cam, [[x, y0, z0], [x, y0, z1], [x - 0.04, y1 - 0.06, z1], [x - 0.05, y1, z1 - 0.07], [x - 0.05, y1, z0 + 0.07], [x - 0.04, y1 - 0.06, z0]]);
        if (pts) { hardFill(q, seed, col, pts); inkLine(q, seed + 1, pts, {weight: 1.2, curve: 0.15, color: '#14161a'}); }
      };
      slab(S + 520, '#6a7280', -0.34, 0.6, 1.05, -0.66, -0.1);
      slab(S + 524, '#59606d', -0.38, 1.06, 1.27, -0.52, -0.24);
    }
    const seatBack = camPoint(cam, [-0.3, 1.02, -0.3], 0.05);
    paintFigureAt(q, cam, TEE, {at: [-0.25, -0.55, 0.38], facing: [-0.3, -0.95], pose: 'P01', face: 'scared', faceState: {mouth: 'clench'}, t: 0, seed: S + 500, shadow: false,
      ...(seatBack ? {fig: {lArm: {to: seatBack, exact: true}}} : {})});
    if (n) { // M7: the steering-wheel rim and hub in front of him (right-hand drive), tilted like the kit unit
      const wc: V3 = [0.36, 0.97, 0.38], ring = (r: number) => Array.from({length: 25}, (_, i) => { const a = (i / 24) * 6.283; return camPoint(cam, [wc[0] + 0.42 * r * Math.sin(a), wc[1] + 0.9 * r * Math.sin(a), wc[2] + r * Math.cos(a)], 0.05); });
      const out = ring(0.2), inn = ring(0.15), hub = ring(0.05);
      if ([...out, ...inn, ...hub].every(Boolean)) {
        for (let i = 0; i < 24; i++) hardFill(q, S + 540 + i, '#8b929c', [out[i]!, out[i + 1]!, inn[i + 1]!, inn[i]!]);
        for (const [k, i] of [0, 12, 18].entries()) inkLine(q, S + 570 + k, [hub[i]!, inn[i]!], {closed: false, weight: 4, color: '#8b929c'});
        hardFill(q, S + 575, '#757c86', hub as Pt[]);
        inkLine(q, S + 576, out as Pt[], {weight: 1.1, color: '#14161a'});
      }
    }
  }});
  if (n) {
    // M8: wheel arches cut into the body on the side the lens sees: a dark gap round the tyre, then the fender lip over its top
    const side = cc.z > 0 ? 1 : -1;
    for (const [k, x] of [1.3, -1.3].entries()) {
      const arc = (r: number, i: number): V3 => { const a = -0.1 + (i / 16) * (Math.PI + 0.14); return [x + r * Math.cos(a), 0.31 + r * Math.sin(a), side * 0.874]; };
      const band = (seed: number, col: string, r0: number, r1: number) => { for (let i = 0; i < 16; i++) { const pts = quad(cc, [arc(r0, i), arc(r0, i + 1), arc(r1, i + 1), arc(r1, i)]); if (pts) hardFill(p, seed + i, col, pts); } };
      band(S + 600 + k * 60, '#111316', 0.3, 0.35);
      band(S + 620 + k * 60, '#a72d28', 0.35, 0.55);
      const lip = Array.from({length: 17}, (_, i) => camPoint(cc, arc(0.35, i)));
      if (lip.every(Boolean)) inkLine(p, S + 640 + k * 60, lip as Pt[], {closed: false, weight: 1.4, color: '#4a1513'});
    }
    // M10: the scrape runs on past the bumper, and a small burst at the contact on the hit
    for (const [k, [x0, x1, y]] of ([[1.55, 1.88, 0.58], [1.5, 1.84, 0.47], [1.6, 1.89, 0.41]] as const).entries()) f(700 + k, '#b3302a', zq(pz + hw + 0.006, x0, x1, y, y + 0.045));
    const g = camPoint(c, [1.72, 0.56, pz + hw + 0.05]);
    if (n.hit > 0 && g) for (let i = 0; i < 7; i++) { const a = -2.5 + i * 0.55, r0 = 24 + 20 * (1 - n.hit), r1 = r0 + 20 + 30 * n.hit;
      inkLine(p, S + 710 + i, [[g[0] + r0 * Math.cos(a), g[1] + r0 * Math.sin(a)], [g[0] + r1 * Math.cos(a), g[1] + r1 * Math.sin(a)]], {closed: false, weight: 3.2, color: '#fff3b0'}); }
  }
};
