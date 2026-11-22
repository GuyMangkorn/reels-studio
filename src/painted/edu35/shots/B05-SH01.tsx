import {foreshorten} from '../action35';
import {heroOnMat, MAT, otherFlake, PILE_SPOTS, reedMat} from '../looks5';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {easeInOut, lin} from '../village35';

const CLACKS = [35, 41, 46, 51, 55, 59];

export default defineEp35Plate('B05-SH01', {
  paper: MAT.reed,
  paint: (p, L) => {
    reedMat(p);
    const slide = easeInOut(lin(L, 54, 65));
    const zoom = 1 - 0.08 * L / 65;
    const cx = 540 - 130 * slide, cy = 495 - 25 * slide;
    const width = 900 * zoom * (1 - slide) + 580 * slide;
    const turn = lin(L, 4, 16);
    const scale = Math.max(0.014, Math.abs(Math.cos(Math.PI * turn)));
    const side = L < 10 ? 'front' : 'back';
    const flake = L >= 4 && L < 16
      ? heroOnMat(foreshorten(p, cx, scale), side, cx, cy, width, side === 'back' ? 4 : undefined)
      : heroOnMat(p, side, cx, cy, width, side === 'back' ? 4 : undefined);
    const landed = PILE_SPOTS.flatMap(([x, y, w, angle], i) => {
      const clack = CLACKS[i];
      if (L < clack - 3) return [];
      const fall = lin(L, clack - 3, clack);
      const box = otherFlake(p, 39700 + i * 37, x, y - 104 * (1 - fall), w, angle);
      return L >= clack ? [box] : [];
    });
    MEASURE['B05-SH01-pile'] = {
      width: Math.round((flake.box[2] - flake.box[0]) * scale), landed: landed.length,
      top: Math.round(Math.min(1920, ...landed.map((box) => box[1]))),
      bottom: Math.round(Math.max(0, ...landed.map((box) => box[3]))),
    };
  },
});
