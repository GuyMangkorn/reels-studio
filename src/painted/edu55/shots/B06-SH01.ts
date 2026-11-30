import {paintFigureAt} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import {camPoint, mixYCam} from '../../kit/ycam';
import {BANK, lens} from '../cast55';
import {BANK_BATH, HALL_PAL, KNOB, bankT, clamp01, paintHall, smooth} from '../set-hall';

// EDU-EP55-SHORT B06-SH01 (Boss batch H, W5.2; EDU-EP55-BOARD-R2): knob rattle; MUM "แม่อยู่ลูก… แป๊บนึงนะ" (voice only), [1536, 1616), 80 f.
// Side view through the cut-away left wall: Bank at BANK-BATH (facing -z, profile facing screen left, his LEFT side to the lens) rattles the
// locked knob twice (+-15 deg, local 0..5 and 6..13) with his RIGHT hand (far arm), LEFT palm flat on the door at 1.3 m (near arm); his face
// drops (mouth open) over local 10..20 (no sweat drop: the kit places it in front of the brow in profile, AN17 open) and his eyes go up to the lit GLASS at local 20. CAM-BATH-SIDE, ease in-out local 0..79. Profile: the
// kit knock legs are front and three-quarter only (knees together does not read side-on anyway). Direct-seekable.

export const FRAMES = 80;
export const CAM_SIDE_0 = lens(-1.55, 1.35, -2.55, 82, -2, 1000, 880);
export const CAM_SIDE_1 = lens(-1.48, 1.35, -2.5, 85, -2, 1000, 880);
export const camAt = (local: number) => mixYCam(CAM_SIDE_0, CAM_SIDE_1, smooth(local / 79));
/** Knob twist (deg): two rattles, then held still (locked). */
export const knobAt = (local: number) => (local < 6 ? 15 * Math.cos((2 * Math.PI * local) / 6) : local < 14 ? -15 * Math.cos((2 * Math.PI * (local - 6)) / 7) : 0);

export const shot = (local: number) => ({
  paper: HALL_PAL.wall,
  label: true,
  paint: (p: Painter) => {
    const c = camAt(local), tw = knobAt(local), drop = smooth((local - 10) / 10), up = clamp01((local - 20) / 4);
    // the fist grips the upper right of the knob head so more than half of the knob shows (fix F13); knob and fist jolt together
    const head = camPoint(c, [KNOB[0], KNOB[1], KNOB[2] + 0.055], 0.05)!, grip: [number, number] = [head[0] + 42, head[1] - 20 + (tw / 15) * 9], palm = camPoint(c, [-0.06, 1.3, -2.96], 0.05)!;
    return paintHall(p, {cam: c, state: {glass: 1, knob: tw}, bank: (q) => paintFigureAt(q, c, BANK, {at: BANK_BATH, facing: [0, -1], face: drop > 0.5 ? 'shock' : 'scared',
      faceState: {sweat: false, look: up > 0 ? [-0.5, -0.6 * up] : [-0.6, 0.4]}, t: bankT(local), seed: 60500, shadow: {color: '#5a4a32', op: 60},
      fig: {rArm: {to: grip, exact: true, fist: 1}, lArm: {to: palm, via: camPoint(c, [-0.14, 1.19 - 0.015 * drop, -2.78], 0.05)!, exact: true}, rise: -0.015 * drop}})});
  },
});
