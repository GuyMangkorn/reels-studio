// EDU-EP56-LONG C06-S01-SH01 [13892, 13939), SET05-B (slice 5–11 km), easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH01.md).
// Boss G12 (30 Nov 2026). Chapter head (C06), as G07's C04-S01-SH01: SET05-A pushes into the 5–11 km slice over f0-18 (true zoom,
// `mixView`); Jo's lit dot (lamp on since L056) sinks from 5.8 km past the plain into the trench V and crosses the 6,000 m line at f18
// (a faint pale rule across the V), settling just under it by f30; f35 the chapter sonar ping, the widest of the video (cue -a).
// The gauge `6,000 ม.` is the Hud56 overlay's. No painted text. Planned silence.
import {washAt} from '../../kit/draw';
import {mixView, paintSecDot, paintSecPing, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {clamp01, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(5, 11);

export const shot = (local: number): Pic56 => {
  const view = mixView(SEC_A, SLICE, seg(local, 0, 18, easeIO));
  const km = local <= 18 ? mix(5.8, 6.0, seg(local, 0, 18, (t) => t)) : mix(6.0, 6.03, seg(local, 18, 30, easeOut));
  return {paper: '#142540', paint: (p) => {
    paintSection(p, {view});
    // the 6 km line, between the trench walls only (the V's walls at 6 km: about x 710 and 1650 in the slice)
    const y6 = secPoint(6.0, {view})[1], a = 40 * seg(local, 6, 18);
    washAt(p, 58670, '#cfe8ff', a, [[700, y6 - 2], [1600, y6 - 2], [1600, y6 + 2], [700, y6 + 2]], 0.02, 0.05);
    const at = secPoint(km, {view});
    paintSecDot(p, at, {lamp: true, r: mix(8, 14, seg(local, 0, 18))});
    paintSecPing(p, at, seg(local, 35, 46, clamp01), 160, '#cfe8ff');
    return {dot: at.map(Math.round), km: Math.round(km * 1000) / 1000, line6km: Math.round(y6), span: Math.round((view.to - view.from) * 1000)};
  }};
};
