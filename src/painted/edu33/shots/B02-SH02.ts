import {EXPRESSIONS} from '../../kit/expressions';
import {camPoint} from '../../kit/ycam';
import {K} from '../cast';
import {ease, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {doorLatch, paintRoom} from '../room';
import {DOOR_OWNER_AT, doorAngleAt, paintOwner} from '../room-acting';

export default defineEp33Plate('B02-SH02', {paint(p, frame) {
  const base = shotCamera({x: .30, y: .62, z: 1.30, yaw: radians(-36), pitch: radians(3), f: 900, hy: 900},
    {x: .22, y: .62, z: 1.15, yaw: radians(-35), pitch: radians(3), f: 900, hy: 900}, frame, 54, 80);
  const camera = {...base, f: base.f * (1 + .101 * ease(frame, 8, 14))};
  const doorAngle = doorAngleAt(frame);
  paintRoom(p, camera, {doorAngle});
  const latch = camPoint(camera, doorLatch(doorAngle));
  const dog = camPoint(camera, K);
  const g = camPoint(camera, DOOR_OWNER_AT);
  const speaking = (frame >= 6 && frame < 24) || (frame >= 38 && frame <= 80);
  paintOwner(p, camera, DOOR_OWNER_AT, {
    face: {...EXPRESSIONS.angry, mouth: speaking && frame % 8 < 5 ? 'shout' : EXPRESSIONS.angry.mouth, look: [.58, .35]},
    ...(latch ? {lArm: {to: latch, out: -1}} : {}),
    ...(g && dog && frame >= 6 ? {rArm: {to: [g[0] + (dog[0] - g[0]) * .33, g[1] - 340], finger: true, out: 1}} : {}),
  }, 'P41');
  paintPet(p, camera, 'som');
  paintPet(p, camera, 'khaotu', {guilt: ease(frame, 8, 14), mouth: frame < 8 ? 'open' : 'closed'});
}});
