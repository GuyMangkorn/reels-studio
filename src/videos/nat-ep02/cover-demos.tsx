import type {CSSProperties, ReactNode} from 'react';
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {byAnchor} from '../../photo/kit/camera';
import {CoverSvg} from '../cover-overlay';
import {NAT02_COVER_STYLE, NAT02_DEMO_COVERS, NAT02_DEMO_CUBE} from '../covers/nat-ep02';
import {CUBE, Cube, FRONT, FRONT_MID, Wombat} from './cover-pics';

/**
 * NAT-EP02-COVER-DEMOS (Cover demo round, 4 Dec 2026; not a pick): three style demos of cover text C4, 30 f per scene, the cover is scene frame 15
 * (stills at 15, 45, 75). Overlay `nat02-cover-demos`. Data (text, bubble, hand-drawn marks): src/videos/covers/nat-ep02.ts (NAT02_DEMO_COVERS).
 *  D1 sticker-on-paper: flat teal, wombat cutout with a white die-cut outline and a hard shadow, tilt -7, the cube a tinted oversized sticker, pupils on the cube.
 *  D2 comic panel: red halftone burst, black panel frame, posterised wombat with a black outline and scared eyes, speech bubble "อึฉันเอง!" (L01).
 *  D3 inked and posterised cutout on paper: the painted kit (src/painted/kit) has no wombat (animals.ts is a different cast) and a new painted animal needs kit
 *     intake and the anatomy check, so it is NOT done here. Nearest hand-made variant: the same cutout smoothed, posterised and wobbled with an ink line,
 *     a vector ink-and-wash cube, watercolour blotches and paper grain; the googly eyes are drawn clean on top.
 * Nothing here is in an episode shot file or the film.
 */
const SHOT = {w: 1080, h: 1920};
/** Demo lettering round (4 Dec 2026): one OFL Google Fonts Thai family per variant (public/fonts, OFL-<name>.txt next to each). */
if (typeof document !== 'undefined') {
  loadFont({family: 'Mali', url: staticFile('fonts/Mali-Bold.ttf'), weight: '700'});
  loadFont({family: 'Kodchasan', url: staticFile('fonts/Kodchasan-Bold.ttf'), weight: '700'});
  loadFont({family: 'Sriracha', url: staticFile('fonts/Sriracha-Regular.ttf'), weight: '400'});
}
export const INK = '#1a1208';

