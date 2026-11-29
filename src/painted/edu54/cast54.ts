import {type CastDef, type FigAnchors} from '../kit/cast';
import {hardFill, inkLine} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP54-SHORT cast (Film W3.1 look pass, 29 Nov 2026; EDU-EP54-BRIEF-R1 "Cast"). One home: sets, looks and shots import from here.
// TEE: `man-parted + office-shirt` (kit: off-white long sleeves, red tie, charcoal trousers) + `new: lanyard`, `new: steel watch on the LEFT
// wrist` drawn by `teeExtras` from the figure anchors (front view only: the back view hides the card and the watch hangs out of the frame).

export const TEE: CastDef = dress(PEOPLE['man-parted'], 'office-shirt');

const STRAP = '#2f5f9e', CARD = '#f4f6f2', STEEL = '#c3c7cb';

/** Lanyard (blue strap from both sides of the collar to a white card at the chest) and the steel watch on the LEFT wrist, for a front
 *  card (`held` callback of `paintFigureAt`; `u` px per metre). The LEFT hand is screen right in a front card. */
export const teeExtras = (p: Painter, a: FigAnchors, u: number, seed = 54400) => {
  const neckY = a.chin + 0.04 * u, cx = (a.rShoulder[0] + a.lShoulder[0]) / 2, half = 0.055 * u;
  const cardTop: Pt = [cx, neckY + 0.24 * u];
  const strap = (sx: number, s: number) => {
    const top: Pt = [cx + sx * half, neckY];
    const w = 0.009 * u;
    hardFill(p, seed + s, STRAP, [[top[0] - w, top[1]], [top[0] + w, top[1]], [cardTop[0] + w * 0.6, cardTop[1]], [cardTop[0] - w * 0.6, cardTop[1]]]);
  };
  strap(-1, 1); strap(1, 2);
  const cw = 0.03 * u, ch = 0.085 * u;
  const card: Pt[] = [[cx - cw, cardTop[1]], [cx + cw, cardTop[1]], [cx + cw, cardTop[1] + ch], [cx - cw, cardTop[1] + ch]];
  hardFill(p, seed + 3, CARD, card);
  hardFill(p, seed + 4, '#9fb6cf', [[cx - cw * 0.7, cardTop[1] + ch * 0.18], [cx + cw * 0.7, cardTop[1] + ch * 0.18], [cx + cw * 0.7, cardTop[1] + ch * 0.45], [cx - cw * 0.7, cardTop[1] + ch * 0.45]]);
  inkLine(p, seed + 5, card, {weight: 1.4, curve: 0});
  // watch: a steel band across the LEFT forearm just above the hand (hanging arm: the wrist sits about 0.07 m above the hand centre)
  const [hx, hy] = a.lHand, wy = hy - 0.075 * u, ww = 0.032 * u, wh = 0.018 * u;
  const band: Pt[] = [[hx - ww, wy - wh], [hx + ww, wy - wh], [hx + ww, wy + wh], [hx - ww, wy + wh]];
  hardFill(p, seed + 6, STEEL, band);
  inkLine(p, seed + 7, band, {weight: 1.2, curve: 0});
};
