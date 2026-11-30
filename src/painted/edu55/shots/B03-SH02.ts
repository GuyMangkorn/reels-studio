import {mixYCam} from '../../kit/ycam';
import {BRAIN_PAL_DARK, BRAIN_PAPER, CAM_ROOM_END, CAM_ROOM_START, paintBrain, plateText, type BrainShotFn} from '../set-brain';

// B03-SH02 (Boss W5.2 batch B, EDU-EP55-BOARD-R2): [694, 759), 65 f; shot-local = global - 694. CAM-ROOM pull-back from the monitor
// (the door overfills the frame) to the LF-BRAIN wide, ease-out over local 0-64. OPERATOR_HS at OP_CONSOLE, back view: slumped with the mug
// until "ประตูบ้าน" (local 6, the monitor blips), then sits up and leans toward the monitor over local 6-16 (lean 3 deg -> 8 deg: the board's
// 10 deg put his helmet over the monitor's door, LF55-03); the wall chart lights at local 37 (yellow frame and round glow, LF55-11).
// Hands: mittens (figure scale): RIGHT flat on the console, LEFT a fist round the mug.
export const RANGE = {start: 694, end: 759} as const;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeIO = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };
const easeOut = (t: number) => 1 - (1 - clamp01(t)) ** 3;

export const camAt = (f: number) => mixYCam(CAM_ROOM_START, CAM_ROOM_END, easeOut(f / 64));
export const shot: BrainShotFn = (f) => {
  const cam = camAt(f), up = easeIO((f - 6) / 10);
  const look = {cam, pal: BRAIN_PAL_DARK, w52: true, lit: clamp01((f - 37) / 3), blip: f >= 6 ? clamp01(1 - (f - 6) / 6) : 0,
    op: {lean: 0.05 + 0.09 * up, rise: 0.015 * up, headTilt: 0.1 * up}};
  // fix2 (Editor E55-P04): no plate word in this shot; the board stays blank until the operator says it at f762 (B03-SH03 local 3)
  void plateText;
  return {paper: BRAIN_PAPER, label: true, paint: (p) => paintBrain(p, look)};
};
