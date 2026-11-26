import {loadFont} from '@remotion/fonts';
import {useEffect, useState} from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from '../../scenes/captionLayout';
import {channelLabelLook, outlineLook} from '../../scenes/media';
import {PushDiagram, TrioDiagram, type PushMode} from './diagram';
import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';

/**
 * EDU-EP45 chrome on the composition clock (SP1; every layer a pure function of the frame): channel mark and label (VD45-02), stopwatch counter (VD45-03),
 * captions (EC04 size 71.4 px, EC05 pop) and an EC02 box per card. A card is [from, to, text, box opacity]; 0 = stroke alone (EC01).
 */
export type Edu45Card = readonly [number, number, string, number];
export type Edu45ChromeProps = {/** VD45-12 rocket bubbles: [from, to) composition frames */ bubbles?: readonly (readonly [number, number])[]; cards?: readonly Edu45Card[]; /** counter ticks: [frame, number]; from the first tick on */ ticks?: readonly (readonly [number, number])[]; out?: number; text?: boolean; box?: boolean; /** label under the mark (EDU-EP46 look frames reuse this chrome: `เรื่องเล่า · ภาพประกอบ`); absent = `เรื่องสมมุติ` */ label?: string; /** flat SVG shots under the chrome: [from, to, id, shot frame at `from`] */ diagrams?: readonly (readonly [number, number, Edu45Diagram, number])[]};
/** Flat SVG shots: `push` = DG-PUSH look frame L6, `push-sh08` / `push-sh09` = DG-PUSH on the SH08 / SH09 beats, `trio` = DG-TRIO (SH15). */
export type Edu45Diagram = 'push' | 'push-sh08' | 'push-sh09' | 'trio';
const FONT = 'Noto Sans Thai', SIZE = CAPTION_FONT_PORTRAIT * 1.4, STROKE = 14, PAD = 16, MAX_INK = 768 - 2 * PAD;
const ready = loadFont({family: FONT, url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});
type Ink = {w: number; top: number; bottom: number};
/** The painted box of a card (px, caption at rest, bottom edge y 1344): the widest line's glyph ink (not the advance) and the first line's top to the last line's bottom, with the stroke that shows outside the fill. */
const inkOf = (text: string): Ink => {
  const c = document.createElement('canvas').getContext('2d')!, lines = text.split('\n'), lh = SIZE * CAPTION_LINE_HEIGHT;
  c.font = `700 ${SIZE}px '${FONT}'`;
  const m = lines.map((l) => c.measureText(l)), base = 1344 - lh / 2 + (m[0].fontBoundingBoxAscent - m[0].fontBoundingBoxDescent) / 2;
  return {w: Math.max(...m.map((x) => x.actualBoundingBoxLeft + x.actualBoundingBoxRight)) + STROKE,
    top: base - (lines.length - 1) * lh - m[0].actualBoundingBoxAscent - STROKE / 2, bottom: base + m[m.length - 1].actualBoundingBoxDescent + STROKE / 2};
};
const Caption = ({card, frame, followed, showText, showBox}: {card: Edu45Card; frame: number; followed: boolean; showText: boolean; showBox: boolean}) => {
  const [ink, setInk] = useState<Ink>();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const text = card[2];
  useEffect(() => {
    const h = delayRender('EDU45 caption width');
    ready.then(() => { setInk(inkOf(text)); continueRender(h); }).catch((e: unknown) => cancelRender(e instanceof Error ? e : new Error(String(e))));
    return () => continueRender(h);
  }, [text, cancelRender, continueRender, delayRender]);
  if (ink === undefined) return null;
  const k = frame - card[0], first = card[0] === 0, e = first ? 1 : 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  const opacity = (first ? 1 : Math.min(1, (k + 1) / POP_OPACITY_FRAMES)) * (followed ? 1 : Math.min(1, (card[1] - frame) / POP_FADE_OUT_FRAMES));
  const fit = Math.min(1, MAX_INK / ink.w), h = (ink.bottom - ink.top) * fit + 2 * PAD, bottom = 1344 - (1344 - ink.bottom) * fit + PAD;
  return <AbsoluteFill style={{opacity, transform: `translateY(${(1 - e) * POP_RISE_PX}px) scale(${POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e})`, transformOrigin: '540px 1272px'}}>
    {showBox && card[3] > 0 && <div style={{position: 'absolute', left: 540 - (ink.w * fit) / 2 - PAD, top: bottom - h, width: ink.w * fit + 2 * PAD, height: h, borderRadius: 30, background: `rgba(20,16,12,${card[3]})`, filter: 'blur(4px)'}}/>}
    {showText && <div lang="th" style={{position: 'absolute', bottom: 576, left: 540, transform: `translateX(-50%) scale(${fit})`, transformOrigin: '50% 100%', whiteSpace: 'pre', textAlign: 'center', width: 'max-content', fontFamily: FONT, fontSize: SIZE, fontWeight: 700, lineHeight: CAPTION_LINE_HEIGHT, color: '#fff'}}>
      <span style={outlineLook()}>{text}</span></div>}
  </AbsoluteFill>;
};
/** VD45-03 stopwatch: disc 136 px in the box x 752-888, y 140-276, ten ticks, a red arc that sweeps one tenth per counted second, a 5 f pop on a new number. */
export const COUNTER_BOX = {x0: 752, y0: 140, x1: 888, y1: 276} as const;
const Counter = ({frame, ticks, out}: {frame: number; ticks: readonly (readonly [number, number])[]; out?: number}) => {
  const now = [...ticks].reverse().find(([f]) => f <= frame);
  if (!now) return null;
  const next = ticks.find(([f]) => f > frame), len = (next?.[0] ?? now[0] + 60) - now[0], t = Math.min(1, (frame - now[0]) / len), sweep = Math.min(10, now[1] + (now[1] < 10 ? t : 0)) / 10;
  const pop = 1 + 0.16 * Math.max(0, 1 - (frame - now[0]) / 5), op = out === undefined ? 1 : Math.max(0, Math.min(1, (out - frame) / 8));
  if (op <= 0) return null;
  const a = 2 * Math.PI * Math.min(0.9999, sweep), R = 58, big = a > Math.PI ? 1 : 0;
  return <svg width={136} height={136} viewBox="-68 -68 136 136" style={{position: 'absolute', left: 752, top: 140, opacity: op, overflow: 'visible'}}>
    <circle r={63} fill="#fff" stroke="#2b211c" strokeWidth={10}/>
    {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={-50} x2={0} y2={-42} stroke="#2b211c" strokeWidth={4} transform={`rotate(${i * 36})`}/>)}
    {sweep > 0 && <path d={`M0 ${-R}A${R} ${R} 0 ${big} 1 ${R * Math.sin(a)} ${-R * Math.cos(a)}`} fill="none" stroke="#d23a32" strokeWidth={10}/>}
    <text y={27} textAnchor="middle" fontFamily="Noto Sans Thai" fontWeight={700} fontSize={78} fill="#18161e" textRendering="geometricPrecision" letterSpacing={now[1] > 9 ? -5 : 0} {...(pop > 1 ? {transform: `scale(${pop.toFixed(4)})`} : {})}>{now[1]}</text>
  </svg>;
};
/** VD45-12 (SH21): the rocket bubble, a DOM paper bubble centred (770, 520), 230 x 200 px, no text: a rocket body pointing right (body ->), exhaust puffs and a
 * grey arrow pointing left behind it (thrown mass <-); a 5 f pop-in (ease-out scale 0.6 -> 1 with the opacity), tail toward the lower left (Choet's head). */
