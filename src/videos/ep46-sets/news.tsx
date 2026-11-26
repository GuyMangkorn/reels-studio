import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {NEWS_BOX_ALPHA} from './sets';
import {Edu45Chrome, type Edu45ChromeProps} from '../edu-ep45/chrome';

/**
 * EDU-EP46 SH18 / ticket B46-08: the newspaper page as a flat SVG insert on the composition clock (every layer a pure function of the frame), not a Blender plane.
 * No masthead name, no date, no readable text (scribble bars only), no halftone; the picture inside is the inked cat-on-plank illustration of SH17 (`pic`, a public/ path
 * of a frame of that shot, cropped to the window), so it reads as "this made the news", not as a reproduced 1941 page. The page slides up and settles over 10 frames from `from`.
 * Keep-clear zones: the label box (x 100-580, y 110-245) is plain paper; the headline bars sit right of it. The caption rides over scribble lines: use `NEWS_BOX_ALPHA` as
 * the box opacity of the SH18 caption card (EC02: Edu45Chrome card[3]) because the cream paper is too bright for the white stroke alone (band mean 0.84).
 */
export {NEWS_BOX_ALPHA};
export const NEWS_PIC = {x: 150, y: 300, w: 780, h: 700} as const;
const INK = '#18161e', PAPER = '#ece4d2', BAR = '#b3ab9c', BAR_DK = '#5c564c';
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
export const NewsInsert = ({f, from = 0, pic = 'ep46-looks/l1.png'}: {f: number; from?: number; pic?: string}) => {
  const k = f - from;
  if (k < 0) return null;
  const e = ease(k / 10), rot = (1 - e) * 3.2, dy = (1 - e) * 1500, {x, y, w, h} = NEWS_PIC;
  const bars = (x0: number, y0: number, n: number, wide: number, gap = 22, seed = 0) => Array.from({length: n}, (_, i) => {
    const wv = i % 5 === 4 ? wide * 0.55 : wide * (0.94 + 0.06 * Math.sin(i * 2.3 + seed));
    return <rect key={`${x0}-${y0}-${i}`} x={x0} y={y0 + i * gap} width={wv} height={8} rx={2} fill={BAR}/>;
  });
  return <AbsoluteFill style={{transform: `translateY(${dy}px) rotate(${rot}deg)`, transformOrigin: '540px 1500px', filter: `drop-shadow(0 ${(1 - e) * 30 + 6}px 18px rgba(0,0,0,0.35))`}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <defs><radialGradient id="paperEdge" cx="50%" cy="50%" r="75%"><stop offset="70%" stopColor={PAPER}/><stop offset="100%" stopColor="#d9cdb2"/></radialGradient></defs>
      <rect width={1080} height={1920} fill="url(#paperEdge)"/>
      <path d="M540 0 V1920" stroke="#cfc4aa" strokeWidth={3}/>
      <rect x={620} y={150} width={310} height={12} fill={BAR_DK}/><rect x={620} y={180} width={230} height={12} fill={BAR_DK}/>
      <rect x={120} y={268} width={840} height={6} fill={INK}/>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill="#fffaf0" stroke={INK} strokeWidth={6}/>
      <rect x={x} y={y + h + 28} width={560} height={9} rx={2} fill={BAR_DK}/><rect x={x} y={y + h + 52} width={380} height={9} rx={2} fill={BAR}/>
      <g>{bars(120, 1080, 8, 380, 34, 1)}</g><g>{bars(580, 1080, 8, 380, 34, 2)}</g>
      <g>{bars(120, 1390, 14, 380, 34, 3)}</g><g>{bars(580, 1390, 14, 380, 34, 4)}</g>
    </svg>
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden'}}>
      <Img src={staticFile(pic)} style={{width: w, height: h, objectFit: 'cover', objectPosition: '50% 55%'}}/>
    </div>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}><rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={4}/></svg>
  </AbsoluteFill>;
};
/** Overlay `ep46-news` (check composition EP46-NEWS): the insert from frame 0, then the EDU-EP45 chrome with the label and the boxed caption. */
export const Ep46News = ({chrome, pic}: {chrome: Edu45ChromeProps; pic?: string}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill><NewsInsert f={f} pic={pic}/><Edu45Chrome {...chrome}/></AbsoluteFill>;
};
/** Overlay `ep46-episode` (EDU-EP46-SHORT): the chrome on the whole composition and the SH18 insert over frames [`news[0]`, `news[1]`): the SH17 picture fills the frame for the first `hold` frames (l0-l1), then the page slides in. */
export const Ep46Episode = ({chrome, news, pic = 'ep46-looks/l1.png', hold = 2}: {chrome: Edu45ChromeProps; news: readonly [number, number]; pic?: string; hold?: number}) => {
  const f = useCurrentFrame(), on = f >= news[0] && f < news[1];
  return <AbsoluteFill>
    {on && f < news[0] + hold ? <Img src={staticFile(pic)} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, objectFit: 'cover', objectPosition: '50% 55%'}}/> : null}
    {on && f >= news[0] + hold ? <NewsInsert f={f} from={news[0] + hold} pic={pic}/> : null}
    <Edu45Chrome {...chrome}/>
  </AbsoluteFill>;
};
