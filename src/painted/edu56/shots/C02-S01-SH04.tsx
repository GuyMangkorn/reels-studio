// EDU-EP56-LONG C02-S01-SH04 [2664, 2861), SET05-B slice 0-40 m, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S01-SH04.md).
// Boss G04 (30 Nov 2026). F011: every 10 m of sea weighs a whole sky. Jo's dot sinks 0 -> 40 m and a "whole sky" block (pale air column,
// cloud on top; A2 `paintSkyBlock`) drops in from above at each 10 m, f28, f55, f92, f167, filling the water over him, so the stack is
// always the water above the dot. The dot squashes a hair on each landing. View: the four-block choice of boss-fix-picture.md O7,
// `sliceView(0, 0.05)` (dot at 40 m, y 844); one block = 10 m = 176 px. The push 1.00 -> 1.04 pivots on the dot's final point so it stays
// above the caption band. L022, L023.
// Fix R2 B2-07 (R2-01b): f0 already reads "weight stacks here": the dot is a 40 px bubble icon at the 10 m tick and four block slots stand
// faint and dashed over the 10 m layers (the first above the icon; four 176 px blocks cannot all fit above 10 m); block i fills its slot at
// its landing frame (f28, f55, f92, f167, unchanged) as the icon passes 10 (i + 1) m.
import {hardFill, inkLine} from '../../kit/draw';
import {circlePts} from '../cast56';
import {paintDashed, paintSecDot, paintSection, secPoint, sliceView} from '../set-section';
import {paintSkyBlock} from '../props-top';
import {bump, clamp01, easeIn, easeIO, mix, type Pic56} from '../shots56';

const N = 197, VIEW = sliceView(0, 0.05), X = 1180, W = 150;
/** landing frames: block i lands when the dot reaches 10 (i + 1) m */
const LAND = [28, 55, 92, 167], FALL = 12;
/** dot depth in metres: 0 at f0, 10 m per landing, eased between landings */
const depthM = (f: number) => {
  const keys: [number, number][] = [[0, 10], ...LAND.map((l, i): [number, number] => [l, 10 * (i + 1)])];
  if (f >= keys[keys.length - 1][0]) return 40;
  const i = keys.findIndex(([k]) => k > f), [f0, d0] = keys[i - 1], [f1, d1] = keys[i];
  return mix(d0, d1, easeIO((f - f0) / (f1 - f0)));
};

export const shot = (local: number): Pic56 => {
  const push = mix(1, 1.04, easeIO(local / (N - 1))), o = {view: VIEW, push, pivot: [X, 844] as [number, number]};
  const d = depthM(local), squash = Math.max(...LAND.map((l) => bump(local, l + 2, 5))) * 0.6;
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, o);
    const dot = secPoint(d / 1000, o, X), h = secPoint(0.01, o)[1] - secPoint(0, o)[1], w = W * push;
    let landed = 0;
    LAND.forEach((l, i) => {
      // block i's slot: the 10 m layer it stands for
      const slotFoot = secPoint((10 * (i + 1)) / 1000, o, X)[1] - 4, bh = h * 0.95;
      if (local < l) {
        const x0 = X - w / 2, x1 = X + w / 2, y0 = slotFoot - bh;
        paintDashed(p, [[x0, y0], [x1, y0], [x1, slotFoot], [x0, slotFoot], [x0, y0]], 1, {color: '#3f6c88', weight: 4, dash: 14}, 59460 + i * 100);
      }
      if (local < l - FALL) return;
      const fall = clamp01((local - (l - FALL)) / FALL), foot = local >= l ? slotFoot : mix(-h * 0.2 - 40, slotFoot, easeIn(fall));
      paintSkyBlock(p, [X, foot], w, bh, local >= l ? bump(local, l + 2, 6) : 0, 59500 + i * 10);
      if (local >= l) landed++;
    });
    // the 40 px bubble icon: glass ring, red-ringed dot inside
    hardFill(p, 59990, '#e8fbff', circlePts(dot[0], dot[1], 20 * (1 + 0.2 * squash), 20 * (1 - 0.2 * squash), 28));
    inkLine(p, 59991, circlePts(dot[0], dot[1], 20 * (1 + 0.2 * squash), 20 * (1 - 0.2 * squash), 28), {weight: 3, color: '#123a52', curve: 0.2, still: true});
    paintSecDot(p, dot, {r: 8, squash});
    return {dot: dot.map(Math.round), depthM: Math.round(d * 10) / 10, blockPx: Math.round(h), landed};
  }};
};
