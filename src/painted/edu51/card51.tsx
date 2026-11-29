// EDU-EP51-SHORT W5.2 PHONE-UI card on Jay's phone (Boss, G1, 28 Nov 2026; EDU-EP51-BOARD-R3 "Card (PHONE-UI)"). The card's lower-right corner
// rides on Jay's projected RIGHT mitten + (39, -35) px every frame, scaled by the camera push ratio (r_start / r_now); pop-out and shrink
// scale it about the phone's screen point. An SVG layer over the painted canvas (the plate's Overlay). No light or line leaves the card.
import type {ReactNode} from 'react';
import type {Pt} from '../kit/painter';
import {CARD, PhoneCard, SCREEN} from './phone-ui';

/** Top of the chrome-free area: the card's top edge never rises above it (the NG Story label and story label sit at y 128-190). */
export const CARD_TOP_MIN = 200;
/** Card box for the mitten point `hand` (px) at push ratio `k`; `pop` 0..1 scales it about the phone point (0 = gone into the phone). The push
 *  ratio is capped so the card's top stays at or below CARD_TOP_MIN (the board's 1.15 at B01-SH01 local 55 would put it at y 147). */
export const cardBox = (hand: Pt, kPush: number, pop = 1): {x0: number; y0: number; w: number; h: number} => {
  const k = Math.min(kPush, (hand[1] - CARD_TOP_MIN) / (CARD.h + 35)), w = CARD.w * k, h = CARD.h * k, x1 = hand[0] + 39 * k, y1 = hand[1] - 35 * k;
  const px = hand[0], py = hand[1] - 60 * k; // the phone's screen centre above the mitten
  const x0 = x1 - w, y0 = y1 - h;
  return {x0: px + (x0 - px) * pop, y0: py + (y0 - py) * pop, w: w * pop, h: h * pop};
};

/** Rewind marks inside the card's screen: a `◀◀` glyph top right and faint scan lines. */
export const RewindMarks = ({on}: {on: boolean}) => on ? (
  <g>
    {Array.from({length: 26}, (_, i) => <rect key={i} x={0} y={i * 31} width={SCREEN.w} height={3} fill="rgba(255,255,255,0.13)" />)}
    <g transform={`translate(${SCREEN.w - 118} 40)`}>
      <rect x={-12} y={-10} width={108} height={66} rx={14} fill="rgba(0,0,0,0.45)" />
      <polygon points="44,0 44,46 6,23" fill="#ffffff" /><polygon points="84,0 84,46 46,23" fill="#ffffff" />
    </g>
  </g>
) : null;

export const PhoneCardOn = ({hand, k, pop = 1, children}: {hand: Pt; k: number; pop?: number; children: ReactNode}) =>
  pop <= 0.02 ? null : <PhoneCard box={cardBox(hand, k, pop)}>{children}</PhoneCard>;
