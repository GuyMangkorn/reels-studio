import type {CardsShot} from '../../kit/cards/shot';
import {block, cam} from '../../kit/cards/sets/shapes';
import type {CrimeSet, StageShape} from '../../kit/cards/sets/types';

/** KIT-YARD: a plain daylight yard that only checks the baseline cards through `Stage` (shadows, scale, feet on the ground). Not a production set. */
export const KIT_YARD: CrimeSet = {
  id: 'KIT-YARD', priority: 'P2', states: ['day'], plan: {lead: [0, 0, 0]}, cameras: {front: cam([0, 1.5, 6.9], [0, 0.72, 0], 42, 8)}, still: {camera: 'front'},
  build: () => ({
    sky: '#cfe3ea', fog: {color: '#cfe3ea', near: 14, far: 40}, ground: {color: '#c9b183', size: 60}, ambient: {sky: '#eef4ff', ground: '#b39a6c', intensity: 1.5},
    sun: {dir: [-0.5, 1, 0.6], color: '#fff1d6', intensity: 2.1, castShadow: true, extent: 8}, lights: [],
    shapes: [
      block('wall', [0, 0, -3.2], [14, 1.5, 0.3], '#d9a878'), block('cap', [0, 1.5, -3.2], [14, 0.14, 0.42], '#a8643f'),
      ...[-2.6, 2.9].flatMap((x, i): StageShape[] => [{name: `trunk${i}`, kind: 'cyl', pos: [x, 1, -4.4], size: [0.16, 2], color: '#7a5a3c', castShadow: true}, {name: `crown${i}`, kind: 'sphere', pos: [x, 2.7, -4.4], size: [1.15], color: '#7f9c58', castShadow: true}]),
      block('perch', [1.2, 0, -1.3], [0.16, 0.95, 0.16], '#8a6a48', {castShadow: true}),
    ],
  }),
};
/** Every baseline animal moving and at rest beside two people, 6 s. */
export const KIT_YARD_SHOT: CardsShot = {
  id: 'KIT-CARDS-BASE-STAGE', set: 'KIT-YARD', state: 'day',
  camera: [{f: 0, eye: [0, 1.5, 6.9], look: [0, 0.72, 0], focus: [0, 0.8, 0], fov: 42, fstop: 8}],
  cast: [
    {key: 'girl', line: 'schoolgirl, wave, happy, front', path: [{f: 0, pos: [-0.75, 0, -0.9]}], idle: {seed: 3}, blink: [40, 120], changes: [{f: 60, line: 'schoolgirl, point, happy, front'}]},
    {key: 'man', line: 'big-man, hips, happy, front', path: [{f: 0, pos: [0.42, 0, -1.6]}], idle: {seed: 8}, blink: [70, 150]},
  ],
  animals: [
    {key: 'dog', kind: 'dog', from: [-1.5, 0, 0.5], stop: 84, rest: 'sit', acts: [{f: 96, mouth: 'open'}, {f: 102, mouth: 'closed'}, {f: 108, mouth: 'open'}, {f: 114, mouth: 'closed'}, {f: 132, view: 'front'}], blink: [150], idle: {seed: 1}},
    {key: 'cat', kind: 'cat', from: [0.95, 0, -0.2], stop: 0, restView: 'left', acts: [{f: 90, view: 'front'}, {f: 120, mouth: 'open'}, {f: 132, mouth: 'closed'}], blink: [30, 110], idle: {seed: 2}},
    {key: 'hen', kind: 'chicken', from: [0.25, 0, 1.35], dir: -1, stop: 72, acts: [{f: 84, pose: 'peck'}, {f: 92, pose: 'stand'}, {f: 98, pose: 'peck'}, {f: 110, pose: 'stand'}]},
    {key: 'chick', kind: 'chicken', from: [0.75, 0, 1.5], dir: -1, stop: 90, scale: 0.5, colors: {main: '#f2cf5a', belly: '#dfb53f'}},
    {key: 'bird', kind: 'bird', from: [-1.6, 1.35, -0.4], speed: 1.2, rise: 0.08, t0: 0},
    {key: 'sparrow', kind: 'bird', from: [1.2, 0.95, -1.3], stop: 0, restView: 'left', acts: [{f: 50, view: 'front'}]},
    {key: 'snake', kind: 'snake', from: [1.3, 0, 2.0], dir: -1, scale: 0.8},
    {key: 'lizard', kind: 'basilisk', from: [-1.4, 0, 2.2], speed: 0.5, phaseF: 2, stop: 120, turnHead: 132},
  ],
};
