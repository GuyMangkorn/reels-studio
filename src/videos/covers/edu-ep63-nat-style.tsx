import type {ReactNode} from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {Defs, HeadSvg, INK, Tilt, Txt, full} from '../nat-ep02/cover-demos';
import {loop, marker} from './nat-ep02';
import {CoverSvg} from '../cover-overlay';
import type {Cover} from '../cover-overlay';

/**
 * EDU-EP63-SHORT-NATSTYLE-COVERS: a USER-REQUESTED STYLE TRY (Cover, 2026-12-05; user: "ภาพปกลองเอา style ของ nature ep2 ที่เป็น 3 variant"), not the edu channel's
 * pick 2. It borrows the three NAT-EP02 treatments (.agents/skills/cover-design/references/nature-cover-styles.md, D1 sticker, D2 comic, D3 ink on paper): art treatment
 * plus its own OFL Thai lettering (Mali, Kodchasan, Sriracha, loaded by ../nat-ep02/cover-demos) instead of the series Noto Sans Thai 800 (CV08). The NAT filters and
 * helpers are reused, not copied. The NAT covers cut a photo animal out; EP63 has painted full-frame plates with no alpha, so here the plate crop itself is the
 * sticker/panel. Pictures: public/covers/edu-ep63/P1.png (D1), P5.png (D2), P3.png (D3), the pick-1 stills.
 * Headline (same in all three, as on NAT-EP02): "นั่งชักโครก / ไม่ลง!" (L01 "ชักโครกอยู่แค่คืบ… แต่ก้นไปไม่ถึง", L02; the hook, no answer: CV04). D2 bubble: Pong L04
 * "ร้อยทีไม่ปวดเลย!" (verbatim). Frames: the cover is scene frame 15 (stills 15, 45, 75). Overlay `edu63-cover-styles`, mark NG Story + เรื่องสมมุติ drawn here.
 */
const W = 1080, H = 1920;
const img = (n: number) => staticFile(`covers/edu-ep63/P${n}.png`);
const mark = <g>
  {[['NG Story', 151], ['เรื่องสมมุติ', 181]].map(([t, y]) => <g key={t}>
    <text x={120} y={y as number} fontSize={22} fill="#22303a" stroke="#22303a" strokeWidth={6} style={{fontFamily: 'Noto Sans Thai', fontWeight: 800}}>{t}</text>
    <text x={120} y={y as number} fontSize={22} fill="#f4efe6" style={{fontFamily: 'Noto Sans Thai', fontWeight: 800}}>{t}</text></g>)}
</g>;
const WobbleDefs = () => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  <filter id="wobble63" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency={0.03} numOctaves={2} seed={5} result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale={14}/></filter>
  <filter id="inkpanel" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={6} result="b"/>
    <feComponentTransfer in="b" result="d"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
    <feFlood floodColor={INK}/><feComposite in2="d" operator="in" result="rim"/>
    <feMerge result="both"><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge>
    <feTurbulence type="fractalNoise" baseFrequency={0.016} numOctaves={3} seed={4} result="n"/>
    <feDisplacementMap in="both" in2="n" scale={24} xChannelSelector="R" yChannelSelector="G"/>
  </filter></defs></svg>;

/** A crop of plate `n` (source rect sx,sy,sw,sh) as a rounded tile at (x,y) scaled s. */
const Tile = ({n, sx, sy, sw, sh, x, y, s, id}: {n: number; sx: number; sy: number; sw: number; sh: number; x: number; y: number; s: number; id: string}) =>
  <svg style={full} width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <defs><clipPath id={id}><rect x={x} y={y} width={sw * s} height={sh * s} rx={36}/></clipPath></defs>
    <g clipPath={`url(#${id})`}><image href={img(n)} x={x - sx * s} y={y - sy * s} width={W * s} height={H * s}/></g>
  </svg>;

/** D1: sticker. Flat teal, the plate crop as a tilted die-cut sticker, marker loop and arrow on the knees, Mali sticker words. */
const StkDefs = ({id, shadow}: {id: string; shadow: string}) => <svg width={0} height={0} style={{position: 'absolute'}}><defs>
  <filter id={id} filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={9} result="b1"/><feComponentTransfer in="b1" result="d1"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
    <feGaussianBlur in="SourceAlpha" stdDeviation={12.5} result="b2"/><feComponentTransfer in="b2" result="d2"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
    <feFlood floodColor="#ffffff"/><feComposite in2="d1" operator="in" result="white"/><feFlood floodColor={INK}/><feComposite in2="d2" operator="in" result="ink"/>
    <feOffset in="d2" dx={20} dy={24} result="so"/><feFlood floodColor={shadow} floodOpacity={0.6}/><feComposite in2="so" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="ink"/><feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs></svg>;
