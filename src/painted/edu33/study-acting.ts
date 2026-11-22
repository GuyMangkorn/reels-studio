import {drawAnimal, type AnimalAnchors, type AnimalPose} from '../kit/animals';
import {drawFigure, type CastDef, type FigPose} from '../kit/cast';
import {EXPRESSIONS} from '../kit/expressions';
import type {Painter} from '../kit/painter';
import {poseFor} from '../kit/poses';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {ease, position} from './plate';
import {STUDY_DOG_A, STUDY_DOG_AT, STUDY_DOG_B} from './study';

export const paintStudyDog = (p: Painter, c: YCam, pose: Partial<AnimalPose> = {}, variant: 'A' | 'B' = 'A', clock = p.t) => {
  const g = camPoint(c, STUDY_DOG_AT);
  if (!g) return {};
  const anchors: AnimalAnchors = {};
  drawAnimal(p, variant === 'A' ? 34230 : 34231, variant === 'A' ? STUDY_DOG_A : STUDY_DOG_B,
    g, camUnit(c, STUDY_DOG_AT), {view: 'front', state: 'sit', contact: .65, seatedFinish: true, ...pose}, clock, anchors);
  return anchors;
};

export const studyFigure = (p: Painter, c: YCam, cast: CastDef, at: V3, pose: Partial<FigPose>,
  id: Parameters<typeof poseFor>[0] = 'P01') => {
  const ground = camPoint(c, at);
  if (!ground) return;
  const unit = camUnit(c, at);
  return drawFigure(p, cast, ground, unit, {...poseFor(id, cast, ground, unit), face: EXPRESSIONS.neutral, ...pose}, p.t);
};

export const walkBetween = (a: V3, b: V3, frame: number, start: number, end: number) => {
  const u = ease(frame, start, end);
  return {at: position(a, b, u), walk: Math.hypot(b[0] - a[0], b[2] - a[2]) * u / 1.1,
    stride: ease(frame, start, start + 6) * (1 - ease(frame, end - 6, end))};
};

export const STUDY_DOOR: V3 = [1.25, 0, -1.90];
