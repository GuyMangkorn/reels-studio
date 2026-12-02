// EDU-EP56-LONG C03-S01-SH01 [4440, 4487), SET05-B slice 0-1,200 m, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S01-SH01.md).
// Boss G05 (30 Nov 2026). Chapter head: SET05-A pushes into the 0-1.2 km slice over f0-18 (a true zoom, `mixView`, the same window as
// C03-S03-SH02's `MIGRATION56.view`), Jo's dot sinks from 170 m and crosses the 200 m line at f18; the twilight band (200 m-1 km) is
// marked by a dashed line at 200 m that draws on as the dot nears it and a cool lift under it; the chapter ping rings at f35. The gauge
// `200 ม.` is the Editor's Hud56 overlay (not drawn). No painted text. Planned silence.
import {washAt} from '../../kit/draw';
import {mixView, paintDashed, paintSecDot, paintSecPing, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(0, 1.2), X = 1180;

export const shot = (local: number): Pic56 => {
  const view = mixView(SEC_A, SLICE, seg(local, 0, 18, easeIO));
  // depth in km: 170 m at f0, the 200 m line at f18, 230 m by f40 (eased out so it settles under the line for the ping)
  const km = local <= 18 ? mix(0.17, 0.2, seg(local, 0, 18, (t) => t)) : mix(0.2, 0.23, seg(local, 18, 40, easeOut));
  const line = seg(local, 6, 18), lift = seg(local, 18, 28);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, {view});
    const y0 = secPoint(0.2, {view})[1], y1 = secPoint(1, {view})[1];
    // twilight band 200 m - 1 km: a cool indigo lift that settles in once the dot is across
    washAt(p, 58650, '#3a4f9a', 20 + 30 * lift, [[-20, y0], [1940, y0], [1940, y1], [-20, y1]], 0.1, 0.25);
    // the 200 m line, drawn on from the left as the dot nears it
    paintDashed(p, [[60, y0], [1860, y0]], line, {color: '#bfe6ff', weight: 3, dash: 22}, 58660);
    const at = secPoint(km, {view}, X);
    paintSecDot(p, at, {r: mix(8, 12, seg(local, 0, 18))});
    paintSecPing(p, at, seg(local, 35, 47), 70, '#9fe8ff');
    return {dot: at.map(Math.round), km: Math.round(km * 10000) / 10, line200: Math.round(y0), span: Math.round((view.to - view.from) * 1000)};
  }};
};
