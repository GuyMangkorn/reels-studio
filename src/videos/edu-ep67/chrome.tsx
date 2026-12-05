import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, getInputProps, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, defaultChrome, outlineLook} from '../../scenes/media';
import {CaptionBox} from '../../painted/kit/screen';
import {EP67_CAPTION_CARDS, pose} from './captions';

/**
 * EDU-EP67-SHORT chrome on the composition clock (Editor, W5.3a draft cut, 5 Dec 2026; EDU-EP67-BOARD-R3; every layer a pure function of the frame, so random and backward seeks match):
 * 1. Channel mark (top 128, left 120, 22 px) from frame 0 and `เรื่องสมมุติ` under it (top 166, 28 px) from frame LABEL_FROM (B01-SH03 start G 81, storyboard) to the last frame, no fade.
 * 2. Captions (./captions.ts) at CAPTION_SCALE 1.6 (81.6 px, delivery record), bottom edge y 1344, fitted into the x 120-888 safe box, EC05 pop-in.
 * 3. EC01: stroke alone; EC02 box (caption-sized, ink width plus 20 px, rounded, blurred) only for the card IDs in BOX_CARDS at BOX_OPACITY (EC03), fading with the card.
 * Props for measurement stills: `text: false` hides the caption glyphs (the box stays), `box: false` hides only the box, `mark: false` hides the mark and label.
 */
const FONT = 'Noto Sans Thai';
const CAP_SCALE = 1.6;
const FONT_SIZE = CAPTION_FONT_PORTRAIT * CAP_SCALE; // 81.6 px
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 696; // centred on x540: ink right edge x888 (the safe box x120-888, storyboard D9)
export const BOX_OPACITY = 0.5;
export const BOX_OPACITY_UP: Readonly<Record<string, number>> = {K01: 0.7, K02: 0.7, K03: 0.6, K04: 0.6, K04b: 0.65, K05: 0.55, K06: 0.7, K07: 0.7, K08: 0.65, K09: 0.55, K10: 0.65, K11: 0.65, K12: 0.65, K12b: 0.75, K13: 0.7, K14: 0.7, K14b: 0.65, K15: 0.7, K15b: 0.7, K16: 0.7, K16b: 0.7, K17: 0.8, K17b: 0.8, K18: 0.8, K18b: 0.8, K19: 0.65, K19b: 0.6, K23: 0.7, K24: 0.7, K25: 0.65, K25b: 0.7, K26: 0.75, K27: 0.75, K28: 0.7, K29: 0.7, K30: 0.6, K31: 0.65, K31b: 0.65, K32: 0.7, K33: 0.7}; // per card: the lowest alpha that brings the plate under the ink to caption-zone's mean <= 0.25 / p95 <= 0.40 (zone-cards.py on box-less stills, EC03)
export const LABEL_FROM = 81;
// B03-SH04 (K20-K22b) is the dark shelf plate: stroke alone (EC01), plate luma mean 0.13 / p95 0.18 under the ink
export const BOX_CARDS: ReadonlySet<string> = new Set<string>(EP67_CAPTION_CARDS.map(([, , , id]) => id).filter((id) => !['K20', 'K21', 'K21b', 'K22', 'K22b'].includes(id)));
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP67_CAPTION_CARDS.map(([, , text]) => {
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
    const handle = delayRender('EDU67 Thai caption widths');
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
    {box && fit && <CaptionBox width={fit.px} lines={text.split('\n').length} opacity={boxOpacity} bottomEdgeY={1344} scale={CAP_SCALE} />}
    {glyphs && <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
      whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span>
    </div>}
  </AbsoluteFill>;
};

export const Edu67Chrome = () => {
  const frame = useCurrentFrame();
  const {text = true, mark = true, box = true} = getInputProps() as {text?: boolean; mark?: boolean; box?: boolean};
  const p = pose(frame);
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>{defaultChrome.channelLabel}</span>}
    {mark && frame >= LABEL_FROM && <span lang="th" style={{position: 'absolute', top: 166, left: 120, fontSize: 28, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>เรื่องสมมุติ</span>}
    {p && <Caption text={p.card[2]} opacity={p.opacity} dy={p.dy} scale={p.scale} box={box && BOX_CARDS.has(p.card[3])} glyphs={text} boxOpacity={BOX_OPACITY_UP[p.card[3]] ?? BOX_OPACITY} />}
  </AbsoluteFill>;
};
