// EDU-EP56-LONG C06-S01-SH06 [14554, 14754), SET05-B (slice 6–11 km), easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH06.md).
// Boss G12 (30 Nov 2026). L105: inside the trench V, fish icons (A2 `paintFishIcon`) swim slowly from 6 km down to about 8.1 km; f4 a
// dashed line draws across the V at 8.2 km (the deepest fish ever seen, 8,178 m; cue -a tick) and the icons stop above it; below the line
// stays empty to the trench floor. Push 1.00 -> 1.04, inOutSine. Icons keep inside the walls and clear of the gauge box. No painted text.
import type {Pt} from '../../kit/painter';
import {paintFishIcon} from '../props-top';
import {paintDashed, paintSection, secPoint, sliceView, type SecOpts} from '../set-section';
import {easeIO, hashU, mix, seg, type Pic56} from '../shots56';

const N = 200, LINE_KM = 8.2;
/** Trench wall x (px, unpushed) at depth km, from `paintSection`'s floor profile: (660, 5.6 km) -> (880, 8.8 km) and (1700, 5.6) -> (1480, 8.8). */
const wall = (km: number): [number, number] => { const u = (km - 5.6) / 3.2; return [660 + 220 * u, 1700 - 220 * u]; };
/** 18 icons: depth 6.15-8.05 km, x inside the walls (and left of x 1560, away from the gauge box), heading left or right. */
const FISH = Array.from({length: 18}, (_, i) => {
  const km = 6.15 + (1.97 * (i + 0.5 + 0.35 * hashU(i, 3))) / 18, [a, b] = wall(km);
  const x0 = mix(a + 70, Math.min(b - 70, 1560), 0.5 + 0.5 * hashU(i, 7));
  return {km, x0, dir: (hashU(i, 11) > 0 ? 1 : -1) as 1 | -1, sp: 6 + 5 * (0.5 + 0.5 * hashU(i, 13)), w: 40 + 10 * hashU(i, 17)};
});

export const shot = (local: number): Pic56 => {
  const t = local / 30, o: SecOpts = {view: sliceView(6, 11), push: mix(1, 1.04, easeIO(local / (N - 1)))};
  return {paper: '#142540', paint: (p) => {
    paintSection(p, o);
    const [a, b] = wall(LINE_KM), yl = secPoint(LINE_KM, o, a)[1];
    paintDashed(p, [secPoint(LINE_KM, o, a + 10), secPoint(LINE_KM, o, b - 10)], seg(local, 4, 22), {color: '#ffe23a', weight: 5, dash: 22});
    // icons: a slow swim back and forth inside the walls (they turn at the walls); none below the line
    const drawn: Pt[] = FISH.map((f, i) => {
      const [wa, wb] = wall(f.km), lo = wa + 50, hi = Math.min(wb - 50, 1560), span = hi - lo;
      const s = ((f.x0 - lo) + f.dir * f.sp * t) % (2 * span), m = (s + 2 * span) % (2 * span);
      const x = m < span ? lo + m : hi - (m - span), dir = ((m < span ? 1 : -1) * f.dir) as 1 | -1;
      const at = secPoint(f.km + 0.03 * Math.sin(t * 0.8 + i), o, f.dir > 0 ? x : lo + hi - x);
      paintFishIcon(p, at, f.w * (o.push ?? 1), '#f2e8c8', dir, 59640 + i * 3);
      return at;
    });
    return {lineY: Math.round(yl), lowestIcon: Math.round(Math.max(...drawn.map((q) => q[1]))), push: Math.round((o.push ?? 1) * 1000) / 1000};
  }};
};
