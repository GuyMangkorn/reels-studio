import {loadFont} from '@remotion/fonts';
import {staticFile, useVideoConfig} from 'remotion';
import {defaultCaptionStyle, outlineLook} from './media';
import {CAPTION_FONT_LANDSCAPE, CAPTION_FONT_PORTRAIT, CAPTION_LINE_HEIGHT} from './captionLayout';
import type {CaptionStyle, SubtitleWord} from './types';

if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

export const DEFAULT_HIGHLIGHT_COLOR = '#FFD166';
export const DEFAULT_DANGER_COLOR = '#FF5A5F';
export const DEFAULT_POP_SCALE = 1.16;

export type SubtitleToken = {text: string; emphasis: 'none' | 'accent' | 'danger'};

/** Parse `*accent*` and `**danger**` markup (Level 1). Plain text returns one `none` token. */
export const parseSubtitleTokens = (text: string): SubtitleToken[] => {
  if (!text.includes('*')) return [{text, emphasis: 'none'}];
  const tokens: SubtitleToken[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) tokens.push({text: text.slice(last, m.index), emphasis: 'none'});
    if (m[1] !== undefined) tokens.push({text: m[1], emphasis: 'danger'});
    else if (m[2] !== undefined) tokens.push({text: m[2], emphasis: 'accent'});
    last = m.index + m[0].length;
  }
  if (last < text.length) tokens.push({text: text.slice(last), emphasis: 'none'});
  return tokens.length ? tokens : [{text, emphasis: 'none'}];
};

/**
 * Pure, seek-safe viral pop curve: punches up from 1 → `peak` in ~3 frames (at 30 fps) and settles to `rest`.
 * Returns `1` before `elapsedFrames < 0` or when `peak <= 1`.
 */
export const popScaleAt = (elapsedFrames: number, peak = DEFAULT_POP_SCALE, fps = 30, rest = 1): number => {
  if (elapsedFrames < 0 || peak <= 1) return 1;
  const t = elapsedFrames / (fps / 30);
  if (t <= 3) {
    const u = t / 3;
    return 1 + (peak - 1) * (1 - (1 - u) * (1 - u));
  }
  if (t <= 9) {
    const u = (t - 3) / 6;
    const ease = 1 - Math.pow(1 - u, 3);
    return peak + (rest - peak) * ease;
  }
  return rest;
};

export const Subtitles = ({text, style, opacity = 1, cueFrame = 0, words}: {
  text: string;
  style?: CaptionStyle;
  opacity?: number;
  /** Frames elapsed since the active cue started (drives Level 1 card-pop and Level 2 word-sync). */
  cueFrame?: number;
  /** Optional word-level timestamps (cue-local seconds) for Level 2 word-synced pop/karaoke. */
  words?: readonly SubtitleWord[];
}) => {
  const {width, height, fps} = useVideoConfig();
  const portrait = height > width;
  const {preset, position, bottomEdgeY, centerY, color, scale, highlightColor = DEFAULT_HIGHLIGHT_COLOR, dangerColor = DEFAULT_DANGER_COLOR, popScale = DEFAULT_POP_SCALE, karaoke = false} = {...defaultCaptionStyle, ...style};
  if (preset === 'none' || (!text && !words?.length)) return null;

  const place = centerY !== undefined ? {top: centerY, transform: 'translateY(-50%)'} : bottomEdgeY !== undefined ? {bottom: height - bottomEdgeY} : position === 'top' ? {top: height * (portrait ? .2 : .1)} : position === 'middle' ? {top: '50%', transform: 'translateY(-50%)'} : position === 'lower' ? {bottom: height * (1 - 1240 / 1920)} : {bottom: portrait ? 134 : 58};
  const look = preset === 'box'
    ? {color, background: 'rgba(16, 16, 24, .72)', borderRadius: 18, padding: portrait ? '10px 28px' : '6px 22px', boxDecorationBreak: 'clone' as const, WebkitBoxDecorationBreak: 'clone' as const}
    : {color, ...outlineLook(style)};

  const emphasisColor = (e: 'none' | 'accent' | 'danger') => e === 'danger' ? dangerColor : e === 'accent' ? highlightColor : color;

  const renderContent = () => {
    // Level 2: word-synced pop / karaoke
    if (words && words.length > 0) {
      const elapsedSec = cueFrame / fps;
      return words.map((w, i) => {
        const spoken = elapsedSec >= w.atSec;
        const wordElapsedFrames = cueFrame - w.atSec * fps;
        const emp = w.emphasis ?? 'none';
        const peak = emp === 'danger' ? Math.min(1.5, popScale + 0.06) : emp === 'accent' ? popScale : Math.min(1.12, 1 + (popScale - 1) * 0.5);
        const rest = emp === 'none' ? 1 : 1.04;
        const s = spoken ? popScaleAt(wordElapsedFrames, peak, fps, rest) : 1;
        const wordColor = spoken && emp !== 'none' ? emphasisColor(emp) : color;
        const hasBreak = w.text.endsWith('\n');
        const label = hasBreak ? w.text.slice(0, -1) : w.text;
        return (
          <span key={i}>
            <span
              style={{
                position: 'relative',
                zIndex: s > 1.02 ? 2 : 1,
                display: 'inline-block',
                color: wordColor,
                opacity: karaoke && !spoken ? 0.45 : 1,
                transform: s !== 1 ? `scale(${s.toFixed(3)})` : undefined,
                transformOrigin: 'center bottom',
                padding: emp !== 'none' ? '0 0.08em' : '0 0.02em',
              }}
            >
              {label}
            </span>
            {hasBreak && <br />}
          </span>
        );
      });
    }

    // Level 1: `*accent*` / `**danger**` markup highlight + card-entry pop
    const tokens = parseSubtitleTokens(text);
    if (tokens.length === 1 && tokens[0].emphasis === 'none') return text;
    return tokens.map((tok, i) => {
      if (tok.emphasis === 'none') return <span key={i}>{tok.text}</span>;
      const peak = tok.emphasis === 'danger' ? Math.min(1.5, popScale + 0.06) : popScale;
      const s = popScaleAt(cueFrame, peak, fps, 1.04);
      return (
        <span
          key={i}
          style={{
            position: 'relative',
            zIndex: s > 1.02 ? 2 : 1,
            display: 'inline-block',
            color: emphasisColor(tok.emphasis),
            transform: s !== 1 ? `scale(${s.toFixed(3)})` : undefined,
            transformOrigin: 'center bottom',
            padding: '0 0.08em',
          }}
        >
          {tok.text}
        </span>
      );
    });
  };

  return (
    <div lang="th" style={{position: 'absolute', ...place, left: '6%', width: '88%', textAlign: 'center', fontFamily: 'Noto Sans Thai', fontWeight: 700, fontSize: (portrait ? CAPTION_FONT_PORTRAIT : CAPTION_FONT_LANDSCAPE) * scale, lineHeight: CAPTION_LINE_HEIGHT, opacity, overflowWrap: 'anywhere', whiteSpace: 'pre-line'}}>
      <span style={look}>{renderContent()}</span>
    </div>
  );
};
