// EDU-EP56-LONG C01-S02-SH03 [706, 912), SET05-B slice 0-60 m, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH03.md).
// Boss G02 (30 Nov 2026). The phone icon just under the surface with the dashed 6 m line under it (F025); the line lights at f161; from
// f163 the slice pulls out to the full section (SET05-A) by f190, so the 6 m line is a hair at the top from about f178, then holds. L007.
// The pull is a true zoom (`mixView`, geometric span). The line stops at x 1560, clear of the gauge box (x 1610-1872, y 48-360).
import {paintHalo} from '../cast56';
import {paintPhoneIcon} from '../props-top';
import {mixView, paintDashed, paintSection, SEC_A, secPoint, sliceView} from '../set-section';
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';

const SLICE = sliceView(0, 0.06), LINE_KM = 0.006, PHONE_KM = 0.0028, X0 = 120, X1 = 1560, PHONE_X = 700;

export const shot = (local: number): Pic56 => {
  const pull = seg(local, 163, 190, easeIO), drift = seg(local, 0, 161, (x) => x);
  // a slow settle in the slice (60 m -> 56 m window) before the pull, so the plate is never frozen
  const slice = sliceView(0, mix(SLICE.to, 0.056, drift)), view = mixView(slice, SEC_A, pull);
  const lit = seg(local, 150, 161), flash = bump(local, 161, 8);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, {view});
    const yL = secPoint(LINE_KM, {view})[1], yP = secPoint(PHONE_KM, {view}, PHONE_X);
    // the 6 m line: drawn on f0-24, pale yellow, then lit (brighter, thicker) at f161 with a short flash
    const col = lit > 0.5 ? '#ffe23a' : '#f4e7a0';
    if (flash > 0) paintHalo(p, 58600, [PHONE_X + 260, yL], 160 * flash + 40, '#fff6b0', 120 * flash, 4, 0.25);
    paintDashed(p, [[X0, yL], [X1, yL]], seg(local, 0, 24), {color: col, weight: mix(4, 7, lit) * mix(1, 0.6, pull), dash: mix(18, 10, pull)});
    // the phone icon in its magic case, bobbing a little, shrinking with the pull so it stays a marker and not a block
    const h = mix(96, 22, pull), bob = Math.sin((local / 30) * 2.2) * 4 * (1 - pull);
    paintPhoneIcon(p, [yP[0], Math.max(yP[1] + bob, secPoint(0, {view})[1] + h * 0.55 + 4)], h, -0.12, 'on');
    return {lineY: Math.round(yL), phone: [Math.round(yP[0]), Math.round(yP[1])], spanKm: Math.round((view.to - view.from) * 1000) / 1000, phoneH: Math.round(h)};
  }};
};