type Ground = {bg: string; shadow: string; keyFill: string; line1: string; id: string};
const D1 = ({bg = '#14b3c4', shadow = '#06323a', keyFill = '#ffd23f', line1 = INK, id = 'stk'}: Partial<Ground> = {}) => {
  const x = 110, y = 650, s = 0.8, sy = 150, sh = 1250;
  const kx = x + 570 * s, ky = y + (1040 - sy) * s;
  return <AbsoluteFill style={{background: bg}}>
    <Defs/><StkDefs id={`stk-${id}`} shadow={shadow}/>
    <Tilt deg={-5} at={[540, 1150]} filter={`url(#stk-${id})`}><Tile n={1} sx={0} sy={sy} sw={1080} sh={sh} x={x} y={y} s={s} id="t1"/></Tilt>
    <Tilt deg={-5} at={[540, 1150]}><svg style={full} width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {[...marker(loop(kx, ky, 200, 150, 2), 18, '#ff3b30'), ...marker('M 905 830 C 975 940 970 1090 905 1210', 16, '#ffffff'), ...marker('M 840 1150 L 905 1222 L 960 1140', 16, '#ffffff')].map((e, i) =>
        e.kind === 'path' ? <path key={i} d={e.d} fill="none" stroke={e.stroke} strokeWidth={e.sw} strokeLinecap="round" strokeLinejoin="round"/> : null)}
    </svg></Tilt>
    <HeadSvg>{[{t: 'นั่งชักโครก', x: 530, y: 375, size: 150, rot: -4, fill: line1}, {t: 'ไม่ลง!', x: 570, y: 625, size: 215, rot: 3, fill: keyFill}].map(w => {
      const a = {family: 'Mali', weight: 700, ...w};
      return <g key={w.t}>
        <Txt {...a} fill={INK} stroke={INK} sw={52} dx={12} dy={16}/><Txt {...a} fill={INK} stroke={INK} sw={50}/>
        <Txt {...a} fill="#ffffff" stroke="#ffffff" sw={32}/><Txt {...a} fill={w.fill} stroke={w.fill === INK ? undefined : INK} sw={w.fill === INK ? 0 : 4}/>
      </g>;
    })}</HeadSvg>
    <HeadSvg>{mark}</HeadSvg>
  </AbsoluteFill>;
};

