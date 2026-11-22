import {createElement} from 'react';
import {Grade} from '../../kit/screen';
import {paintBedroom} from '../bedroom';
import {drawAnimal} from '../../kit/animals';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import type {V3} from '../../kit/space';
import {KHAOTU} from '../cast';
import {ease, shotCamera, defineEp33Plate} from '../plate';

const radians = Math.PI / 180;
const from: YCam = {x: .60, y: .60, z: 1.50, yaw: -20 * radians, pitch: -16 * radians, f: 1000, hy: 760};
const to: YCam = {x: .50, y: .55, z: 1.20, yaw: -16 * radians, pitch: -18 * radians, f: 1000, hy: 760};
const BED: V3 = [0, .115, 0];

export default defineEp33Plate('B02-SH03', {
  
  paper: '#9c8269',
  canvasStyle: () => ({filter: 'sepia(.22) saturate(.77)'}),
  Overlay: () => createElement(Grade),
  paint(p, f) {
    const c = shotCamera(from, to, f, 0, 65);
    paintBedroom(p, c);
    const foot = camPoint(c, BED);
    if (foot) {
      const breath = .022 * (ease(f, 10, 31) - ease(f, 31, 50));
      const flick = 4 * (ease(f, 30, 33) - ease(f, 33, 36));
      drawAnimal(p, 33004, KHAOTU, foot, camUnit(c, BED) * (1 + breath),
        {view: 'left', state: 'lie', lid: 1, headDown: .68, tilt: -flick, tailTo: [.06, .034], contact: .48}, f / 30);
    }
  },
});
