import {camPoint} from '../../kit/ycam';
import {ell} from '../../kit/draw';
import {lookCam, paintMacro, PEN, strokePx} from '../inserts';
import {rec} from '../measure';
import {easeIn, easeOut, lerp, lerp3, lin, shot48} from '../shot48';

// B01-SH02 (Boss W5.2; BOARD-R4): the ink's hole is in the barrel. f0-20 truck along the barrel (ease-in), f20-34 arc to LF-MACRO-PEN
// (ease-out), f34-61 push 5 % toward the plug; one blue ring pulse round the plug's hole f37-52.
type V = [number, number, number];
const A: [V, V] = [[-0.02, 0.02, 0.065], [-0.02, 0.0036, 0.02]];
const B: [V, V] = [[0.045, 0.02, 0.065], [0.045, 0.0036, 0.02]];
const C: [V, V] = [[0.095, 0.016, 0.05], [0.07, 0.0036, 0.02]];
export const camAt = (f: number) => {
  if (f <= 20) { const u = easeIn(f / 20); return lookCam(lerp3(A[0], B[0], u), lerp3(A[1], B[1], u)); }
  if (f <= 34) { const u = easeOut((f - 20) / 14); return lookCam(lerp3(B[0], C[0], u), lerp3(B[1], C[1], u)); }
  return lookCam(lerp3(C[0], C[1], 0.05 * lin(f, 34, 61)), C[1]);
};
export const shot = shot48('B01-SH02', '#fff6e0', (p, f) => {
  const c = camAt(f);
  paintMacro(p, c, 'pen', 'B01-SH02');
  const u = lin(f, 37, 52), hole = camPoint(c, [PEN.x1, PEN.r, PEN.z]);
  if (hole && u > 0 && u < 1) {
    const r = lerp(24, 36, u), ring = ell(hole[0], hole[1], r, r, 36), op = Math.min(1, Math.sin(Math.PI * u) * 1.6);
    strokePx(p.layer(op, 4801), 4802, [...ring, ring[0]], 3, '#4a86d8');
    rec('B01-SH02', {'pulse ring': `${Math.round(hole[0])},${Math.round(hole[1])} Ø ${Math.round(2 * r)}`, 'pulse op': Math.round(op * 100) / 100});
  }
});
