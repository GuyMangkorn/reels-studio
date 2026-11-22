// EDU-EP33-BRIEF-R2 VD33-03–05. Ground anchors are the Space L line-up marks.
import {ANIMALS, drawAnimal, type AnimalAnchors, type AnimalPose} from '../kit/animals';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';

export const KHAOTU = {...ANIMALS['dog-golden'], coat: '#dda84a', soft: true};
export const SOM = {...ANIMALS['cat-orange-tabby'], coat: '#db9b55', soft: true};
export const K: V3 = [-0.32, 0, 0];
export const S: V3 = [0.32, 0, 0];
const SIT = {view: 'front', state: 'sit', seatedFinish: true} as const;

export const paintKhaotu = (p: Painter, c: YCam, pose: Partial<AnimalPose>): AnimalAnchors | undefined => {
  const g = camPoint(c, K);
  if (!g) return;
  const anchors = {} as AnimalAnchors;
  drawAnimal(p, 33004, KHAOTU, g, camUnit(c, K), {...SIT, ...pose}, 0, anchors);
  return anchors;
};

export const paintSom = (p: Painter, c: YCam): AnimalAnchors | undefined => {
  const g = camPoint(c, S);
  if (!g) return;
  const anchors = {} as AnimalAnchors;
  drawAnimal(p, 33005, SOM, g, camUnit(c, S) * 1.6, {...SIT, lid: 0.5}, 0, anchors);
  return anchors;
};
