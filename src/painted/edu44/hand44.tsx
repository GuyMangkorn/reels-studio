import {Hands3D} from '../kit/hand3d';
import {forwardFor, LANDMARKS, specHand} from '../kit/hand-place';
import {MACRO_TONES, macroSkeleton, type HandMacro} from '../kit/hands';
import {FAIR_DIMS} from '../kit/fair-props';
import {SliceLayer3D, sliceFrame, sliceOccluder, type Slice3D} from '../kit/slice3d';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';

// EDU-EP44 G1 five-finger bite hand (Boss W5.2, 2026-11-24): Lek's RIGHT hand pinches the slice's lower-left rim, thumb on the face toward the
// viewer, fingers behind (hand-drawing §4 close shot, §6 `specHand` + `forwardFor`). The slice (A02b, kit slice3d.tsx) draws under `Hands3D`; a
// depth-only disc hides the fingers behind it. The painted arm ends on the hand's wrist (`noHand`, `exact`).

export type BiteHand = {hand: HandMacro; elbow: V3; slice: Slice3D};
/** Slice centre `ctr` facing `normal`; the pinch sits on the rim at `rimDeg` in the slice plane (225 = lower left on screen for a front view). */
export const biteHand = (ctr: V3, normal: V3, o: {bite?: boolean; rimDeg?: number; lean?: number} = {}): BiteHand => {
  const frame = sliceFrame(ctr, normal, o.lean ?? 0), r = FAIR_DIMS.sliceR, a = ((o.rimDeg ?? 225) * Math.PI) / 180;
  const rim: V3 = [0, 1, 2].map((k) => frame.o[k] + r * (Math.cos(a) * frame.x[k] + Math.sin(a) * frame.y[k])) as V3;
  const out: V3 = [0, 1, 2].map((k) => Math.cos(a) * frame.x[k] + Math.sin(a) * frame.y[k]) as V3; // rim outward
  // fingers point in toward the centre (-out); back of the hand chosen so the thumb lands on +z (toward the viewer)
  const back: V3 = [out[1] * frame.z[2] - out[2] * frame.z[1], out[2] * frame.z[0] - out[0] * frame.z[2], out[0] * frame.z[1] - out[1] * frame.z[0]];
  const dir = forwardFor('right', frame.z, [-back[0], -back[1], -back[2]]); // r1 had the thumb behind: the palm side flipped puts it on +z
  const hand = specHand({gesture: 'pinch', side: 'right', forward: dir.forward, back: dir.back, put: {landmark: LANDMARKS.pinch, at: rim}, tone: MACRO_TONES.elder, base: 4600, size: 1.0});
  const w = hand.wrist, elbow: V3 = [w[0] - 0.1, w[1] - 0.2, w[2] - 0.05];
  return {hand, elbow, slice: {frame, bite: o.bite ? Math.PI / 2 : undefined}};
};
export const wristOf = (b: BiteHand): V3 => b.hand.wrist;
export const thumbTip = (b: BiteHand): V3 => macroSkeleton(b.hand).fingers.thumb.joints[3];

export const BiteLayer = ({cam, b}: {cam: YCam; b: BiteHand}) => (
  <>
    <SliceLayer3D cam={cam} slices={[b.slice]} />
    <Hands3D cam={cam} arms={[{hand: b.hand, elbow: b.elbow, handOnly: true}]} occluders={[sliceOccluder(b.slice)]} />
  </>
);

// G5 (batch 2): Yai's RIGHT five-finger salt dip (A05 five-finger, B03-SH01). Same pinch as the bite hand (elder tone, thumb on the slice face
// toward the viewer); the slice turns from lying on the stack (normal up) to upright (normal +z) by the saucer, the pinch walks round the rim
// from the top (90°, the slice hangs edge-down into the salt) to the lower left (225°) for the bite. `slice: false` = the empty pinch before the pick.
export const dipHand = (ctr: V3, normal: V3, rimDeg: number, bite = false): BiteHand => biteHand(ctr, normal, {rimDeg, bite});
export const DipLayer = ({cam, b, slice = true}: {cam: YCam; b: BiteHand; slice?: boolean}) => (
  <>
    {slice && <SliceLayer3D cam={cam} slices={[b.slice]} />}
    <Hands3D cam={cam} arms={[{hand: b.hand, elbow: b.elbow, handOnly: true}]} occluders={slice ? [sliceOccluder(b.slice)] : []} />
  </>
);
