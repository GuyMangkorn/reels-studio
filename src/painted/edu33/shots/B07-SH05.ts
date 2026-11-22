import type {YCam} from '../../kit/ycam';
import {paintCatAction} from '../pet-actions';
import {ease, LINEUP_CAM, paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

const to: YCam = {...LINEUP_CAM, x: .10, y: .53, z: 1.40, yaw: Math.PI / 180, f: 1100};

export default defineEp33Plate('B07-SH05', {
  
  paper: '#c9b8a0',
  paint(p, f) {
    const c = shotCamera(LINEUP_CAM, to, f, 0, 74);
    paintRoom(p, c, {chartNumbers: true, light: 'morning', vase: 'replacement', counter: 'fish'});
    const lid = .50 + .50 * (ease(f, 56, 64) - ease(f, 65, 74));
    const look = .55 * (ease(f, 62, 70) - ease(f, 71, 74));
    const lick = ease(f, 71, 74);
    paintPet(p, c, 'khaotu', {guilt: 1 - .70 * ease(f, 40, 70)}, undefined, f / 30);
    paintCatAction(p, c, {frame: f, pose: {lid, catLook: look}, lick});
  },
});
