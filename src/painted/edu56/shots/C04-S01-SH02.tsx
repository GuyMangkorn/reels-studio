// EDU-EP56-LONG C04-S01-SH02 [6969, 7145), SET02-B, Z4 no lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S01-SH02.md).
// Boss G07 (30 Nov 2026). The deliberate dark beat (UT03 exception: the dark is the information). Water below the Z4 key, almost black;
// the bubble is not painted as glass at all: its outline reads only where a few far living lights sit on the rim (each lights a short
// arc of the rim near it). Five glows at f0 fade out one by one to two by f144 (cue -a), the two stay to the end. Jo inside is not
// visible (no figure painted: nothing lights him). Push z 9.0 -> 8.6 over the shot. L054.
import {inkLine, washAt} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {bubbleDisc, SET02} from '../bubble';
import {circlePts, paintRamp} from '../cast56';
import {paintGlow, paintParticles, ZONES} from '../column';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 176;
/** Rim glows: picture angle on the rim (deg, 0 = screen right, 90 = down), radius px, colour, and the frame it is gone by (Infinity = stays). */
const GLOWS: {a: number; r: number; col: string; out: number}[] = [
  {a: 212, r: 5, col: '#6ff3ff', out: Infinity},
  {a: 338, r: 4, col: '#8dff9a', out: 144}, // the last to go: two left at f144
  {a: 25, r: 4.5, col: '#6ff3ff', out: Infinity},
  {a: 118, r: 3.5, col: '#6ff3ff', out: 96},
  {a: 268, r: 4, col: '#8dff9a', out: 124},
];

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z4, c = {...SET02.B, z: mix(9.0, 8.6, easeIO(local / (N - 1)))};
  return {paper: '#030409', paint: (p) => {
    // almost black: the Z4 ramp pulled down to near-black (a faint lift at the top only)
    paintRamp(p, 56500, '#080c16', '#020306', '#04060b');
    paintParticles(p, c, z, {n: 70, t, op: 26, col: '#3a4660'});
    const d = bubbleDisc(c), out: Record<string, unknown> = {bubble: {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r)}};
    let shown = 0;
    GLOWS.forEach((g, i) => {
      // each glow drifts a little along the rim (they are animals outside the glass) and fades over 16 frames before its `out`
      const k = g.out === Infinity ? 1 : 1 - seg(local, g.out - 16, g.out, easeIO);
      if (k <= 0.01) return;
      shown++;
      const a = ((g.a + 4 * Math.sin(t * 0.5 + i * 1.3)) * Math.PI) / 180, q: Pt = [d.x + Math.cos(a) * d.r * 1.03, d.y + Math.sin(a) * d.r * 1.03];
      // the rim arc it lights: a short band of the glass edge (outer and inner arc), strongest at the glow, fading with it
      for (let j = 0; j < 3; j++) {
        const span = 0.34 - j * 0.1, th = 2.5 + 1.5 * j;
        const arcAt = (rr: number): Pt[] => Array.from({length: 11}, (_, m) => { const b = a - span + (2 * span * m) / 10; return [d.x + Math.cos(b) * rr, d.y + Math.sin(b) * rr]; });
        washAt(p, 58010 + i * 10 + j, g.col, (40 + 45 * j) * k, [...arcAt(d.r + th / 2), ...arcAt(d.r - th / 2).reverse()], 0.03, 0.05);
      }
      paintGlow(p, q, g.r * k, g.col, 58100 + i * 12);
      if (k > 0.5) inkLine(p, 58190 + i, circlePts(q[0], q[1], 1, 1, 6), {weight: 1, color: g.col, curve: 0, still: true});
    });
    out.glows = shown;
    return out;
  }};
};
