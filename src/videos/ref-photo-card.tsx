import {loadFont} from '@remotion/fonts';
import {Img, staticFile} from 'remotion';

/**
 * Documentary real-photo insert card (EDU-EP56-BRIEF-R4 VD56-22; shared). A matte photo print with a `ภาพจริง` pill, the Thai name and
 * the credit, pinned over the picture and under the captions, on the composition clock. Pure functions of the frame: `refCardWindow`
 * (clamp and omission), `refCardSchedule` (one card at a time), `refCardLayout` (boxes, px of a 1920×1080 frame), `refCardMotion`.
 * An entry with an empty `src` draws nothing: no placeholder, no window, no sound cue.
 */
if (typeof document !== 'undefined') loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'});

const FONT = "'Noto Sans Thai', sans-serif";

export type RefCardSlot = 'L' | 'LL' | 'R';
export type RefCard = {
  id: string;
  /** Shot the card belongs to, and the narration line that anchors it. */
  shot: string;
  line: string;
  /** Seconds from the line's start to the enter frame. */
  offsetSec: number;
  /** Seconds fully pinned; enter and exit are extra. */
  holdSec: number;
  /** First choice, then fallbacks. Clearance from faces and creatures is measured on the plate; Editor reorders if it fails. */
  slots: readonly RefCardSlot[];
  /** Per-plate placement where no slot clears the picture: top-left of the card as drawn, frame px. `slots[0]` still sets the motion side. */
  at?: readonly [number, number];
  /** Draw size of the whole card (≤ 1) where the plate has no room for the full print. */
  scale?: number;
  label: string;
  /** Pill text; starts with `ภาพจริง`. */
  pill: string;
  credit: string;
  licence: string;
  /** Path under public/; empty = no cleared photo. */
  src: string;
  /** Pixel size of the file at `src`. */
  size: readonly [number, number];
  /** Cover-crop centre, 0–1, used when the aspect is clamped. */
  focus?: readonly [number, number];
  /** Share-alike files: whole picture, nothing drawn over its pixels, no aspect clamp. */
  whole?: boolean;
  /** The print was cut from the source file or is cover-cropped: said on the credit line. */
  cropped?: boolean;
  /** Dim border for the dark zones (Z4–Z6). */
  dim?: boolean;
  /** Rings that point at the subject: centre and radius as fractions of the file (r of its width). Never on a share-alike print. */
  marks?: readonly {x: number; y: number; r: number}[];
};

export const REF_CARD_ENTER = 10, REF_CARD_EXIT = 8;
const MIN_HOLD_SEC = 2, CUT_MARGIN_SEC = 0.3, LINE_TAIL_SEC = 0.5, APART_SEC = 8;

export type RefCardWindow = {from: number; hold: number; to: number};

/**
 * The card's composition-frame window [from, to), or null when it must not show. The enter starts `offsetSec` after the line starts (not
 * before the shot); the exit ends ≥ 0.3 s before the shot's cut and ≤ 0.5 s after the line ends; under 2.0 s of hold the card drops.
 */
export const refCardWindow = (card: Pick<RefCard, 'src' | 'offsetSec' | 'holdSec'>, lineStartFrame: number, fps: number,
  shotRange: {start: number; end: number}, lineEndFrame = Infinity): RefCardWindow | null => {
  if (!card.src) return null;
  const from = Math.max(shotRange.start, lineStartFrame + Math.round(card.offsetSec * fps));
  const limit = Math.min(shotRange.end - Math.round(CUT_MARGIN_SEC * fps), lineEndFrame + Math.round(LINE_TAIL_SEC * fps));
  const to = Math.min(from + REF_CARD_ENTER + Math.round(card.holdSec * fps) + REF_CARD_EXIT, limit);
  const hold = to - from - REF_CARD_ENTER - REF_CARD_EXIT;
  return hold >= Math.round(MIN_HOLD_SEC * fps) ? {from, hold, to} : null;
};

export type PlacedRefCard = {card: RefCard; window: RefCardWindow; slot: RefCardSlot};

