// EDU-EP56-LONG C01-S02-SH06 [1182, 1305), SET01-D, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH06.md). Boss G02
// (30 Nov 2026). Insert: Tom's RIGHT hand offers the white foam cup to the lens, `สู้ ๆ` legible (UT02); f85-97 the cup comes 0.05 m closer. L010.
// Camera SET01-D pushed from 0.55 to 0.45 m off the cup. Tom stands off frame left, beside the lens, facing across the frame (-x): his right
// arm comes in from the left edge, elbow low, palm up under the cup, fingers curled up round its foot on the far side, thumb up its near side
// toward the lens. Five fingers at 0.5 m: `Hands3D` (hand-drawing s.4); the cup is painted (props-top `paintCupAt`) and a depth-only capsule
// along its axis hides the fingers behind it. Order: back plate, cup (canvas), 3D arm and hand over it.
import {elbowIK, LANDMARKS, specHand, toneFromSkin} from '../../kit/hand-place';
import {macroSkeleton} from '../../kit/hands';
import {camPoint} from '../../kit/ycam';
import {lens56, TOM} from '../cast56';
import {CUP56, paintCupAt} from '../props-top';
import {HAND_D, paintBoatBack} from '../set-boat';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import type {V3} from '../../kit/space';

const N = 123;
/** The insert's x: the cabin door (x 0.1-0.95) is behind the cup, a plain grey field; at A2's `HAND_D` x the extinguisher sat beside the cup. */
const X = 0.4;
/** Tom's right shoulder, off frame left beside the lens (his card: shoulder 1.26 m; bones 0.297 + 0.253 m, boss-a1.md). */
const SHOULDER: V3 = [X + 0.5, 1.26, HAND_D[2] - 0.08];
const BONES: [number, number] = [0.297, 0.253];
const TONE = toneFromSkin(TOM.head.skin, TOM.outfit.sleeve);
const SIZE = 1.15;

export const shot = (local: number): Pic56 => {
  const cz = mix(HAND_D[2] - 0.55, HAND_D[2] - 0.45, easeIO(local / (N - 1))), c = lens56(X, 1.2, cz, 180);
  const near = seg(local, 85, 97), squeeze = Math.max(0, 1 - Math.abs(local - 6) / 6);
  // the cup: foot on Tom's palm, centre above it; it comes 0.05 m toward the lens at f91
  const cup: V3 = [X + 0.01, HAND_D[1] + 0.03, HAND_D[2] - 0.05 * near];
  const foot: V3 = [cup[0], cup[1] - CUP56.h / 2, cup[2]], rim: V3 = [cup[0], cup[1] + CUP56.h / 2, cup[2]];
  // palm up (back down), fingers along -x (across the frame, away from Tom), so the thumb points at the lens (-z); a squeeze curls 2 mm tighter
  const hand = specHand({gesture: 'cupped', side: 'right', forward: [-1, 0.25, 0.05], back: [0.05, -1, 0.1], size: SIZE, tone: TONE, base: 4200,
    put: {landmark: (sk) => LANDMARKS.rest(sk, 0.028), at: [foot[0] - 0.015, foot[1] + 0.026 - 0.002 * squeeze, foot[2]]}});
  const sk = macroSkeleton(hand), elbow = elbowIK(SHOULDER, hand.wrist, [0.2, -1, 0.4], BONES[0], BONES[1]);
  return {paper: '#86aed3',
    hands3d: {cam: c, arms: [{hand, elbow, shoulder: SHOULDER, sleeve: TOM.outfit.sleeve}], occluders: [{capsule: [[foot[0], foot[1] + 0.03, foot[2]], [rim[0], rim[1] - 0.03, rim[2]]], r: 0.03}]},
    log: {thumbTip: camPoint(c, LANDMARKS.thumbTip(sk))?.map(Math.round), indexTip: camPoint(c, LANDMARKS.indexTip(sk))?.map(Math.round),
      wrist: camPoint(c, hand.wrist)?.map(Math.round), elbow: camPoint(c, elbow)?.map(Math.round), reach: Math.round(Math.hypot(...SHOULDER.map((v, i) => v - hand.wrist[i])) * 1000) / 1000},
    paint: (p) => {
      paintBoatBack(p, c);
      const r = paintCupAt(p, c, cup, {}, 59300);
      return {cupTop: r?.top.map(Math.round), cupBot: r?.bot.map(Math.round), cupPx: r ? Math.round(r.bot[1] - r.top[1]) : null};
    }};
};