export const Defs = () => <svg width={0} height={0} style={{position: 'absolute'}}>
  <defs>
    {/* Round die-cut sticker: blurred-alpha threshold gives a round dilation (feMorphology is square), white rim, thin ink rim, hard offset shadow. */}
    <filter id="stk" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation={9} result="b1"/>
      <feComponentTransfer in="b1" result="d1"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
      <feGaussianBlur in="SourceAlpha" stdDeviation={12.5} result="b2"/>
      <feComponentTransfer in="b2" result="d2"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
      <feFlood floodColor="#ffffff"/><feComposite in2="d1" operator="in" result="white"/>
      <feFlood floodColor={INK}/><feComposite in2="d2" operator="in" result="ink"/>
      <feOffset in="d2" dx={20} dy={24} result="so"/>
      <feFlood floodColor="#06323a" floodOpacity={0.6}/><feComposite in2="so" operator="in" result="shadow"/>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="ink"/><feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    {/* Comic: black outline only, no shadow, and the colour posterised to 5 levels after a light blur so the fur reads as flat shapes. */}
    <filter id="comic" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation={13} result="soft"/>
      <feComponentTransfer in="soft" result="post">
        <feFuncR type="discrete" tableValues="0.22 0.5 0.72 0.92"/>
        <feFuncG type="discrete" tableValues="0.14 0.34 0.52 0.74"/>
        <feFuncB type="discrete" tableValues="0.1 0.22 0.34 0.5"/>
      </feComponentTransfer>
      <feGaussianBlur in="SourceAlpha" stdDeviation={8} result="b"/>
      <feComponentTransfer in="b" result="d"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
      <feFlood floodColor="#0d0d0d"/><feComposite in2="d" operator="in" result="outline"/>
      <feOffset in="d" dx={16} dy={16} result="so"/><feFlood floodColor="#0d0d0d"/><feComposite in2="so" operator="in" result="hard"/>
      <feMerge><feMergeNode in="hard"/><feMergeNode in="outline"/><feMergeNode in="post"/></feMerge>
    </filter>
    <filter id="outl" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation={8} result="b"/>
      <feComponentTransfer in="b" result="d"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
      <feFlood floodColor="#0d0d0d"/><feComposite in2="d" operator="in" result="outline"/>
      <feOffset in="d" dx={16} dy={16} result="so"/><feFlood floodColor="#0d0d0d"/><feComposite in2="so" operator="in" result="hard"/>
      <feMerge><feMergeNode in="hard"/><feMergeNode in="outline"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    {/* Inked wash: smoothed + posterised 5 levels (warm), wobbly ink line from the alpha edge, whole thing displaced by low-frequency noise. */}
    <filter id="ink" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1500} height={2300} colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation={9} result="soft"/>
      <feComponentTransfer in="soft" result="post">
        <feFuncR type="discrete" tableValues="0.3 0.55 0.76 0.92"/>
        <feFuncG type="discrete" tableValues="0.2 0.38 0.56 0.74"/>
        <feFuncB type="discrete" tableValues="0.12 0.24 0.36 0.5"/>
      </feComponentTransfer>
      <feGaussianBlur in="SourceAlpha" stdDeviation={5} result="b"/>
      <feComponentTransfer in="b" result="d"><feFuncA type="linear" slope={40} intercept={-0.8}/></feComponentTransfer>
      <feFlood floodColor={INK}/><feComposite in2="d" operator="in" result="line"/>
      <feMerge result="both"><feMergeNode in="line"/><feMergeNode in="post"/></feMerge>
      <feTurbulence type="fractalNoise" baseFrequency={0.018} numOctaves={3} seed={4} result="n"/>
      <feDisplacementMap in="both" in2="n" scale={26} xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={0.7} numOctaves={3} seed={9}/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="wash" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency={0.012} numOctaves={4} seed={3} result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale={90}/><feGaussianBlur stdDeviation={10}/></filter>
    <pattern id="halftone" width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={22} cy={22} r={9} fill="#b3281f"/></pattern>
  </defs>
</svg>;

export const full: CSSProperties = {position: 'absolute', inset: 0};
export const Tilt = ({deg, at, filter, children}: {deg: number; at: [number, number]; filter?: string; children: ReactNode}) =>
  <div style={{...full, transform: `rotate(${deg}deg)`, transformOrigin: `${at[0]}px ${at[1]}px`}}><div style={{...full, filter}}>{children}</div></div>;

/** Cube centred at (cx, cy), width w. */
const cubeAt = (cx: number, cy: number, w: number) => {
  const s = w / CUBE.w;
  return {x: cx, floorY: cy + (CUBE.ground_y - CUBE.h / 2) * s, w};
};
const place = (s: number, ex: number, ey: number) => byAnchor(FRONT, s, FRONT_MID, ex, ey);
void place;

/** Googly eyes alone (the photo hidden), drawn outside any filter so they stay clean and unpainted. */
const EyesLayer = ({deg, at, s, ex, ey, scale, look, mood}: {deg: number; at: [number, number]; s: number; ex: number; ey: number; scale: number; look: {x: number; y: number}; mood?: 'normal' | 'scared'}) =>
  <div className="eyesonly" style={full}><style>{'.eyesonly img{opacity:0}'}</style>
    <Tilt deg={deg} at={at}><Wombat s={s} ex={ex} ey={ey} scale={scale} mood={mood} look={[look, look]}/></Tilt>
  </div>;

