import {staticFile, useCurrentFrame} from 'remotion';
import type {Timeline} from '../scenes/types';
import {FORMATS, type VideoDefinition, type VideoFormat} from './types';

/**
 * Cover candidates (.agents/skills/cover-design/references/principles.md). A deliverable `<ID>` has `<ID>-COVERS` (registered in src/videos/covers/):
 * one 1 s scene per candidate holding an episode plate at a chosen shot-local frame, and the `covers` overlay, which draws
 * the cover text from `overlayProps` (data, so editing a cover changes only that composition's scene keys, never an
 * episode's pinned scenes). The cover is the still at scene frame COVER_STILL; `scripts/render.mjs` renders them with
 * every delivery render of `<ID>`.
 */
export const COVER_STILL = 15;
export const COVER_FPS = 30;

/**
 * Cover canvas per format: `short` is the 1080x1920 (9:16) cover (the default; every coordinate in a cover is in this frame), `long` the
 * 1920x1080 (16:9) YouTube thumbnail. A `<ID>-COVERS` composition takes the format of its deliverable (`coversVideo(..., 'long')`).
 */
export type CoverFormat = VideoFormat;
export const COVER_FRAME = {short: {w: FORMATS.short.width, h: FORMATS.short.height}, long: {w: FORMATS.long.width, h: FORMATS.long.height}} as const;
/**
 * Safe zones of the 16:9 cover (cover-design CV06, Default). Text keeps `margin` px from every edge and stays out of `badge`, the
 * bottom-right box where YouTube draws the duration badge and the hover/progress controls. Sizes are for the 1920x1080 frame:
 * a headline reads at the 168 px-wide small thumbnail only from `headlineMin` up (cap height about 7% of 1080), a sub-line from `subMin`.
 */
export const COVER_SAFE_LONG = {margin: 64, badge: {x: 1540, y: 880, w: 380, h: 200}, headlineMin: 150, subMin: 90} as const;

/**
 * `x` (default 540), `anchor` (default middle), `rotate` (degrees about x,y) and `look` (per-line override merged over
 * the cover look) are optional layout fields; a line using none of them renders exactly as before.
 */
export type CoverLine = {text: string; y: number; size: number; accent?: boolean; x?: number; anchor?: 'start' | 'middle' | 'end'; rotate?: number; look?: CoverLook};
/**
 * `image` (optional) is a picture file under public/ drawn full-frame under everything else (a 16:9 source picture that is not a registry
 * plate); the cover's `plate` is then ignored (give any string, e.g. the id) and no plate is painted. `scrim: false` drops the episode scrim for one cover (text placed on a clear area instead). */
export type Cover = {id: string; plate: string; image?: string; local: number; lines: CoverLine[]; scrim?: false; look?: CoverLook; layout?: CoverLayout};
/**
 * Optional per-cover layout (all fields optional; no `layout` = unchanged). `plateMove` pushes the plate through the
 * scene's `pictureMove` (the validator limits it: |x|,|y| <= 0.05 of the frame, scale 1-1.2). `grade` and `elements`
 * are SVG drawn over the plate in this order: grade, `under` elements, text lines, `over` elements (default).
 * Everything is overlay (CV07); coordinates are the 1080x1920 frame.
 */
export type CoverLayout = {plateMove?: {x: number; y: number; scale: number}; grade?: CoverGrade; elements?: CoverElement[]};
/** `desat` 0-1 (grey blended in `saturation` mode), `tint` (colour blended over the plate), `vignette` 0-1 edge darkness, `grain` 0-1, `scanlines` 0-1, `edge` a dark fade `size` px deep from one frame side. */
export type CoverGrade = {desat?: number; tint?: {color: string; opacity: number; blend?: 'multiply' | 'color' | 'soft-light' | 'normal'}; vignette?: number; grain?: number; scanlines?: number; edge?: {side: 'left' | 'right' | 'top' | 'bottom'; size: number; opacity: number}};
type ElementBase = {fill?: string; stroke?: string; sw?: number; opacity?: number; dash?: string; transform?: string; under?: boolean; linecap?: 'round' | 'butt'};
/** `path` with `evenodd` draws frames/windows (outer then inner subpath); `text` is a small label (timestamp, tag) in Noto Sans Thai. */
export type CoverElement = ElementBase & (
  {kind: 'rect'; x: number; y: number; w: number; h: number; rx?: number} |
  {kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number} |
  {kind: 'path'; d: string; evenodd?: boolean} |
  {kind: 'text'; text: string; x: number; y: number; size: number; anchor?: 'start' | 'middle' | 'end'; weight?: number; spacing?: number});
