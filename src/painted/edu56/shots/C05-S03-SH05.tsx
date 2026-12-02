// EDU-EP56-LONG C05-S03-SH05 [13061, 13274), SET03-B, Z5, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH05.md).
// Boss G11 (30 Nov 2026). L096: the bone close (A3 `paintBoneClose`) carpeted with red-plumed bone worms (A6 `paintBoneWorms`, plumes sway
// with `t`); the root cut-away (A6 `paintRootCutaway`) opens from its centre f150-166 so it reads open at f165 (cue -a, the crackle of roots).
// Push 0.45 -> 0.38 m (z 0.95 -> 0.88). F27: from f112 the view pulls back and lifts (`liftCam`) before the window opens at f150.
// Also exports `boneCam` (the G11 SET03-B camera with the batch's height) for SH07 and SH08.
import type {YCam} from '../../kit/ycam';
import {paintBoneWorms, paintRootCutaway} from '../creatures-c0506';
import {paintBoneClose, SET03_B} from '../set-slope';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {r2, Z5} from './C05-S03-SH03';

/** SET03-B with the shot's push (`dist` m from the rib, z = 0.5 + dist) and truck (x 1.0 + `dx`), A3's height. A lens 3 cm lower (y 0.37)
 *  lifted the cut-away's lower edge out of the caption band but put the right-hand plumes into the gauge box (v2), so A3's y 0.40 stays: the
 *  window's lower bone edge (y up to 969-980) enters the band; the roots and bulbs stay above it. */
export const boneCam = (dist: number, dx = 0): YCam => ({...SET03_B, z: 0.5 + dist, x: 1.0 + dx});

const N = 213;
/** F27: the view pulled back (`k` times the focal length) and lifted (`up` px) about the picture centre, so a window's lower edge stays above
 *  the caption band (y 850). Shared with SH07. */
export const liftCam = (c: YCam, k: number, up: number): YCam => ({...c, f: c.f * k, hy: c.hy - up});
/** Worm span for the pulled-back view: the right-hand end of the rib would carry plumes into the gauge box. */
export const WORM_SPAN: [number, number] = [0.04, 0.76];

export const shot = (local: number): Pic56 => {
  const t = local / 30, lift = seg(local, 112, 152, easeIO), open = seg(local, 150, 166, easeIO);
  const c = liftCam(boneCam(mix(0.45, 0.38, easeIO(local / (N - 1)))), mix(1, 0.8, lift), mix(0, 52, lift));
  return {paper: Z5.bottom, paint: (p) => {
    paintBoneClose(p, c);
    const cut = paintRootCutaway(p, c, {open, t, span: WORM_SPAN});
    const w = paintBoneWorms(p, c, {t, span: WORM_SPAN});
    return {camZ: r2(c.z), open: r2(open), bulbs: cut.bulbs, worms: w.crowns.length, cut: cut.window.length ? [Math.round(Math.min(...cut.window.map((q) => q[1]))), Math.round(Math.max(...cut.window.map((q) => q[1])))] : null};
  }};
};
