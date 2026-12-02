// EDU-EP56-LONG overlays (B56-09; Boss batch A7, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Depth gauge design" VD56-11, "How เรื่องสมมุติ stays
// readable" VD56-12; EDU-EP56-BOARD-R2 "Gauge keys"). Crisp SVG/DOM, 1920 x 1080, a pure function of the COMPOSITION frame (not shot-local).
// Editor places one `<Hud56 frame={useCurrentFrame()} />` above the picture and under the captions in src/videos/edu-ep56/chrome.tsx (W5.3).
// The phone screen insert (SET04-D) has two parts: `selfieChrome56` returns `Vec56[]` for the shot's `vec` (`under: true`, so the Hands3D
// thumb covers the buttons), and the spinner / `ไม่มีสัญญาณ` text is part of `Hud56` (`PhoneStatus56`), because `Vec56` has no text.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {rangeOf, type Vec56} from './shots56';
import type {Pt} from '../kit/painter';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

const FONT = "'Noto Sans Thai', sans-serif";
const stroke = (w: number) => ({color: '#ffffff', WebkitTextStroke: `${w}px ${CAPTION_OUTLINE.strokeColor}`, paintOrder: 'stroke fill', textShadow: CAPTION_OUTLINE.textShadow}) as const;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => { const u = clamp01(t); return u * u * (3 - 2 * u); };

// ------------------------------------------------------------------ depth gauge
/** The gauge's keep-out box: shot plates put nothing that must read inside it. Brief "Place" says x 1652; the five-digit readout of Film's
 *  W3.1 layout reaches x 1620 (measured), so x0 is 1610. */
export const GAUGE_BOX56 = {x0: 1610, x1: 1872, y0: 48, y1: 360} as const;

/** A chapter head shot: the readout rolls fast inside it and lands `LAND` frames before its end (the sonar ping). */
const LAND = 12;
const head = (id: 'C02-S01-SH01' | 'C03-S01-SH01' | 'C04-S01-SH01' | 'C05-S01-SH01' | 'C06-S01-SH01') => { const r = rangeOf(id); return [r.start, r.end - LAND] as const; };
const [h2a, h2b] = head('C02-S01-SH01'), [h3a, h3b] = head('C03-S01-SH01'), [h4a, h4b] = head('C04-S01-SH01'), [h5a, h5b] = head('C05-S01-SH01'), [h6a, h6b] = head('C06-S01-SH01');
/**
 * Composition frame -> metres on screen, linear between keys. The values are the board's gauge keys; the landing frames of the chapter heads
 * follow its "land 12 frames before the head shot's end" line, and the value at each head's first frame (800, 3,800, 5,800) is A7's choice
 * so that the head has something left to roll. C03's head rolls nothing (the board holds 200 until C03 starts).
 */
export const GAUGE_HUD_KEYS56: readonly (readonly [number, number])[] = [
  [0, 0], [h2a, 0], [h2b, 10], [3057, 30], [4138, 200], [h3a, 200], [h3b, 200], [5397, 500], [h4a, 800], [h4b, 1000], [9807, 2000], [9849, 3000],
  [h5a, 3800], [h5b, 4000], [12420, 5000], [h6a, 5800], [h6b, 6000], [14314, 8000], [14840, 8200], [15790, 10600], [16111, 10600], [16376, 10900], [18817, 10900],
];
export const gaugeAt = (frame: number) => {
  const k = GAUGE_HUD_KEYS56, i = k.findIndex(([f]) => f > frame);
  if (i <= 0) return i === 0 ? k[0][1] : k[k.length - 1][1];
  const [f0, d0] = k[i - 1], [f1, d1] = k[i];
  return Math.round(d0 + ((d1 - d0) * (frame - f0)) / (f1 - f0));
};
export const gaugeText = (m: number) => `${String(m).replace(/\B(?=(\d{3})+$)/g, ',')} ม.`;

/** Clock dial: one turn per minute of video, four times faster from L086 (C05-S02-SH01 f4) to the end of L091 (C05-S02-SH05 f219). */
export const FAST_CLOCK56 = [rangeOf('C05-S02-SH01').start + 4, rangeOf('C05-S02-SH05').start + 218] as const;
export const dialAngle = (frame: number) => {
  const [a, b] = FAST_CLOCK56;
  return (((frame + 3 * Math.min(b - a, Math.max(0, frame - a))) / 1800) * 360) % 360;
};

