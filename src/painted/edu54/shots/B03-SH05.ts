import {mirrorQuadZ} from '../../kit/mirror-plane';
import {MIR, paintOts, reflectedPoint} from '../lift-world';
import {easeIn, labelsAt, lens, mix, mixYCam, PAPER, rangeOf, seg, TEE, TEE_WALL, type ShotFn} from '../shots54';
import {nunAt} from './B03-SH02';

// B03-SH05 (Boss W5.2 hard, BOARD-R2; F005): CAM-OTS-NUN over Nun's RIGHT shoulder from outside the car's right side (right wall and door
// wall unpainted), (0.62, 1.32, 0.95) yaw -14 held to local 132, then trucks back to (0.62, 1.34, 1.35) yaw -13 with her reverse (NUN-IN ->
// z 0.40, local 133-154, eased in); eye 1.42 / hy 840 (board 1.32 / 860: measured, her real head covered the reflected Tee, B54-05); the sight line (VD54-08) from between her reflected eyes to clear doorway beside the numeral (FX54-06) draws local 110-122, fades 140-150.
const R = rangeOf('B03-SH05');
const A = lens(0.62, 1.42, 0.95, -14, -1, 1250, 840), B = lens(0.62, 1.44, 1.35, -13, -1, 1250, 840);
export const shot: ShotFn = (f) => {
  const u = seg(f, 133, 154, easeIn), c = mixYCam(A, B, u), z = mix(0, 0.4, u);
  const eye = reflectedPoint(c, [0.15, 1.31, z + 0.02]), door = reflectedPoint(c, [0.12, 1.73, 0.7]);
  const draw = f < 110 ? 0 : seg(f, 110, 122, (t) => t), op = 0.9 * (1 - seg(f, 140, 150));
  return {paper: PAPER, ...labelsAt(R.start + f),
    ...(eye && door && draw > 0 && op > 0 ? {line: {a: eye, b: door, draw, op, clip: mirrorQuadZ(c, MIR)}} : {}),
    paint: (p) => paintOts(p, c, {floor: '9', doors: 1, landing: '9', nun: nunAt(z, {faceState: {look: [0, -0.9]}}, 0),
      tee: {def: TEE, at: TEE_WALL, facing: [1, 0], face: 'surprised', seed: 54100, tee: {watch: true, comb: true}}}, {streaks: [[0.2, 0.05, 0.2, 110]]})};
};
