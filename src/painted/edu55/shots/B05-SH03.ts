import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, mixYCam} from '../../kit/ycam';
import {BANK, lens} from '../cast55';
import {HALL_PAL, backArms, bankT, clamp01, dryPainter, easeIn, paintHall} from '../set-hall';

// EDU-EP55-SHORT B05-SH03 (Boss batch H, W5.2; fix 1 F07): "สามเมตร… ทำไมยาวเป็นกิโล!", [1443, 1536), 93 f. Bank waddles down the hall (back view,
// left of centre, z -1.55 -> -2.35, a contact every 7.5 f, arms hanging, rocking over each planted foot) while the lens trucks in and zooms
// out together (f 1000 -> 700) so f / distance, and so his size, is constant; the hall beyond his feet stretches (s 1 -> 8.3, ease-in over
// local 20..92; pivot 0.08 m beyond his root) and the bathroom door shrinks away beside his head. The waddle is the back-view knock
// (`knock.back`) with its own per-foot `lift` and `heel` (the kit `footLift` does not combine with it). Direct-seekable.

export const FRAMES = 93;
export const CAM_DOLLY_0 = lens(0.05, 1.52, -0.05, -3, -3, 1000, 800);
export const CAM_DOLLY_1 = lens(0.04, 1.47, -1.3, -3, -3, 700, 810);
export const camAt = (local: number) => mixYCam(CAM_DOLLY_0, CAM_DOLLY_1, local / 92);
/** Waddle contacts (board): RIGHT lands at 0, then the feet alternate. */
export const CONTACTS = [0, 8, 15, 23, 30, 38, 45, 53, 60, 68, 75, 83];
export const bankAt = (local: number): V3 => [-0.42, 0, -1.55 - 0.8 * clamp01(local / 92)];
/** The swinging foot and its lift 0..1 at `local`: between contact i and i+1 the foot that lands at i+1 is off the floor (odd = LEFT). */
export const swingAt = (local: number): {foot: 'r' | 'l'; u: number} => {
  const i = CONTACTS.findIndex((f, k) => local >= f && local < (CONTACTS[k + 1] ?? -1));
  if (i < 0) return {foot: 'r', u: 0};
  return {foot: (i + 1) % 2 ? 'l' : 'r', u: Math.sin((Math.PI * (local - CONTACTS[i])) / (CONTACTS[i + 1] - CONTACTS[i]))};
};

export const shot = (local: number) => ({
  paper: HALL_PAL.wall,
  label: true,
  paint: (p: Painter) => {
    const c = camAt(local), at = bankAt(local), {foot, u} = swingAt(local);
    const s = 1 + 7.3 * easeIn((local - 20) / 72);
    // back view: the character's RIGHT is screen right; `lean` + = toward screen right, over the planted foot
    const sway = (foot === 'l' ? 1 : -1) * u;
    const opts: FigureAtOpts = {at, view: 'back', face: 'terrified', t: bankT(local), seed: 60500, shadow: {color: '#5a4a32', op: 60},
      fig: {knock: {amount: 1, back: true, lift: {[foot]: 0.035 * u}, heel: {[foot]: 0.04 * u}}, lean: 0.07 * sway, rise: -0.01}};
    const a0 = paintFigureAt(dryPainter(), c, BANK, opts);
    const arms = a0 ? backArms(a0, camUnit(c, at), 1, {r: -0.012 * sway, l: 0.012 * sway}) : {};
    return paintHall(p, {cam: c, state: {glass: 1, stretch: {s, zb: at[2] - 0.08}}, bank: (q) => paintFigureAt(q, c, BANK, {...opts, fig: {...opts.fig, ...arms}})});
  },
});