export const BUBBLE_BOX = {x0: 655, y0: 420, x1: 885, y1: 620} as const;
const Bubble = ({k}: {k: number}) => {
  const e = 1 - Math.pow(1 - Math.min(1, (k + 1) / 5), 3), INKC = '#18161e';
  return <svg width={230} height={200} viewBox="0 0 230 200" style={{position: 'absolute', left: 655, top: 420, overflow: 'visible', opacity: Math.min(1, (k + 1) / 3), transform: `scale(${(0.6 + 0.4 * e).toFixed(4)})`, transformOrigin: '20px 190px'}}>
    <path d="M30 170 L10 196 L58 160" fill="#fffaf0" stroke={INKC} strokeWidth={7} strokeLinejoin="round"/>
    <ellipse cx={118} cy={92} rx={108} ry={84} fill="#fffaf0" stroke={INKC} strokeWidth={8}/>
    <path d="M44 162 L56 152" stroke="#fffaf0" strokeWidth={10}/>
    <path d="M28 92 L64 92 M28 92 L44 78 M28 92 L44 106" fill="none" stroke="#7a7f86" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"/>
    {[[86, 92, 13], [74, 74, 9], [74, 110, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c9ced3" stroke={INKC} strokeWidth={5}/>)}
    <path d="M100 76 L164 76 Q196 80 206 92 Q196 104 164 108 L100 108 Z" fill="#d23a32" stroke={INKC} strokeWidth={7} strokeLinejoin="round"/>
    <path d="M110 76 L96 56 L128 76 M110 108 L96 128 L128 108" fill="#f0c94a" stroke={INKC} strokeWidth={6} strokeLinejoin="round"/>
    <circle cx={160} cy={92} r={9} fill="#bfe0f0" stroke={INKC} strokeWidth={5}/>
  </svg>;
};
const mark = {position: 'absolute', left: 120, fontSize: 22, whiteSpace: 'nowrap', ...channelLabelLook('outline', '#fff1da')} as const;
const PUSH_MODE: Record<Exclude<Edu45Diagram, 'trio'>, PushMode> = {push: 'look', 'push-sh08': 'sh08', 'push-sh09': 'sh09'};
/** Pass C (parity fix): every font-drawn layer (label, counter numeral) waits for Noto Sans Thai, as the captions do, so no frame paints a fallback glyph. */
const useFontReady = () => {
  const [ok, setOk] = useState(false);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const h = delayRender('EDU45 chrome font');
    ready.then(() => { setOk(true); continueRender(h); }).catch((e: unknown) => cancelRender(e instanceof Error ? e : new Error(String(e))));
    return () => continueRender(h);
  }, [cancelRender, continueRender, delayRender]);
  return ok;
};
export const Edu45Chrome = ({cards = [], ticks = [], out, text = true, box = true, diagrams = [], bubbles = [], label = 'เรื่องสมมุติ'}: Edu45ChromeProps) => {
  const frame = useCurrentFrame(), card = cards.find(([a, b]) => a <= frame && frame < b), dg = diagrams.find(([a, b]) => a <= frame && frame < b);
  const fontOk = useFontReady();
  if (!fontOk) return null;
  return <AbsoluteFill style={{pointerEvents: 'none', fontFamily: "'Noto Sans Thai', sans-serif"}}>
    {dg && (dg[2] === 'trio' ? <TrioDiagram f={dg[3] + frame - dg[0]}/> : <PushDiagram f={dg[3] + frame - dg[0]} mode={PUSH_MODE[dg[2]]}/>)}
    <span lang="th" style={{...mark, top: 128}}>NG Story</span>
    <span lang="th" style={{...mark, top: 160, left: 124, fontSize: 40, fontWeight: 700, lineHeight: 1.4}}>{label}</span>
    {bubbles.filter(([a, z]) => a <= frame && frame < z).map(([a]) => <Bubble key={a} k={frame - a}/>)}
    <Counter frame={frame} ticks={ticks} out={out}/>
    {card && <Caption card={card} frame={frame} followed={cards.some(([s]) => s === card[1])} showText={text} showBox={box}/>}
  </AbsoluteFill>;
};
