import {AbsoluteFill, Easing, interpolate, Sequence} from 'remotion';
import {PhotoAnimal} from './PhotoAnimal';

/** PHOTO-KIT-TEST shot bounds (frames at 30 fps): PK01 front idle, PK02 3q-R bored push-in, PK03 side-L crying. */
export const PHOTO_KIT_TEST_SHOTS = [
  {id: 'PK01', from: 0, frames: 90},
  {id: 'PK02', from: 90, frames: 75},
  {id: 'PK03', from: 165, frames: 75},
] as const;

/**
 * Side-L has no manifest mouth (the face is in profile): the scream sits on the shell front, lower and further back
 * than the eye stalk so the tear stream never reaches it (PNG px, read off the cutout; fix pass 2 Dec 2026).
 */
const SIDE_L_MOUTH = {x: 630, y: 360};
/** Pilot eye size: 2.5 × the kit default, so the eyes read at phone size as in the reference reel. */
const EYE_SCALE = 2.5;

/**
 * Framing (coordinator fix pass, 2 Dec 2026): lead height about 35–40 % of 1920. Walking-leg tips may leave the frame
 * sides; eyes, mouth and shell stay inside, claw tips at most a few px out. Widths are the whole PNG in stage px.
 * PK01 front 0.74 (visible 690 px); PK02 3q-R 0.66 → push-in 1.1 about the face (653 → 718 px);
 * PK03 side-L 0.66 (658 px), claw tip at the left frame edge.
 */
const FLOOR = 1320;
const FRONT = {x: 540, width: 2048 * 0.74};
const THREE_Q = {x: 406, width: 2048 * 0.66};
const SIDE = {x: 617, width: 2048 * 0.66};

/** Composition-clock test of the photo-animal kit on a plain dark-teal gradient (no plate, no captions, no sound). */
export const PhotoKitTest = () => {
  const [a, b, c] = PHOTO_KIT_TEST_SHOTS;
  return <AbsoluteFill style={{background: 'linear-gradient(180deg, #0f5a5e 0%, #0a3d42 55%, #062528 100%)'}}>
    <Sequence from={a.from} durationInFrames={a.frames} name="PK01 front idle">
      <PhotoAnimal id="crab-red" view="front" x={FRONT.x} floorY={FLOOR} width={FRONT.width} motions={['idle']}
        eyes={{scale: EYE_SCALE, mood: 'normal', blink: [36, 72],
          look: f => ({x: interpolate(f, [8, 62], [-1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}), y: 0.1})}}/>
    </Sequence>
    <Sequence from={b.from} durationInFrames={b.frames} name="PK02 3q-R bored push-in">
      <PhotoAnimal id="crab-red" view="3q-R" x={THREE_Q.x} floorY={FLOOR} width={THREE_Q.width} motions={['idle', {type: 'push-in', from: 0, until: b.frames, to: 1.1}]}
        eyes={{scale: EYE_SCALE, mood: 'bored', look: {x: -0.5, y: 0}, blink: [48]}}/>
    </Sequence>
    <Sequence from={c.from} durationInFrames={c.frames} name="PK03 side-L crying">
      <PhotoAnimal id="crab-red" view="side-L" x={SIDE.x} floorY={FLOOR} width={SIDE.width} motions={['idle', {type: 'shake', amount: 9}]}
        eyes={{scale: EYE_SCALE, mood: 'crying', look: {x: -0.4, y: 0}}}
        mouth={{shape: 'open-scream', at: SIDE_L_MOUTH, width: 90, scale: 1.05}}/>
    </Sequence>
  </AbsoluteFill>;
};
