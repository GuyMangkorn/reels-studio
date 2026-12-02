// EDU-EP56-LONG C05-S01-SH07 [11325, 11554), SET05-B (slice 0–6 km), easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH07.md).
// Boss G10 (30 Nov 2026). L084: one flake's dotted path from the surface. A pale flake marker sits at the surface at f0; from f25 its dashed
// path draws down in a slow sway (A2 `paintDashed`, pale) to 4 km by f200 while the sun and moon cycle in the sky strip (A2 `paintSunMoon`,
// one day per 30 frames from f4: day half the sun crosses, night half the moon, the sky darkens with `night`; the first four days match the
// cue -a ticks f4-124). Below 1 km stays near-black (C04-S01-SH01 end state). f200-215 Jo's lit dot pops in at the surface beside the flake's
// start, with a small ping: he set off long after the flake. Push 1.00 -> 1.04 (pivot default). No painted text; the gauge is Hud56's.
import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {circlePts, paintHalo} from '../cast56';
import {paintDashed, paintSecDot, paintSecPing, paintSection, secPoint, sliceView} from '../set-section';
import {paintSunMoon} from '../props-top';
import {clamp01, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const N = 229, VIEW = sliceView(0, 6), FX = 860, JX = 1000, END_KM = 4.0, DAY = 30;

/** The flake's path in picture px (sways ±40 px as it sinks). */
const path = (o: {view: typeof VIEW; push: number}, upTo: number): Pt[] => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const km = (END_KM * i) / 40; if (km > upTo + 1e-6) break; pts.push(secPoint(km, o, FX + 40 * Math.sin(km * 2.4))); }
  return pts;
};

export const shot = (local: number): Pic56 => {
  const push = mix(1.0, 1.04, easeIO(local / (N - 1))), o = {view: VIEW, push};
  const day = Math.max(0, (local - 4) / DAY), ph = day % 1, cycling = local >= 4 && local < 200;
  const night = cycling ? seg(ph, 0.42, 0.58, clamp01) * (1 - seg(ph, 0.92, 1, clamp01)) : 0;
  const u = seg(local, 25, 200, clamp01), km = END_KM * u;
  const jo = seg(local, 200, 215, easeOut);
  return {paper: '#172c4c', paint: (p) => {
    paintSection(p, {...o, night});
    const y1 = secPoint(1.0, o)[1];
    for (let i = 0; i < 4; i++) washAt(p, 58660 + i, '#05070c', 40 + 30 * i, [[-20, y1 + i * 14], [1940, y1 + i * 14], [1940, 1100], [-20, 1100]], 0.08, 0.2);
    // sun by day, moon by night: crosses the sky strip left to right each half day (x 180 -> 1440: clear of the gauge box)
    if (cycling) {
      const half = ph < 0.5 ? ph / 0.5 : (ph - 0.5) / 0.5, x = mix(180, 1440, half), y = 110 - 60 * Math.sin(Math.PI * half);
      paintSunMoon(p, [x, y], 26, ph >= 0.5);
    }
    // the flake's path and the flake itself (pale, a ragged dot)
    const pts = path(o, km);
    if (pts.length > 1) paintDashed(p, pts, 1, {color: '#e8e2d0', weight: 3, dash: 10});
    const at = secPoint(km, o, FX + 40 * Math.sin(km * 2.4));
    paintHalo(p, 58800, at, 24, '#efe8d6', 90, 3);
    hardFill(p, 58806, '#f4efe2', circlePts(at[0], at[1], 9, 7.5, 9));
    inkLine(p, 58807, circlePts(at[0], at[1], 9, 7.5, 9), {weight: 1.2, color: '#8a8270', curve: 0.3, still: true});
    // Jo's dot sets off at the surface, long after the flake
    let dot: Pt | null = null;
    if (jo > 0) {
      dot = secPoint(0.1, o, JX);
      paintSecDot(p, dot, {lamp: true, r: 13 * jo});
      paintSecPing(p, dot, seg(local, 203, 226, clamp01), 70, '#ffe23a');
    }
    return {flake: at.map(Math.round), km: Math.round(km * 100) / 100, day: Math.round(day * 100) / 100, night: Math.round(night * 100) / 100, jo: dot?.map(Math.round) ?? null, line1km: Math.round(y1)};
  }};
};