/** All cards against the measured voice: windows resolved, then a card starting within 8 s of the previous one (or overlapping it) drops. */
export const refCardSchedule = (cards: readonly RefCard[], lines: Readonly<Record<string, {start: number; end: number}>>, fps: number,
  shotRange: (shot: string) => {start: number; end: number}) => {
  const placed: PlacedRefCard[] = [], dropped: {id: string; reason: 'no photo' | 'no line' | 'window' | 'too close'}[] = [], open: PlacedRefCard[] = [];
  for (const card of cards) {
    const line = lines[card.line];
    if (!card.src) { dropped.push({id: card.id, reason: 'no photo'}); continue; }
    if (!line) { dropped.push({id: card.id, reason: 'no line'}); continue; }
    const window = refCardWindow(card, line.start, fps, shotRange(card.shot), line.end);
    if (!window || !refCardLayout(card, card.slots[0])) { dropped.push({id: card.id, reason: 'window'}); continue; }
    open.push({card, window, slot: card.slots[0]});
  }
  for (const next of open.sort((a, b) => a.window.from - b.window.from)) {
    const last = placed[placed.length - 1];
    if (last && (next.window.from - last.window.from < APART_SEC * fps || next.window.from < last.window.to)) dropped.push({id: next.card.id, reason: 'too close'});
    else placed.push(next);
  }
  return {placed, dropped};
};

// 1.3 × the first build, for phone reading.
const BOX_W = 494, BOX_H = 350, MIN_PHOTO_H = 234, BORDER = 13, STRIP = 76, STRIP_TWO = 99, CHAR_W = 0.55;
const CREDIT_MIN = 18, CREDIT_MAX = 21, CREDIT_LINE = 23, LABEL_SIZE = 39, LABEL_LINE = 52, PILL_H = 42, PILL_SIZE = 26;
const TEXT_PAD = 16, TAPE_W = 91, TAPE_H = 29, TAPE_RISE = 12;
/** How far the pill (on a whole print) and the tape stand above the card's top edge. */
export const REF_CARD_RISE = {pill: PILL_H - BORDER, tape: TAPE_RISE, tapeWidth: TAPE_W} as const;

export const refCardCredit = (card: Pick<RefCard, 'credit' | 'licence' | 'cropped'>) => `ภาพ: ${card.credit} · ${card.licence}${card.cropped ? ' (ครอบภาพ)' : ''}`;

/** Photo box and outer box of a card in a slot (unrotated; `w`, `h` before `k`, the draw size; frame px), or null when the file is too small for a 234 px photo. */
export const refCardLayout = (card: RefCard, slot: RefCardSlot) => {
  const [fw, fh] = card.size, raw = fw / fh, a = card.whole ? raw : Math.min(1.6, Math.max(0.66, raw));
  let pw = a >= BOX_W / BOX_H ? BOX_W : BOX_H * a, ph = pw / a;
  const k = Math.min(1, fw / pw, fh / ph);
  pw = Math.round(pw * k); ph = Math.round(ph * k);
  // A whole share-alike panorama may be shorter than 234 px because it may not be cropped; a file too small for the box is omitted.
  if (ph < MIN_PHOTO_H && !(card.whole && k === 1)) return null;
  const w = pw + 2 * BORDER, text = refCardCredit(card).length * CHAR_W, avail = w - 2 * TEXT_PAD;
  const creditLines = text * CREDIT_MIN <= avail ? 1 : 2;
  const creditSize = creditLines === 1 ? Math.min(CREDIT_MAX, Math.floor(avail / text)) : CREDIT_MIN;
  const strip = creditLines === 1 ? STRIP : STRIP_TWO, h = ph + 2 * BORDER + strip;
  const k2 = card.scale ?? 1, x = card.at?.[0] ?? (slot === 'R' ? 1864 - Math.round(w * k2) : 56);
  // R starts under the gauge (y 360); a tall card rises only as far as the caption band needs. A whole print in L carries its pill above
  // the card, so it starts lower to stay clear of the story label.
  const y = card.at?.[1] ?? (slot === 'L' ? (card.whole ? 229 : 210) : slot === 'R' ? Math.min(400, 848 - h) : Math.min(500, 848 - h));
  return {x, y, w, h, k: k2, pw, ph, strip, creditSize, creditLines, rot: slot === 'R' ? 2 : -2};
};

/** The card's marks in photo-box px, following the same cover-crop as the picture. */
export const refCardMarks = (card: Pick<RefCard, 'size' | 'focus' | 'marks'>, box: {pw: number; ph: number}) => {
  const [fw, fh] = card.size, [fx, fy] = card.focus ?? [0.5, 0.5], s = Math.max(box.pw / fw, box.ph / fh);
  return (card.marks ?? []).map((m) => ({cx: (box.pw - fw * s) * fx + m.x * fw * s, cy: (box.ph - fh * s) * fy + m.y * fh * s, r: m.r * fw * s}));
};

