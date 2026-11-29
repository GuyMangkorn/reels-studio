import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {paintLiftRoom} from '../lift-world';
import {camLine, labelsAt, lens, PAPER, rangeOf, type ShotFn} from '../shots54';

// B04-SH03 (boss-apply W5.2 easy, BOARD-R2): INSERT-COP. The `9` button (the one `paintCop` lights, z 0.44) goes dark at local 4; the COP
// display flips 9 -> 10 at local 34. Buttons are numbered here only (the insert has to say which light went out).
const R = rangeOf('B04-SH03');
const A = lens(0.15, 1.4, 0.5, 90, 0, 900, 760), B = lens(0.17, 1.4, 0.51, 91, 0, 900, 760);
const X = 0.542;
const SEG: Record<string, string> = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'};
const rect = (p: Painter, c: YCam, seed: number, color: string, z0: number, z1: number, y0: number, y1: number, x = X) => {
  const q = ([[z0, y0], [z1, y0], [z1, y1], [z0, y1]] as const).map(([z, y]) => camPoint(c, [x, y, z] as V3));
  if (q.every(Boolean)) hardFill(p, seed, color, q as Pt[]);
  return q as Pt[];
};
/** Seven-segment number on the right wall, read from the car (screen right = +z), centre (cz, cy), digit height h. */
const num = (p: Painter, c: YCam, seed: number, s: string, cz: number, cy: number, h: number, color: string, x: number) => {
  const w = h * 0.5, t = h * 0.13;
  [...s].forEach((d, i) => {
    const z = cz + (i - (s.length - 1) / 2) * (w + t * 1.6) - w / 2, y = cy - h / 2;
    const segs: Record<string, [number, number, number, number]> = {a: [0, w, h - t, h], g: [0, w, (h - t) / 2, (h + t) / 2], d: [0, w, 0, t],
      f: [0, t, h / 2, h], b: [w - t, w, h / 2, h], e: [0, t, 0, h / 2], c: [w - t, w, 0, h / 2]};
    [...SEG[d]].forEach((k, j) => { const [a0, a1, b0, b1] = segs[k]; rect(p, c, seed + i * 10 + j, color, z + a0, z + a1, y + b0, y + b1, x); });
  });
};
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(A, B, f, 0, 71), on = f < 4;
  paintLiftRoom(p, c, {floor: '9', doors: 0, copLit: [], noRightRail: true});
  const plate = rect(p, c, 57000, '#b4b2ac', 0.37, 0.59, 0.95, 1.52);
  for (let i = 0; i < 26; i++) { const y = 0.97 + i * 0.021, a = camPoint(c, [X, y, 0.375 + (i % 4) * 0.012]), b = camPoint(c, [X, y, 0.585 - (i % 3) * 0.02]); if (a && b) inkLine(p, 57001 + i, [a, b], {closed: false, weight: 0.7, color: '#9d9a93'}); }
  inkLine(p, 57030, plate, {weight: 1.6, curve: 0, color: '#4a4f55'});
  rect(p, c, 57040, '#141518', 0.425, 0.535, 1.4, 1.495, X - 0.001);
  num(p, c, 57050, f < 34 ? '9' : '10', 0.48, 1.447, 0.056, '#ffb43a', X - 0.002);
  for (let n = 1; n <= 12; n++) {
    const row = Math.floor((n - 1) / 2), col = (n - 1) % 2, z = 0.44 + col * 0.08, y = 1.0 + row * 0.07, lit = n === 9 && on;
    const disc = (r: number, x: number) => Array.from({length: 20}, (_, i) => camPoint(c, [x, y + r * Math.sin((i / 20) * 6.283), z + r * Math.cos((i / 20) * 6.283)])!) as Pt[];
    if (lit) { const g = disc(0.045, X - 0.001); washAt(p, 57090, '#ffb43a', 110, g, 0.4, 0.2); }
    hardFill(p, 57100 + n, lit ? '#ffb43a' : '#6f6d68', disc(0.031, X - 0.002));
    hardFill(p, 57120 + n, lit ? '#fff1cf' : '#dedad2', disc(0.025, X - 0.003));
    num(p, c, 57200 + n * 40, String(n), z, y, 0.024, lit ? '#8a4a00' : '#3c3b38', X - 0.004);
  }
}});
