import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ep48Caption} from '../../painted/edu48/caption';
import {STORY_FROM} from '../../painted/edu49/shot49';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {pose} from './captions';

/**
 * EDU-EP49-SHORT chrome on the composition clock (Editor, W5.3, 28 Nov 2026; pure function of the frame, seek-safe): channel mark
 * (top 128, left 120), label `เรื่องสมมุติ` under it from STORY_FROM (B02-SH01 f0), captions (./captions.ts, EC04, EC05) drawn by
 * `Ep48Caption`. EC01: stroke alone, except the cards in BOX_CARDS (start frames), which take the EC02 caption-sized box at BOX_OPACITY.
 * Props for measurement stills: `text: false` hides the glyphs, `box: false` the box, `mark: false` the mark and label.
 */
export const BOX_OPACITY = 0.5;
export const BOX_CARDS: ReadonlySet<number> = new Set<number>([]);

export const Edu49Chrome = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const p = pose(frame);
  const look = channelLabelLook('outline', '#2d3540');
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...look}}>{defaultChrome.channelLabel}</span>}
    {mark && frame >= STORY_FROM && <span lang="th" style={{position: 'absolute', top: 164, left: 120, fontSize: 28, whiteSpace: 'nowrap', ...look}}>เรื่องสมมุติ</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[0]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
