import {loadFont} from '@remotion/fonts';
import {measureText} from '@remotion/layout-utils';
import {useEffect, useState} from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CaptionShade} from '../../painted/kit/screen';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {EDU35_TIMING} from '../../painted/edu35/timing';
import {EP35_CAPTION_CARDS} from './captions';

/**
 * EDU-EP35-SHORT chrome on the composition clock (Editor, W6 draft cuts 1-2, 22 Nov 2026, R1.7 clock 1693 f; every layer is a pure function of the frame):
 * 1. `@TamMaiLa` the whole clip (top 128, left 120, 22 px).
 * 2. Label "แต่งเติมจากเรื่องจริง · ภาพจำลอง" (28 px, VD35-12 R2.2.1) under it: full f0-120, fade f120-135, reprise f421-466 (6 f fades, SCENES-R1.7) over W4's line.
 * 3. Captions: one short card, 71.4 px, centred on x540 and fitted to the 648 px glyph width, block bottom edge y1232 (VD35-02 R2, `bottom: 688`).
 * 4. `CaptionShade` (VD35-02 R2.1 / fixlist R4-10) in the shots whose plate is bright behind the Thai; strength per shot in SHADE, the lowest that reads.
 * Props for measurement stills: `text: false` hides only the caption text (the shade stays), `mark: false` hides 1-2, `shade: false` hides 4.
 */
const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4;
const SCALE = 1.4;
const BOTTOM_EDGE_Y = 1232;
const CAPTION_MID_X = 540;
const CAPTION_GLYPH_WIDTH = 648;
const LABEL = 'แต่งเติมจากเรื่องจริง · ภาพจำลอง';
const FPS = 30;
/** Peak shade strength per shot (0 = none); set from the frame checks in build-notes, VD35-02 R2.1. */
export const SHADE: Readonly<Record<string, number>> = {'B02-SH03': 0.25, 'B03-SH04': 0.25, 'B05-SH02': 0.25, 'B05-SH03': 0.25, 'B07-SH01': 0.25};

/** B02-SH03 opens from the flat wall (navy text band) into the sunlit village: the shade rises with the village, not over the wall (draft cut 1 seam check, f356/f357).
 * Linear between [frame, strength]. R1.7: the shot starts at f375 (was f357) and keeps its clock, so the ramp moves with it: local 0 / 11 / 23 = f375 / 386 / 398. */
const SHADE_RAMPS: Readonly<Record<string, readonly (readonly [number, number])[]>> = {'B02-SH03': [[375, 0], [386, 0], [398, 0.25]]};
const shadeAt = (id: string, f: number): number => {
  const r = SHADE_RAMPS[id];
  if (!r) return SHADE[id] ?? 0;
  if (f <= r[0][0]) return r[0][1];
  for (let i = 1; i < r.length; i++) if (f <= r[i][0]) return r[i - 1][1] + (r[i][1] - r[i - 1][1]) * (f - r[i - 1][0]) / (r[i][0] - r[i - 1][0]);
  return r[r.length - 1][1];
};

const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const fitWidths = () => new Map(EP35_CAPTION_CARDS.map(([, , text]) => [
  text, Math.min(1, CAPTION_GLYPH_WIDTH / measureText({text, fontFamily: FONT, fontWeight: 700, fontSize: FONT_SIZE}).width),
]));
let cachedWidths: ReturnType<typeof fitWidths> | undefined;

const Caption = ({text}: {text: string}) => {
  const [widths, setWidths] = useState(cachedWidths);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    if (widths) return;
    const handle = delayRender('EDU35 Thai caption widths');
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
  const sx = widths.get(text) ?? 1;
  return <div lang="th" style={{position: 'absolute', bottom: 1920 - BOTTOM_EDGE_Y, left: CAPTION_MID_X, transform: `translateX(-50%) scaleX(${sx})`,
    whiteSpace: 'nowrap', width: 'max-content', fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
    <span style={outlineLook()}>{text}</span>
  </div>;
};

export const labelOpacity = (f: number): number => {
  const a = interpolate(f, [120, 135], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const b = interpolate(f, [421, 427, 460, 466], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return f < 135 ? a : b;
};

const shadeCues = (start: number, end: number) => EP35_CAPTION_CARDS.filter(([on, off]) => off > start && on < end)
  .map(([on, off]) => [Math.max(0, on - start) / FPS, (Math.min(end, off) - start) / FPS, 1] as const);

export const Edu35Chrome = ({text = true, mark = true, shade = true}: {text?: boolean; mark?: boolean; shade?: boolean}) => {
  const f = useCurrentFrame();
  const card = text ? EP35_CAPTION_CARDS.find(([on, off]) => on <= f && f < off) : undefined;
  const shot = EDU35_TIMING.find(([, s, e]) => f >= s && f < e);
  const strength = shot ? shadeAt(shot[0], f) : 0;
  const lo = labelOpacity(f);
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {shade && shot && strength > 0 && <CaptionShade tl={(f - shot[1]) / FPS} cues={shadeCues(shot[1], shot[2])} strength={strength} bottomEdgeY={BOTTOM_EDGE_Y} scale={SCALE} />}
    {mark && <span lang="th" style={{position: 'absolute', top: 128, left: 120, fontSize: 22, ...channelLabelLook('outline', '#fff1da')}}>@TamMaiLa</span>}
    {mark && lo > 0 && <span lang="th" style={{position: 'absolute', top: 166, left: 120, fontSize: 28, opacity: lo, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')}}>{LABEL}</span>}
    {card && <Caption text={card[2]} />}
  </AbsoluteFill>;
};
