import {ell, hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camSpace, camUnit, type YCam} from '../kit/ycam';
import {C, STICKER_R, W, sticker} from './set';
import {washAt} from './wash';

// SP41-4 `new: minibus-school` exterior and ENV-HEAT (EDU-EP41 W5.2, Boss 27 Nov 2026; BOARD-R2 "Bus" continuity line). React-free.
// The bus is painted in SET-STOP metres in the near lane: centre z +1.45, body z 0.30 ... 2.60 (the SET-BUS walls +-1.15), front toward +x.
// `front` is the nose's x. Body: a short nose (bonnet to y 1.25) from front-0.45 to the front, the windscreen at front-0.45 (= SET-BUS
// front 1.25, so a stopped bus with front 9.40 puts the door at x 8.10 ... 8.90 as `busToStop`), the box body back to front-7.0, roof 2.55.
// Cream body, a blue belt stripe, dark window band with pillars, black bumpers, round headlamps, two wheels per side (spokes turn with
// `roll`, metres travelled). `pitch` (deg, + = nose down) nods the body about its middle on the braking stop. No text, no brand.
// The kerb-side door (2 folding leaves, closed or open with two steps) and the Ø 0.16 crossed-cup sticker on the front leaf.
// ENV-HEAT (kit check ENV-P02: no heat layer in the kit's atmosphere set, so new): shimmer bands over the far road near the horizon and a
// pale mirage strip; `heatWobble` is the far objects' ±2 px, 4-frame wobble.

export type BusState = {front: number; pitch?: number; roll?: number; door?: number; wobble?: Pt};
const L = 7.0, Z0 = 0.3, Z1 = 2.6, Y0 = 0.32, BELT = 1.28, WIN0 = 1.36, WIN1 = 2.12, ROOF = 2.55, NOSE = 0.45, HOOD = 1.25, WR = 0.4, WY = 0.25;
const BLUE = C.busBlue, CREAM = C.busCream, GLASS = '#36485a', GLASS_LIT = '#5c7690', DARK = '#26282b';

/** Local bus point (lx metres from the nose, negative backward; ly up; lz across) to SET-STOP with the pitch nod about the body middle. */
const toWorld = (s: BusState, lx: number, ly: number, lz: number): V3 => {
  const p = ((s.pitch ?? 0) * Math.PI) / 180, mx = -L / 2, dx = lx - mx, y = ly - dx * Math.sin(p) * 0.6;
  return [s.front + lx, y, lz];
};
type Face = {pts: V3[]; n: V3; color: string; ink?: boolean; seed: number};

