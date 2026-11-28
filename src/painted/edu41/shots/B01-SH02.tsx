import {ell} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {closeOverlay, type Close3D} from '../close41';
import {CUP_STOP, lfStop, rec} from '../looks';
import {cheekRim} from '../pao41';
import {C} from '../set';
import {camOf, easeInOut, lerp, shot41, span} from '../shot41';
import {washAt} from '../wash';

// B01-SH02 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): the tease. Tight on the face, `ycam(0.40, 1.42, 0.43, 12, 950, hy)` with hy
// 357 -> 668 over local 0-20 (tilt up by lens shift from the mouth to the forehead), then a 3 % push f 950 -> 980 over 20-49. A last small
// straw pull at local 0-8. Local 26 (f89 "หน้าผาก"): one red throb ring Ø 60 at the brow centre, scale 0.6 -> 1.2, fading over 8 frames;
// brows knit local 26-30 and hold. No star, no crack. Cup, hand and straw as B01-SH01 (CUP_STOP).
const ID = 'B01-SH02';
const camAt = (f: number) => camOf([0.4, 1.42, 0.43, 12, lerp(950, 980, span(f, 20, 49)), lerp(357, 668, easeInOut(span(f, 0, 20)))]);
const d3 = (f: number): Close3D => ({cam: camAt(f), s: CUP_STOP});
export const shot = shot41(ID, C.sky, (p, f) => {
  const suck = 0.7 + 0.25 * (1 - span(f, 0, 10));
  lfStop(camAt(f), CUP_STOP, ID, {
    faceState: {suck, brow: 'flat', browTo: 'worry', browMix: easeInOut(span(f, 26, 30))},
    rim: (q, a) => cheekRim(q, 4290, a),
    after: (q, a) => {
      const hp = a.chin - a.headTop, at: Pt = [a.head[0], a.headTop + hp * 0.34];
      rec(ID, {[`f${f} head top y`]: Math.round(a.headTop), [`f${f} chin y`]: Math.round(a.chin), [`f${f} mouth y`]: Math.round(a.chin - hp * 0.25), [`f${f} brow`]: at.map(Math.round).join(',')});
      if (f < 26 || f >= 34) return;
      const u = span(f, 26, 34), r = 30 * lerp(0.6, 1.2, u);
      washAt(q, 4295, '#ff5a3c', 0.95 * (1 - u * u), [...ell(at[0], at[1], r + 5, r + 5, 24), ...ell(at[0], at[1], r - 5, r - 5, 24).reverse()], 0.02, 0.02);
    },
  }).paint(p);
}, {Overlay: closeOverlay(ID, d3)});
