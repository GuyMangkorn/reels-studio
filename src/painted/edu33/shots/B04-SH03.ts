import {paintEyeHighlights} from '../pet-actions';
import {K} from '../cast';
import {camUnit} from '../../kit/ycam';
import {ease, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

export default defineEp33Plate('B04-SH03', {paint(p, frame) {
  const camera = shotCamera({x: -.32, y: .62, z: 1, yaw: radians(-3), pitch: radians(-1), f: 1500, hy: 560},
    {x: -.32, y: .60, z: .90, yaw: radians(2), pitch: radians(-1), f: 1500, hy: 560}, frame, 0, 130);
  const bow = ease(frame, 105, 117);
  paintRoom(p, camera, true);
  const anchors = paintPet(p, camera, 'khaotu', {guilt: 1, mouth: 'closed', headDown: .19 * bow, roll: 4 * bow}, undefined, 0);
  if (anchors) paintEyeHighlights(p, anchors, camUnit(camera, K), ease(frame, 20, 40), true);
}});
