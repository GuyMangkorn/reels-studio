import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, getInputProps, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, defaultChrome, outlineLook} from '../../scenes/media';
import {CaptionBox} from '../../painted/kit/screen';
import {EP57_CAPTION_CARDS, pose} from './captions';

/**
 * EDU-EP57-SHORT chrome on the composition clock (Editor, W5.3 draft cut, 3 Dec 2026; EDU-EP57-BOARD-R2; every layer a pure function of the frame, so random and backward seeks match):
 * 1. Channel mark (top 128, left 120, 22 px) from frame 0 and `เรื่องสมมุติ` under it (top 166, 28 px) from frame LABEL_FROM (L02's first syllable, storyboard) to the last frame, no fade.
 * 2. Captions (./captions.ts) at the EP26 size (71.4 px, EC04), bottom edge y 1344, fitted into the x 120-888 safe box, EC05 pop-in.
 * 3. EC01: stroke alone; EC02 box (caption-sized, ink width plus 20 px, rounded, blurred) only for the card IDs in BOX_CARDS at BOX_OPACITY (EC03), fading with the card.
 * Props for measurement stills: `text: false` hides the caption glyphs (the box stays), `box: false` hides only the box, `mark: false` hides the mark and label.
 */
const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4; // 71.4 px
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648; // right edge x864 + 24 px stroke and halo stays inside the x888 safe box
export const BOX_OPACITY = 0.5;
export const BOX_OPACITY_UP: Readonly<Record<string, number>> = {K06: 0.65, K07: 0.65, K11: 0.65, K18a: 0.65, K18b: 0.65}; // brightest plates under the ink (EC03: the lowest that reads)
export const LABEL_FROM = 98;
export const BOX_CARDS: ReadonlySet<string> = new Set<string>(['K05', 'K06', 'K07', 'K08', 'K09', 'K10', 'K11', 'K12', 'K14', 'K15', 'K16', 'K17', 'K18a', 'K18b', 'K19', 'K22', 'K23', 'K26', 'K27', 'K30a', 'K30b', 'K31', 'K32b']);
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP57_CAPTION_CARDS.map(([, , text]) => {
  const w = Math.max(...text.split('\n').map((line) => measureText({text: line, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width));
  const sx = Math.min(1, CAPTION_GLYPH_WIDTH / w);
  return [text, {sx, px: w * sx}] as const;
}));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

const Caption = ({text, opacity, dy, scale, box, glyphs, boxOpacity}: {text: string; opacity: number; dy: number; scale: number; box: boolean; glyphs: boolean; boxOpacity: number}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU57 Thai caption widths');
    let live = true;
    fontReady.then(() => {
      if (!live) return;
      cachedWidths ??= fitWidths();
      setWidths(cachedWidths);
      continueRender(handle);
    }).catch((reason: unknown) => {
      if (live) cancelRender(reason instanceof Error ? reason : new Error(String(reason)));
    });
    return () => {
      live = false;
      continueRender(handle);
    };
  }, [cancelRender, continueRender, delayRender, widths]);
  if (!widths) return null;
  const fit = widths.get(text);
  const sx = fit?.sx ?? 1; // a card wider than the safe box shrinks as a whole, never squeezes sideways
  return <AbsoluteFill style={{opacity, transform: `translateY(${dy}px) scale(${scale})`, transformOrigin: '540px 1272px'}}>
    {box && fit && <CaptionBox width={fit.px} lines={text.split('\n').length} opacity={boxOpacity} bottomEdgeY={1344} scale={1.4} />}
    {glyphs && <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
      whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span>
    </div>}
  </AbsoluteFill>;
};

export const Edu57Chrome = () => {
  const frame = useCurrentFrame();
  const {text = true, mark = true, box = true} = getInputProps() as {text?: boolean; mark?: boolean; box?: boolean};
  const p = pose(frame);
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>{defaultChrome.channelLabel}</span>}
    {mark && frame >= LABEL_FROM && <span lang="th" style={{position: 'absolute', top: 166, left: 120, fontSize: 28, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>เรื่องสมมุติ</span>}
    {p && <Caption text={p.card[2]} opacity={p.opacity} dy={p.dy} scale={p.scale} box={box && BOX_CARDS.has(p.card[3])} glyphs={text} boxOpacity={BOX_OPACITY_UP[p.card[3]] ?? BOX_OPACITY} />}
  </AbsoluteFill>;
};
