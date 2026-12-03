import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {qx, qy, qz, sphereAt, wFill, wWash} from '../kit/world';

// INSERT-MOUTH (EDU-EP57-SHORT VD57-06, Boss W3.1, 3 Dec 2026; brief set plan Oᵐ). A stylised cartoon mouth cave at cartoon scale (not
// anatomical size): origin on the tongue's surface at its tip, +x right, +y up, +z toward the camera. A smooth rounded pink tongue hill (a dome
// over a plan ellipse, z 0 to -3.0, width 2.0, crown 0.25, a soft centre groove), eight rounded lower teeth, upper teeth bumps at the top, rose to
// coral walls and a deep warm rose far end (no black). Nine glossy red-orange oil beads at FIXED positions (the brief's list; never moved, never
// carried by the water), each with a highlight and a heat shimmer. A translucent pale blue wave 0.30 high with a foam lip crosses over them.

export const BEADS: {x: number; z: number; d: number}[] = [
  {x: -0.55, z: -0.4, d: 0.16}, {x: -0.15, z: -0.3, d: 0.12}, {x: 0.3, z: -0.5, d: 0.18}, {x: 0.62, z: -0.35, d: 0.14}, {x: -0.35, z: -0.9, d: 0.2},
  {x: 0.1, z: -1.0, d: 0.12}, {x: 0.48, z: -1.1, d: 0.16}, {x: -0.1, z: -1.5, d: 0.14}, {x: 0.3, z: -1.7, d: 0.22},
];
const TONGUE = {cx: 0, cz: -1.5, ax: 1.0, az: 1.5, crown: 0.25};
/** Tongue surface height at (x, z); 0 outside the plan ellipse. */
export const tongueY = (x: number, z: number) => {
  const r2 = ((x - TONGUE.cx) / TONGUE.ax) ** 2 + ((z - TONGUE.cz) / TONGUE.az) ** 2;
  return r2 >= 1 ? 0 : TONGUE.crown * (1 - r2) ** 0.6;
};
export type MouthOpts = {
  /** Wave front x (−1.4 .. +1.4), or absent for no wave. */
  wave?: number; /** After the wave: wet sheen on the tongue. */ wet?: boolean;
  /** W5.2 (additive): shot-local frame for the bead shimmer and the wobble (± 0.01 m) while the wave covers a bead; beads keep their positions. */ t?: number;
  rec?: (kv: Record<string, number | string>) => void;
};
const WAVE_W = 1.3, WAVE_H = 0.3;
const waveH = (u: number) => WAVE_H * (u < 0.08 ? 0.72 + 3.5 * u : (1 - (u - 0.08) / 0.92) ** 1.6);
const pt = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];

