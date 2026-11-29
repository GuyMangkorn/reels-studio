import {AbsoluteFill, getInputProps, useCurrentFrame} from 'remotion';
import {Ep48Caption} from '../../painted/edu48/caption';
import {LookPicture, STORY_LABEL} from '../../painted/edu53/look';
import {shotFn} from '../../painted/edu53/shots-map';
import {labelOn, SHOTS53} from '../../painted/edu53/shots53';
import {channelLabelLook} from '../../scenes/media';
import {pose} from './captions';

/**
 * EDU-EP53-SHORT picture, chrome and captions on the composition clock (Editor, W5.3, 29 Nov 2026; EDU-EP53-BOARD-R2; pure function of
 * the frame, seek-safe). The shots are `LookDef`s (src/painted/edu53), not registry plates, so the episode overlay `edu53` draws the
 * shot picture for the current frame over 21 empty timeline scenes (hard cuts; B03-SH02's dissolve is inside its look). Chrome: channel
 * mark `NG Story`; label `เรื่องสมมุติ` from global 88. Captions: ./captions.ts (EC04, EC05) drawn by `Ep48Caption`. EC01: stroke alone,
 * except the card IDs in BOX_CARDS (EC02 box at BOX_OPACITY). Input props for measurement stills: `text: false` hides the glyphs,
 * `box: false` the box, `mark: false` the mark and label.
 */
export const BOX_OPACITY = 0.5;
export const BOX_CARDS: ReadonlySet<string> = new Set<string>([]);

export const Edu53Episode = () => {
  const frame = useCurrentFrame();
  const {text = true, mark = true, box = true} = getInputProps() as {text?: boolean; mark?: boolean; box?: boolean};
  const [id, start] = SHOTS53.find(([, a, b]) => a <= frame && frame < b) ?? SHOTS53[SHOTS53.length - 1];
  const look = shotFn(id)!(frame - start);
  const p = pose(frame);
  const lab = {position: 'absolute', left: 120, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#2f4a2a')} as const;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif", background: look.paper}}>
    <LookPicture look={look} />
    {mark && <span lang="th" style={{...lab, top: 128, fontSize: 22}}>NG Story</span>}
    {mark && labelOn(frame) && <span lang="th" style={{...lab, top: 166, fontSize: 28}}>{STORY_LABEL}</span>}
    {p && <Ep48Caption text={p.card[2]} box={box && BOX_CARDS.has(p.card[3]) ? BOX_OPACITY : 0} opacity={p.opacity} dy={p.dy} scale={p.scale} showText={text} />}
  </AbsoluteFill>;
};