const BANDS: readonly (readonly [number, number, string])[] = [ // the SET05 section's lifted light-arc hues (set-section.ts)
  [0, 200, '#4fb0cc'], [200, 1000, '#2d5f8c'], [1000, 4000, '#22406a'], [4000, 6000, '#1b3354'], [6000, 11000, '#142540']];
const COL = {x: 1853, top: 74, bottom: 354, w: 14, max: 11000} as const; // Film's W3.1 mock: 280 px column, readout to its left
const yOf = (m: number) => COL.top + (clamp01(m / COL.max)) * (COL.bottom - COL.top);

/** The gauge panel comes in on sheet C01-S01-SH02 f67 (Editor, W5.3); nothing of it shows before. */
export const GAUGE_IN56 = rangeOf('C01-S01-SH02').start + 68;
export const DepthGauge56 = ({frame}: {frame: number}) => {
  if (frame < GAUGE_IN56) return null;
  const m = gaugeAt(frame), a = (dialAngle(frame) * Math.PI) / 180, x0 = COL.x - COL.w / 2, dx = 1700, dy = 330;
  return <>
    <div lang="th" style={{position: 'absolute', right: 1920 - 1820, top: 48, whiteSpace: 'nowrap',
      fontFamily: FONT, fontSize: 46, lineHeight: '64px', fontWeight: 700, fontVariantNumeric: 'tabular-nums', ...stroke(7)}}>{gaugeText(m)}</div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={x0 - 3} y={COL.top - 3} width={COL.w + 6} height={COL.bottom - COL.top + 6} rx={9} fill="#06101c" />
      {BANDS.map(([from, to, col]) => <rect key={from} x={x0} y={yOf(from)} width={COL.w} height={yOf(to) - yOf(from)} fill={col} />)}
      <rect x={x0 - 1.5} y={COL.top - 1.5} width={COL.w + 3} height={COL.bottom - COL.top + 3} rx={7} fill="none" stroke="#ffffff" strokeWidth={2.5} />
      {[200, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000].map((d) => {
        const long = d === 200 || d === 1000, l = long ? 18 : 9;
        return <g key={d}>
          <line x1={x0 - 5 - l} x2={x0 - 5} y1={yOf(d)} y2={yOf(d)} stroke="#10141c" strokeWidth={long ? 5 : 4.5} strokeLinecap="round" />
          <line x1={x0 - 5 - l} x2={x0 - 5} y1={yOf(d)} y2={yOf(d)} stroke="#ffffff" strokeWidth={long ? 2.5 : 2} strokeLinecap="round" />
        </g>;
      })}
      {/* bubble marker, 12 px glass with a rim and glint */}
      <circle cx={COL.x} cy={yOf(m)} r={9} fill="#bff2ff" stroke="#10141c" strokeWidth={5} />
      <circle cx={COL.x} cy={yOf(m)} r={9} fill="#bff2ff" stroke="#ffffff" strokeWidth={2.5} />
      <circle cx={COL.x - 3} cy={yOf(m) - 3} r={2.5} fill="#ffffff" />
      {/* clock dial, 22 px, no numbers */}
      <circle cx={dx} cy={dy} r={11} fill="#06101c" stroke="#ffffff" strokeWidth={2.5} />
      <line x1={dx} y1={dy} x2={dx + 8 * Math.sin(a)} y2={dy - 8 * Math.cos(a)} stroke="#ffe27a" strokeWidth={3} strokeLinecap="round" />
      <circle cx={dx} cy={dy} r={2} fill="#ffffff" />
    </svg>
  </>;
};

// ------------------------------------------------------------------ เรื่องสมมุติ label and เสียงจำลอง chip
export const STORY_LABEL56 = 'เรื่องสมมุติ';
export const LABEL_AT56 = {left: 48, top: 112} as const;
/** Pulse starts (Editor, W5.3): sheet C01-S02-SH04 f9, sheet C01-S02-SH05 f148 ("Tom laughs, label pulses"), and "ในเรื่องสมมุตินะ" in L128 (caption card L128.4, G17992). */
export const LABEL_PULSES56 = [rangeOf('C01-S02-SH04').start + 9, rangeOf('C01-S02-SH05').start + 165, rangeOf('C06-S06-SH03').start + 153] as const;
const PULSE = 18;
export const labelPulse = (frame: number) => {
  const s = LABEL_PULSES56.find((p) => frame >= p && frame < p + PULSE);
  if (s === undefined) return 0;
  const u = (frame - s) / PULSE;
  return smooth(u < 0.5 ? u * 2 : (1 - u) * 2);
};