/** Paint the minibus (SP41-4) through camera `c`. Returns the screen box for measures. */
export const paintMinibus = (p: Painter, c0: YCam, s: BusState, seed = 6100) => {
  const c: YCam = s.wobble ? {...c0, cx: (c0.cx ?? 0) + s.wobble[0], hy: c0.hy + s.wobble[1]} : c0;
  const P = (lx: number, ly: number, lz: number) => toWorld(s, lx, ly, lz);
  const faces: Face[] = [
    // Box body: kerb side (z0), far side (z1), rear, roof, the windscreen face above the bonnet.
    {pts: [P(-L, Y0, Z0), P(-NOSE, Y0, Z0), P(-NOSE, ROOF, Z0), P(-L, ROOF, Z0)], n: [0, 0, -1], color: CREAM, seed: seed},
    {pts: [P(-L, Y0, Z1), P(-NOSE, Y0, Z1), P(-NOSE, ROOF, Z1), P(-L, ROOF, Z1)], n: [0, 0, 1], color: mixColor(CREAM, '#8a8070', 0.25), seed: seed + 1},
    {pts: [P(-L, Y0, Z0), P(-L, Y0, Z1), P(-L, ROOF, Z1), P(-L, ROOF, Z0)], n: [-1, 0, 0], color: mixColor(CREAM, '#8a8070', 0.2), seed: seed + 2},
    {pts: [P(-L, ROOF, Z0), P(-NOSE, ROOF, Z0), P(-NOSE, ROOF, Z1), P(-L, ROOF, Z1)], n: [0, 1, 0], color: mixColor(CREAM, '#ffffff', 0.3), seed: seed + 3},
    {pts: [P(-NOSE, HOOD, Z0), P(-NOSE, HOOD, Z1), P(-NOSE, ROOF, Z1), P(-NOSE, ROOF, Z0)], n: [1, 0, 0], color: GLASS, seed: seed + 4},
    // Nose: front, top (bonnet), kerb side and far side.
    {pts: [P(0, Y0, Z0 + 0.06), P(0, Y0, Z1 - 0.06), P(-0.04, HOOD - 0.1, Z1 - 0.06), P(-0.04, HOOD - 0.1, Z0 + 0.06)], n: [1, 0, 0], color: mixColor(CREAM, '#ffffff', 0.12), seed: seed + 5},
    {pts: [P(-0.04, HOOD - 0.1, Z0 + 0.06), P(-0.04, HOOD - 0.1, Z1 - 0.06), P(-NOSE, HOOD, Z1), P(-NOSE, HOOD, Z0)], n: [0.2, 1, 0], color: mixColor(CREAM, '#ffffff', 0.25), seed: seed + 6},
    {pts: [P(-NOSE, Y0, Z0), P(0, Y0, Z0 + 0.06), P(-0.04, HOOD - 0.1, Z0 + 0.06), P(-NOSE, HOOD, Z0)], n: [0, 0, -1], color: CREAM, seed: seed + 7},
    {pts: [P(-NOSE, Y0, Z1), P(0, Y0, Z1 - 0.06), P(-0.04, HOOD - 0.1, Z1 - 0.06), P(-NOSE, HOOD, Z1)], n: [0, 0, 1], color: mixColor(CREAM, '#8a8070', 0.25), seed: seed + 8},
  ];
  const cs = (v: V3) => camSpace(c, v);
  const eye: V3 = [c.x, c.y, c.z], cen = (q: V3[]): V3 => [q.reduce((a, v) => a + v[0], 0) / q.length, q.reduce((a, v) => a + v[1], 0) / q.length, q.reduce((a, v) => a + v[2], 0) / q.length];
  const vis = faces.filter((fc) => { const m = cen(fc.pts); return (eye[0] - m[0]) * fc.n[0] + (eye[1] - m[1]) * fc.n[1] + (eye[2] - m[2]) * fc.n[2] > 0 && fc.pts.every((v) => cs(v).d > 0.1); })
    .sort((a, b) => cs(cen(b.pts)).d - cs(cen(a.pts)).d);
  const u = camUnit(c, P(-L / 2, 1.2, Z0)), ink = Math.max(0.8, Math.min(2.4, 0.004 * u));
  const sideOn = (z: number) => (z === Z0 ? eye[2] < Z0 : eye[2] > Z1);
  // Wheels behind the body skirt on the visible side(s): dark tyre, grey hub, two spokes turned by `roll`.
  const wheel = (lx: number, z: number, k: number) => {
    const ctr = P(lx, WY, z), q: Pt[] = Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; return W(c, P(lx + Math.cos(a) * WR, WY + Math.sin(a) * WR, z)); });
    hardFill(p, seed + 40 + k, DARK, q);
    const hub = Array.from({length: 12}, (_, i): Pt => { const a = (i / 12) * Math.PI * 2; return W(c, P(lx + Math.cos(a) * WR * 0.5, WY + Math.sin(a) * WR * 0.5, z + (z === Z0 ? -0.01 : 0.01))); });
    hardFill(p, seed + 50 + k, '#9aa0a4', hub);
    const r0 = -(s.roll ?? 0) / WR;
    for (let j = 0; j < 2; j++) { const a = r0 + j * Math.PI / 2; inkLine(p, seed + 60 + k * 2 + j, [W(c, P(lx + Math.cos(a) * WR * 0.48, WY + Math.sin(a) * WR * 0.48, z)), W(c, P(lx - Math.cos(a) * WR * 0.48, WY - Math.sin(a) * WR * 0.48, z))], {closed: false, weight: ink, color: '#5a5e62'}); }
    void ctr;
  };
  // Contact shadow on the road under the body, before any wheel or face (W5.4 F-44: painted last it lay translucent over the body).
  const sh = [P(-L - 0.1, -0.147, Z0 - 0.1), P(0.15, -0.147, Z0 - 0.1), P(0.15, -0.147, Z1 + 0.1), P(-L - 0.1, -0.147, Z1 + 0.1)].map((v) => W(c, v));
  washAt(p, seed + 90, '#3a332c', 0.35, sh, 0.15, 0.2);
  for (const z of [Z1, Z0]) if (sideOn(z)) { wheel(-1.8, z, z === Z0 ? 0 : 4); wheel(-5.6, z, z === Z0 ? 1 : 5); }
  for (const fc of vis) {
    const q = fc.pts.map((v) => W(c, v));
    hardFill(p, fc.seed, fc.color, q);
    // Side details (kerb or far side): blue belt stripe, window band with pillars, the door on the kerb side, the wheel arches.
    if (fc.n[2] !== 0 && Math.abs(fc.pts[0][0] - (s.front - L)) < 0.01) {
      const z = fc.pts[0][2];
      hardFill(p, fc.seed + 200, BLUE, [P(-L, BELT - 0.16, z), P(-NOSE, BELT - 0.16, z), P(-NOSE, BELT, z), P(-L, BELT, z)].map((v) => W(c, v)));
      hardFill(p, fc.seed + 201, GLASS, [P(-L + 0.15, WIN0, z), P(-NOSE - 0.05, WIN0, z), P(-NOSE - 0.05, WIN1, z), P(-L + 0.15, WIN1, z)].map((v) => W(c, v)));
      for (let i = 0; i < 6; i++) { const x = -L + 0.15 + i * 1.08; hardFill(p, fc.seed + 210 + i, fc.color, [P(x, WIN0, z), P(x + 0.09, WIN0, z), P(x + 0.09, WIN1, z), P(x, WIN1, z)].map((v) => W(c, v))); }
      washAt(p, fc.seed + 220, GLASS_LIT, 0.45, [P(-L + 0.2, WIN1 - 0.12, z), P(-NOSE - 0.1, WIN1 - 0.12, z), P(-NOSE - 0.1, WIN1 - 0.04, z), P(-L + 0.2, WIN1 - 0.04, z)].map((v) => W(c, v)), 0.1, 0.1);
      if (z === Z0) {
        // Door (SET-BUS door z 0.40 ... 1.20 = x front-0.85 ... front-0.05 on the box; here on the box face from front-1.30 to -0.50): two
        // folding leaves with tall glass; open (door 1): a dark opening with two lit steps and the leaves folded at the front edge.
        // W5.2 batch B: door top 2.05 -> 2.40 and the sticker 1.60 -> 2.05 m, the height of SET-BUS `STICKER` (stop y 0.60 + 1.45), so the
        // exterior and the cabin agree (B06-SH02 needs it above-left of PAO's head on the top step).
        const d0 = -1.3, d1 = -0.5, op = s.door ?? 0;
        if (op > 0.5) {
          hardFill(p, fc.seed + 230, '#2a2f31', [P(d0, Y0 - 0.05, z), P(d1, Y0 - 0.05, z), P(d1, 2.4, z), P(d0, 2.4, z)].map((v) => W(c, v)));
          for (const [y, k] of [[0.62, 0], [0.32, 1]] as const) hardFill(p, fc.seed + 232 + k, '#e3b734', [P(d0 + 0.02, y, z - 0.01), P(d1 - 0.12, y, z - 0.01), P(d1 - 0.12, y + 0.03, z - 0.01), P(d0 + 0.02, y + 0.03, z - 0.01)].map((v) => W(c, v)));
          hardFill(p, fc.seed + 234, '#8c9590', [P(d1 - 0.22, Y0, z - 0.02), P(d1, Y0, z - 0.02), P(d1, 2.4, z - 0.02), P(d1 - 0.22, 2.4, z - 0.02)].map((v) => W(c, v)));
          hardFill(p, fc.seed + 235, '#d6e7ec', [P(d1 - 0.205, 1.2, z - 0.025), P(d1 - 0.015, 1.2, z - 0.025), P(d1 - 0.015, 2.3, z - 0.025), P(d1 - 0.205, 2.3, z - 0.025)].map((v) => W(c, v)));
          const st = P(d1 - 0.11, 2.05, z - 0.03); sticker(p, fc.seed + 236, W(c, st), Math.max(2, STICKER_R * camUnit(c, st)));
        } else {
          for (let k = 0; k < 2; k++) { const a = d0 + k * 0.4; hardFill(p, fc.seed + 240 + k, '#d6e7ec', [P(a + 0.04, 0.5, z - 0.005), P(a + 0.36, 0.5, z - 0.005), P(a + 0.36, 2.3, z - 0.005), P(a + 0.04, 2.3, z - 0.005)].map((v) => W(c, v))); }
          inkLine(p, fc.seed + 244, [P(d0, Y0, z), P(d0, 2.4, z), P(d1, 2.4, z), P(d1, Y0, z)].map((v) => W(c, v)), {closed: false, weight: ink, color: '#4a4f52'});
          if (u > 60) { const st = P(d1 - 0.2, 2.05, z - 0.01); sticker(p, fc.seed + 246, W(c, st), Math.max(2, STICKER_R * camUnit(c, st))); }
        }
      }
      for (const [lx, k] of [[-1.8, 0], [-5.6, 1]] as const) { // W5.2 batch B: front axle behind the door (was -1.15, the wheel sat under the open door)
        const arch = Array.from({length: 10}, (_, i): Pt => { const a = (i / 9) * Math.PI; return W(c, P(lx + Math.cos(a) * (WR + 0.06), WY + Math.sin(a) * (WR + 0.06), z)); });
        inkLine(p, fc.seed + 250 + k, arch, {closed: false, weight: ink, color: '#4a4f52'});
      }
    }
    // Front details: bumper, headlamps, a blue grille stripe, the windscreen's light streak and wipers.
    if (fc.n[0] === 1 && fc.color !== GLASS) {
      const zs = [Z0 + 0.06, Z1 - 0.06];
      hardFill(p, fc.seed + 300, DARK, [P(0.03, Y0 - 0.02, zs[0] - 0.04), P(0.03, Y0 - 0.02, zs[1] + 0.04), P(0.03, Y0 + 0.16, zs[1] + 0.04), P(0.03, Y0 + 0.16, zs[0] - 0.04)].map((v) => W(c, v)));
      hardFill(p, fc.seed + 301, BLUE, [P(0.01, 0.78, zs[0]), P(0.01, 0.78, zs[1]), P(-0.01, 0.92, zs[1]), P(-0.01, 0.92, zs[0])].map((v) => W(c, v)));
      for (const [z, k] of [[Z0 + 0.32, 0], [Z1 - 0.32, 1]] as const) { const h = W(c, P(0.01, 0.62, z)), r = Math.max(1.2, 0.1 * camUnit(c, P(0, 0.62, z))); hardFill(p, fc.seed + 302 + k, '#fff6d8', ell(h[0], h[1], r, r, 12)); inkLine(p, fc.seed + 304 + k, ell(h[0], h[1], r, r, 12), {weight: Math.max(0.6, ink * 0.7), color: DARK}); }
    }
    if (fc.color === GLASS) {
      washAt(p, fc.seed + 310, GLASS_LIT, 0.55, [P(-NOSE, HOOD + 0.1, Z0 + 0.3), P(-NOSE, HOOD + 0.1, Z0 + 0.7), P(-NOSE, ROOF - 0.15, Z0 + 1.2), P(-NOSE, ROOF - 0.15, Z0 + 0.8)].map((v) => W(c, v)), 0.1, 0.1);
      hardFill(p, fc.seed + 311, CREAM, [P(-NOSE, ROOF - 0.18, Z0), P(-NOSE, ROOF - 0.18, Z1), P(-NOSE, ROOF, Z1), P(-NOSE, ROOF, Z0)].map((v) => W(c, v)));
    }
    if (fc.ink !== false) inkLine(p, fc.seed + 100, q, {weight: ink, color: '#3a3c40'});
  }
  const box = faces.flatMap((fc) => fc.pts).map((v) => W(c, v)).filter((v) => v[0] > -5000);
  return {x0: Math.min(...box.map((v) => v[0])), x1: Math.max(...box.map((v) => v[0])), y0: Math.min(...box.map((v) => v[1])), y1: Math.max(...box.map((v) => v[1]))};
};

