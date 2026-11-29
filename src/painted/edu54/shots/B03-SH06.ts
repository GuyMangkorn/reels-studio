import {paintLanding} from '../lift-world';
import {camLine, easeOut, labelsAt, lens, mix, rangeOf, seg, type ShotFn} from '../shots54';
import {nunAt} from './B03-SH02';

// B03-SH06 (Boss W5.2 hard, BOARD-R2): CAM-LANDING on the +x side, (1.95, 1.20, 1.30) yaw -80 -> (1.90, 1.20, 1.45) yaw -82, f 900, hy 920.
// Nun glides out backward (0.15, 0, 0.40) -> (0.15, 0, 1.55) local 0-28, eased out, profile facing screen right; the lift's landing face is
// painted over the chair until its near side passes z 0.77 (SS54-08). No Tee.
const R = rangeOf('B03-SH06');
const A = lens(1.95, 1.2, 1.3, -80, 0, 900, 920), B = lens(1.9, 1.2, 1.45, -82, 0, 900, 920);
export const shot: ShotFn = (f) => ({paper: '#dde4e6', ...labelsAt(R.start + f), paint: (p) => paintLanding(p, camLine(A, B, f, 0, 37), {floor: '9', doors: 1, landing: '9',
  nun: nunAt(mix(0.4, 1.55, seg(f, 0, 28, easeOut)), {faceState: {look: [0.3, 0]}}, 0.4)})});
