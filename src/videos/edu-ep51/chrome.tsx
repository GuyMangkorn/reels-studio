import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ep48Caption} from '../../painted/edu48/caption';
import {channelLabelLook} from '../../scenes/media';
import {pose, rowShift} from './captions';

/**
 * EDU-EP51-SHORT chrome on the composition clock (Editor, W5.3, 28 Nov 2026; pure function of the frame, seek-safe):
 * channel mark `NG Story` (top 128, left 120); label `เรื่องสมมุติ` under it on [0,1294) and [1507,1765) (off under the torso schematic
 * B04-SH04 and SH05; Film Q1); captions (./captions.ts, EC04, EC05) drawn by `Ep48Caption` (the EDU-EP48 EC01/EC02 card, reused unchanged).
 * EC01: stroke alone, except the cards in BOX_CARDS (start frames), which take the EC02 caption-sized box at BOX_OPACITY.
 * Props for measurement stills: `text: false` hides the glyphs, `box: false` the box, `mark: false` the mark and label.
 */
const LABEL_WINDOWS: readonly (readonly [number, number])[] = [[0, 1294], [1507, 1765]];
export const BOX_OPACITY = 0.6;
export const BOX_CARDS: ReadonlySet<number> = new Set<number>([]);

export const Edu51Chrome = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const p = pose(frame);
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...channelLabelLook('outline', '#fff1da')}}>NG Story</span>}
    {mark && LABEL_WINDOWS.some(([a, b]) => a <= frame && frame < b) && <span lang="th" style={{position: 'absolute', top: 166, left: 120, fontSize: 28, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>เรื่องสมมุติ</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[0]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy + rowShift(frame)} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
