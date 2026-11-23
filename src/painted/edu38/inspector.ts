import type {FigPose} from '../kit/cast';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {armPole, armTo, mix, slide, smooth, span} from './plate';

/** The bundle carried by its twine in his right hand at the hip (B01-SH04 end, B02-SH01, B02-SH02; R2-4). */
export const RIGHT_CARRY: V3 = [0.10, 0.88, -0.9];

/** Right-hand pinch on the bundle knot; the elbow is solved in 3D toward `pole` (default: out to his right, down and back; R2-4, R2-7). */
export const holdUpPinch = (c: YCam, knot: V3, pole: V3 = [-0.5, -1, -0.4]): FigPose['rArm'] => armPole(c, [knot[0], knot[1] + 0.02, knot[2]], pole);

export const shooFlick = (c: YCam, f: number): FigPose['lArm'] => {
  const hand = slide([0.78, 1.32, -1], [0.66, 1.38, -0.92], smooth(span(f, 0, 4))); // R2-5: beside the cheek, not on the brim
  const arm = armTo(c, slide(hand, [0.93, 1.38, -1], smooth(span(f, 4, 8))));
  return arm && {...arm, open: mittenThumbSide('left', 'palm')};
};

export const tickAir = (c: YCam, f: number, dx = 0): FigPose['lArm'] => {
  const low = slide([6.88 + dx, 1.21, -1.15], [6.97 + dx, 1.16, -1.15], span(f, 0, 2));
  return armTo(c, slide(low, [7.05 + dx, 1.39, -1.14], easeStroke(f)));
};

const easeStroke = (f: number) => smooth(span(f, 2, 6));

/** Left wrist above the page. Tip and wrist share the same target throughout a stroke. */
export const sitWrite = (c: YCam, tip: V3): FigPose['lArm'] => armTo(c, [tip[0] + 0.1, tip[1] + 0.085, tip[2] + 0.012]);

export const leanOverFence = (c: YCam, f: number, rail: V3, palm: V3): Partial<FigPose> => {
  const up = smooth(span(f, 83, 100));
  const recoil = Math.sin(Math.PI * span(f, 32, 44));
  // R2-11/R2-12: both hands on the fence top (rail), then the near hand comes up in front of his chest to the open palm.
  const left = slide(slide([rail[0] - 0.04, rail[1], rail[2] + 0.02], [1.72, 1.10, 2.40], span(f, 86, 94)), palm, span(f, 96, 104));
  const lArm = armPole(c, left, [0.3, -1, 0]);
  return {bend: mix(0.43, 0.25, up) - 0.16 * recoil, crouch: mix(0.31, 0.24, up), lean: 0.06 * recoil,
    headCock: 15 * recoil + 4 * up, rArm: armPole(c, [rail[0] + 0.06, rail[1], rail[2] - 0.04], [0.3, -1, 0]), lArm: lArm && {...lArm, open: mittenThumbSide('left', 'palm')}};
};
