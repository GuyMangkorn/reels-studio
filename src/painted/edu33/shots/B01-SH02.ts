import {lickingAt, paintCatAction} from '../pet-actions';
import {ease, LINEUP_CAM, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

export default defineEp33Plate('B01-SH02', {paint(p, frame) {
  const camera = shotCamera({x: -.32, y: .60, z: 1.15, yaw: 0, pitch: radians(-1), f: 1500, hy: 560}, LINEUP_CAM, frame, 0, 70);
  paintRoom(p, camera, {close: true, chartNumbers: true});
  paintPet(p, camera, 'khaotu', {guilt: 1}, undefined, 0);
  const licks = lickingAt(frame, 2, 28, 54);
  // The paw stays raised at the chin through the three licks and lowers after the last one.
  paintCatAction(p, camera, {frame, lick: (1 - ease(frame, 66, 76)) * (.9 + .1 * licks), tongue: licks});
}});
