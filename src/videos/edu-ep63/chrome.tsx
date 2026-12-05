import {AbsoluteFill, getInputProps, Sequence, useCurrentFrame} from 'remotion';
import {Ep48Caption} from '../../painted/edu48/caption';
import {Frame63} from '../../painted/edu63/frame63';
import {SHOT_FNS63} from '../../painted/edu63/registry63';
import {SHOTS63, type Shot63} from '../../painted/edu63/shots63';
import {pose} from './captions';

/**
 * EDU-EP63-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 5 Dec 2026; EDU-EP63-BOARD-R4; pure function of the
 * frame, seek-safe). Each shot is drawn exactly as Boss's QA entry draws it (`Frame63` of `SHOT_FNS63[id](local)` through a Sequence, so the shot
 * clock is local and the replay grade, label and grain are Boss's), then the captions (./captions.ts, EC04, EC05) by `Ep48Caption` on top.
 * Caption backing (R4-19, EC01-EC03): stroke-only except the shots in BOX_SHOTS, which carry the EC02 box at BOX_OPACITY on every card of the shot
 * (recorded in the episode build notes). Hard cuts only. Renders need --gl=angle.
 * Props for measurement stills: `text: false` hides the glyphs (box only), `box: false` drops every box, `box: <0-1>` puts that opacity behind
 * every card of every shot, `caption: false` hides the captions and the channel marks.
 */
export const BOX_OPACITY = 0.5;
export const BOX_SHOTS: readonly Shot63[] = [];

const Shot = ({id, start}: {id: Shot63; start: number}) => {
  const f = useCurrentFrame();
  return <Frame63 id={id} pic={SHOT_FNS63[id](f)} f={f} g={start + f} tag={id} />;
};

export const Edu63Episode = () => {
  const frame = useCurrentFrame();
  const {text = true, box, caption} = getInputProps() as {text?: boolean; box?: boolean | number; caption?: boolean};
  const [id, start, end] = SHOTS63.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS63[SHOTS63.length - 1];
  const p = pose(frame);
  const opacity = box === false ? 0 : typeof box === 'number' ? box : BOX_SHOTS.includes(id) ? BOX_OPACITY : 0;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    <Sequence key={id} from={start} durationInFrames={end - start} layout="none"><Shot id={id} start={start} /></Sequence>
    {caption !== false && p && <Ep48Caption text={p.card[2]} box={opacity} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
