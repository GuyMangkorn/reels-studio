import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {flatCircle, hull, qy, wFill, wInk, wWash} from '../kit/world';

// INSERT-SIP (EDU-EP57-SHORT VD57-07, Boss W3.1, 3 Dec 2026; brief set plan Oˢ). Origin on a dark warm wooden plank top at the centre between
// the glasses, +x right, +y up, +z toward the camera. GLASS_MILK (-0.06, 0, 0) and GLASS_WATER (0.06, 0, 0): two identical plain tumblers
// Ø 0.065 x 0.09, fill line 0.065 in both; milk opaque white, water clear with a faint blue edge; no ice, no drops on the glass, no text, no
// comic cue. Background: soft bulb bokeh in warm dark (the same fair, out of focus). Even soft key on both (the warm key that favours the milk is
// B04-SH03's).

export const GLASS = {r: 0.0325, rBase: 0.028, h: 0.09, fill: 0.065};
export const GLASS_MILK: V3 = [-0.06, 0, 0];
export const GLASS_WATER: V3 = [0.06, 0, 0];
const pt = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];
const circ = (c: YCam, ctr: V3, r: number, n = 28): Pt[] => Array.from({length: n}, (_, i) => pt(c, [ctr[0] + r * Math.cos((i / n) * 2 * Math.PI), ctr[1], ctr[2] + r * Math.sin((i / n) * 2 * Math.PI)]));