export const paintMouth = (p: Painter, c: YCam, o: MouthOpts = {}) => {
  const S = 80000, xs = (a: number, b: number, n: number) => Array.from({length: n + 1}, (_, i) => a + ((b - a) * i) / n);
  // cave: far wall, ceiling, floor, side walls (deep coral to warm rose; the far end a deep warm rose glow, no black)
  hardFill(p, S, '#c8566c', [[-200, -200], [1280, -200], [1280, 2120], [-200, 2120]]);
  wFill(p, c, S + 1, '#a8405c', qz(-3.8, -2.4, 2.4, -0.4, 2.2));
  const th = pt(c, [0, 0.55, -3.7]), tu = camUnit(c, [0, 0.55, -3.7]);
  for (let k = 0; k < 5; k++) p.wash(k % 2 ? '#8a3352' : '#9a3a58', 110, ell(th[0], th[1], (1.5 - k * 0.27) * tu, (1.15 - k * 0.22) * tu, 28), 0.8, 0.1);
  wFill(p, c, S + 4, '#d96472', qy(1.6, -2.4, 2.4, -3.8, 1.2));
  wFill(p, c, S + 5, '#b24a64', qy(0, -2.4, 2.4, -3.8, 1.0));
  wFill(p, c, S + 6, '#d9626e', qx(-1.5, -0.4, 1.6, -3.8, 1.0));
  wFill(p, c, S + 7, '#d9626e', qx(1.5, -0.4, 1.6, -3.8, 1.0));
  wWash(p, c, S + 8, '#f08a78', 80, qx(-1.49, 0.1, 1.2, -2.2, 0.6), 0.6, 0.2);
  wWash(p, c, S + 9, '#f08a78', 80, qx(1.49, 0.1, 1.2, -2.2, 0.6), 0.6, 0.2);
  // upper teeth: rounded white bumps hanging at the top, behind the tongue
  xs(-0.9, 0.9, 6).forEach((x, i) => {
    const a = pt(c, [x, 1.3, -0.6]), u = camUnit(c, [x, 1.3, -0.6]);
    hardFill(p, S + 20 + i * 2, '#fbf1e6', [[a[0] - 0.11 * u, a[1] - 0.5 * u], [a[0] + 0.11 * u, a[1] - 0.5 * u], ...ell(a[0], a[1], 0.11 * u, 0.12 * u, 12).filter((q) => q[1] >= a[1])]);
    inkLine(p, S + 21 + i * 2, ell(a[0], a[1], 0.11 * u, 0.12 * u, 12).filter((q) => q[1] >= a[1]), {closed: false, weight: 1.0, color: '#b56a7a'});
  });
  // tongue: rows far to near, each from its top curve down to the floor; shade from the far dark to the near light
  const rows = xs(-3.0, 0, 30);
  rows.forEach((z, k) => {
    const hw = TONGUE.ax * Math.sqrt(Math.max(0, 1 - ((z - TONGUE.cz) / TONGUE.az) ** 2));
    if (hw < 0.02) return;
    const top = xs(-hw, hw, 18).map((x) => pt(c, [x, tongueY(x, z), z]));
    const base = [pt(c, [hw, -0.05, z]), pt(c, [-hw, -0.05, z])];
    const u = k / rows.length;
    hardFill(p, S + 100 + k, mixColor('#e87a96', '#ffb4c4', u ** 0.7), [...top, ...base]);
  });
  // crown light and the soft centre groove
  const crown = xs(-0.55, 0.55, 14).map((x) => pt(c, [x, tongueY(x, -1.0) + 0.012, -1.0]));
  washAt(p, S + 200, '#fbc7cf', 70, [...crown, ...xs(0.55, -0.55, 14).map((x) => pt(c, [x, tongueY(x, -0.3) + 0.012, -0.3]))], 0.5, 0.3);
  const groove = xs(-0.2, -2.8, 12).map((z) => pt(c, [0, tongueY(0, z) + 0.004, z]));
  inkLine(p, S + 201, groove, {closed: false, weight: 1.6, color: '#d1607a'});
  // tongue outline from the near plan edge
  const edge = xs(Math.PI, 2 * Math.PI, 36).map((a) => pt(c, [TONGUE.ax * Math.cos(a), 0, TONGUE.cz - TONGUE.az * Math.sin(a)]));
  inkLine(p, S + 203, edge, {closed: false, weight: 1.5, color: '#b24c68'});
  // beads: far to near; fixed positions; glow, body, rim light, highlight, heat shimmer
  const beads = BEADS.map((b, i) => ({...b, i, y: tongueY(b.x, b.z) + (b.d / 2) * 0.75})).sort((a, b) => a.z - b.z);
  const covered = (x: number) => o.wave !== undefined && x <= o.wave && x >= o.wave - WAVE_W;
  const pos: string[] = [];
  const bead = (b: (typeof beads)[number], tinted: boolean) => {
    const wob = tinted ? 0.01 * Math.sin(((o.t ?? 0) / 30) * 14 + b.i) : 0, s = sphereAt(c, [b.x + wob, b.y + wob * 0.6, b.z], b.d / 2); if (!s) return;
    const base = 80300 + b.i * 20;
    if (!tinted) {
      p.wash('#ffa040', 55, ell(s.x, s.y, s.r * 2.0, s.r * 2.0, 16), 0.7, 0.2);
      p.wash('#ffd27a', 60, ell(s.x, s.y, s.r * 1.4, s.r * 1.4, 14), 0.5, 0.2);
      hardFill(p, base, '#e5421e', ell(s.x, s.y, s.r, s.r, 18));
      hardFill(p, base + 1, '#f6772a', ell(s.x - s.r * 0.12, s.y - s.r * 0.14, s.r * 0.78, s.r * 0.76, 16));
      inkLine(p, base + 2, ell(s.x, s.y, s.r, s.r, 20), {weight: 0.9, color: '#8a2a18'});
      hardFill(p, base + 3, '#fff2d0', ell(s.x - s.r * 0.35, s.y - s.r * 0.4, s.r * 0.26, s.r * 0.18, 8, -0.6));
      for (let k = -1; k <= 1; k++) inkLine(p, base + 4 + k + 1, [[s.x + k * s.r * 0.5, s.y - s.r * 1.3], [s.x + k * s.r * 0.5 + 5 * Math.sin(((o.t ?? 0) / 30) * 9 + b.i + k), s.y - s.r * 1.7], [s.x + k * s.r * 0.5 - 4 * Math.sin(((o.t ?? 0) / 30) * 9 + b.i + k), s.y - s.r * 2.1], [s.x + k * s.r * 0.5 + 3, s.y - s.r * 2.5]], {closed: false, weight: 1.0, color: '#ffc27a', curve: 0.6});
    } else {
      // through the water: the bead still glows, only a faint cool veil on its edge
      p.wash('#ffb04a', 60, ell(s.x, s.y, s.r * 1.4, s.r * 1.4, 14), 0.4, 0.3);
      hardFill(p, base + 10, '#ea4a22', ell(s.x, s.y, s.r * 0.94, s.r * 0.94, 16));
      hardFill(p, base + 11, '#f78232', ell(s.x - s.r * 0.12, s.y - s.r * 0.14, s.r * 0.7, s.r * 0.7, 14));
      hardFill(p, base + 12, '#fff2d0', ell(s.x - s.r * 0.35, s.y - s.r * 0.4, s.r * 0.26, s.r * 0.18, 8, -0.6));
    }
    if (!tinted) pos.push(`${b.i}:${Math.round(s.x)},${Math.round(s.y)}`);
  };
  beads.forEach((b) => bead(b, false));
  // wave: a translucent pale blue sheet 0.30 high over the tongue (strips from the crest to the tail, deeper blue at the crest), a white foam lip
  // along the crest line, bubbles; the beads under it are drawn again, still glowing
  if (o.wave !== undefined) {
    const xf = o.wave, x0 = xf - WAVE_W, n = 14, zs = [0.15, -0.6, -1.3, -2.3];
    const edge = (x: number) => { const u = (xf - x) / WAVE_W; return zs.map((z) => pt(c, [x, tongueY(x, z) + waveH(u), z])); };
    for (let k = 0; k < n; k++) {
      const xa = xf - (k / n) * WAVE_W, xb = xf - ((k + 1) / n) * WAVE_W, ea = edge(xa), eb = edge(xb), u = k / n;
      washAt(p, S + 600 + k, mixColor('#5fb4ec', '#c8e8fa', u), 125 - 55 * u, [...ea, ...eb.slice().reverse()], 0.3, 0.1);
    }
    const crest = edge(xf), tail = edge(x0 + 1e-3), base = (x: number) => zs.map((z) => pt(c, [x, tongueY(x, z), z]));
    washAt(p, S + 630, '#5aa8e0', 120, [...crest, ...base(xf).slice().reverse()], 0.3, 0.1);
    inkLine(p, S + 631, crest, {closed: false, weight: 6, color: '#ffffff', curve: 0.5}); // foam lip
    inkLine(p, S + 632, crest, {closed: false, weight: 1.0, color: '#5a9cc4', curve: 0.5});
    inkLine(p, S + 633, tail, {closed: false, weight: 0.9, color: '#9cc9de', curve: 0.5});
    for (let i = 0; i < 18; i++) {
      const x = xf - (0.04 + ((i * 0.618) % 1) * 0.8) * WAVE_W, z = 0.1 - ((i * 0.37 + 0.1) % 1) * 2.2, h = waveH((xf - x) / WAVE_W);
      const q = pt(c, [x, tongueY(x, z) + h * 0.85, z]), r = (0.008 + 0.01 * ((i * 7) % 3) / 2) * camUnit(c, [x, 0.2, z]);
      inkLine(p, S + 640 + i, ell(q[0], q[1], r, r, 8), {weight: 0.9, color: '#ffffff'});
    }
    beads.filter((b) => covered(b.x)).forEach((b) => bead(b, true));
  }
  if (o.wet) {
    washAt(p, S + 700, '#ffffff', 70, [...xs(-0.5, 0.5, 8).map((x) => pt(c, [x, tongueY(x, -0.7) + 0.01, -0.7])), ...xs(0.5, -0.5, 8).map((x) => pt(c, [x, tongueY(x, -1.9) + 0.01, -1.9]))], 0.4, 0.2);
  }
  // lower teeth: eight rounded white bumps sitting in a coral gum band across the frame bottom at z +0.3
  const gl = xs(-1.6, 1.6, 12).map((x) => pt(c, [x, 0.0, 0.3]));
  hardFill(p, S + 225, '#b0405c', [...gl, [1280, 2120], [-200, 2120]]);
  washAt(p, S + 227, '#6a2440', 110, [[-100, 1150], [1180, 1150], [1180, 2000], [-100, 2000]], 0.9, 0.2);
  inkLine(p, S + 226, gl, {closed: false, weight: 1.4, color: '#a8405c'});
  xs(-0.7, 0.7, 7).forEach((x, i) => {
    const a = pt(c, [x, 0.2, 0.3]), u = camUnit(c, [x, 0.2, 0.3]), cap = ell(a[0], a[1], 0.09 * u, 0.1 * u, 14).filter((q) => q[1] <= a[1] + 2).sort((m, n) => m[0] - n[0]);
    const foot = pt(c, [x, 0.0, 0.3]);
    hardFill(p, S + 230 + i * 2, '#fbf1e6', [[a[0] - 0.09 * u, foot[1] + 4], ...cap, [a[0] + 0.09 * u, foot[1] + 4]]);
    inkLine(p, S + 231 + i * 2, [[a[0] - 0.09 * u, foot[1]], ...cap, [a[0] + 0.09 * u, foot[1]]], {closed: false, weight: 1.0, color: '#b56a7a'});
    washAt(p, S + 260 + i, '#ffffff', 90, ell(a[0] - 0.035 * u, a[1] + 0.02 * u, 0.02 * u, 0.045 * u, 8), 0.2, 0.2);
  });
  o.rec?.({'bead px': pos.join(' '), 'beads': BEADS.length, 'beads covered': beads.filter((b) => covered(b.x)).length});
};
