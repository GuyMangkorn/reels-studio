// Staff lanyard (KIT-P01, filed at EDU-EP55 W8.4 on its second use: EDU-EP54 Tee, EDU-EP55 Bank): a blue strap from both sides of the collar
// to a white ID card at the chest. Painted from the figure anchors through the `held` callback of `paintFigureAt`, so it travels with the
// body. Front and three-quarter front cards only: from behind the card is hidden, so the shot leaves the call out.
import type {FigAnchors} from './cast';
import {hardFill, inkLine} from './draw';
import type {Painter, Pt} from './painter';

const STRAP = '#2f5f9e', CARD = '#f4f6f2', BAND = '#9fb6cf';

export type LanyardOpts = {
  /** Base paint seed. */
  seed?: number;
  /** Half spread of the strap at the neck, metres. */
  half?: number;
  /** Card centre offset from the shoulder midline, metres (+ = screen right). */
  dx?: number;
  /** Seed offset of the first strap (the second is one higher); keeps an approved episode's strokes unchanged. */
  strapSeed?: number;
};

/** `a` the figure anchors, `u` px per metre. */
export const paintLanyard = (p: Painter, a: FigAnchors, u: number, {seed = 54400, half = 0.055, dx = 0, strapSeed = 1}: LanyardOpts = {}) => {
  const neckY = a.chin + 0.04 * u, cx = (a.rShoulder[0] + a.lShoulder[0]) / 2, spread = half * u, w = 0.009 * u;
  const cardX = cx + dx * u, cardTop = neckY + 0.24 * u;
  for (const [i, sx] of [-1, 1].entries()) {
    const x = cx + sx * spread;
    hardFill(p, seed + strapSeed + i, STRAP, [[x - w, neckY], [x + w, neckY], [cardX + w * 0.6, cardTop], [cardX - w * 0.6, cardTop]]);
  }
  const cw = 0.03 * u, ch = 0.085 * u;
  const card: Pt[] = [[cardX - cw, cardTop], [cardX + cw, cardTop], [cardX + cw, cardTop + ch], [cardX - cw, cardTop + ch]];
  hardFill(p, seed + 3, CARD, card);
  hardFill(p, seed + 4, BAND, [[cardX - cw * 0.7, cardTop + ch * 0.18], [cardX + cw * 0.7, cardTop + ch * 0.18], [cardX + cw * 0.7, cardTop + ch * 0.45], [cardX - cw * 0.7, cardTop + ch * 0.45]]);
  inkLine(p, seed + 5, card, {weight: 1.4, curve: 0});
};