/** D2: comic panel. Red halftone, yellow rays, white gutter and black frame, Pong's own line in a bubble, Kodchasan on a yellow burst. */
const D2 = () => {
  const spikes = 18, pts = Array.from({length: spikes * 2}, (_, i) => {
    const a = (i / (spikes * 2)) * Math.PI * 2, r = i % 2 ? 1 : 1.17;
    return `${(545 + 400 * r * Math.cos(a)).toFixed(1)},${(545 + 160 * r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  const w1 = {t: 'นั่งชักโครก', x: 540, y: 450, size: 150, rot: -3}, w2 = {t: 'ไม่ลง!', x: 555, y: 665, size: 195, rot: 2};
  const a = {family: 'Kodchasan', weight: 700};
  return <AbsoluteFill style={{background: '#ff5b45'}}>
    <Defs/>
    <svg style={full} width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill="url(#halftone)" opacity={0.55}/>
      {Array.from({length: 28}, (_, i) => {const t = (i / 28) * Math.PI * 2, u = t + 0.07;
        return <path key={i} d={`M 540 1100 L ${540 + 2400 * Math.cos(t)} ${1100 + 2400 * Math.sin(t)} L ${540 + 2400 * Math.cos(u)} ${1100 + 2400 * Math.sin(u)} Z`} fill="#ffd23f" opacity={0.5}/>;})}
    </svg>
    <Tilt deg={-2} at={[540, 1150]} filter="url(#outl)"><Tile n={5} sx={0} sy={230} sw={1080} sh={1220} x={110} y={690} s={0.78} id="t2"/></Tilt>
    <svg style={full} width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <path d="M 640 770 H 940 Q 1005 770 1005 835 V 930 Q 1005 995 940 995 H 900 L 760 1130 L 800 995 H 640 Q 575 995 575 930 V 835 Q 575 770 640 770 Z" fill="#fff" stroke={INK} strokeWidth={14}/>
      <text x={790} y={865} fontSize={64} textAnchor="middle" style={{fontFamily: 'Kodchasan', fontWeight: 700}} fill={INK}>ร้อยทีไม่ปวด</text>
      <text x={790} y={945} fontSize={64} textAnchor="middle" style={{fontFamily: 'Kodchasan', fontWeight: 700}} fill={INK}>เลยเจ๊!</text>
      <path d={`M0 0 H${W} V${H} H0 Z M34 34 V${H - 34} H${W - 34} V34 Z`} fill="#fffaf0" fillRule="evenodd"/>
      <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#0d0d0d" strokeWidth={14}/>
      <polygon points={pts} transform="translate(0 6)" fill="#0d0d0d"/>
      <polygon points={pts} fill="#ffd23f" stroke="#0d0d0d" strokeWidth={12} strokeLinejoin="round" transform="translate(-10 -10)"/>
      <Txt {...a} {...w1} fill="#0d0d0d" stroke="#0d0d0d" sw={30} dx={10} dy={12}/><Txt {...a} {...w1} fill="#fff" stroke="#0d0d0d" sw={28}/><Txt {...a} {...w1} fill="#fff"/>
      <Txt {...a} {...w2} fill="#0d0d0d" stroke="#0d0d0d" sw={26} dx={9} dy={11}/><Txt {...a} {...w2} fill="#e11d1d" stroke="#0d0d0d" sw={24}/><Txt {...a} {...w2} fill="#e11d1d"/>
      {mark}
    </svg>
  </AbsoluteFill>;
};

/** D3: ink on paper. Cream, watercolour blotches, the crop as a wobbly inked panel, Sriracha in ink wobbled, highlighter swash under the key word. */
const D3 = () => {
  const a = {family: 'Sriracha', weight: 400};
  const swash = 'M 190 665 C 340 630 560 680 740 640 C 840 620 920 640 950 610 L 960 665 C 890 695 790 680 700 700 C 560 730 340 690 200 708 Z';
  const body: ReactNode = <>
    <path d={swash} fill="#ffd23f" opacity={0.95}/>
    <Txt t="นั่งชักโครก" x={520} y={440} size={160} rot={-2} {...a} fill={INK}/>
    <Txt t="ไม่ลง!" x={560} y={670} size={205} rot={-1.5} {...a} fill={INK}/>
  </>;
  return <AbsoluteFill style={{background: '#f1e6cc'}}>
    <Defs/><WobbleDefs/>
    <svg style={full} width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g filter="url(#wash)">
      <ellipse cx={300} cy={1150} rx={520} ry={420} fill="#7fc4c0" opacity={0.75}/><ellipse cx={820} cy={1500} rx={380} ry={330} fill="#f2b55a" opacity={0.6}/>
      <ellipse cx={700} cy={330} rx={520} ry={150} fill="#e9a08f" opacity={0.35}/></g></svg>
    <Tilt deg={-2} at={[540, 1150]} filter="url(#inkpanel)"><Tile n={3} sx={0} sy={280} sw={1080} sh={1220} x={110} y={690} s={0.78} id="t3"/></Tilt>
    <HeadSvg><g filter="url(#wobble63)">{body}</g></HeadSvg>
    <HeadSvg>{mark}</HeadSvg>
    <svg style={{...full, pointerEvents: 'none'}} width={W} height={H}><rect width={W} height={H} filter="url(#grain)" opacity={0.28} style={{mixBlendMode: 'multiply'}}/></svg>
  </AbsoluteFill>;
};

/** Round 2 (user picked V1): three grounds for the sticker; only colour changes. */
export const V1_GROUNDS: Ground[] = [
  {id: 'a', bg: '#ffc21a', shadow: '#5a3a00', keyFill: '#e11d1d', line1: INK},
  {id: 'b', bg: '#ff5b45', shadow: '#5a1208', keyFill: '#ffd23f', line1: INK},
  {id: 'c', bg: '#6a4bff', shadow: '#150a52', keyFill: '#ffd23f', line1: INK},
];
const SCENES = [D1, D2, D3, ...V1_GROUNDS.map(g => () => <D1 {...g}/>)];
export const EDU63_NATSTYLE_IDS = ['V1-sticker-hover', 'V2-comic-boast', 'V3-ink-rope', 'V1a-yellow', 'V1b-coral', 'V1c-violet'];
/** Overlay `edu63-cover-styles`. */
export const Edu63CoverStyles = () => <AbsoluteFill style={{background: '#000'}}>
  {SCENES.map((Body, i) => <Sequence key={i} from={i * 30} durationInFrames={30} name={EDU63_NATSTYLE_IDS[i]}><Body/></Sequence>)}
</AbsoluteFill>;

export type {Cover};
