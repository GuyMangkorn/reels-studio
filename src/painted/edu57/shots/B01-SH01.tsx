import type {Painter} from '../../kit/painter';
import {DEADPAN} from '../../kit/faces-edu41';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {yaiItem} from '../figs';
import {rec} from '../measure';
import {defineEp57Plate, camMove, span} from '../plate';
import {paintRingSet} from '../set';

// B01-SH01 [0, 44) frame 0: CAM-BUCKET-MACRO, the 0.73 m bucket (water 0.90, ice bobbing, three condensation drops, the dipper hooked on the rim)
// fills the centre, the milk box small beyond it; Yai sits exactly behind the bucket (drawn, so the blouse check is real; Mike is not drawn: no figure in frame), red flood 0.25.
const ID = 'B01-SH01';
export const cam = camMove([-0.7, 1.05, 0.35, 42, 900, 900, -3], [-0.62, 1.05, 0.28, 44, 900, 900, -3], 44);
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  const items = [
    yaiItem(ID, {face: 'neutral', faceState: DEADPAN, tint: {to: '#7a86d8', u: 0.1}, rArm: {to: [0.33, 0.9, -0.46], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.74, 0.76, -0.42], fist: mittenThumbSide('left', 'back')}}),
  ];
  paintRingSet(p, c, {extra: items, behind: true, red: 0.25, crowd: false, water: {level: 0.9, t: L, drip: span(L, 0, 43)}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