/**
 * Optional per-cover text look (all fields optional; no `look` = the episode default look, unchanged). One family only
 * (Noto Sans Thai, variable wght 100-900 and wdth 62.5-100): the look varies weight, width, stroke, shadow, glow, a
 * sticker label behind accent lines, a short accent rule and tracking. `stretch` is a CSS font-stretch percentage,
 * `strokeRatio` is stroke width / font size, `spacing` is letter-spacing in em.
 */
export type CoverLook = {
  weight?: number; stretch?: number; spacing?: number; strokeRatio?: number; stroke?: string;
  fill?: string; accentFill?: string;
  shadow?: {dx: number; dy: number; color: string};
  glow?: {color: string; blur: number};
  /** Sticker behind accent lines: thick round-joined stroke in `color`, text drawn in `ink` with no outline. */
  label?: {color: string; ink: string; pad: number};
  /** Short bar centred at x 540, `dy` px above the first plain line's baseline-size, `w` x `h` px. */
  rule?: {color: string; w: number; h: number; y: number};
};
/** Text look per episode (CV05, CV08): accent colour, and an optional dark scrim from `scrimY` down for light pictures. */
export type CoverStyle = {accent: string; scrimY?: number};

export const coversTimeline = (covers: Cover[]): Timeline => covers.map(({plate, local, layout, image}) => ({
  durationSec: 1, bg: 'none', actors: [], subtitle: '',
  ...(layout?.plateMove && {pictureMove: [{atSec: 0, ...layout.plateMove}, {atSec: 1, ...layout.plateMove}]}),
  ...(!image && {painted: {shots: [{shot: plate, atSec: 0, fromSec: (local - COVER_STILL) / COVER_FPS}]}}),
}));

/**
 * Text lines of a 16:9 cover that break the safe zones (COVER_SAFE_LONG), one message each; [] for a short cover. Width is estimated
 * (0.6 x size per character, a fair bound for Noto Sans Thai 800), so it flags only clear breaks; rotation is ignored. Look at the render too.
 */
export const coverSafeIssues = (cover: Cover, format: CoverFormat): string[] => {
  if (format !== 'long') return [];
  const {w, h} = COVER_FRAME.long, {margin, badge, headlineMin, subMin} = COVER_SAFE_LONG, issues: string[] = [];
  for (const {text, y, size, x = w / 2, anchor = 'middle'} of cover.lines) {
    const width = [...text].length * size * 0.6, left = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2, right = left + width;
    const top = y - size * 0.95, bottom = y + size * 0.3;
    const at = `${cover.id} "${text}"`;
    if (left < margin || right > w - margin || top < margin || bottom > h - margin) issues.push(`${at}: outside the ${margin}px margin`);
    if (right > badge.x && left < badge.x + badge.w && bottom > badge.y && top < badge.y + badge.h) issues.push(`${at}: over the duration-badge corner`);
    if (size < subMin) issues.push(`${at}: size ${size} under the ${subMin}px floor`);
  }
  if (cover.lines.length && Math.max(...cover.lines.map((l) => l.size)) < headlineMin) issues.push(`${cover.id}: no line of ${headlineMin}px or more (headline)`);
  return issues;
};

