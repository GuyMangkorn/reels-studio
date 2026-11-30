import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, mixYCam} from '../../kit/ycam';
import {BANK, lens} from '../cast55';
import {KNOCK_KNEES} from '../pee-dance';
import {HALL_PAL, backArms, bankT, dryPainter, paintHall, smooth} from '../set-hall';

// EDU-EP55-SHORT B05-SH02 (Boss batch H, W5.2; fix 1 F06): "แต่ถามคนไข้กลุ่มหนึ่ง ...", [1268, 1443), 175 f. Over Bank's shoulder down the hall:
// the bathroom door at the end, its frosted GLASS lit cool white. The lens stands just inside the front door (no porch facade in frame);
// Bank (back view, knees together from behind, `knock.back`) stands left of centre deeper in the hall so the whole panel is clear of his
// hair. His arms lower from a narrow V to hang at his thighs over local 3..120 (`backArms`); the lens creeps in, linear local 0..174.
// Direct-seekable; `shot(local)` -> `{paper, label, paint}`.

export const FRAMES = 175;
export const BANK_HALL: V3 = [-0.42, 0, -1.57];
export const CAM_OTS_0 = lens(0.05, 1.55, -0.01, -3, -3, 1000, 800);
export const CAM_OTS_1 = lens(0.05, 1.55, -0.09, -3, -3, 1000, 800);
export const camAt = (local: number) => mixYCam(CAM_OTS_0, CAM_OTS_1, local / 174);

export const shot = (local: number) => ({
  paper: HALL_PAL.wall,
  label: true,
  paint: (p: Painter) => {
    const c = camAt(local), at = BANK_HALL, u = smooth((local - 3) / 117);
    const opts: FigureAtOpts = {at, view: 'back', face: 'worried', t: bankT(local), seed: 60500, shadow: {color: '#5a4a32', op: 60},
      fig: {knock: {...KNOCK_KNEES, back: true}, rise: -0.01 * u}};
    const a0 = paintFigureAt(dryPainter(), c, BANK, opts);
    const arms = a0 ? backArms(a0, camUnit(c, at), u) : {};
    return paintHall(p, {cam: c, state: {glass: 1}, bank: (q) => paintFigureAt(q, c, BANK, {...opts, fig: {...opts.fig, ...arms}})});
  },
});
