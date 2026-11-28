import {PUSH_STEP, WC_AT, lfCorridor} from '../looks';
import {bump, lerp, lin, easeInOut, shot48} from '../shot48';
import {C, ycam} from '../set';

// B04-SH04 (Boss W5.2 batch E; BOARD-R4): SET-CORRIDOR. The proctor pushes Beam's wheelchair toward the lens, +z 0.6 m linear over local
// 0-67 (end = WC_AT, the approved LF-CORRIDOR); wheels turn travel / 0.30 m; her walk phase = PUSH_STEP - remaining / 0.7 cycles, so it lands
// on the still's step. Beam whistles a breath on each sound cue (local 4, 34): the front head has no cheek bulge in the kit (`chew` is profile
// only), so a small `o` mouth swells and relaxes. The nurse looks at her kettle (local 0-30), then turns her eyes and head up to the chair (32-55).
// Camera dolly back z 2.95 -> 3.10 (end = LF_CORRIDOR_CAM).
const TRAVEL = 0.6, N = 67;
export const camAt = (f: number) => ycam(0.2, 1.75, lerp(2.95, 3.1, lin(f, 0, N)), 0, 1320, 560, -8);
export const stateAt = (f: number) => {
  const done = TRAVEL * lin(f, 0, N), turn = easeInOut(lin(f, 32, 55));
  const breath = Math.max(bump(f, 8, 8), bump(f, 38, 8));
  return {
    at: [WC_AT[0], 0, WC_AT[2] - TRAVEL + done] as [number, number, number], spin: done / 0.3, step: PUSH_STEP - (TRAVEL - done) / 0.7,
    beamFace: {mouth: 'o' as const, open: 0.12 + 0.4 * breath}, nurseLook: [lerp(-0.4, -0.75, turn), lerp(0.6, -0.05, turn)] as [number, number], nursePitch: lerp(0.25, 0.04, turn),
  };
};
export const shot = shot48('B04-SH04', C.hospCream, (p, f) => {
  const s = stateAt(f);
  lfCorridor(camAt(f), 0.4 + f / 30, s.spin, {at: s.at, step: s.step, beamFace: s.beamFace, nurseLook: s.nurseLook, nursePitch: s.nursePitch, id: 'B04-SH04'}).paint(p);
});