const pill = (op: number) => ({position: 'absolute', whiteSpace: 'nowrap', fontFamily: FONT, fontWeight: 700, fontSize: 40, lineHeight: '56px', padding: '4px 14px',
  borderRadius: 42, background: `rgba(0,0,0,${op})`, ...stroke(6)}) as const;

export const StoryLabel56 = ({frame}: {frame: number}) => {
  const k = labelPulse(frame);
  return <div lang="th" style={{...pill(0.45 + 0.25 * k), ...LABEL_AT56, transform: `scale(${1 + 0.25 * k})`, transformOrigin: 'left center'}}>{STORY_LABEL56}</div>;
};

export const SIM_TEXT56 = 'เสียงจำลอง';
/** The chip's range: C06-S02-SH06 (L112). It sits left of the gauge, clear of the readout (right edge x 1590). */
export const simChipOn = (frame: number) => { const r = rangeOf('C06-S02-SH06'); return frame >= r.start && frame < r.end; };
export const SimChip56 = ({frame, text = SIM_TEXT56}: {frame: number; text?: string}) => simChipOn(frame)
  ? <div lang="th" style={{...pill(0.55), right: 1920 - 1590, top: 48}}>{text}</div> : null;

// ------------------------------------------------------------------ phone screen insert (SET04-D, screen space)
/** Button centres and radii in picture px: aim the G14 thumb at `POST_BUTTON56` (above the caption band, right of centre). */
export const SHUTTER56 = {at: [1770, 540] as Pt, r: 72} as const;
export const POST_BUTTON56 = {at: [1480, 720] as Pt, w: 230, h: 120} as const;
/** The viewfinder window: Jo's face and the bag go inside it and left of x 1380 (clear of the post button and the gauge). */
export const VIEW_BOX56 = {x0: 90, x1: 1630, y0: 215, y1: 830} as const;

const ring = ([cx, cy]: Pt, r: number, n = 40): Pt[] => Array.from({length: n}, (_, i): Pt => [cx + r * Math.cos((i / n) * 2 * Math.PI), cy + r * Math.sin((i / n) * 2 * Math.PI)]);
const rect = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const capsule = ([cx, cy]: Pt, w: number, h: number, n = 16): Pt[] => {
  const r = h / 2, dx = w / 2 - r;
  return [...Array.from({length: n + 1}, (_, i): Pt => { const a = -Math.PI / 2 + (i / n) * Math.PI; return [cx + dx + r * Math.cos(a), cy + r * Math.sin(a)]; }),
    ...Array.from({length: n + 1}, (_, i): Pt => { const a = Math.PI / 2 + (i / n) * Math.PI; return [cx - dx + r * Math.cos(a), cy + r * Math.sin(a)]; })];
};

/**
 * The selfie camera view's controls (C06-S06-SH05) as `Vec56` marks over the painted picture, all `under: true` (the Hands3D thumb draws over
 * them): control column, corner brackets, shutter, last-photo square and the post button (paper-plane icon, no text). `shutter` 0..1 is the
 * white flash of the shot (f6), `press` 0..1 the thumb pushing the post button (f162).
 */
export const selfieChrome56 = ({shutter = 0, press = 0}: {shutter?: number; press?: number} = {}): Vec56[] => {
  const out: Vec56[] = [], add = (v: Vec56) => out.push({...v, under: true});
  const B = VIEW_BOX56, p = clamp01(press), s = 1 - 0.1 * p;
  add({pts: rect(1650, 400, 1920, 1080), fill: 'rgba(8,12,18,0.55)'});
  for (const [x, y, dx, dy] of [[B.x0, B.y0, 1, 1], [B.x1, B.y0, -1, 1], [B.x1, B.y1, -1, -1], [B.x0, B.y1, 1, -1]]) {
    const pts: Pt[] = [[x + 90 * dx, y], [x, y], [x, y + 90 * dy]];
    add({pts, closed: false, stroke: 'rgba(10,14,20,0.7)', w: 14});
    add({pts, closed: false, stroke: '#ffffff', w: 7});
  }
  add({pts: ring(SHUTTER56.at, SHUTTER56.r), fill: 'rgba(8,12,18,0.6)', stroke: '#ffffff', w: 9});
  add({pts: ring(SHUTTER56.at, SHUTTER56.r - 17 - 8 * clamp01(shutter)), fill: '#ffffff'});
  add({pts: rect(1722, 690, 1818, 786), fill: '#c8302c', stroke: '#ffffff', w: 5});
  const [px, py] = POST_BUTTON56.at, S = (pts: [number, number][]): Pt[] => pts.map(([x, y]) => [px + x * s, py + y * s]);
  add({pts: capsule(POST_BUTTON56.at, POST_BUTTON56.w * s, POST_BUTTON56.h * s), fill: p > 0.5 ? '#6db0ff' : '#2f7fe8', stroke: '#ffffff', w: 7});
  add({pts: S([[-46, -34], [52, 0], [-46, 34], [-26, 0]]), fill: '#ffffff'});
  add({pts: S([[-26, 0], [20, 0]]), closed: false, stroke: '#2f7fe8', w: 6});
  if (p > 0) add({pts: [...ring(POST_BUTTON56.at, 80 + 70 * p), ring(POST_BUTTON56.at, 80 + 70 * p)[0]], closed: false, stroke: `rgba(255,255,255,${(0.8 * (1 - 0.6 * p)).toFixed(2)})`, w: 8});
  if (shutter > 0) add({pts: rect(0, 0, 1920, 1080), fill: `rgba(255,255,255,${(0.85 * clamp01(shutter)).toFixed(2)})`});
  return out;
};

