// EDU-EP56-LONG C02-S01-SH01 [2343, 2390), SET05-B slice 0-300 m, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S01-SH01.md).
// Boss G04 (30 Nov 2026). Chapter head: SET05-A pushes into the 0-300 m slice over f0-18 (a true zoom, `mixView`), then Jo's dot leaves
// the surface under the boat and passes into the sunlit band at f20 (a pale warm band 0-200 m that the dot lights up on entering), and sits
// at 10 m by f35, where the chapter ping rings once. The gauge `10 ม.` is the Hud56 overlay's. No painted text. Planned silence.
import {washAt} from '../../kit/draw';
import {mixView, paintSecDot, paintSecPing, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(0, 0.3), X = 1180;

export const shot = (local: number): Pic56 => {
  const view = mixView(SEC_A, SLICE, seg(local, 0, 18, easeIO));
  // depth in km: on the surface (under the boat) until f8, then down to 10 m at f35
  const km = mix(-0.0015, 0.01, seg(local, 8, 35, easeOut)), inBand = seg(local, 17, 24);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, {view});
    // the sunlit band: 0-200 m (sun shafts end at 0.2 km), a soft warm lift over the slice
    const y0 = secPoint(0, {view})[1], y1 = secPoint(0.2, {view})[1];
    washAt(p, 58650, '#fff6d0', 26 + 18 * inBand, [[-20, y0 + 3], [1940, y0 + 3], [1940, y1], [-20, y1]], 0.1, 0.25);
    const at = secPoint(km, {view}, X);
    paintSecDot(p, at, {r: mix(8, 13, seg(local, 0, 18))});
    paintSecPing(p, at, seg(local, 35, 47), 70);
    return {dot: at.map(Math.round), km: Math.round(km * 10000) / 10, span: Math.round((view.to - view.from) * 1000)};
  }};
};
