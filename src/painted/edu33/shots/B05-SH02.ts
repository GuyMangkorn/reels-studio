import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {ease, paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

const radians = Math.PI / 180;
const at: V3 = [-1.6, 0, -.35];
const from: YCam = {x: -.75, y: .62, z: .95, yaw: -38 * radians, pitch: -2 * radians, f: 1120, hy: 900};
const to: YCam = {x: -.85, y: .62, z: .75, yaw: -34 * radians, pitch: -2 * radians, f: 1120, hy: 900};

export default defineEp33Plate('B05-SH02', {
  
  paper: '#a99f90',
  paint(p, f) {
    const c = shotCamera(from, to, f, 0, 84);
    const motion = ease(f, 10, 15) - ease(f, 35, 40) + ease(f, 52, 56) - ease(f, 65, 70);
    paintRoom(p, c, {light: 'cool-day', vase: 'absent', knobAngle: 8 * radians * motion * Math.sin(f * .72)});
    // The dog kit's guilt expression is currently a front seated pose.
    paintPet(p, c, 'khaotu', {guilt: 1, look: -.40}, at, f / 30);
  },
});
