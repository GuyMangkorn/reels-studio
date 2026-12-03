import type {Painter} from '../../kit/painter';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {yaiItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, camMove} from '../plate';
import {paintRingSet} from '../set';

// B01-SH02 [44, 94) "แพ้นมกล่องเดียว": CAM-BOX-MACRO, the plain white milk box with its straw fills the frame like the bucket did; Yai's pink
// blouse soft behind it (cool dark tint). Cool blue-violet fill on the box and a warm bulb rim on its top edge come from `milkLight`.
const ID = 'B01-SH02';
export const cam = (L: number) => ({...camMove([0.8, 0.8, -0.1, 0, 1100, 690, -3], [0.8, 0.8, -0.13, 0, 1100, 690, -3], 50)(L), near: 0.05});
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  const items = [
    yaiItem(ID, {face: 'neutral', faceState: DEADPAN, tint: {to: '#5a5ca8', u: 0.3}, rArm: {to: [0.33, 0.9, -0.46], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.74, 0.76, -0.42], fist: mittenThumbSide('left', 'back')}}),
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.25, crowd: false, water: {level: 0.9}, milkLight: {cool: 0.5, rim: 0.7}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
