import {createElement} from 'react';
import {cctvHold} from '../../kit/cctv';
import {CctvChrome, cctvStyle, M_CAM, paintCctvDog, paintCctvRoom} from '../cctv-plate';
import {paintEvidence} from '../room';
import {defineEp33Plate} from '../plate';

export default defineEp33Plate('B07-SH03', {
  
  paper: '#2c3a52',
  clock: cctvHold,
  canvasStyle(f) {
    const t = 1 - (1 - Math.min(1, f / 91)) ** 3;
    return cctvStyle({zoom: 1.6 + .8 * t, centre: [450, 950], blur: 1.2 + .4 * t});
  },
  paint(p, f) {
    paintCctvRoom(p, 'absent');
    paintEvidence(p, M_CAM, {replacement: true, torn: true});
    paintCctvDog(p, {guilt: 1}, f);
  },
  Overlay: ({frame}) => createElement(CctvChrome, {frame, start: '02:47:15'}),
});
