import type {Painter} from '../../kit/painter';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {yaiItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, camMove} from '../plate';
import {paintRingSet} from '../set';

// B04-SH03 [1479, 1554) "นมจืดดับเผ็ดได้ดีกว่าน้ำเปล่า": CAM-BOX-TROPHY, low, the plain milk box alone in a warm key (no glints), the background one step
// darker (`dim`), Yai soft and dark behind it, bulbs behind like a trophy shelf. No hand, no text. Red flood 0.80 stays at the left edge.
const ID = 'B04-SH03';
export const cam = (L: number) => ({...camMove([0.8, 0.8, 0.05, 0, 1000, 700, 3], [0.8, 0.79, -0.05, 0, 1000, 700, 3], 75)(L), near: 0.05});
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  const items = [yaiItem(ID, {face: 'neutral', faceState: DEADPAN, tint: {to: '#1c1830', u: 0.55}, rArm: {to: [0.33, 0.9, -0.46], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.74, 0.76, -0.42], fist: mittenThumbSide('left', 'back')}})];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.8, crowd: false, dim: 0.3, water: {level: 0.35}, milkLight: {warm: 1, rim: 0.8}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
