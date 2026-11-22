import type {YCam} from '../../kit/ycam';
import {ease, shotCamera, defineEp33Plate} from '../plate';
import {paintVaseEvidence} from '../room-props';
import {paintRoom} from '../room';

const radians = Math.PI / 180;
const from: YCam = {x: .62, y: .55, z: .90, yaw: 17 * radians, pitch: -18 * radians, f: 1000, hy: 760};
const to: YCam = {x: .70, y: .50, z: .75, yaw: 19 * radians, pitch: -20 * radians, f: 1000, hy: 760};

export default defineEp33Plate('B05-SH01', {
  
  paper: '#a99f90',
  paint(p, f) {
    const c = shotCamera(from, to, f, 0, 62);
    paintRoom(p, c, {light: 'cool-day', vase: 'absent'});
    paintVaseEvidence(p, c, {chalk: ease(f, 44, 56), tag: ease(f, 56, 60)});
  },
});
