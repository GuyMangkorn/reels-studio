import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {CaptionBox} from '../../painted/kit/screen';
import {EP44_CAPTION_CARDS, pose} from './captions';

/**
 * EDU-EP44-SHORT chrome on the composition clock (Editor, W5.3 draft cut, 24 Nov 2026; every layer a pure function of the frame, so random and backward seeks match):
 * 1. Channel mark `NG Story` (top 128, left 120, 22 px) and `เรื่องสมมุติ` under it (top 166, 28 px) from frame 0 to the last frame (script, no fade).
 * 2. Captions K00A-K26 at the EP26 size (71.4 px, EC04), bottom edge y 1344, fitted into the x 120-888 safe box, EC05 pop-in (captionPose values of EP26).
 * 3. EC02 box: caption-sized (ink width plus 20 px, rounded, blurred), peak opacity BOX_OPACITY (EC03: the lowest that reads on the bright mint/cream caption band),
 *    fading with the card. The inserts' 'ภาพจำลอง' label is the plates' own (no second label here).
 * Props for measurement stills: `text: false` hides the caption text and box, `box: false` hides only the box, `mark: false` hides the mark.
 */
const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4; // 71.4 px
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648; // right edge x864 + 24 px stroke and halo stays inside the x888 safe box
export const BOX_OPACITY = 0.5;
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP44_CAPTION_CARDS.map(([, , text]) => {
  const w = Math.max(...text.split('\n').map((line) => measureText({text: line, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width));
  const sx = Math.min(1, CAPTION_GLYPH_WIDTH / w);
  return [text, {sx, px: w * sx}] as const;
}));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

const Caption = ({text, opacity, dy, scale, box}: {text: string; opacity: number; dy: number; scale: number; box: boolean}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU44 Thai caption widths');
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
    {box && fit && <CaptionBox width={fit.px} lines={text.split('\n').length} opacity={BOX_OPACITY} bottomEdgeY={1344} scale={1.4} />}
    <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
      whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span>
    </div>
  </AbsoluteFill>;
};

export const Edu44Chrome = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const p = text ? pose(frame) : null;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...channelLabelLook('outline', '#fff1da')}}>NG Story</span>}
    {mark && <span lang="th" style={{position: 'absolute', top: 166, left: 120, fontSize: 28, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>เรื่องสมมุติ</span>}
    {p && <Caption text={p.card[2]} opacity={p.opacity} dy={p.dy} scale={p.scale} box={box} />}
  </AbsoluteFill>;
};
