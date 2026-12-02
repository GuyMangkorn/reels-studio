// EDU-EP56-LONG C06-S04-SH03 [16635, 16820), SET05-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S04-SH03.md).
// Boss G13 (30 Nov 2026). L119: the section's bottom. A bathyscaphe silhouette (A2 `paintBathyscaphe`, two tiny people in its sphere, no year
// text) already sits at the deepest point, faded cool monochrome with a dashed outline as a 1960 memory (F25), beside Jo's lit dot. A
// bottom-subject view (A2 note): `{push, pivot: [1180, 1250]}` with push 1.90 -> 2.05 (the sheet's 1.00 -> 1.08 on top of the 1.9 that lifts
// the bottom out of the caption band). Both are there by f4: the bathyscaphe fades in f0-4.
import {hardFill, inkLine} from '../../kit/draw';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import {circlePts} from '../cast56';
import {DEEP_KM, paintSecDot, paintSection, secPoint} from '../set-section';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 185, PIVOT: Pt = [1180, 1250];

/** The 1960 bathyscaphe as a memory (F25, Boat O11): A2's silhouette (float, conning tower, neck, crew sphere with two people, `w` px wide,
 *  `[x, y]` its foot) in cool monochrome at about 45 % strength over the water, with a dashed outline. `u` 0..1 fades it in. */
const paintMemory = (p: Painter, [x, y]: Pt, w: number, u: number, S = 59760) => {
  const water = '#142540', c = (col: string) => mixColor(water, col, 0.45 * u);
  const Q = (q: Pt[]): Pt[] => q.map(([a, b]) => [x + a * w, y + b * w]);
  const hull = Q([[-0.5, -0.42], [-0.4, -0.52], [0.36, -0.52], [0.5, -0.43], [0.38, -0.3], [-0.38, -0.3]]), tower = Q([[-0.06, -0.52], [-0.04, -0.62], [0.06, -0.62], [0.08, -0.52]]);
  hardFill(p, S, c('#dce8f4'), hull);
  hardFill(p, S + 2, c('#8fa6c0'), Q([[-0.38, -0.36], [0.4, -0.36], [0.38, -0.3], [-0.38, -0.3]]));
  hardFill(p, S + 3, c('#dce8f4'), tower);
  hardFill(p, S + 4, c('#8fa6c0'), Q([[-0.05, -0.3], [0.05, -0.3], [0.05, -0.2], [-0.05, -0.2]]));
  const at = Q([[0, -0.13]])[0], r = w * 0.13;
  hardFill(p, S + 5, c('#9ab0c8'), circlePts(at[0], at[1], r));
  hardFill(p, S + 7, c('#eef6ff'), circlePts(at[0], at[1], r * 0.72));
  for (const [i, dx] of [[0, -0.3], [1, 0.3]] as const) {
    const px = at[0] + dx * r;
    hardFill(p, S + 8 + i * 2, c('#1c2c46'), circlePts(px, at[1] - r * 0.14, r * 0.17, r * 0.17, 12));
    hardFill(p, S + 9 + i * 2, c('#1c2c46'), [[px - r * 0.22, at[1] + r * 0.45], [px - r * 0.18, at[1] + r * 0.08], [px + r * 0.18, at[1] + r * 0.08], [px + r * 0.22, at[1] + r * 0.45]]);
  }
  // dashed outline: the sign for "was here", not "is here"
  let n = 0;
  const ball = circlePts(at[0], at[1], r * 1.04, r * 1.04, 24);
  for (const q of [hull, tower, ball]) q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(len / 16));
    for (let j = 0; j < k; j++) inkLine(p, S + 20 + n++, [0, 1].map((e): Pt => { const t = (j + (e ? 0.55 : 0)) / k; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }), {closed: false, weight: 2.5, color: mixColor(water, '#cfe0f4', 0.62 * u), curve: 0, still: true});
  });
};

export const shot = (local: number): Pic56 => {
  const push = mix(1.9, 2.05, easeIO(local / (N - 1))), o = {push, pivot: PIVOT}, fade = seg(local, 0, 4);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, o);
    const foot = secPoint(DEEP_KM, o, 1124), dot = secPoint(DEEP_KM - 0.12, o, 1250), w = 118 * push;
    paintMemory(p, foot, w, fade);
    paintSecDot(p, dot, {lamp: true, r: 11});
    return {push: Math.round(push * 100) / 100, foot: foot.map(Math.round), dot: dot.map(Math.round), w: Math.round(w)};
  }};
};
