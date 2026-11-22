import {createElement} from 'react';
import {cctvHold} from '../../kit/cctv';
import {inkLine, washAt} from '../../kit/draw';
import {ring} from '../../kit/painter';
import {camPoint, camUnit} from '../../kit/ycam';
import {CctvChrome, M_CAM, cctvStyle, paintCctvDog, paintCctvRoom} from '../cctv-plate';
import {ease, paintPet, position, defineEp33Plate} from '../plate';
import {paintEvidence} from '../room';

const cut = 85;
export const recordingClock = (frame: number) => frame < 10 ? 0 : frame < cut ? cctvHold(frame) : cut + cctvHold(frame - cut);
export default defineEp33Plate('B07-SH01', {
  paper: '#2c3a52', clock: recordingClock, canvasStyle: () => cctvStyle(),
  Overlay: ({frame}) => createElement(CctvChrome, {frame, start: frame < cut ? '02:14:07' : '02:31:40',
    elapsed: frame < cut ? frame : frame - cut + 3}),
  paint(p, f) {
    paintCctvRoom(p);
    paintEvidence(p, M_CAM, {replacement: true, torn: f >= 72, chalk: 0, tag: 0});
    paintCctvDog(p, {guilt: .4}, f);
    if (f < cut) {
      const at = position([-1.26, 0, .54], [-.75, 0, .45], ease(f, 20, 49));
      const scratch = f >= 52 ? (.5 + .5 * Math.sin((f - 52) * Math.PI / 4)) : 0;
      const anchors = paintPet(p, M_CAM, 'som', {view: 'left', state: 'stand', contact: .65, headDown: .16 + .30 * scratch}, at, f / 30);
      const contact = camPoint(M_CAM, [-.95, .10, .45]);
      if (anchors?.withers && contact && f >= 52) {
        const [x, y] = contact;
        const width = camUnit(M_CAM, at) * .027;
        inkLine(p, 37110, [anchors.withers, [(anchors.withers[0] + x) / 2, y - 20 - 14 * scratch],
          [x + 20 * (1 - scratch), y - 9 * (1 - scratch)]], {color: '#c6976b', weight: width, closed: false, still: true});
      }
      return;
    }
    if (f >= 112) return;
    const t = (f - cut) / 27;
    const at = t < .48 ? position([2.15, 0, .35], [.2, 0, .45], t / .48) : position([.2, 0, .45], [-1.9, 0, -.20], (t - .48) / .52);
    const cat = paintPet(p, M_CAM, 'som', {view: 'left', state: 'stand', gait: 'run', walk: (f - cut) / 30, stride: .83}, at, f / 30);
    if (!cat?.mouth) return;
    const [x, y] = cat.mouth;
    const r = camUnit(M_CAM, at) * .085;
    washAt(p, 37120, '#a9b2b4', 255, ring(x, y + r * .12, r, r * .24, 12), .12, .13);
    washAt(p, 37121, '#7b8a90', 255, [[x + .8 * r, y], [x + 1.37 * r, y - .4 * r],
      [x + 1.24 * r, y], [x + 1.34 * r, y + .35 * r]], .12, .13);
  },
});
