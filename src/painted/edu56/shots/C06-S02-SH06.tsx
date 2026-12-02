// EDU-EP56-LONG C06-S02-SH06 [15480, 15712), SET05-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH06.md).
// Boss G12 (30 Nov 2026). L112: the hydrophone on the trench floor as an anchored mooring (brief carry-over: anchor block on the floor,
// line up to the instrument, floats above it; not a cable from the boat). Four sound icons (A2 `paintSoundIcon`) travel down to it, each
// on its cue: f117 whale (from near the surface, left), f148 ship (at the surface, right), f168 quake (rises out of the abyssal plain, then
// travels), f208 typhoon swirl (in the sky strip). Each leaves a pale dashed trail; on arrival the hydrophone pings and the icon parks in an
// arc above it, so all four read at f208+. The `เสียงจำลอง` chip is Hud56's (Editor). Window `sliceView(0, 13.5)` (bottom-subject
// carry-over: deepest point about y 851, above the caption band); push 1.00 -> 1.05 about the hydrophone head, inOutSine. No painted text.
import {hardFill, inkLine} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {circlePts} from '../cast56';
import {paintHydrophone, paintSoundIcon, type SoundIcon} from '../props-top';
import {DEEP_KM, paintDashed, paintSecPing, paintSection, secPoint, sliceView, type SecOpts} from '../set-section';
import {clamp01, easeIn, easeIO, mix, mixP, seg, type Pic56} from '../shots56';

const N = 232, VIEW = sliceView(0, 13.5), TRAVEL = 22, R = 46;
const flat: SecOpts = {view: VIEW};
const FLOOR = secPoint(DEEP_KM, flat), HEAD: Pt = [FLOOR[0], FLOOR[1] - 80], FLOAT: Pt = [FLOOR[0], FLOOR[1] - 270];
/** Cue frame, icon, source (unpushed px; the quake starts under the plain and rises 50 px first) and park point above the hydrophone. */
const ICONS: {f: number; kind: SoundIcon; from: Pt; park: Pt}[] = [
  {f: 117, kind: 'whale', from: [420, secPoint(0.25, flat)[1]], park: [HEAD[0] - 300, HEAD[1] - 170]},
  {f: 148, kind: 'ship', from: [1450, secPoint(0, flat)[1] - 10], park: [HEAD[0] - 120, HEAD[1] - 300]},
  {f: 168, kind: 'quake', from: [380, secPoint(5.4, flat)[1] + 12], park: [HEAD[0] + 120, HEAD[1] - 300]},
  {f: 208, kind: 'typhoon', from: [820, 66], park: [HEAD[0] + 300, HEAD[1] - 170]},
];

export const shot = (local: number): Pic56 => {
  const push = mix(1, 1.05, easeIO(local / (N - 1)));
  const o: SecOpts = {view: VIEW, push, pivot: HEAD};
  const T = ([x, y]: Pt): Pt => [HEAD[0] + (x - HEAD[0]) * push, HEAD[1] + (y - HEAD[1]) * push];
  return {paper: '#142540', paint: (p) => {
    paintSection(p, o);
    // the mooring: anchor block on the floor, line up to the instrument (sensor head down), line on up to three floats
    const fl = T(FLOOR), hd = T(HEAD), ft = T(FLOAT), k = push;
    hardFill(p, 59800, '#3a3430', [[fl[0] - 16 * k, fl[1] + 2], [fl[0] + 16 * k, fl[1] + 2], [fl[0] + 12 * k, fl[1] - 12 * k], [fl[0] - 12 * k, fl[1] - 12 * k]]);
    inkLine(p, 59801, [[hd[0], hd[1]], [fl[0], fl[1] - 12 * k]], {closed: false, weight: 2.5, color: '#e8eef4', curve: 0, still: true});
    paintHydrophone(p, ft, hd, 90 * k);
    for (let i = 0; i < 3; i++) {
      const q: Pt = [ft[0], ft[1] - 14 * k - i * 28 * k];
      hardFill(p, 59810 + i * 2, '#ffb43a', circlePts(q[0], q[1], 14 * k));
      inkLine(p, 59811 + i * 2, circlePts(q[0], q[1], 14 * k), {weight: 2, color: '#3a2408', curve: 0, still: true});
    }
    const pings = ICONS.map((ic) => seg(local, ic.f + TRAVEL, ic.f + TRAVEL + 14, clamp01)).filter((u) => u > 0 && u < 1);
    pings.forEach((u, i) => paintSecPing(p, hd, u, 70, '#ffe23a', 58320 + i * 10));
    const at = ICONS.map((ic, i) => {
      if (local < ic.f) return null;
      const rise = ic.kind === 'quake' ? seg(local, ic.f, ic.f + 6, easeIO) : 1;
      const src: Pt = ic.kind === 'quake' ? [ic.from[0], ic.from[1] - 50 * rise] : ic.from;
      const u = ic.kind === 'quake' ? seg(local, ic.f + 6, ic.f + TRAVEL, easeIn) : seg(local, ic.f, ic.f + TRAVEL, easeIn);
      const q = T(mixP(src, ic.park, u));
      if (u < 1) paintDashed(p, [T(src), q], 1, {color: '#cfe8ff', weight: 3, dash: 12}, 58340 + i * 40);
      paintSoundIcon(p, q, R * (ic.kind === 'quake' ? Math.max(0.3, rise) : 1) * k, ic.kind, 59700 + i * 30);
      return q.map(Math.round);
    });
    return {head: hd.map(Math.round), floor: fl.map(Math.round), icons: at, push: Math.round(push * 1000) / 1000};
  }};
};
