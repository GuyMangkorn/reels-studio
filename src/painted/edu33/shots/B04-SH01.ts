import type {YCam} from '../../kit/ycam';
import {ease, shotCamera, defineEp33Plate} from '../plate';
import {paintFishTailEvidence} from '../room-props';
import {paintRoom} from '../room';

const radians = Math.PI / 180;
const from: YCam = {x: -.20, y: 1.20, z: .35, yaw: 103 * radians, pitch: -6 * radians, f: 1000, hy: 900};
const to: YCam = {x: 0, y: 1.12, z: .35, yaw: 98 * radians, pitch: -38 * radians, f: 1000, hy: 900};

export default defineEp33Plate('B04-SH01', {
  
  paper: '#a49b8e',
  paint(p, f) {
    const c = shotCamera(from, to, f, 20, 64);
    const rock = .19 * (ease(f, 6, 9) - 1.5 * ease(f, 9, 12) + .5 * ease(f, 12, 14));
    paintRoom(p, c, {light: 'cool-day', counter: 'empty', plateRock: rock});
    paintFishTailEvidence(p, c, {chalk: 1, tag: 1, flop: ease(f, 64, 67) - ease(f, 67, 72), flatTag: true});
  },
});
