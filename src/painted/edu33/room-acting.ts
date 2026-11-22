import {drawFigure, type FigPose} from '../kit/cast';
import {EXPRESSIONS} from '../kit/expressions';
import type {Painter} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {poseFor} from '../kit/poses';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintKhaotu} from './cast';
import {ease, radians, shotCamera} from './plate';
import {FACE_CAM, paintRoom} from './room';

export const OWNER = PEOPLE['man-crop'];

export const paintOwner = (p: Painter, c: YCam, at: V3, pose: Partial<FigPose> = {}, id: Parameters<typeof poseFor>[0] = 'P01', unitHeight = 0) => {
  const g = camPoint(c, at);
  if (!g) return;
  const unit = camUnit(c, [at[0], at[1] + unitHeight, at[2]]);
  return drawFigure(p, OWNER, g, unit, {...poseFor(id, OWNER, g, unit), face: EXPRESSIONS.angry, ...pose}, p.t);
};

export const paintDogHook = (p: Painter, frame: number) => {
  const camera = shotCamera(FACE_CAM, {...FACE_CAM, z: .84, yaw: 0}, frame, 0, 123);
  const eye = ease(frame, 40, 52) * (1 - ease(frame, 52, 64));
  const ear = ease(frame, 44, 47) * (1 - ease(frame, 49, 54));
  paintRoom(p, camera, true);
  paintKhaotu(p, camera, {guilt: 1, contact: .65, look: -.56 * eye, earLift: .12 * ear,
    lick: ease(frame, 80, 86) * (1 - ease(frame, 86, 92))});
};

export const DOOR_OWNER_AT: V3 = [-1.95, 0, -.85];
export const doorAngleAt = (frame: number) => radians(70) * ease(frame, -1, 4);
