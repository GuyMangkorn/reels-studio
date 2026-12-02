// EDU-EP56-LONG C04-S01-SH01 [6922, 6969), SET05-B (slice 0.5–2 km), easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S01-SH01.md).
// Boss G07 (30 Nov 2026). Chapter head (C04): SET05-A pushes into the 0.5–2 km slice over f0-18 (a true zoom, `mixView`, as G04's
// C02-S01-SH01), Jo's dot sinks from 0.9 km and crosses the 1,000 m line at f18; from there down the slice is black (the last light ends
// at 1 km: a near-black wash below the line, in over f12-24); the dot sits at 1,000 m, and the chapter ping rings once at f35 (cue -a).
// The gauge `1,000 ม.` is the Hud56 overlay's. No painted text. Planned silence.
import {washAt} from '../../kit/draw';
import {mixView, paintSecDot, paintSecPing, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {clamp01, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(0.5, 2), X = 1180;

export const shot = (local: number): Pic56 => {
  const view = mixView(SEC_A, SLICE, seg(local, 0, 18, easeIO));
  // dot depth (km): 0.9 at f0, crossing 1.0 at f18, settled just under the line (1.01) by f30
  const km = local <= 18 ? mix(0.9, 1.0, seg(local, 0, 18, (t) => t)) : mix(1.0, 1.01, seg(local, 18, 30, easeOut));
  const dark = seg(local, 12, 24);
  return {paper: '#22406a', paint: (p) => {
    paintSection(p, {view});
    // below 1,000 m: no sunlight at all. A near-black wash from the 1 km line down (soft top edge), fading in as the dot crosses.
    const y1 = secPoint(1.0, {view})[1];
    for (let i = 0; i < 4; i++) washAt(p, 58660 + i, '#05070c', (40 + 30 * i) * dark, [[-20, y1 + i * 14], [1940, y1 + i * 14], [1940, 1100], [-20, 1100]], 0.08, 0.2);
    // the 1 km line itself: a faint pale rule the dot passes through
    washAt(p, 58670, '#cfe8ff', 40 * seg(local, 6, 18), [[-20, y1 - 2], [1940, y1 - 2], [1940, y1 + 2], [-20, y1 + 2]], 0.02, 0.05);
    const at = secPoint(km, {view}, X);
    paintSecDot(p, at, {r: mix(8, 13, seg(local, 0, 18))});
    paintSecPing(p, at, seg(local, 35, 46, clamp01), 80, '#cfe8ff');
    return {dot: at.map(Math.round), km: Math.round(km * 1000) / 1000, line1km: Math.round(y1), span: Math.round((view.to - view.from) * 1000)};
  }};
};
