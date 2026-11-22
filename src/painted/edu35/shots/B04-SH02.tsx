import {awning, DM, flakeStand, longShadow, MURAL, paintAnimals, paintDM1Back} from '../dm1';
import {LF_MURAL_CAM, LF_MURAL_START_CAM} from '../looks3';
import {figRec} from '../looks4';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {paintScribe} from '../village-cast';
import {camKeys, easeInOut, lin} from '../village35';

// SCENES-R1.4 [710, 775). The seated scribe raises his right fist with the reed toward the wall.
export default defineEp35Plate('B04-SH02', {
  paper: DM.ground,
  paint: (p, L) => {
    const f = 710 + L, t = f / 30;
    const crane = easeInOut(lin(f, 719, 751));
    const c = camKeys([[0, LF_MURAL_START_CAM], [1, LF_MURAL_CAM]], crane);
    const blink = f >= 758 && f < 762;
    paintDM1Back(p, c, {t, muralFace: blink ? 'blink' : 'plain'});
    if (f < 744) {
      const lift = easeInOut(lin(f, 715, 719));
      longShadow(p, c, 37400, [0.15, 0, -0.05], 1.07, 0.3, 45);
      paintAnimals(p, c, t);
      flakeStand(p, c, {rows: 6, u: 1});
      const s = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'left', act: f <= 715 ? 'rest' : 'pointUp', face: 'smug', t, seed: 37410,
        pointLift: lift});
      if (s) {
        figRec('B04-SH02-SCRIBE', {...s, ...s.a});
        if (s.penTip) MEASURE['B04-SH02-pen'] = {dy: Math.round(s.penTip[1] - s.a.rHand[1]), dx: Math.round(s.penTip[0] - s.a.rHand[0])};
      }
      awning(p, c, 'front');
      awning(p, c, 'roof');
    }
    const box = MURAL.last;
    if (box) MEASURE['B04-SH02-mural'] = {top: Math.round(box[1]), bottom: Math.round(box[3]), blink: Number(blink), crane};
  },
});