/** The dim layer behind the spinner and `ไม่มีสัญญาณ` (C06-S06-SH06): put it in the shot's `vec` over the painted selfie picture. */
export const phoneDim56 = (op = 0.62): Vec56[] => [{pts: rect(0, 0, 1920, 1080), fill: `rgba(8,12,20,${op})`}];

export const NO_SIGNAL_TEXT56 = 'ไม่มีสัญญาณ';
/** `ไม่มีสัญญาณ` appears at shot-local f70 of C06-S06-SH06; a spinner turns before it. */
export const NO_SIGNAL_AT56 = rangeOf('C06-S06-SH06').start + 64;
/** The spinner turns in the post button's column, right of the bag, so it never sits on Jo's face (Editor, W5.3). */
export const SPINNER_AT56 = {cx: 1560, cy: 500} as const;
export const PhoneStatus56 = ({frame}: {frame: number}) => {
  const r = rangeOf('C06-S06-SH06');
  if (frame < r.start || frame >= r.end) return null;
  if (frame < NO_SIGNAL_AT56) {
    const turn = Math.floor((frame - r.start) / 3);
    return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 10}, (_, i) => { const a = (i / 10) * 2 * Math.PI, age = (((turn - i) % 10) + 10) % 10;
        return <circle key={i} cx={SPINNER_AT56.cx + 92 * Math.sin(a)} cy={SPINNER_AT56.cy - 92 * Math.cos(a)} r={17 - age * 0.9} fill="#ffffff" opacity={1 - age * 0.085} />; })}
    </svg>;
  }
  return <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={856 + i * 56} y={430 - (50 + i * 36)} width={40} height={50 + i * 36} rx={6} fill="#9aa8b8" />)}
      <line x1={832} y1={262} x2={1088} y2={448} stroke="#10141c" strokeWidth={30} strokeLinecap="round" />
      <line x1={832} y1={262} x2={1088} y2={448} stroke="#f0473a" strokeWidth={18} strokeLinecap="round" />
    </svg>
    <div lang="th" style={{position: 'absolute', left: 0, width: 1920, top: 500, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 130, lineHeight: '190px', ...stroke(10)}}>
      {NO_SIGNAL_TEXT56}</div>
  </>;
};

// ------------------------------------------------------------------ all of it
/** Channel mark `NG Story` top-left, above the label (Film's W3.1 mock: left 48, top 40, 34 px): SceneRenderer's landscape mark sits bottom right. */
export const ChannelMark56 = () => <span lang="th" style={{position: 'absolute', left: 48, top: 40, fontFamily: FONT, fontSize: 34, lineHeight: '56px', whiteSpace: 'nowrap',
  ...channelLabelLook('outline', '#fff1da')}}>{defaultChrome.channelLabel}</span>;

/** Every EP56 overlay for composition frame `frame`. `mark={false}` when Editor draws the channel mark elsewhere. */
export const Hud56 = ({frame, mark = true, simText}: {frame: number; mark?: boolean; simText?: string}) => <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none'}}>
  <PhoneStatus56 frame={frame} />
  {mark && <ChannelMark56 />}
  <StoryLabel56 frame={frame} />
  <DepthGauge56 frame={frame} />
  <SimChip56 frame={frame} text={simText} />
</div>;
