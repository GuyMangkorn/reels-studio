import {paintFlake} from '../flake';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {EG, IDENTITY, paintPlaster, paintTextBand} from '../style';
import {lin} from '../village35';

const TICK_FRAMES = [6, 15, 23, 32, 40, 49, 57, 66];
const REASON_FRAMES = [129, 138, 146, 155];
const REASON_ROWS = [1, 2, 4, 5];

export default defineEp35Plate('B02-SH01', {
  paper: EG.ground,
  picture: (L) => ({s: 1 + 0.08 * L / 172, fx: 540, fy: 500, dx: 0, dy: 0}),
  paint: (p, L) => {
    paintPlaster(p, IDENTITY, -60, -60, 1140, 1980, {seed: 47});
    paintTextBand(p, IDENTITY, -60, 1140);
    const ticks = TICK_FRAMES.filter((frame) => L >= frame).length;
    const dimmed = L >= 105 ? REASON_ROWS : [];
    const red = Array.from({length: 8}, (_, row) => {
      const index = REASON_ROWS.indexOf(row);
      return index < 0 ? 0 : lin(L + 0.25, REASON_FRAMES[index], REASON_FRAMES[index] + 8);
    });
    const flake = paintFlake(p, {cx: 540, cy: 500, w: 900, id: 3, allRows: true, register: {ticks, dimmed, red}});
    MEASURE['B02-SH01-register'] = {
      width: Math.round((flake.box[2] - flake.box[0]) * (1 + 0.08 * L / 172)),
      rows: flake.rowsY.length, ticks, dimmed: dimmed.length, red: red.filter((value) => value > 0).length,
      finished: red.filter((value) => value === 1).length,
    };
  },
});
