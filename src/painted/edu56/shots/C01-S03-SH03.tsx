// EDU-EP56-LONG C01-S03-SH03 [1590, 1715), SET05-A, easy, approved look LF56-07 (EDU-EP56-BOARD-R2; sheet
// scripts/edu-series/ep56/long/shots/C01-S03-SH03.md). Built by Boss G03 (30 Nov 2026).
// Everest drops in from the top (f6), its base lands on the trench floor exactly at f53 (`everest` eased to 1, fix-picture note), a silt
// puff on the floor, then the yellow bracket draws down from the surface to the summit (f78-107; `bracket` 0 -> 1, no painted number).
// Camera: the shot starts on C01-S03-SH02's end view (0-13.5 km) so the cut holds, and eases into LF56-07's SET05-A framing while pushing
// 1.00 -> 1.06 toward the summit (f0-124, in-out): the end frame is LF56-07 pushed 1.06.
import {paintHalo} from '../cast56';
import {DEEP_KM, mixView, paintSection, SEC_A, secPoint, type SecOpts} from '../set-section';
import {easeIn, easeIO, easeOut, seg, type ShotFn56} from '../shots56';
import {END_VIEW_C01S03} from './C01-S03-SH02';

const EVEREST_KM = 677 / 76.5; // set-section.ts: Everest 8.85 km, 677 px tall in SET05-A

export const shot: ShotFn56 = (f) => {
  const m = seg(f, 0, 124, easeIO), view = mixView(END_VIEW_C01S03, SEC_A, m);
  const pivot = secPoint(DEEP_KM - EVEREST_KM, {view}, 1170);
  const o: SecOpts = {view, push: 1 + 0.06 * m, pivot};
  const everest = f < 6 ? 0 : seg(f, 6, 53, easeIn), bracket = seg(f, 78, 107, easeOut), puff = seg(f, 53, 80, easeOut);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, {...o, everest: Math.max(everest, f >= 6 ? 0.001 : 0), bracket});
    const base = secPoint(DEEP_KM, o);
    // C01-S03-SH02's lit bottom carries over the cut and fades before the mountain lands
    const held = 1 - seg(f, 0, 30, easeIO);
    if (held > 0) { paintHalo(p, 58600, base, 100, '#ffe9a0', 170 * held, 5, 0.55); paintHalo(p, 58610, base, 14, '#fffbe6', 220 * held, 3, 0.7); }
    if (f >= 53 && puff < 1) for (let i = 0; i < 3; i++) paintHalo(p, 58620 + i * 10, [base[0] + (i - 1) * 150 * (0.5 + puff), base[1] - 10 - 18 * puff], 70 + 60 * puff, '#8a7a66', 120 * (1 - puff), 4, 0.4);
    return {everest: Math.round(everest * 100) / 100, bracket: Math.round(bracket * 100) / 100, summit: secPoint(DEEP_KM - EVEREST_KM, o, 1170), base};
  }};
};
