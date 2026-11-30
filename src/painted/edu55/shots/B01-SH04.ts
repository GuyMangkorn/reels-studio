import type {Painter} from '../../kit/painter';
import {CAM_JAM_SH04, paintTraffic, TRAF_PAL} from '../insert-traffic';

// EDU-EP55-SHORT B01-SH04 (Boss easy batch E, W5.2; EDU-EP55-BOARD-R2): the jam Bank survived, [186, 249), 63 f. A held tableau seen
// through `CAM_JAM_SH04`: eyes shut, serene smile, one slow breath (local 0..40), BOTH HANDS HIDDEN below the sill (user, Q12). Static
// camera, direct-seekable. Interface for P1's `shots55.ts` / `shots-index.tsx`: `shot(local)` returns `{paper, label, paint}` (the
// EDU-EP54 `Pic` shape); `paint` returns the measured anchors.

export const FRAMES = 63;
export const shot = (local: number) => ({
  paper: TRAF_PAL.sky,
  label: true,
  paint: (p: Painter) => paintTraffic(p, {cam: CAM_JAM_SH04, r3: true, shot: {local}}),
});
