import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {CaptionBox} from '../../painted/kit/screen';
import {EP38_CAPTION_CARDS} from './captions';
import {EDU38_TIMING} from './timing';

const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4; // EP26 size, 71.4 px
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648; // right edge x864 + 24 px for stroke and halo stays inside the x888 safe box
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP38_CAPTION_CARDS.map(([, , text]) => {
  const w = Math.max(...text.split('\n').map(line => measureText({text: line, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width));
  const sx = Math.min(1, CAPTION_GLYPH_WIDTH / w);
  return [text, {sx, px: w * sx}] as const;
}));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

/** Fitted caption box peak opacity by shot (0 = stroke only). User, 22 Nov 2026: no full-width band; a box only where the stroke alone fails. Values and judged frames: build-notes. */
const BOX: Readonly<Record<string, number>> = {'B05-SH02': 0.15};
const shotAt = (frame: number) => EDU38_TIMING.find(([, start, end]) => start <= frame && frame < end)?.[0];

const Caption = ({text, opacity}: {text: string; opacity: number}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU38 Thai caption widths');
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
  return <>
    {fit && opacity > 0 && <CaptionBox width={fit.px} lines={text.split('\n').length} opacity={opacity} bottomEdgeY={1344} scale={1.4} />}
    <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
    whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
    <span style={outlineLook()}>{text}</span>
  </div>
  </>;
};

export const Edu38Chrome = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const card = text ? EP38_CAPTION_CARDS.find(([start, end]) => start <= frame && frame < end) : undefined;
  const opacity = box ? BOX[shotAt(frame) ?? ''] ?? 0 : 0;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...channelLabelLook('outline', '#fff1da')}}>@TamMaiLa</span>}
    {mark && <span lang="th" style={{position: 'absolute', top: 170, left: 120, fontSize: 24, ...channelLabelLook('outline', '#fff1da')}}>แต่งเติมจากเรื่องจริง</span>}
    {card && <Caption text={card[2]} opacity={opacity} />}
  </AbsoluteFill>;
};
