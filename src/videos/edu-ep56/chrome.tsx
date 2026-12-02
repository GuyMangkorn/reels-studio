import {AbsoluteFill, getInputProps, Sequence, useCurrentFrame} from 'remotion';
import {RefPhotoCard, refCardSchedule} from '../ref-photo-card';
import {ShotFrame56} from '../../painted/edu56/frame56';
import {SHOT_FNS56} from '../../painted/edu56/registry56';
import {FPS56, rangeOf, shotAt, type Shot56} from '../../painted/edu56/shots56';
import {Hud56} from '../../painted/edu56/ui56';
import {Caption56} from './captions';
import {EP56_LINES} from './captions.data';
import {REF_CARDS56} from './ref-cards56';

/**
 * EDU-EP56-LONG picture on the composition clock (Boss A0, W5.2; Editor assembly W5.3, 30 Nov 2026; EDU-EP56-BOARD-R4, 133 shots on
 * [0, 18817), hard cuts). Each shot is the `Pic56` of its local frame (src/painted/edu56/registry56.ts) drawn by `ShotFrame56`, the same
 * component the QA entry uses. Over it: the A7 overlays `Hud56` (channel mark, `เรื่องสมมุติ`, depth gauge, `เสียงจำลอง` chip, phone
 * status; composition frame), the real-photo cards (./ref-cards56.ts on the VOICE-R2 lines; VD56-22), then the captions (./captions.tsx). Pure function of the frame, seek-safe. Renders need --gl=angle.
 * Props for measurement stills: `caption: false`, `hud: false`, `cards: false`.
 */
/** Photo cards resolved on the voice; the card sound (scripts/edu-series/ep56/sound-cues.json `placedFrames`) plays at each `window.from`. */
export const REF56 = refCardSchedule(REF_CARDS56, EP56_LINES, FPS56, (s) => rangeOf(s as Shot56));

const Shot = ({id}: {id: Shot56}) => <ShotFrame56 id={id} pic={SHOT_FNS56[id](useCurrentFrame())} />;

export const Edu56Episode = () => {
  const frame = useCurrentFrame();
  const {caption = true, hud = true, cards = true} = getInputProps() as {caption?: boolean; hud?: boolean; cards?: boolean};
  const [id, start, end] = shotAt(frame);
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    <Sequence key={id} from={start} durationInFrames={end - start} layout="none"><Shot id={id} /></Sequence>
    {hud && <Hud56 frame={frame} />}
    {cards && REF56.placed.map((p) => <RefPhotoCard key={p.card.id} {...p} frame={frame} />)}
    {caption && <Caption56 frame={frame} />}
  </AbsoluteFill>;
};
