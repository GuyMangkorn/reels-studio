import {foreshorten} from '../action35';
import {DM} from '../dm1';
import {heroOnMat, otherFlake, paintVow, reedMat} from '../looks5';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {easeInOut, lin} from '../village35';

const KEY = 'B07-SH01';

// After the insert, the seated scribe grips each lower corner and raises the flake beside his left cheek.
export default defineEp35Plate(KEY, {
  paper: DM.ground,
  paint: (p, L) => {
    if (L >= 39) {
      const lift = easeInOut(lin(L, 39, 50));
      const nod = easeInOut(lin(L, 54, 60));
      paintVow(p, (1351 + Math.min(L, 60)) / 30, lift, KEY, nod);
      return;
    }
    reedMat(p);
    const zoom = 1 + 0.04 * L / 39;
    const turn = lin(L, 11, 25), squash = Math.max(0.014, Math.abs(Math.cos(turn * Math.PI)));
    otherFlake(p, 39609, 1060, 795, 212 * zoom, -0.28);
    otherFlake(p, 39610, 1010, 760, 300 * zoom, 0.3);
    const side = turn < 0.5 ? 'front' : 'back';
    const flake = heroOnMat(foreshorten(p, 540, squash), side, 540, 500, 900 * zoom);
    MEASURE[KEY + '-insert'] = {side, rows: flake.rowsY.length, width: Math.round((flake.box[2] - flake.box[0]) * squash), noFloatingPen: 1};
  },
});
