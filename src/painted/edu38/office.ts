import {hardFill} from '../kit/draw';
import {mixColor, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {paintBox, paintSorted, qy, qz, wFill, wInk, wp, wWash, type Item} from '../kit/world';

// SET-OFFICE-NOW, the present-day comparison (Film, EDU-EP38 W3.1 LF-NOW, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-13, set plan). Origin the desk centre.
// Desk 1.6 x 0.75 m (top 0.75), an in-tray, a monitor, a mug, a pot plant, a grey partition at z -1.2 with a teal accent strip, a window
// strip with a blurred modern skyline behind it. Cool overhead fluorescent light. Mirrors B03-SH01: the giver at screen left, the payer right.

export const OFFICE = {wall: '#dfe6e8', window: '#cfdfe6', sky: '#e7eff2', tower: '#a9bcc6', towerDark: '#8ea3ae', partition: '#9aa6ab', teal: '#3f8d8c', floor: '#b9c1c3',
  desk: '#e9e4da', deskEdge: '#c6bfb2', leg: '#7c8285', tray: '#3f4649', paper: '#f7f6f1', monitor: '#26292c', screen: '#5d7f8e', mug: '#d9673e', pot: '#c9b58f', plant: '#4f8a52'} as const;

export const paintOffice = (p: Painter, c: YCam, o: {extra?: Item[]} = {}) => {
  // back wall with the window strip and a blurred skyline
  wFill(p, c, 48000, OFFICE.wall, qz(-3.0, -8, 8, 0, 3.2));
  wFill(p, c, 48001, OFFICE.sky, qz(-2.99, -6, 6, 1.0, 2.7));
  [[-5.5, 1.9], [-4.2, 2.5], [-3.1, 2.1], [-1.6, 2.6], [-0.2, 2.2], [1.2, 2.55], [2.6, 2.0], [3.9, 2.45], [5.0, 2.15]].forEach(([x, h], i) => wWash(p, c, 48002 + i, i % 2 ? OFFICE.tower : OFFICE.towerDark, 160, qz(-2.985, x, x + 1.0, 1.0, h), 0.6, 0.2));
  for (let k = 0; k < 7; k++) wFill(p, c, 48020 + k, mixColor(OFFICE.wall, '#000000', 0.08), qz(-2.98, -6 + k * 2, -5.9 + k * 2, 1.0, 2.7));
  wFill(p, c, 48030, OFFICE.floor, qy(0, -8, 8, -3, 4));
  wWash(p, c, 48031, mixColor(OFFICE.floor, '#ffffff', 0.25), 120, qy(0.002, -2, 2, -1.2, 1.2), 0.5, 0.3);
  // the partition (grey felt) with its teal strip and a few pinned sheets (blank)
  paintBox(p, c, 48040, {x0: -2.4, x1: 2.4, y0: 0, y1: 1.4, z0: -1.25, z1: -1.2}, OFFICE.partition, {front: 0});
  wFill(p, c, 48044, OFFICE.teal, qz(-1.195, -2.4, 2.4, 1.3, 1.4));
  [[-1.6, 0.95], [-1.25, 1.0], [1.3, 0.92]].forEach(([x, y], i) => wFill(p, c, 48050 + i, OFFICE.paper, qz(-1.19, x, x + 0.22, y, y + 0.28)));
  const items: Item[] = [
    {at: [0, 0, 0], draw: (q, cc) => {
      // desk
      [[-0.75, -0.33], [0.75, -0.33], [-0.75, 0.33], [0.75, 0.33]].forEach(([x, z], i) => paintBox(q, cc, 48100 + i * 4, {x0: x - 0.025, x1: x + 0.025, y0: 0, y1: 0.72, z0: z - 0.025, z1: z + 0.025}, OFFICE.leg));
      paintBox(q, cc, 48120, {x0: -0.8, x1: 0.8, y0: 0.72, y1: 0.75, z0: -0.375, z1: 0.375}, OFFICE.desk, {front: 0.15});
      // in-tray with a stack, monitor, mug, plant
      paintBox(q, cc, 48130, {x0: -0.5, x1: -0.2, y0: 0.75, y1: 0.8, z0: -0.15, z1: 0.1}, OFFICE.tray, {}, {ink: true});
      paintBox(q, cc, 48134, {x0: -0.48, x1: -0.22, y0: 0.8, y1: 0.86, z0: -0.13, z1: 0.08}, OFFICE.paper, {top: -0.02});
      paintBox(q, cc, 48140, {x0: 0.1, x1: 0.62, y0: 0.95, y1: 1.27, z0: -0.3, z1: -0.27}, OFFICE.monitor);
      paintBox(q, cc, 48144, {x0: 0.33, x1: 0.39, y0: 0.75, y1: 0.95, z0: -0.31, z1: -0.27}, OFFICE.monitor);
      paintBox(q, cc, 48148, {x0: 0.68, x1: 0.76, y0: 0.75, y1: 0.85, z0: -0.05, z1: 0.03}, OFFICE.mug, {top: 0.3});
      paintBox(q, cc, 48152, {x0: -0.76, x1: -0.62, y0: 0.75, y1: 0.87, z0: -0.3, z1: -0.16}, OFFICE.pot);
      [[-0.69, 1.08], [-0.75, 1.02], [-0.63, 1.03]].forEach(([x, y], i) => { const qq = wp(cc, [[x - 0.05, y - 0.06, -0.23], [x + 0.05, y - 0.06, -0.23], [x, y + 0.08, -0.23]]); if (qq.length >= 3) hardFill(q, 48160 + i, OFFICE.plant, qq); });
    }},
    ...(o.extra ?? []),
  ];
  paintSorted(p, c, items);
};

/** A stack of blank papers (the worker's load) as a box at `at` (bottom centre), w x h x d m. */
export const paperStack = (p: Painter, c: YCam, seed: number, at: V3, w = 0.3, h = 0.22, d = 0.22) => {
  paintBox(p, c, seed, {x0: at[0] - w / 2, x1: at[0] + w / 2, y0: at[1], y1: at[1] + h, z0: at[2] - d / 2, z1: at[2] + d / 2}, OFFICE.paper, {front: 0.06, right: 0.12, left: 0.1}, {ink: true});
  for (let k = 1; k < 7; k++) wInk(p, c, seed + 10 + k, [[at[0] - w / 2, at[1] + k * (h / 7), at[2] + d / 2 + 0.001], [at[0] + w / 2, at[1] + k * (h / 7), at[2] + d / 2 + 0.001]], {color: '#c9c6bd', weight: 0.6, closed: false});
};
/** A fat plain envelope lying on the desk (no writing). */
export const envelope = (p: Painter, c: YCam, seed: number, at: V3) => {
  paintBox(p, c, seed, {x0: at[0] - 0.12, x1: at[0] + 0.12, y0: at[1], y1: at[1] + 0.035, z0: at[2] - 0.08, z1: at[2] + 0.08}, '#d9b979', {top: -0.05}, {ink: true});
  wInk(p, c, seed + 9, [[at[0] - 0.12, at[1] + 0.036, at[2] - 0.08], [at[0], at[1] + 0.036, at[2]], [at[0] + 0.12, at[1] + 0.036, at[2] - 0.08]], {color: '#a8884a', weight: 0.8, closed: false});
};