/** ENV-HEAT: shimmer over the far road toward the horizon (screen band y0..y1, x0..x1), a pure function of the frame. */
export const heatShimmer = (p: Painter, seed: number, f: number, box: {x0: number; x1: number; y0: number; y1: number}, k = 1) => {
  const n = 9, h = (box.y1 - box.y0) / n;
  for (let i = 0; i < n; i++) {
    const y = box.y0 + h * (i + 0.5) + Math.sin(f * 0.9 + i * 1.7) * h * 0.25, sx = Math.sin(f * 0.55 + i * 2.3) * 14, op = (0.16 + 0.1 * Math.sin(f * 1.3 + i)) * k * (1 - i / (n * 1.4));
    const pts: Pt[] = []; for (let j = 0; j <= 12; j++) { const x = box.x0 + ((box.x1 - box.x0) * j) / 12 + sx; pts.push([x, y + Math.sin(j * 1.9 + f * 0.7 + i) * h * 0.18 - h * 0.18]); }
    for (let j = 12; j >= 0; j--) { const x = box.x0 + ((box.x1 - box.x0) * j) / 12 + sx; pts.push([x, y + Math.sin(j * 1.9 + f * 0.7 + i) * h * 0.18 + h * 0.18]); }
    washAt(p, seed + i, i % 2 ? '#f8f2dc' : '#cfe6ea', op, pts, 0.25, 0.2);
  }
  // Mirage: a pale sky-coloured strip lying on the road just below the horizon.
  washAt(p, seed + 30, C.sky, 0.45 * k, [[box.x0, box.y0 + h], [box.x1, box.y0 + h], [box.x1, box.y0 + 2.4 * h], [box.x0, box.y0 + 2.4 * h]], 0.3, 0.2);
};
/** ENV-HEAT wobble of a far object: ±2 px, 4-frame period (B03-SH01 bus dot). */
export const heatWobble = (f: number, px = 2): Pt => [px * Math.sin((f / 4) * Math.PI * 2), 0.5 * px * Math.cos((f / 4) * Math.PI * 2 + 1)];
