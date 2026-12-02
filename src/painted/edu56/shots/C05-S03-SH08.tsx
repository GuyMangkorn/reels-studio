// EDU-EP56-LONG C05-S03-SH08 [13624, 13808), SET03-B, Z5, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH08.md).
// Boss G11 (30 Nov 2026). L099 (X07): the bone close, the hero worm's gelatinous tube shows (A6 `tube`), the tube inset (`paintTubeInset`)
// pops f20-35 with its pointer to the tube, and the tiny males slide in f90-106 so they read at f105 (cue -a, the toy-spring boing). The
// cut-away is closed here (the subject is the tube). Truck x 0.00 -> 0.08 at the B setup's own 0.45 m (A6 bench
// distance; the sheet gives no push). Inset at (1280, 400) r 300 (A6 bench r 250: the males were about 6 px wide at 640 px): clear of the gauge box (x 1610+).
import type {Pt} from '../../kit/painter';
import {paintBoneWorms, paintTubeInset} from '../creatures-c0506';
import {paintBoneClose} from '../set-slope';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {boneCam} from './C05-S03-SH05';
import {r2, Z5} from './C05-S03-SH03';

const N = 184;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = boneCam(0.45, mix(0, 0.08, easeIO(local / (N - 1))));
  const open = seg(local, 20, 35, easeIO), males = seg(local, 90, 106, easeIO);
  return {paper: Z5.bottom, paint: (p) => {
    paintBoneClose(p, c);
    const w = paintBoneWorms(p, c, {t, tube: 1});
    const from: Pt | undefined = w.hero ? [(w.hero.tube[0][0] + w.hero.tube[1][0]) / 2, (w.hero.tube[0][1] + w.hero.tube[1][1]) / 2] : undefined;
    const ins = paintTubeInset(p, [1280, 400], 300, {from, open, males, t});
    return {camX: r2(c.x), males: r2(males), tube: w.hero?.tube.map((q) => q.map(Math.round)), inset: ins ? 1 : 0};
  }};
};
