import {loadFont} from '@remotion/fonts';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {outlineLook} from '../../scenes/media';
import {cardRect, type InkLine} from './caption-geom';

/**
 * EDU-EP48-SHORT caption card (Boss, 27 Nov 2026; channels/edu/edit.md EC01, EC02, EC04): EC04 text (71.4 px, outline, bottom edge y 1344, a
 * card wider than the safe box shrinks as a whole) over a caption-sized rounded box: width = the widest line's ink, height = the card's ink
 * (canvas glyph bounds, so Thai marks above and vowels below count), `PAD` px each side, never a full-width band. Geometry: ./caption-geom.ts
 * (tested). The shared `CaptionBox` (painted/kit/screen.tsx) takes a line count, not the card's ink, so its bottom edge cut under a lower
 * vowel and it did not shrink with a shrunk card; kit intake may fold this back. `box` is the box opacity (0 = stroke alone, EC01);
 * `showText: false` draws the box only, for scripts/caption-zone.py. The EC05 pop-in is the caller's: pass `opacity`, `dy`, `scale` (pure
 * functions of the frame).
 */
const FONT = 'Noto Sans Thai';
const FONT_SIZE = CAPTION_FONT_PORTRAIT * 1.4;
const GLYPH_WIDTH = 648; // right edge x864 + 24 px stroke and halo stays inside the x888 safe box
const PAD = 18; // EC02: about 12-20 px each side, from the fill's ink (the 14 px stroke reaches 7 px into it)
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
const inkOf = (text: string): InkLine[] => {
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = `700 ${FONT_SIZE}px "${FONT}"`;
  ctx.textAlign = 'center';
  return text.split('\n').map((line) => {
    const m = ctx.measureText(line);
    return {advance: m.width, left: m.actualBoundingBoxLeft, right: m.actualBoundingBoxRight, ascent: m.actualBoundingBoxAscent, descent: m.actualBoundingBoxDescent,
      fontAscent: m.fontBoundingBoxAscent, fontDescent: m.fontBoundingBoxDescent};
  });
};

export const Ep48Caption = ({text, box = 0, opacity = 1, dy = 0, scale = 1, showText = true}: {text: string; box?: number; opacity?: number; dy?: number; scale?: number; showText?: boolean}) => {
  const [ready, setReady] = useState(false);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('EDU48 Thai caption widths');
    let live = true;
    fontReady.then(() => {
      if (!live) return;
      setReady(true);
      continueRender(handle);
    }).catch((reason: unknown) => {
      if (live) cancelRender(reason instanceof Error ? reason : new Error(String(reason)));
    });
    return () => {
      live = false;
      continueRender(handle);
    };
  }, [cancelRender, continueRender, delayRender]);
  if (!ready) return null;
  const r = cardRect(inkOf(text), {fontSize: FONT_SIZE, lineHeight: CAPTION_LINE_HEIGHT, bottom: 1344, centerX: 540, glyphWidth: GLYPH_WIDTH, pad: PAD});
  return <AbsoluteFill style={{opacity, transform: `translateY(${dy}px) scale(${scale})`, transformOrigin: '540px 1272px'}}>
    {box > 0 && <div style={{position: 'absolute', left: r.left, top: r.top, width: r.width, height: r.height, borderRadius: Math.min(r.height / 2, 34), background: `rgba(20,16,12,${box})`, filter: 'blur(3px)'}} />}
    {showText && <div lang="th" style={{position: 'absolute', bottom: 576, left: 540, transform: `translateX(-50%) scale(${r.sx})`, transformOrigin: '50% 100%',
      whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontFamily: FONT, fontSize: FONT_SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span>
    </div>}
  </AbsoluteFill>;
};
