import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {CaptionBox} from '../../painted/kit/screen';
import {CHANNEL_MARKS} from '../types';
import {EP42_CAPTION_CARDS} from './captions';
import {EDU42_TIMING} from './timing';

const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4; // EP26 size, 71.4 px (EC04)
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648; // right edge x864 + 24 px for stroke and halo stays inside the x888 safe box
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP42_CAPTION_CARDS.map(([, , text]) => {
  const w = Math.max(...text.split('\n').map(line => measureText({text: line, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width));
  const sx = Math.min(1, CAPTION_GLYPH_WIDTH / w);
  return [text, {sx, px: w * sx}] as const;
}));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

/** EC02 fitted caption box peak opacity by shot (0 or absent = stroke only, EC01). Set only where the phone-size check fails; judged frames in build-notes. */
const BOX: Readonly<Record<string, number>> = {};
const shotAt = (frame: number) => EDU42_TIMING.find(([, start, end]) => start <= frame && frame < end)?.[0];

// EC05 pop-in (the EDU-EP26 values), pure function of the composition frame: 5 f ease-out rise 22 px, scale 0.9 -> 1, opacity 0 -> 1 in 3 f; a card followed at once by another
// is replaced; the last card fades out over 4 f; the card at frame 0 is at rest.
const POP_IN = 5, POP_OPA = 3, POP_OUT = 4, RISE = 22, FROM = 0.9;
const pose = (frame: number) => {
  const i = EP42_CAPTION_CARDS.findIndex(([a, b]) => a <= frame && frame < b);
  if (i < 0) return undefined;
  const [from, to, text] = EP42_CAPTION_CARDS[i];
  if (from === 0) return {text, opacity: 1, dy: 0, scale: 1};
  const k = frame - from, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN), 3);
  const followed = EP42_CAPTION_CARDS.some(([a]) => a === to);
  const out = followed ? 1 : Math.min(1, (to - frame) / POP_OUT);
  return {text, opacity: Math.min(1, (k + 1) / POP_OPA) * out, dy: (1 - e) * RISE, scale: FROM + (1 - FROM) * e};
};

const Caption = ({text, boxOpacity, dy, scale, opacity}: {text: string; boxOpacity: number; dy: number; scale: number; opacity: number}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU42 Thai caption widths');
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
    {fit && boxOpacity > 0 && <CaptionBox width={fit.px} lines={text.split('\n').length} opacity={boxOpacity} bottomEdgeY={1344} scale={1.4} />}
    <div lang="th" style={{position: 'absolute', bottom: 576, left: CAPTION_MID_X, transform: `translateX(-50%) scale(${sx})`, transformOrigin: '50% 100%',
      whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span>
    </div>
  </AbsoluteFill>;
};

/** EDU-EP42-SHORT chrome on the composition clock: channel mark and the story label from frame 0 to the end (the fiction label is `เรื่องสมมุติ`), stroke-only captions (EC01). */
export const Edu42Chrome = ({text = true, mark = true, box = true}: {text?: boolean; mark?: boolean; box?: boolean}) => {
  const frame = useCurrentFrame();
  const p = text ? pose(frame) : undefined;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...channelLabelLook('outline', '#fff1da')}}>{CHANNEL_MARKS.edu}</span>}
    {mark && <span lang="th" style={{position: 'absolute', top: 170, left: 120, fontSize: 24, ...channelLabelLook('outline', '#fff1da')}}>เรื่องสมมุติ</span>}
    {p && <Caption text={p.text} boxOpacity={box ? BOX[shotAt(frame) ?? ''] ?? 0 : 0} dy={p.dy} scale={p.scale} opacity={p.opacity} />}
  </AbsoluteFill>;
};
