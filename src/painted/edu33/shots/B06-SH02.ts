import {EXPRESSIONS} from '../../kit/expressions';
import {camPoint} from '../../kit/ycam';
import {ease, paintPet, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintOwner} from '../room-acting';
import {paintRoom} from '../room';
import {CAMERA_M, STOOL_AT, paintHomeCamera, paintStepStool} from '../room-props';

export default defineEp33Plate('B06-SH02', {paper: '#2c3a52', paint(p, frame) {
  // Keep Khaotu below frame until the tilt starts, without moving his floor mark.
  const c = shotCamera({x: -1.45, y: .45, z: 1.65, yaw: radians(-140), pitch: radians(49), f: 950, hy: 1024},
    {x: -1.50, y: .45, z: 1.72, yaw: radians(-145), pitch: radians(-2), f: 1050, hy: 960}, frame, 28, 56);
  paintRoom(p, c, {light: 'night', front: true});
  paintStepStool(p, c);
  const screw = camPoint(c, [CAMERA_M[0] + .04, CAMERA_M[1] + .025, CAMERA_M[2] + .035]);
  const brace = camPoint(c, [CAMERA_M[0] + .19, CAMERA_M[1] - .10, CAMERA_M[2] + .07]);
  const at = [STOOL_AT[0], .45, STOOL_AT[2]] as [number, number, number];
  const feet = camPoint(c, at);
  const mirror = ([x, y]: [number, number]): [number, number] => [2 * (feet?.[0] ?? x) - x, y];
  paintOwner(p, c, at, {view: 'back', headTilt: .14, face: EXPRESSIONS.neutral,
    ...(screw ? {rArm: {to: mirror(screw)}} : {}), ...(brace ? {lArm: {to: mirror(brace)}} : {})}, 'P01', .48);
  paintHomeCamera(p, c, frame >= 24);
  const face = ease(frame, 56, 62);
  paintPet(p, c, 'khaotu', {look: -.5 * (1 - face), earLift: .6 * (1 - face), guilt: face}, [-2.05, 0, 2.60], 0);
}});
