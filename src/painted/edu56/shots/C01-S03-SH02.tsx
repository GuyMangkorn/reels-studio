// EDU-EP56-LONG C01-S03-SH02 [1519, 1590), SET05-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S03-SH02.md).
// Built by Boss G03 (30 Nov 2026). The section pulls from a x4 crop on the boat at the surface out to the full trench (f0-37, a true zoom:
// the scale eases geometrically), then the deepest point lights (f42: ping, then a held glow). The pull ends on `END_VIEW` (0-13.5 km,
// carry-over G01/G06 "subject low"): SET05-A puts the deepest point at y 974, inside the caption band; this view puts it at about y 850.
// C01-S03-SH03 starts on the same view, so the cut does not jump.
import type {Pt} from '../../kit/painter';
import {paintHalo} from '../cast56';
import {DEEP_KM, paintSection, paintSecPing, secPoint, sliceView, type SecOpts} from '../set-section';
import {easeIO, easeOut, seg, type ShotFn56} from '../shots56';

/** The full-trench view this shot lands on (0-13.5 km; deepest point about y 850). Shared with C01-S03-SH03's first frame. */
export const END_VIEW_C01S03 = sliceView(0, 13.5);
/** Fixed point of the pull: at push 4 the boat (1180, 140) sits at (960, 400), at push 1 the view is plain. */
const PIVOT: Pt = [1253, 53];

export const shot: ShotFn56 = (f) => {
  const u = seg(f, 0, 37, easeIO), push = 4 ** (1 - u);
  const o: SecOpts = {view: END_VIEW_C01S03, push, pivot: PIVOT};
  const lit = seg(f, 40, 60, easeOut), glow = seg(f, 39, 47, easeOut);
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, o);
    const d = secPoint(DEEP_KM, o);
    if (glow > 0) {
      paintHalo(p, 58600, d, 60 + 40 * glow, '#ffe9a0', 170 * glow, 5, 0.55);
      paintHalo(p, 58610, d, 14, '#fffbe6', 220 * glow, 3, 0.7);
    }
    if (f >= 40 && lit < 1) paintSecPing(p, d, lit, 90);
    return {push: Math.round(push * 100) / 100, deep: d};
  }};
};
