import {blob} from '../kit/draw';
import {fogPuffs, type FogBank} from '../kit/fog';
import {hash} from '../kit/hash';
import {type Painter, type Pt} from '../kit/painter';

// EDU49 fog bank with ragged, layered edges (fix round R1, F-11). The kit `paintFogBank` lays one rectangular veil, whose top and bottom read
// as ruler-straight lines across the frame at these densities. Same FogBank inputs and the same drifting puffs; the veil is three nested
// jagged layers, so the edge is feathered. Static noise (no boil). Episode-local: the kit stays as it is for pinned episodes.
export const paintFogBank49 = (p: Painter, o: FogBank) => {
  const d = o.density ?? 1, id = o.seed ?? 7300, h = o.height, n = 17;
  for (let k = 0; k < 3; k++) {
    const edge = (side: 0 | 1): Pt[] => Array.from({length: n}, (_, i): Pt => {
      const x = -260 + (i / (n - 1)) * (o.width + 520);
      const base = side ? o.y + h * (0.5 - 0.13 * k) : o.y - h * (0.42 - 0.13 * k);
      return [x, base + (hash(id + 31 * k + 7 * i + 3 * side) - 0.5) * h * 0.34 + Math.sin(i * 1.3 + k * 2 + side * 4 + id) * h * 0.07];
    });
    p.wash(o.color, 22 * d, [...edge(0), ...edge(1).reverse()], 0.5, 0.4);
  }
  fogPuffs(o).forEach(([x, y], i) => p.wash(o.color, 70 * d, blob(id + i, x, y, h * 0.9, h * 0.42, o.t), 0.6, 0.4));
};
