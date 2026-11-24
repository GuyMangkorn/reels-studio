import {LANDMARKS} from '../../kit/hand-place';
import {macroSkeleton} from '../../kit/hands';
import {bodyDir, type Body, type MidPlaced} from '../../kit/mid-hands';
import type {V3} from '../../kit/space';
import {FOOT_HIPS, MOUTH_UP, sitPt, type SitHand} from '../situp';

// EDU-EP42 W5.2 batch 3: hand specs shared by the sit-up shots (B05-SH03 mug/thermos, B05-SH04 palm, B06-SH03 mouth clamp). Body frame of
// `placeMidHand`: x outward for that side, y up, z toward the lens; `f` the finger direction, `b` the back of the hand.
export const H = FOOT_HIPS;
/** The mug's resting spot on the groundsheet (B05-SH03 touch-down, B05-SH04, B06-SH03): in front of his left hip, just off the bag. */
export const MUG_DOWN: V3 = [-0.25, 0.19, 0.22]; // standing on the bag over his lap, left of centre (the sheet's (-0.10, 0, 0.35) lies on the bag lap; 0.15 m back so it stays in frame at the B05-SH04 end)
export const MOUTH: V3 = sitPt(H, 0.13, MOUTH_UP, 0.03);
/** Power grip round an upright cylinder of radius r centred at `at`: back of the hand outward, fingers toward the lens wrapping round. */
export const gripAt = (at: V3, r: number, tilt = 0): SitHand => ({gesture: 'grip', put: {landmark: (sk) => LANDMARKS.grip(sk, r), at}, f: [-0.15, 0, 1], b: [Math.cos(tilt), Math.sin(tilt), 0.15]});
/** World centre of the cylinder in a placed grip. */
export const gripCentre = (q: MidPlaced, r: number): V3 => LANDMARKS.grip(macroSkeleton(q.hand), r);
/** Body-frame direction to world for one side (x outward for that side). */
export const sideDir = (b: Body, side: 'right' | 'left', [x, y, z]: V3): V3 => bodyDir(b, [side === 'right' ? x : -x, y, z]);
