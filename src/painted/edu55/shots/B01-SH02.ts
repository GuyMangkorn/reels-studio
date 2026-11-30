import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter} from '../../kit/painter';
import {add3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK, paintBag} from '../cast55';
import {BOUNCE_HEEL, peeBounce} from '../pee-dance';
import {BANK_DOOR, CAM_STREET_0, CAM_STREET_1, KEYHOLE, PORCH_PAL_GLINT, paintPorchSet} from '../set-porch';
import {bump, camLine, headT, type Pic55} from '../shots55';

// EDU-EP55-SHORT B01-SH02 (Boss W5.2 P1, 30 Nov 2026; EDU-EP55-BOARD-R3): "พอใกล้ถึงบ้าน ยิ่งจะราด", [36, 106), 70 f, label off. CAM-STREET
// establishing push (ease in-out local 0..69). Bank at BANK-DOOR from behind (`back`, squared to the lens): the knock-knees bounce seen from
// behind (dependency D1b, kit `Knock.back`: knees together, feet apart, heels lifting in turn every 8 f), the double stamp on "ราด" (local 49
// and 53), RIGHT fist with the keys jabbing at the keyhole every 12 f, the bag in the LEFT hand (screen left from behind) swinging +-10 deg.
export const FRAMES = 70;
const G0 = 36, S = 55100;
const BOUNCE = peeBounce({hz: 3.75});
export const camAt = (local: number): YCam => camLine(CAM_STREET_0, CAM_STREET_1, local, 0, FRAMES - 1);

export const shot = (local: number): Pic55 => {
  const c = camAt(local);
  const b = BOUNCE((local + 4) / 30, {} as never).body!;
  let kn = {...b.knock!, back: true};
  // double stamp on "ราด": both heels snap down at 49 and 53 after a quick lift of each (R then L), the hips dip on each stamp
  const st = Math.max(bump(local, 47.5, 2.5), bump(local, 51.5, 2.5));
  if (local >= 44 && local < 57) {
    const h = BOUNCE_HEEL * 1.4;
    kn = {...kn, heel: {r: h * bump(local, 47.5, 2.5), l: h * bump(local, 51.5, 2.5)}, dip: 0.025 * (bump(local, 49.5, 1.5) + bump(local, 53.5, 1.5)) + 0.01 * st};
  }
  // RIGHT fist at the keyhole, a jab toward the plate every 12 f (3 f in, 4 f out)
  const ph = local % 12, jab = ph < 3 ? ph / 3 : ph < 7 ? 1 - (ph - 3) / 4 : 0;
  const hand: V3 = add3(KEYHOLE, [0.02, -0.01, 0.07 - 0.04 * jab]);
  const to = camPoint(c, hand, 0.05);
  const swing = (10 * Math.PI / 180) * Math.sin(Math.PI * 3.75 * (local + 4) / 30);
  return {
    paper: PORCH_PAL_GLINT.sky, label: false,
    log: {hand: to},
    paint: (p: Painter) => {
      paintPorchSet(p, {cam: c, pal: PORCH_PAL_GLINT});
      const a = paintFigureAt(p, c, BANK, {at: BANK_DOOR, view: 'back', pose: 'P01', face: 'scared', t: headT(G0 + local), seed: S + 500, pitchCue: false, shadow: {op: 70},
        fig: {...b, knock: kn, ...(to ? {rArm: {to, exact: true, fist: mittenThumbSide('right', 'back')}} : {})},
        held: (q, an, uu) => paintBag(q, an.lHand, uu, S + 800, swing)});
      return {bank: a};
    },
  };
};
