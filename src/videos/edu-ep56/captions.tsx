import {loadFont} from '@remotion/fonts';
import {useEffect, useState} from 'react';
import {staticFile, useDelayRender} from 'remotion';
import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';
import {outlineLook} from '../../scenes/media';
import {EP56_CAPTION_CARDS as CARDS} from './captions.data';

/**
 * EDU-EP56-LONG captions (Editor, W5.3, 30 Nov 2026; SP56-3): 1920 x 1080 Long band x 240-1680, one line per card, 64 px Noto Sans Thai
 * 700 with the shared outline (EC01 stroke alone, no box), line box bottom at y 1018 (glyphs inside about y 915-1005). A card wider than
 * the band shrinks as a whole. EC05 pop-in (EP26 values). Cards: ./captions.data.ts (generated). Pure function of the composition frame.
 */
export const CAPTION56 = {size: 64, bottom: 1018, maxWidth: 1420} as const;
const FONT = 'Noto Sans Thai';
const fontReady = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

export const captionPose56 = (g: number) => {
  const i = CARDS.findIndex(([start, end]) => start <= g && g < end);
  if (i < 0) return null;
  const [start, end] = CARDS[i];
  const followed = CARDS[i + 1]?.[0] === end;
  const fadeOut = followed ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card: CARDS[i], opacity: fadeOut, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card: CARDS[i], opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};

export const Caption56 = ({frame}: {frame: number}) => {
  const [ready, setReady] = useState(false);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('EDU56 caption font');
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
  const p = captionPose56(frame);
  if (!ready || !p) return null;
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = `700 ${CAPTION56.size}px "${FONT}"`;
  const fit = Math.min(1, CAPTION56.maxWidth / ctx.measureText(p.card[2]).width);
  return <div style={{position: 'absolute', left: 0, width: 1920, bottom: 1080 - CAPTION56.bottom, textAlign: 'center', opacity: p.opacity,
    transform: `translateY(${p.dy}px) scale(${p.scale * fit})`, transformOrigin: '960px 100%'}}>
    <span lang="th" style={{whiteSpace: 'nowrap', fontFamily: FONT, fontSize: CAPTION56.size, fontWeight: 700, lineHeight: 1.5, color: '#fff', ...outlineLook()}}>{p.card[2]}</span>
  </div>;
};