export const paintSip = (p: Painter, c: YCam, o: {rec?: (kv: Record<string, number | string>) => void; L?: number} = {}) => {
  const S = 90000, hz = c.hy - c.f * Math.tan(-(c.pitch ?? 0)); // horizon row
  // warm dark backdrop with soft bulb bokeh (large soft discs, no hard edge)
  hardFill(p, S, '#24140f', [[-200, -200], [1280, -200], [1280, 2120], [-200, 2120]]);
  washAt(p, S + 1, '#3a2016', 120, [[-100, 0], [1180, 0], [1180, hz + 20], [-100, hz + 20]], 0.5, 0.2);
  const bokeh: [number, number, number, string][] = [[120, 210, 110, '#ffb347'], [340, 120, 80, '#ff8a3a'], [560, 260, 130, '#ffd98a'], [800, 150, 95, '#ff6a3a'], [960, 330, 120, '#ffc060'],
    [210, 470, 90, '#ffd98a'], [450, 520, 70, '#ff9a4a'], [700, 470, 105, '#ffb347'], [900, 600, 80, '#ff7a4a'], [90, 690, 85, '#ff9a4a'], [600, 700, 60, '#ffe0a0'], [320, 720, 75, '#ffa040']];
  bokeh.forEach(([x, y, r, col]) => {
    for (let k = 0; k < 7; k++) p.wash(col, 20, ell(x, y, r * (1 - k * 0.12), r * (1 - k * 0.12), 24), 0.9, 0.05); // soft disc, no ring edge
  });
  // plank top: warm dark boards running along x, lighter near the front
  wFill(p, c, S + 10, '#4c2e1d', qy(0, -3, 3, -6, 2));
  const nearY = camPoint(c, [0, 0, c.z - 0.31])?.[1] ?? 1500;
  hardFill(p, S + 9, '#4a2c1a', [[-200, nearY - 4], [1280, nearY - 4], [1280, 2120], [-200, 2120]]);
  washAt(p, S + 8, '#6a4228', 80, [[-100, nearY - 60], [1180, nearY - 60], [1180, nearY + 300], [-100, nearY + 300]], 0.9, 0.2);
  for (let i = 0; i < 9; i++) { const z = 0.3 - i * 0.12 - (i > 4 ? 0.2 * (i - 4) : 0); wInk(p, c, S + 11 + i, [[-3, 0.0005, z], [3, 0.0005, z]], {color: '#2a170d', weight: 1.0 + (z > -0.4 ? 1.5 : 0)}); }
  wWash(p, c, S + 30, '#7a4a2a', 70, qy(0.0008, -0.5, 0.5, -0.1, 0.35), 0.5, 0.3); // soft pool of the key on the board
  for (let i = 0; i < 7; i++) wWash(p, c, S + 31 + i, '#2a170d', 60, qy(0.0008, -2.5 + i * 0.7, -2.3 + i * 0.7, -4, 0.3), 0.3, 0.8); // grain streaks
  // two identical glasses: contact shadow, glass body (hull), contents to the fill line, rim, highlights
  const glass = (at: V3, kind: 'milk' | 'water', seed: number) => {
    const g = GLASS;
    const sh = pt(c, [at[0] + 0.012, 0.001, at[2] + 0.004]), su = camUnit(c, [at[0], 0, at[2]]);
    for (let k = 0; k < 3; k++) p.wash('#120a06', 60, ell(sh[0], sh[1], (0.046 - k * 0.008) * su, (0.012 - k * 0.002) * su, 20), 0.7, 0.1);
    const b = circ(c, at, g.rBase), t = circ(c, [at[0], at[1] + g.h, at[2]], g.r), body = hull([...b, ...t]);
    const fb = circ(c, [at[0], at[1] + 0.003, at[2]], g.rBase - 0.002), ft = circ(c, [at[0], at[1] + g.fill, at[2]], g.r - (g.r - g.rBase) * (g.fill / g.h) - 0.002 + (g.r - g.rBase) * 0.0);
    const rf = g.rBase + (g.r - g.rBase) * (g.fill / g.h) - 0.0025;
    const ftop = circ(c, [at[0], at[1] + g.fill, at[2]], rf), fill = hull([...fb, ...ftop]);
    void ft;
    // glass: faint grey-blue wall
    hardFill(p, seed + 1, kind === 'milk' ? '#4a3a38' : '#40302a', body);
    washAt(p, seed + 2, '#cfe0e8', 60, body, 0.1, 0.1);
    if (kind === 'milk') {
      hardFill(p, seed + 3, '#f4f0e8', fill);
      washAt(p, seed + 4, '#d8d0c2', 70, [[Math.min(...fill.map((q) => q[0])), Math.min(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])) + 22, Math.min(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])) + 22, Math.max(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])), Math.max(...fill.map((q) => q[1]))]], 0.1, 0.1);
      hardFill(p, seed + 5, '#fffdf6', ftop);
    } else {
      hardFill(p, seed + 2.5, '#86aebf', fill);
      washAt(p, seed + 3, '#d4eef6', 110, fill, 0.1, 0.05);
      washAt(p, seed + 4, '#8fbcd4', 70, [[Math.min(...fill.map((q) => q[0])), Math.min(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])) + 22, Math.min(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])) + 22, Math.max(...fill.map((q) => q[1]))], [Math.min(...fill.map((q) => q[0])), Math.max(...fill.map((q) => q[1]))]], 0.1, 0.1);
      washAt(p, seed + 5, '#e6f4f8', 130, ftop, 0.1, 0.05);
      inkLine(p, seed + 6, ftop, {weight: 1.2, color: '#7aa8bc'}); // faint blue edge at the water line
    }
    inkLine(p, seed + 7, body, {weight: 1.2, color: '#d8e6ec'}); // glass edge, light
    inkLine(p, seed + 8, t, {weight: 1.6, color: '#eef6fa'}); // rim
    // soft vertical window highlight (same on both): left and right strips
    const xs = body.map((q) => q[0]), ys = body.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0;
    washAt(p, seed + 9, '#ffffff', 90, [[x0 + 0.14 * w, y0 + 12], [x0 + 0.24 * w, y0 + 12], [x0 + 0.22 * w, y1 - 14], [x0 + 0.12 * w, y1 - 14]], 0.1, 0.1);
    washAt(p, seed + 10, '#ffffff', 50, [[x0 + 0.8 * w, y0 + 18], [x0 + 0.86 * w, y0 + 18], [x0 + 0.85 * w, y1 - 20], [x0 + 0.79 * w, y1 - 20]], 0.1, 0.1);
    return {x0, x1, y0, y1, fillTop: Math.min(...ftop.map((q) => q[1])), fillBottom: Math.max(...ftop.map((q) => q[1])), w: x1 - x0, h: y1 - y0};
  };
  const m = glass(GLASS_MILK, 'milk', S + 100), w = glass(GLASS_WATER, 'water', S + 200);
  // heat beads over each glass (result only, B04-SH02 "อึกต่ออึก"): nine glowing red beads each, as on the tongue in B02-SH03; after the sip the milk side
  // keeps 3 beads, the water side 7 (F004: milk beat water; no mechanism shown). Bead k fades over 8 f, staggered from L 16; a drawing, not a measurement.
  if (o.L !== undefined) {
    const L = o.L, keepMilk = 3, keepWater = 7;
    const beads = (g: {x0: number; x1: number; y0: number}, keep: number, seed: number) => {
      const cx = (g.x0 + g.x1) / 2, step = (g.x1 - g.x0) * 0.3, baseY = g.y0 - 130;
      for (let k = 0; k < 9; k++) {
        const x = cx + ((k % 3) - 1) * step, y = baseY + (Math.floor(k / 3) - 1) * step * 0.9;
        const fade = k < keep ? 0 : Math.min(1, Math.max(0, (L - 16 - (k - keep) * 4) / 8));
        const a = 1 - fade, rr = (g.x1 - g.x0) * 0.1;
        if (a <= 0.02) continue;
        for (let h = 0; h < 4; h++) p.wash('#ff5a30', 20, ell(x, y, rr * (2.1 - h * 0.35), rr * (2.1 - h * 0.35), 18), 0.25 * a, 0.05); // glow
        hardFill(p, seed + k * 2, a > 0.5 ? '#e23a24' : mixColor('#e23a24', '#4a2a20', 1 - a), ell(x, y, rr, rr, 14));
        washAt(p, seed + k * 2 + 1, '#ffb090', 40, ell(x - rr * 0.3, y - rr * 0.3, rr * 0.35, rr * 0.3, 8), 0.5 * a, 0.1);
      }
    };
    beads(m, keepMilk, S + 400); beads(w, keepWater, S + 500);
  }
  const r = (n: number) => Math.round(n);
  o.rec?.({'milk glass x': `${r(m.x0)}-${r(m.x1)}`, 'water glass x': `${r(w.x0)}-${r(w.x1)}`, 'milk glass y': `${r(m.y0)}-${r(m.y1)}`, 'water glass y': `${r(w.y0)}-${r(w.y1)}`,
    'glass px h milk/water': `${r(m.h)}/${r(w.h)}`, 'fill line y milk/water': `${r(m.fillTop)}/${r(w.fillTop)}`, 'glass gap px': r(w.x0 - m.x1)});
  void camUnit; void flatCircle; void mixColor;
};