/** Enter 10 f (pinned down, 1.02 overshoot at f7), static hold, exit 8 f. `f` is frames since the window's `from`. */
export const refCardMotion = (f: number, window: RefCardWindow, slot: RefCardSlot) => {
  const side = slot === 'R' ? 1 : -1, final = side * 2, exitAt = REF_CARD_ENTER + window.hold;
  if (f < REF_CARD_ENTER) {
    const t = Math.min(1, f / 7), e = 1 - (1 - t) ** 3;
    return {dx: side * 24 * (1 - e), scale: f <= 7 ? 0.92 + 0.1 * e : 1.02 - 0.02 * (f - 7) / 3, rot: side * 6 + (final - side * 6) * e, opacity: e};
  }
  if (f < exitAt) return {dx: 0, scale: 1, rot: final, opacity: 1};
  const e = Math.min(1, (f - exitAt + 1) / REF_CARD_EXIT) ** 2;
  return {dx: side * 16 * e, scale: 1, rot: final, opacity: 1 - e};
};

/** One card. `frame` is the composition frame. Mount above the picture and HUD, under the captions. */
export const RefPhotoCard = ({card, window, slot, frame}: PlacedRefCard & {frame: number}) => {
  const box = refCardLayout(card, slot);
  if (!card.src || !box || frame < window.from || frame >= window.to) return null;
  const m = refCardMotion(frame - window.from, window, slot);
  const paper = card.dim ? 'rgba(233,228,216,0.92)' : '#f4f1ea';
  const [fx, fy] = card.focus ?? [0.5, 0.5];
  return <div lang="th" style={{position: 'absolute', left: box.x - box.w * (1 - box.k) / 2, top: box.y - box.h * (1 - box.k) / 2, width: box.w, height: box.h,
    background: paper, opacity: m.opacity, transform: `translateX(${m.dx}px) rotate(${m.rot}deg) scale(${m.scale * box.k})`, boxShadow: '0 6px 18px rgba(0,0,0,0.45)', fontFamily: FONT}}>
    <Img src={staticFile(card.src)} style={{position: 'absolute', left: BORDER, top: BORDER, width: box.pw, height: box.ph,
      objectFit: card.whole ? 'contain' : 'cover', objectPosition: `${fx * 100}% ${fy * 100}%`}} />
    {card.marks && <svg width={box.pw} height={box.ph} viewBox={`0 0 ${box.pw} ${box.ph}`} style={{position: 'absolute', left: BORDER, top: BORDER, overflow: 'hidden'}}>
      {refCardMarks(card, box).map((c, i) => <g key={i} fill="none">
        <circle cx={c.cx} cy={c.cy} r={c.r} stroke="rgba(0,0,0,0.6)" strokeWidth={8} />
        <circle cx={c.cx} cy={c.cy} r={c.r} stroke="#ffd23f" strokeWidth={4} />
      </g>)}
    </svg>}
    <div style={{position: 'absolute', left: TEXT_PAD, right: TEXT_PAD, top: box.ph + 2 * BORDER - 5, whiteSpace: 'nowrap', color: '#1b1b1b'}}>
      <div style={{fontSize: LABEL_SIZE, fontWeight: 700, lineHeight: `${LABEL_LINE}px`}}>{card.label}</div>
      <div style={{fontSize: box.creditSize, fontWeight: 400, lineHeight: `${CREDIT_LINE}px`, color: '#5a564c', whiteSpace: box.creditLines === 1 ? 'nowrap' : 'normal'}}>{refCardCredit(card)}</div>
    </div>
    {/* Tape and pill: on a share-alike print they stay on the paper, off the photo's pixels. */}
    <div style={{position: 'absolute', left: box.w / 2 - TAPE_W / 2, top: -TAPE_RISE, width: TAPE_W, height: TAPE_H, background: 'rgba(222,203,160,0.62)', transform: 'rotate(4deg)'}} />
    <div style={{position: 'absolute', left: -8, top: card.whole ? BORDER - PILL_H : BORDER - 8, height: PILL_H, lineHeight: `${PILL_H}px`, padding: '0 13px', borderRadius: 8,
      background: '#d9472b', color: '#fff', fontSize: PILL_SIZE, fontWeight: 700, whiteSpace: 'nowrap'}}>{card.pill}</div>
  </div>;
};