const D1 = () => {
  const c = NAT02_DEMO_CUBE.d1, w = NAT02_DEMO_CUBE.d1w, cb = cubeAt(c.x, c.y, w);
  return <AbsoluteFill style={{background: '#14b3c4'}}>
    <Defs/>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 20% 15%, rgba(255,255,255,0.0), rgba(0,0,0,0) 60%)'}}/>
    <Tilt deg={-7} at={[470, 1100]} filter="url(#stk)">
      <Wombat s={0.76} ex={450} ey={1030} scale={4.6} look={[{x: 0.95, y: 0.75}, {x: 0.95, y: 0.75}]}/>
    </Tilt>
    <Tilt deg={9} at={[c.x, c.y]} filter="url(#stk)">
      <div style={{...full, filter: 'saturate(2.4) brightness(1.5) contrast(1.15) hue-rotate(-8deg)'}}>
        <Cube x={cb.x} floorY={cb.floorY} w={cb.w}/>
      </div>
    </Tilt>
  </AbsoluteFill>;
};

const D2 = () => {
  const c = NAT02_DEMO_CUBE.d2, w = NAT02_DEMO_CUBE.d2w, cb = cubeAt(c.x, c.y, w);
  return <AbsoluteFill style={{background: '#ff5b45'}}>
    <Defs/>
    <svg style={full} width={SHOT.w} height={SHOT.h} viewBox={`0 0 ${SHOT.w} ${SHOT.h}`}>
      <rect width={SHOT.w} height={SHOT.h} fill="url(#halftone)" opacity={0.55}/>
      {Array.from({length: 28}, (_, i) => {
        const a = (i / 28) * Math.PI * 2, b = a + 0.07;
        return <path key={i} d={`M 400 1080 L ${400 + 2400 * Math.cos(a)} ${1080 + 2400 * Math.sin(a)} L ${400 + 2400 * Math.cos(b)} ${1080 + 2400 * Math.sin(b)} Z`} fill="#ffd23f" opacity={0.5}/>;
      })}
    </svg>
    <Tilt deg={-3} at={[440, 1100]} filter="url(#comic)">
      <Wombat s={0.74} ex={440} ey={1040} scale={0.0001}/>
    </Tilt>
    <Tilt deg={8} at={[c.x, c.y]} filter="url(#outl)">
      <div style={{...full, filter: 'saturate(2.4) brightness(1.5) contrast(1.15) hue-rotate(-8deg)'}}><Cube x={cb.x} floorY={cb.floorY} w={cb.w}/></div>
    </Tilt>
    <EyesLayer deg={-3} at={[440, 1100]} s={0.74} ex={440} ey={1040} scale={4.2} mood="scared" look={{x: 0.7, y: 0.7}}/>
    {/* panel frame: white gutter, black rule */}
    <svg style={{...full, pointerEvents: 'none'}} width={SHOT.w} height={SHOT.h} viewBox={`0 0 ${SHOT.w} ${SHOT.h}`}>
      <path d={`M0 0 H${SHOT.w} V${SHOT.h} H0 Z M34 34 V${SHOT.h - 34} H${SHOT.w - 34} V34 Z`} fill="#fffaf0" fillRule="evenodd"/>
      <rect x={34} y={34} width={SHOT.w - 68} height={SHOT.h - 68} fill="none" stroke="#0d0d0d" strokeWidth={14}/>
    </svg>
  </AbsoluteFill>;
};

