import {clipPainter} from '../kit/clip-circle';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import {unproject, ycam} from './looks';
import {easeOut, mix, smooth, span} from './plate';
import {paintBundle} from './props';
import {paintRat} from './rat';

const bubbleCam = ycam(0, 0, 1, 0, 490, 0);

const mittens = (p: Painter, seed: number, x: number, y: number, opening: number) => {
  for (const d of [-1, 1]) {
    const side = x + d * opening;
    const cuff: Pt[] = [[side + d * 117, y + 66], [side + d * 105, y + 102], [side + d * 49, y + 38], [side + d * 67, y + 16]];
    const palm: Pt[] = [[side + d * 65, y + 29], [side + d * 58, y + 3], [side + d * 66, y - 20], [side + d * 55, y - 28],
      [side + d * 42, y - 8], [side + d * 19, y - 21], [side + d * 8, y - 13], [side + d * 12, y + 6], [side + d * 34, y + 23], [side + d * 49, y + 38]];
    hardFill(p, seed + d + 1, '#495779', cuff);
    hardFill(p, seed + d + 7, '#bf9068', palm);
    inkLine(p, seed + d + 20, palm, {color: '#705143', weight: 2, curve: 0.32, still: true});
  }
};

export const paintBelief = (p: Painter, f: number, thought: Pt) => {
  const paper = '#ead7ae', rim = '#775946';
  for (let i = 0; i < 3; i++) {
    const u = easeOut(span(f, 4 + i * 2, 9 + i * 2));
    if (!u) continue;
    hardFill(p, 62110 + i, paper, ell(thought[0] + (i + 1) * 30, thought[1] - (i + 1) * 21, (8 + i * 5) * u, (6 + i * 4) * u, 18));
  }
  const scale = easeOut(span(f, 8, 20));
  if (!scale) return;
  const x = 580, y = 465, r = 420 * scale, ry = 285 * scale;
  const outline = ell(x, y, r, ry, 64);
  hardFill(p, 62100, paper, outline);
  const q = clipPainter(p, x, y, r, ry);
  washAt(q, 62101, '#b7996c', 120, ell(x, y + ry * 0.77, r * 0.75, ry * 0.2, 36), 0.45, 0.15);
  for (const [panel, start] of [36, 67, 81].entries()) {
    const u = easeOut(span(f, start, start + 4));
    if (!u) continue;
    const px = 323 + 253 * panel, py = 557;
    const reveal = panel === 2 ? smooth(span(f, 88, 100)) : 0;
    const at = unproject(bubbleCam, [px + reveal * 72, py - Math.sin(Math.PI * reveal) * 91], 1);
    paintRat(q, bubbleCam, {at, dir: panel === 1 && f >= 76 && f < 83 ? -1 : 1, tail: panel === 0, scale: u,
      state: panel === 0 ? 'look' : panel === 1 ? f < 74 ? 'look' : 'sit-up' : f < 88 ? 'look' : f < 100 ? 'hop' : 'trot',
      ph: f / 9, shadow: false, seed: 62300 + panel * 160, tint: {to: paper, u: 0.16}});
    mittens(q, 62800 + panel * 50, px, py, 15 * reveal);
    if (panel === 1 && f >= 71) {
      const knot = unproject(bubbleCam, [px + 47, py - 38], 1);
      paintBundle(q, bubbleCam, {knot, along: [0.58, -0.27, 0], across: [0, 1, 0], seed: 63000, len: 0.14 * easeOut(span(f, 70, 74)), n: 6});
    }
    if (panel === 2 && f >= 98) for (let i = 0; i < 4; i++) {
      const clock = f - i * 3;
      if (clock < 98) continue;
      const child = unproject(bubbleCam, [mix(px - 52, 903 - 19 * i, span(clock, 98, 118)), py + 58 + 4 * i], 1);
      paintRat(q, bubbleCam, {at: child, dir: 1, state: 'trot', scale: 0.5, ph: clock / 8, tail: false, seed: 63200 + 140 * i, shadow: false});
    }
  }
  inkLine(p, 62103, outline, {color: rim, weight: 4, still: true});
};
