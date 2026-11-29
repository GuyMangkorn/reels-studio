import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ep48Caption} from '../../painted/edu48/caption';
import {LookPicture, STORY_LABEL} from '../../painted/edu52/look';
import {easyShots} from '../../painted/edu52/shots-easy';
import {hardShots} from '../../painted/edu52/shots-hard';
import {SHOTS52} from '../../painted/edu52/shots52';
import {channelLabelLook} from '../../scenes/media';
import {pose} from './captions';

/**
 * EDU-EP52-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 29 Nov 2026; EDU-EP52-BOARD-R6; pure function of
 * the frame, seek-safe). The shots are `Look`s with their own BrushCanvas and three.js cup (src/painted/edu52), not registry plates, so
 * the episode overlay `edu52` draws the shot picture for the current frame over 24 empty timeline scenes (hard cuts; the B03-SH01
 * dissolve is inside its Look). Chrome: channel mark `NG Story`; label `เรื่องสมมุติ` from the Look (global 167 to the end). Captions:
 * ./captions.ts (EC04, EC05) drawn by `Ep48Caption`. EC01: stroke alone, except the card IDs in BOX_CARDS (EC02 box at BOX_OPACITY).
 * Props for measurement stills: `text: false` hides the glyphs, `box: false` the box, `mark: false` the mark and label.
 */
export const BOX_OPACITY = 0.6;
export const BOX_CARDS: ReadonlySet<string> = new Set<string>([]);

export const Edu52Episode = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const [id, start] = SHOTS52.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS52[SHOTS52.length - 1];
  const look = (hardShots[id] ?? easyShots[id])!(frame - start);
  const p = pose(frame);
  const lab = {position: 'absolute', left: 120, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')} as const;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif", background: look.paper}}>
    <LookPicture look={look} />
    {mark && <span lang="th" style={{...lab, top: 128, fontSize: 22}}>NG Story</span>}
    {mark && look.label && <span lang="th" style={{...lab, top: 166, fontSize: 28}}>{STORY_LABEL}</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[3]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
