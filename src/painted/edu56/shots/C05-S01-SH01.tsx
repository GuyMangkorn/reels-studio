// EDU-EP56-LONG C05-S01-SH01 [10564, 10611), SET05-B (slice 3–6 km), easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH01.md).
// Boss G10 (30 Nov 2026). Chapter head (C05), the C04-S01-SH01 pattern: SET05-A pushes into the 3–6 km slice over f0-18 (a true zoom,
// `mixView`), Jo's dot (lamp on since L056) sinks from 3.9 km and crosses the 4,000 m line at f18, settles just under it; everything below
// 1 km is darkened (0.6 x C04-S01-SH01's near-black wash, so the 3-6 km slice keeps its deep blue and is not a black field, UT03). The chapter ping at f35 is thinner and colder than C04's (cue -a: pale blue ring, wider,
// slower). The gauge `4,000 ม.` is the Hud56 overlay's. No painted text. Planned silence.
import {washAt} from '../../kit/draw';
import {mixView, paintSecDot, paintSecPing, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {clamp01, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(3, 6), X = 1180;

export const shot = (local: number): Pic56 => {
  const view = mixView(SEC_A, SLICE, seg(local, 0, 18, easeIO));
  const km = local <= 18 ? mix(3.9, 4.0, seg(local, 0, 18, (t) => t)) : mix(4.0, 4.01, seg(local, 18, 30, easeOut));
  return {paper: '#172c4c', paint: (p) => {
    paintSection(p, {view});
    // below 1,000 m: no sunlight (as C04-S01-SH01's end state)
    const y1 = secPoint(1.0, {view})[1];
    for (let i = 0; i < 4; i++) washAt(p, 58660 + i, '#05070c', 24 + 18 * i, [[-20, y1 + i * 14], [1940, y1 + i * 14], [1940, 1100], [-20, 1100]], 0.08, 0.2);
    // the 4 km line: a faint pale rule the dot passes through
    const y4 = secPoint(4.0, {view})[1];
    washAt(p, 58670, '#cfe8ff', 40 * seg(local, 6, 18), [[-20, y4 - 2], [1940, y4 - 2], [1940, y4 + 2], [-20, y4 + 2]], 0.02, 0.05);
    const at = secPoint(km, {view}, X);
    paintSecDot(p, at, {r: mix(8, 13, seg(local, 0, 18)), lamp: true});
    paintSecPing(p, at, seg(local, 35, 46, clamp01), 95, '#9cc4e8');
    return {dot: at.map(Math.round), km: Math.round(km * 1000) / 1000, line4km: Math.round(y4), line1km: Math.round(y1), span: Math.round((view.to - view.from) * 1000)};
  }};
};
