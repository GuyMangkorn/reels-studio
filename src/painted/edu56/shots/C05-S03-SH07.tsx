// EDU-EP56-LONG C05-S03-SH07 [13429, 13624), SET03-B, Z5, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH07.md).
// Boss G11 (30 Nov 2026). L098 (X06): the bone close with the cut-away open (as SH05 ends) and A6's root inset (`paintRootInset`, the read at
// 640 px where the in-world bulbs are 10-20 px) over the right of the frame, its pointer to the bone top under the frame-centre worm; the bacteria dots come in
// f56-76 and pulse with `t` (cue -a, the fizz, f76). Push 0.38 -> 0.35 m, pulled back and lifted (F27, `liftCam`) so the window ends above y 850. Inset at (1300, 390) r 280: clear of the gauge box (x 1610+).
import {paintBoneWorms, paintRootCutaway, paintRootInset} from '../creatures-c0506';
import {camPoint} from '../../kit/ycam';
import {boneTop, paintBoneClose} from '../set-slope';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {boneCam, liftCam, WORM_SPAN} from './C05-S03-SH05';
import {r2, Z5} from './C05-S03-SH03';

const N = 195;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = liftCam(boneCam(mix(0.38, 0.35, easeIO(local / (N - 1)))), 0.74, 62), bac = seg(local, 56, 76, easeIO), open = seg(local, 0, 15, easeIO);
  return {paper: Z5.bottom, paint: (p) => {
    paintBoneClose(p, c);
    const cut = paintRootCutaway(p, c, {open: 1, bacteria: bac, t, span: WORM_SPAN});
    const w = paintBoneWorms(p, c, {t, span: WORM_SPAN});
    // pointer to the bone top under the frame-centre worm (u 0.47; `paintBoneWorms` returns `hero` only with `tube`)
    const from = camPoint(c, boneTop(0.47)) ?? undefined, ins = paintRootInset(p, [1300, 390], 280, {from, open, bacteria: bac, t});
    return {cut: [Math.round(Math.min(...cut.window.map((q) => q[1]))), Math.round(Math.max(...cut.window.map((q) => q[1])))], camZ: r2(c.z), bacteria: r2(bac), inset: ins ? 1 : 0, from: from?.map(Math.round), worms: w.crowns.length};
  }};
};
