// EDU-EP56-LONG C01-S01-SH02 [39, 114), SET05-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH02.md). Boss G01,
// 30 Nov 2026. The section; a tiny phone drops from the surface down the trench to the deepest point (f41), a ring pulses there. The full
// section is drawn as `sliceView(0, 13.5)` (A2 / G01 carry-over: SET05-A puts the deepest point at y 974, inside the caption band; this
// window puts it at about y 850), and the board's push 1.00 -> 1.05 pivots on the deepest point so it stays clear of the band. The gauge
// panel at f67 is the Editor's `Hud56`, not drawn here.
import {clamp01, easeIn, easeIO, mix, seg, type Pic56} from '../shots56';
import {paintHalo} from '../cast56';
import {paintPhoneIcon} from '../props-top';
import {DEEP_KM, paintDashed, paintSecPing, paintSection, secPoint, sliceView, type SecOpts} from '../set-section';

const VIEW = sliceView(0, 13.5);
const DROP_END = 41;

export const shot = (local: number): Pic56 => ({paper: '#cfe6ee', paint: (p) => {
  const bottom = secPoint(DEEP_KM, {view: VIEW});
  const o: SecOpts = {view: VIEW, push: mix(1, 1.05, seg(local, 0, 74, easeIO)), pivot: bottom};
  paintSection(p, o);
  // the drop: from just under the surface, speeding up, to the deepest point at f41 (the phone sinks; its trail stays drawn)
  const u = seg(local, 0, DROP_END, (t) => 0.15 * clamp01(t) + 0.85 * easeIn(t));
  const km = mix(0.08, DEEP_KM, u), at0 = secPoint(km, o), at: [number, number] = [at0[0], at0[1] - 16 * u], top = secPoint(0.08, o), deep = secPoint(DEEP_KM, o);
  paintDashed(p, [top, at0], 1, {color: '#f4ffff', weight: 3, dash: 10});
  if (local >= DROP_END) paintSecPing(p, deep, seg(local, DROP_END, DROP_END + 22, (t) => t), 70);
  paintHalo(p, 58700, at, 34, '#e8f6ff', 130, 4);
  paintPhoneIcon(p, at, 32, (local / 74) * 1.2, local >= DROP_END ? 'on' : 'selfie');
  return {phone: at, deep};
}});
