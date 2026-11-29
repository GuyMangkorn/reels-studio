import {paintOts, type Fig} from '../lift-world';
import {CAM, camLine, labelsAt, PAPER, rangeOf, TEE, TEE_M, TO_MIRROR, type ShotFn} from '../shots54';

// B01-SH01 (Boss W5.2 hard, BOARD-R2): frame 0 = LF-LIFT r2. CAM-OTS push (-0.46, 2.10, 0.64) -> (-0.44, 2.08, 0.54) over local 0-46;
// Tee at TEE-M, P04 (`new: hair-smooth` as the kit draws P04), smug; reflection through the kit mirror helper (D1). Doors closed.
const R = rangeOf('B01-SH01');
/** Tee preening at TEE-M (P04, smug, lanyard + watch): B01-SH01, B01-SH04 end, B04-SH01. */
export const teeHair = (extra: Partial<Fig> = {}): Fig => ({def: TEE, at: TEE_M, facing: TO_MIRROR, pose: 'P04', face: 'smug', seed: 54100, tee: {watch: true}, ...extra});
export const shot: ShotFn = (f) => ({paper: PAPER, ...labelsAt(R.start + f), paint: (p) => paintOts(p, camLine(CAM.OTS0, CAM.OTS1, f, 0, 46), {floor: '2', doors: 0, tee: teeHair()})});
