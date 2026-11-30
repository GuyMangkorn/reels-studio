import {camPoint, mixYCam} from '../../kit/ycam';
import {BRAIN_PAL_DARK, BRAIN_PAPER, BTN, CAM_BUTTON_B, CAM_BUTTON_C, PANEL_OCCLUDER, fitPlate, paintBrainReverse, plateText, type BrainShotFn} from '../set-brain';
import {clamp01, handLines, opHands3D, opSlam, paintOp} from './B03-SH03';

// B06-SH03 (Boss W5.2 batch B, EDU-EP55-BOARD-R2, CL03): [1690, 1705), 15 f; shot-local = global - 1690, inside the planned silence.
// The B03-SH03 close again: CAM-BUTTON push (0.29, 1.30, -1.41) -> (0.28, 1.30, -1.33), yaw 180, linear local 0-14. OPERATOR_HS at OP_SLAM
// replays the B03-SH03 slam on the clock s = local + 30 (arm rising at local 0, palm on the button at local 5, cap down 5-7), the beacon
// sweeps from local 6, the tank gauge (repeater on the front wall) shows the wave icon from local 0. No VO: the mouth is the `scared` face.
export const RANGE = {start: 1690, end: 1705} as const;
export const camAt = (f: number) => mixYCam(CAM_BUTTON_B, CAM_BUTTON_C, clamp01(f / 14));
export const shot: BrainShotFn = (f) => {
  const cam = camAt(f), s = f + 30, press = clamp01((f - 5) / 2), o = opSlam(s, cam, press);
  const sign = fitPlate(plateText(cam, true));
  return {paper: BRAIN_PAPER, label: true,
    paint: (p) => paintBrainReverse(p, {cam, pal: BRAIN_PAL_DARK, press, beacon: f >= 6 ? (f - 6) / 24 : undefined, wave: true, wobble: f * 1.1,
      drawOp: (q) => paintOp(q, cam, o, 'scared', s / 30 + 0.3, {look: [-0.7, 0.45]})}),
    hands3d: {cam, arms: opHands3D(o), occluders: [PANEL_OCCLUDER]}, ...(sign ? {sign} : {}),
    log: {ratio: o.ratio, bones: o.bones, hands: handLines(cam, o), button: camPoint(cam, [BTN.x, BTN.top, BTN.z], 0.05)}};
};
