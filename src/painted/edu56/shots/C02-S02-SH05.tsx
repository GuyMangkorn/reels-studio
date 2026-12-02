// EDU-EP56-LONG C02-S02-SH05 [3506, 3762), SET05-B slice 0-20 m, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C02-S02-SH05.md).
// Boss G04 (30 Nov 2026), fix R2 B2-07 (decision 8): a pair of red lips (A2 `paintLips`, colour by depth `lipsColour`) is in the water from f0,
// never above the sea line (top >= 12 px under it), with one ripple ring on the line above them f0-20; it puckers once at f53 (a squash pop
// and one small bubble), sinks from f74 and reads black by 5 m at f126, then drifts down a little. From f185 a small camera icon rises from below
// to beside the lips; depth ticks 0, 5, 10, 20 m on the left edge; at f251 it snaps them (flash), and droops, sadly. Push 1.00 -> 1.05 about the lips. L029, L030.
import {hardFill, inkLine} from '../../kit/draw';
import {circlePts} from '../cast56';
import {lipsColour, paintCameraIcon, paintLips} from '../props-top';
import {paintSection, secPoint, sliceView} from '../set-section';
import {bump, easeIn, easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const N = 256, VIEW = sliceView(0, 0.02), X = 880, CAM_X = 1180;

export const shot = (local: number): Pic56 => {
  const t = local / 30, push = mix(1, 1.05, easeIO(local / (N - 1)));
  // lips depth (m): just under the surface, to 5 m at f126, then a slow drift to 5.8 m
  const o = {view: VIEW, push, pivot: [X, 380] as [number, number]};
  // start depth: at least 0.5 m, and deep enough that the lips' outlined top stays >= 12 px under the line through the bob and the pucker
  const surf = secPoint(0, o)[1], m0 = Math.max(0.5, 60 / (secPoint(0.001, o)[1] - surf));
  const m = local < 74 ? m0 : local < 126 ? mix(m0, 5, seg(local, 74, 126, easeIO)) : mix(5, 5.8, seg(local, 126, N - 1, (x) => x));
  const ticks = [0, 5, 10, 20].map((d) => ({d, y: secPoint(d / 1000, o)[1]}));
  const labels = ticks.map(({d, y}) => ({x: 348, y, text: d === 20 ? '20 ม.' : String(d), size: 34, color: '#123a52'}));
  return {paper: '#cfe6ee', labels, paint: (p) => {
    paintSection(p, o);
    const lip = secPoint(m / 1000, o, X), kiss = bump(local, 53, 5), bob = local < 74 ? Math.sin(t * 2.4) * 4 : 0;
    const w = 150 * push * (1 + 0.18 * kiss);
    ticks.forEach(({y}, i) => inkLine(p, 59640 + i, [[290, y], [336, y]], {closed: false, weight: 5, color: '#123a52', curve: 0, still: true}));
    const rip = local / 20;
    if (rip < 1) inkLine(p, 59650, circlePts(lip[0], surf, 40 + 120 * rip, 4 + 8 * rip, 36), {weight: 4 * (1 - rip) + 1, color: '#ffffff', curve: 0.2, still: true});
    const age = (local - 55) / 30;
    if (age > 0 && age < 0.8) hardFill(p, 59655, '#eafaff', circlePts(lip[0] + w * 0.55 + 6 * Math.sin(age * 9), Math.max(surf + 12, lip[1] - 20 - 50 * age), 7, 7, 10));
    paintLips(p, [lip[0], lip[1] + bob], w, lipsColour(m));
    // the camera icon: rises from below the frame from f185 to beside the lips by f235, snaps at f251, then tips down a little
    const rise = seg(local, 185, 235, easeOut), droop = seg(local, 251, 255, easeIn);
    const camAt: [number, number] = [CAM_X, mix(1150, lip[1] + 20, rise) + 14 * droop];
    if (local >= 185) paintCameraIcon(p, camAt, 120 * push, bump(local, 251, 4));
    return {surfY: Math.round(surf), lipTop: Math.round(lip[1] + bob - 0.22 * w - 0.035 * w), lips: lip.map(Math.round), depthM: Math.round(m * 100) / 100, col: lipsColour(m), cam: camAt.map(Math.round)};
  }};
};
