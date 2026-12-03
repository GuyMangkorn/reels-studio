import type {Painter} from '../../kit/painter';
import {rec} from '../measure';
import {defineEp57Plate, camAt, ease, type CamMark} from '../plate';
import {paintRingSet} from '../set';

// B05-SH01 [1696, 1780) three chillies, one ice cube: CAM-TOP over the table; hold L 0–28 on Mike's plate (three chillies), ease-in-out truck L 28–49
// (across the pause) to the bucket, hold to L 83. The bucket is empty (level 0) but for one ice cube (Ø 0.04) circling the floor, radius 0.12,
// one turn per 36 f from L 44; the dipper lies on the table where it fell (−0.40, 0.72, −0.20). Red flood 0.30. No count text.
const ID = 'B05-SH01';
const A: CamMark = [-0.75, 2.3, -0.3, 0, 1000, 760, -80], B: CamMark = [-0.05, 2.3, -0.35, 0, 1000, 760, -80];
export const cam = (L: number) => camAt(A, B, ease(L, 28, 49));
export const paint = (p: Painter, L: number) => {
  const c = cam(L);
  paintRingSet(p, c, {red: 0.3, crowd: false, mikeChillies: 3, yaiChillies: 5, dipperAt: [-0.4, 0.72, -0.2],
    water: {level: 0, cube: Math.max(0, L - 44) * ((2 * Math.PI) / 36)}, rec: (kv) => rec(ID, kv)});
};
export default defineEp57Plate(ID, {paper: '#27235a', paint});
