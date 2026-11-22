import {drawFigure} from '../../kit/cast';
import {EXPRESSIONS} from '../../kit/expressions';
import {PEOPLE} from '../../kit/people';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {paintCatAction} from '../pet-actions';
import {ease, paintPet, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

const radians = Math.PI / 180;
const from: YCam = {x: -.25, y: .50, z: 1.10, yaw: -4 * radians, pitch: -2 * radians, f: 1100, hy: 760};
const to: YCam = {x: .32, y: .48, z: .95, yaw: 0, pitch: -2 * radians, f: 1100, hy: 760};
// Closer to the lens than the estimated O3 mark so the rendered chin stays outside the frame.
const ownerAt: V3 = [.05, 0, -.15];
const owner = PEOPLE['man-crop'];

export default defineEp33Plate('B02-SH04', {
  
  paper: '#b9aa91',
  paint(p, f) {
    const c = shotCamera(from, to, f, 0, 60);
    paintRoom(p, c, {chartNumbers: true});
    const ground = camPoint(c, ownerAt);
    if (ground) {
      const unit = camUnit(c, ownerAt);
      const pose = poseFor('P41', owner, ground, unit, 'left');
      drawFigure(p, owner, ground, unit, {...pose, face: EXPRESSIONS.angry}, 0);
    }
    paintPet(p, c, 'khaotu', {guilt: 1}, undefined, f / 30);
    paintCatAction(p, c, {frame: f, pose: {lid: .5}, tufts: 5, fall: ease(f, 74, 84)});
  },
});
