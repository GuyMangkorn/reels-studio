import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintDustRing, paintVaseEvidence} from '../room-props';
import {paintRoom} from '../room';

const radians = Math.PI / 180;
const at: V3 = [1.2, 1.30, -.88];
const from: YCam = {x: 1, y: .70, z: 1.40, yaw: 4 * radians, pitch: -30 * radians, f: 1300, hy: 1180};
const to: YCam = {x: 1.18, y: 1.38, z: .55, yaw: 0, pitch: 0, f: 2550, hy: 760, cx: -25};

export default defineEp33Plate('B05-SH03', {
  
  paper: '#a99f90',
  paint(p, f) {
    const c = shotCamera(from, to, f, 28, 100);
    paintRoom(p, c, {light: 'cool-day', vase: 'absent'});
    paintVaseEvidence(p, c, {chalk: 1, tag: 1});
    paintDustRing(p, c);
    paintPet(p, c, 'som', {view: 'left', state: 'lie', curl: 1, lid: .5, contact: .65}, at, f / 30);
  },
});