const font = {fontFamily: 'Noto Sans Thai, sans-serif', fontWeight: 800, paintOrder: 'stroke fill', stroke: '#0b0d16', strokeLinejoin: 'round'} as const;

const LookLine = ({text, y, size, accent, color, look, x, anchor = 'middle', rotate}: {text: string; y: number; size: number; accent: boolean; color: string; look: CoverLook; x: number; anchor?: 'start' | 'middle' | 'end'; rotate?: number}) => {
  const labelled = accent && look.label;
  const base = {
    ...font, fontWeight: look.weight ?? font.fontWeight, stroke: look.stroke ?? font.stroke,
    ...(look.stretch !== undefined && {fontStretch: `${look.stretch}%`}), ...(look.spacing !== undefined && {letterSpacing: `${look.spacing}em`}),
  };
  const common = {x, y, textAnchor: anchor, fontSize: size, ...(rotate !== undefined && {transform: `rotate(${rotate} ${x} ${y})`})};
  return <>
    {labelled && look.label && <text {...common} fill={look.label.color} strokeWidth={size * look.label.pad} style={{...base, stroke: look.label.color}}>{text}</text>}
    {look.shadow && <text {...common} x={x + look.shadow.dx} y={y + look.shadow.dy} fill={look.shadow.color} strokeWidth={size * (look.strokeRatio ?? 0.09)} style={{...base, stroke: look.shadow.color}}>{text}</text>}
    <text {...common} fill={labelled && look.label ? look.label.ink : accent ? look.accentFill ?? color : look.fill ?? '#f4efe6'} strokeWidth={labelled ? 0 : size * (look.strokeRatio ?? 0.09)}
      style={look.glow ? {...base, filter: `drop-shadow(0 0 ${look.glow.blur}px ${look.glow.color})`} : base}>{text}</text>
  </>;
};

const Element = ({e}: {e: CoverElement}) => {
  const common = {fill: e.fill ?? 'none', stroke: e.stroke ?? 'none', strokeWidth: e.sw, opacity: e.opacity, strokeDasharray: e.dash, transform: e.transform, strokeLinecap: e.linecap, strokeLinejoin: 'round' as const};
  switch (e.kind) {
    case 'rect': return <rect x={e.x} y={e.y} width={e.w} height={e.h} rx={e.rx} {...common}/>;
    case 'ellipse': return <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} {...common}/>;
    case 'path': return <path d={e.d} fillRule={e.evenodd ? 'evenodd' : undefined} {...common}/>;
    case 'text': return <text x={e.x} y={e.y} fontSize={e.size} textAnchor={e.anchor ?? 'start'} {...common} style={{fontFamily: font.fontFamily, fontWeight: e.weight ?? 600, letterSpacing: e.spacing !== undefined ? `${e.spacing}em` : undefined}}>{e.text}</text>;
  }
};

const Grade = ({g, w: W, h: H}: {g: CoverGrade; w: number; h: number}) => <>
  <defs>
    <radialGradient id="cover-vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity="1"/></radialGradient>
    <filter id="cover-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/><feColorMatrix type="saturate" values="0"/></filter>
    <pattern id="cover-lines" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000"/></pattern>
  </defs>
  {g.edge && (() => {
    const {side, size, opacity} = g.edge; const h = side === 'left' || side === 'right';
    const [x, y, w, ht] = side === 'left' ? [0, 0, size, H] : side === 'right' ? [W - size, 0, size, H] : side === 'top' ? [0, 0, W, size] : [0, H - size, W, size];
    const flip = side === 'right' || side === 'bottom';
    return <><defs><linearGradient id="cover-edge" x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}><stop offset="0" stopColor="#0b0d16" stopOpacity={flip ? 0 : opacity}/><stop offset="1" stopColor="#0b0d16" stopOpacity={flip ? opacity : 0}/></linearGradient></defs><rect x={x} y={y} width={w} height={ht} fill="url(#cover-edge)"/></>;
  })()}
  {g.desat !== undefined && <rect width={W} height={H} fill="#808080" opacity={g.desat} style={{mixBlendMode: 'saturation'}}/>}
  {g.tint && <rect width={W} height={H} fill={g.tint.color} opacity={g.tint.opacity} style={{mixBlendMode: g.tint.blend ?? 'normal'}}/>}
  {g.vignette !== undefined && <rect width={W} height={H} fill="url(#cover-vig)" opacity={g.vignette}/>}
  {g.grain !== undefined && <rect width={W} height={H} filter="url(#cover-grain)" opacity={g.grain} style={{mixBlendMode: 'overlay'}}/>}
  {g.scanlines !== undefined && <rect width={W} height={H} fill="url(#cover-lines)" opacity={g.scanlines}/>}