/** Ink-and-wash cube, vector, centred (cx, cy), half-width r. Three faces, wobbly ink line, a few hatch strokes. */
const InkCube = ({cx, cy, r, deg}: {cx: number; cy: number; r: number; deg: number}) => {
  const p = (x: number, y: number) => `${(cx + x * r).toFixed(1)},${(cy + y * r).toFixed(1)}`;
  const top = `M ${p(0, -1)} L ${p(0.95, -0.5)} L ${p(0, 0.02)} L ${p(-0.95, -0.5)} Z`;
  const left = `M ${p(-0.95, -0.5)} L ${p(0, 0.02)} L ${p(0, 1.02)} L ${p(-0.95, 0.5)} Z`;
  const right = `M ${p(0.95, -0.5)} L ${p(0, 0.02)} L ${p(0, 1.02)} L ${p(0.95, 0.5)} Z`;
  return <svg style={full} width={SHOT.w} height={SHOT.h} viewBox={`0 0 ${SHOT.w} ${SHOT.h}`}>
    <g transform={`rotate(${deg} ${cx} ${cy})`} filter="url(#wobble)">
      <path d={top} fill="#ffb43a"/><path d={left} fill="#e8731f"/><path d={right} fill="#b8470f"/>
      {[0.2, 0.4, 0.6, 0.8].map(k => <path key={k} d={`M ${p(0.1 + k * 0.8, 0.2 + k * 0.1)} L ${p(0.1 + k * 0.8, 0.8 + k * 0.1)}`} stroke="#6e2a08" strokeWidth={5} opacity={0.6}/>)}
      {[top, left, right].map((d, i) => <path key={i} d={d} fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round"/>)}
    </g>
  </svg>;
};

const D3 = () => {
  const w = NAT02_DEMO_CUBE.d2w + 40;
  return <AbsoluteFill style={{background: '#f1e6cc'}}>
    <Defs/>
    <svg style={full} width={0} height={0}><defs><filter id="wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency={0.03} numOctaves={2} seed={5} result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale={14}/></filter></defs></svg>
    {/* watercolour blotches */}
    <svg style={full} width={SHOT.w} height={SHOT.h} viewBox={`0 0 ${SHOT.w} ${SHOT.h}`}>
      <g filter="url(#wash)">
        <ellipse cx={300} cy={1050} rx={520} ry={420} fill="#7fc4c0" opacity={0.75}/>
        <ellipse cx={820} cy={1500} rx={380} ry={330} fill="#f2b55a" opacity={0.6}/>
        <ellipse cx={700} cy={330} rx={520} ry={150} fill="#e9a08f" opacity={0.35}/>
      </g>
    </svg>
    <Tilt deg={-4} at={[460, 1100]} filter="url(#ink)">
      <Wombat s={0.76} ex={450} ey={1040} scale={0.0001}/>
    </Tilt>
    <InkCube cx={NAT02_DEMO_CUBE.d2.x - 20} cy={NAT02_DEMO_CUBE.d2.y - 100} r={w / 2.1} deg={6}/>
    {/* googly eyes, clean, on top of the paint (the only non-painted element) */}
    <EyesLayer deg={-4} at={[460, 1100]} s={0.76} ex={450} ey={1040} scale={4.4} look={{x: 0.8, y: 0.7}}/>
    {/* paper grain */}
    <svg style={{...full, pointerEvents: 'none'}} width={SHOT.w} height={SHOT.h}><rect width={SHOT.w} height={SHOT.h} filter="url(#grain)" opacity={0.28} style={{mixBlendMode: 'multiply'}}/></svg>
  </AbsoluteFill>;
};

export type TextProps = {t: string; x: number; y: number; size: number; family: string; weight: number; rot?: number};
export const Txt = ({t, x, y, size, family, weight, rot = 0, fill, stroke, sw = 0, dx = 0, dy = 0, filter}: TextProps & {fill: string; stroke?: string; sw?: number; dx?: number; dy?: number; filter?: string}) =>
  <text x={x + dx} y={y + dy} fontSize={size} textAnchor="middle" transform={`rotate(${rot} ${x} ${y})`} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" filter={filter}
    style={{fontFamily: family, fontWeight: weight}} lang="th">{t}</text>;
export const HeadSvg = ({children}: {children: ReactNode}) => <svg style={{...full, pointerEvents: 'none'}} width={SHOT.w} height={SHOT.h} viewBox={`0 0 ${SHOT.w} ${SHOT.h}`}>{children}</svg>;

/** D1: Mali Bold, chunky rounded; each word its own die-cut sticker (ink rim, white rim, hard shadow), tilted opposite ways. */
const Head1 = () => {
  const a = {family: 'Mali', weight: 700};
  const words: [TextProps, string][] = [[{t: 'ไม่ใช่', x: 520, y: 430, size: 185, rot: -4, ...a}, INK], [{t: 'ลูกเต๋า!', x: 560, y: 615, size: 215, rot: 3, ...a}, '#ffd23f']];
  return <HeadSvg>{words.map(([w, fill]) => <g key={w.t}>
    <Txt {...w} fill={INK} stroke={INK} sw={52} dx={12} dy={16}/>
    <Txt {...w} fill={INK} stroke={INK} sw={50}/>
    <Txt {...w} fill="#ffffff" stroke="#ffffff" sw={32}/>
    <Txt {...w} fill={fill} stroke={fill === INK ? undefined : INK} sw={fill === INK ? 0 : 4}/>
  </g>)}</HeadSvg>;
};

/** D2: Kodchasan Bold, black outline with a hard offset shadow; the key word sits on a yellow burst. */
const Head2 = () => {
  const a = {family: 'Kodchasan', weight: 700};
  const spikes = 18, pts = Array.from({length: spikes * 2}, (_, i) => {
    const ang = (i / (spikes * 2)) * Math.PI * 2, r = i % 2 ? 1 : 1.17;
    return `${(545 + 400 * r * Math.cos(ang)).toFixed(1)},${(555 + 140 * r * Math.sin(ang)).toFixed(1)}`;
  }).join(' ');
  const w1: TextProps = {t: 'ไม่ใช่', x: 540, y: 440, size: 175, rot: -3, ...a}, w2: TextProps = {t: 'ลูกเต๋า!', x: 555, y: 608, size: 190, rot: 2, ...a};
  return <HeadSvg>
    <polygon points={pts} transform="translate(0 6)" fill="#0d0d0d" transform-origin="555 555"/>
    <polygon points={pts} fill="#ffd23f" stroke="#0d0d0d" strokeWidth={12} strokeLinejoin="round" transform="translate(-10 -10)"/>
    <Txt {...w1} fill="#0d0d0d" stroke="#0d0d0d" sw={30} dx={10} dy={12}/>
    <Txt {...w1} fill="#ffffff" stroke="#0d0d0d" sw={28}/>
    <Txt {...w1} fill="#ffffff"/>
    <Txt {...w2} fill="#0d0d0d" stroke="#0d0d0d" sw={26} dx={9} dy={11}/>
    <Txt {...w2} fill="#e11d1d" stroke="#0d0d0d" sw={24}/>
    <Txt {...w2} fill="#e11d1d"/>
  </HeadSvg>;
};

/** D3: Sriracha (brush-like), dark ink, wobbled by low-frequency noise, uneven baseline, highlighter swash under the key word. */
const Head3 = () => {
  const a = {family: 'Sriracha', weight: 400};
  const swash = 'M 150 625 C 300 590 520 640 700 600 C 800 580 900 600 940 570 L 950 625 C 880 655 780 640 690 660 C 520 690 300 650 160 668 Z';
  return <HeadSvg>
    <g filter="url(#wobble)">
      <path d={swash} fill="#ffd23f" opacity={0.95}/>
      <Txt t="ไม่" x={415} y={440} size={190} rot={-3} {...a} fill={INK}/>
      <Txt t="ใช่" x={625} y={462} size={190} rot={2} {...a} fill={INK}/>
      <Txt t="ลูกเต๋า!" x={545} y={612} size={215} rot={-1.5} {...a} fill={INK}/>
    </g>
  </HeadSvg>;
};

const HEADS = [Head1, Head2, Head3, Head1];
const SCENES = [D1, D2, D3, D2];

/** Overlay `nat02-cover-demos`. */
export const NatEp02CoverDemos = () => <AbsoluteFill style={{background: '#000'}}>
  {NAT02_DEMO_COVERS.map((c, i) => {
    const Body = SCENES[i], Head = HEADS[i];
    return <Sequence key={c.id} from={i * 30} durationInFrames={30} name={c.id}>
      <Body/>
      <Head/>
      <CoverSvg cover={c} style={NAT02_COVER_STYLE}/>
    </Sequence>;
  })}
</AbsoluteFill>;
