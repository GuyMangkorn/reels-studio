import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {EP33_CAPTION_CARDS} from './captions';

const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4;
// Captions centre on the frame (x540; user, 22 Nov 2026). The right edge stays inside the safe box (x888) with 24 px for stroke and halo: half width 324.
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648;
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP33_CAPTION_CARDS.map(([, , text]) => [
  text, Math.min(1, CAPTION_GLYPH_WIDTH / measureText({text, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width),
]));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

const Caption = ({text}: {text: (typeof EP33_CAPTION_CARDS)[number][2]}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU33 Thai caption widths');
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
  // A card wider than the safe box shrinks as a whole (same x and y scale), so glyph shapes stay undistorted; it never squeezes sideways.
  const sx = widths.get(text) ?? 1;
  return <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
    whiteSpace: 'nowrap', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
    <span style={outlineLook()}>{text}</span>
  </div>;
};

export const Edu33Chrome = ({text = true, mark = true}: {text?: boolean; mark?: boolean}) => {
  const frame = useCurrentFrame();
  const card = text ? EP33_CAPTION_CARDS.find(([start, end]) => start <= frame && frame < end) : undefined;
  const label = frame < 90 ? 'เรื่องสมมุติ' : frame >= 560 && frame < 1179 ? 'งานวิจัยจริง' : null;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22,
      ...channelLabelLook('outline', '#fff1da')}}>@TamMaiLa</span>}
    {mark && label && <span lang="th" style={{position: 'absolute', top: 170, left: 120, fontSize: 24,
      ...channelLabelLook('outline', '#fff1da')}}>{label}</span>}
    {card && <Caption text={card[2]} />}
  </AbsoluteFill>;
};