</>;

/** One cover drawn as SVG (no clock); `CoverOverlay` picks the cover for the frame. */
export const CoverSvg = ({cover, style: {accent, scrimY}, format = 'short'}: {cover: Cover; style: CoverStyle; format?: CoverFormat}) => {
  const {w: W, h: H} = COVER_FRAME[format], cx = W / 2;
  return <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}} lang="th">
    {cover.image && <image href={staticFile(cover.image)} x="0" y="0" width={W} height={H} preserveAspectRatio="xMidYMid slice"/>}
    {scrimY !== undefined && cover.scrim !== false && <>
      <defs><linearGradient id="cover-scrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0d16" stopOpacity="0"/><stop offset="0.35" stopColor="#0b0d16" stopOpacity="0.72"/><stop offset="1" stopColor="#0b0d16" stopOpacity="0.85"/></linearGradient></defs>
      <rect x="0" y={scrimY} width={W} height={H - scrimY} fill="url(#cover-scrim)"/>
    </>}
    {cover.layout?.grade && <Grade g={cover.layout.grade} w={W} h={H}/>}
    {cover.layout?.elements?.filter(e => e.under).map((e, i) => <Element key={`u${i}`} e={e}/>)}
    {cover.lines.map(({text, y, size, accent: a, x, anchor, rotate, look}) => cover.look || look || x !== undefined || anchor || rotate !== undefined ? <LookLine key={text} text={text} y={y} size={size} accent={!!a} color={accent} look={{...cover.look, ...look}} x={x ?? cx} anchor={anchor} rotate={rotate}/> : <text key={text} x={cx} y={y} textAnchor="middle" fontSize={size} fill={a ? accent : '#f4efe6'} strokeWidth={size * 0.09} style={font}>{text}</text>)}
    {cover.look?.rule && <rect x={cx - cover.look.rule.w / 2} y={cover.look.rule.y} width={cover.look.rule.w} height={cover.look.rule.h} rx={cover.look.rule.h / 2} fill={cover.look.rule.color}/>}
    {cover.layout?.elements?.filter(e => !e.under).map((e, i) => <Element key={`o${i}`} e={e}/>)}
  </svg>;
};

/** Overlay `covers`; the format comes from `overlayProps.format` (absent = `short`, the 1080x1920 cover). */
export const CoverOverlay = ({covers, style, format}: {covers: Cover[]; style: CoverStyle; format?: CoverFormat}) =>
  <CoverSvg cover={covers[Math.min(covers.length - 1, Math.floor(useCurrentFrame() / COVER_FPS))]} style={style} format={format}/>;

/** `<ID>-COVERS` video definition for a deliverable `<ID>` (Short format by default; `'long'` gives the 1920x1080 cover). */
export const coversVideo = (id: string, covers: Cover[], style: CoverStyle, format: CoverFormat = 'short'): VideoDefinition => ({
  id: `${id}-COVERS`, format, timeline: coversTimeline(covers), ending: 'A_fade', endHoldSec: 0, endFadeSec: 0,
  chrome: {channelLabel: '@TamMaiLa', progressBar: false}, overlay: 'covers', overlayProps: format === 'short' ? {covers, style} : {covers, style, format},
});
