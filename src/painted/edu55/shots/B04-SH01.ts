import type {Painter} from '../../kit/painter';
import {mixYCam} from '../../kit/ycam';
import {lens} from '../cast55';
import {CAM_FRAME_0, paintPhoto, PHOTO_PAL} from '../insert-photo';

// EDU-EP55-SHORT B04-SH01 (Boss easy batch E, W5.2; EDU-EP55-BOARD-R2): the framed photo of a red door, [889, 1022), 133 f. One pull-back
// from the photo to the whole frame, picture light and wall, ease-out over local 0..132; no figure, no text (VD55-12). Direct-seekable.
// Interface for P1's `shots55.ts` / `shots-index.tsx`: `shot(local)` returns `{paper, label, paint}` (the EDU-EP54 `Pic` shape).

export const FRAMES = 133;
export const CAM_FRAME_END = lens(0, 1.5, 1.2, 3, 0, 1000, 760);
export const camAt = (local: number) => {
  const u = Math.min(1, Math.max(0, local / (FRAMES - 1)));
  return mixYCam(CAM_FRAME_0, CAM_FRAME_END, 1 - (1 - u) * (1 - u));
};
export const shot = (local: number) => ({
  paper: PHOTO_PAL.wall,
  label: true,
  paint: (p: Painter) => paintPhoto(p, {cam: camAt(local)}),
});
