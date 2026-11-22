import {mixYCam, type YCam} from '../../kit/ycam';
import type {Painter} from '../../kit/painter';
import {DM} from '../dm1';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {matchCam, paintTransition, paintWallPicture, WALL_CAM} from '../transition';
import {paintWallGround, wallCam} from '../wall';

// B02-SH03 — the wall opens, SCENES-R1.7, [375, 413), L = f - 375. The BOARD-R2 54-frame design (LF-TR, transition.ts) on a clock scaled by 2/3:
// design frame F = 1.5 L, so the match frame F18 is L12 (f387) and every piece state there equals the LF-TR still. Phase A (F0-14): the wall
// camera continues from B02-SH02, s 1.32 -> 1.36 (view (1260, 450)); hairline cracks grow from the pen tip from F2 (`crack`). Phase B: the
// plaster pieces fall (Film's schedule, start F 4 + d/60) over the village through the match camera. Phase C (L14-30): the village camera pulls
// back and rises to pos (-1.6, 1.5, 7.2), yaw -6, f 1000, hy 560 (ease-out), held L30–38 (the establishing wide, UT01). One canvas, opaque pieces.

const DEG = Math.PI / 180;
export const B02SH03_END_CAM: YCam = {x: -1.6, y: 1.5, z: 7.2, yaw: -6 * DEG, f: 1000, hy: 560, cx: 0};
const easeOut = (u: number) => 1 - (1 - u) * (1 - u) * (1 - u);

export const b02sh03State = (L: number) => {
  const frame = Math.min(L, 35);
  const F = 1.5 * frame, t = 0.6 + frame / 30;
  const wallS = 1.32 + 0.04 * Math.min(1, F / 14);
  const crack = Math.max(0, Math.min(1, (F - 2) / 12));
  const m = matchCam(0.6).cam, u = Math.max(0, Math.min(1, (L - 14) / 16));
  const cam = u > 0 ? mixYCam(m, B02SH03_END_CAM, easeOut(u)) : m;
  return {F, t, wallS, crack, cam};
};

export const paintB02SH03 = (p: Painter, L: number) => {
  const s = b02sh03State(L);
  if (s.crack <= 0) {
    // before the first hairline the wall is whole: the B02-SH02 picture itself (no piece seams)
    const xf = wallCam(WALL_CAM.view, s.wallS);
    paintWallGround(p, xf);
    paintWallPicture(p, xf);
    return;
  }
  paintTransition(p, {f: s.F, t: s.t, mode: 'frame', wallS: s.wallS, crack: s.crack, cam: s.cam});
  const m = MEASURE['LF-TR-match'], pc = MEASURE['LF-TR-pieces'];
  if (m) MEASURE[`B02-SH03-L${L}`] = {headOffPx: m.headOffPx, tipOffPx: m.tipOffPx, ...(pc ? {gone: pc.gone, moving: pc.moving, still: pc.still} : {})};
};

export default defineEp35Plate('B02-SH03', {paper: DM.ground, paint: paintB02SH03});
