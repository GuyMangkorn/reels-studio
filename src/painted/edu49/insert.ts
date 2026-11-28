import {ell, hardFill, rectPts, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {type Painter, type Pt} from '../kit/painter';
import {C} from './cast49';

// INSERT-RESEARCH shared ground and the fixed-plane picture push (Boss, 28 Nov 2026; BOARD-R2 B04). The painted marks go through `pushPts`
// and the SVG layers through `pushTransform`, so both scale together about the same point. No 3D orbit on a flat insert.

export const PIVOT: Pt = [540, 760];
export const pushPts = (s: number) => (pts: Pt[]): Pt[] => pts.map(([x, y]) => [PIVOT[0] + (x - PIVOT[0]) * s, PIVOT[1] + (y - PIVOT[1]) * s]);
export const pushTransform = (s: number) => `translate(${PIVOT[0]} ${PIVOT[1]}) scale(${s}) translate(${-PIVOT[0]} ${-PIVOT[1]})`;

/** Dark-slate field sheet with an overcast canopy silhouette and grey cloud along the top (UT12a: low contrast, under the diagram). */
export const paintSlate = (p: Painter, s: number, {canopy = true}: {canopy?: boolean} = {}) => {
  const z = pushPts(s);
  hardFill(p, 3001, C.slateBg, rectPts(-40, -40, 1120, 1960));
  washAt(p, 3002, C.slateMid, 160, z(rectPts(60, 240, 1020, 1320)), 0.2, 0.55);
  for (let i = 0; i < 9; i++) washAt(p, 3003 + i, i % 2 ? '#22303d' : '#2c3b4a', 110, z(ell(100 + hash(i) * 880, 380 + hash(i + 9) * 1200, 130 + hash(i + 3) * 120, 60 + hash(i + 7) * 60, 14)), 0.4, 0.6);
  if (!canopy) return;
  for (let i = 0; i < 6; i++) washAt(p, 3020 + i, '#71808d', 70, z(ell(120 + i * 185, 175 + 45 * hash(i + 21), 150, 52, 14)), 0.35, 0.5);
  for (let i = 0; i < 12; i++) {
    const cx = 40 + i * 92, top = 262 + hash(i + 31) * 55, w = 40 + hash(i + 33) * 18;
    washAt(p, 3040 + i, '#121b23', 215, z([[cx - w, 440], [cx - w * 0.3, 390], [cx - w * 0.7, 385], [cx, top], [cx + w * 0.7, 385], [cx + w * 0.3, 390], [cx + w, 440]]), 0.08, 0.4);
  }
};
