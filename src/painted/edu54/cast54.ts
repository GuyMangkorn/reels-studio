import {type CastDef, type FigAnchors} from '../kit/cast';
import {hardFill, inkLine} from '../kit/draw';
import {paintLanyard} from '../kit/lanyard';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP54-SHORT cast (Film W3.1 look pass, 29 Nov 2026; EDU-EP54-BRIEF-R1 "Cast"). One home: sets, looks and shots import from here.
// TEE: `man-parted + office-shirt` (kit: off-white long sleeves, red tie, charcoal trousers) + `new: lanyard`, `new: steel watch on the LEFT
// wrist` drawn by `teeExtras` from the figure anchors (front view only: the back view hides the card and the watch hangs out of the frame).

export const TEE: CastDef = dress(PEOPLE['man-parted'], 'office-shirt');

const STEEL = '#c3c7cb';

/** Lanyard (kit `paintLanyard`, filed at EDU-EP55 W8.4) and the steel watch on the LEFT wrist, for a front card (`held` callback of
 *  `paintFigureAt`; `u` px per metre). The LEFT hand is screen right in a front card. */
export const teeExtras = (p: Painter, a: FigAnchors, u: number, seed = 54400) => {
  paintLanyard(p, a, u, {seed});
  // watch: a steel band across the LEFT forearm just above the hand (hanging arm: the wrist sits about 0.07 m above the hand centre)
  const [hx, hy] = a.lHand, wy = hy - 0.075 * u, ww = 0.032 * u, wh = 0.018 * u;
  const band: Pt[] = [[hx - ww, wy - wh], [hx + ww, wy - wh], [hx + ww, wy + wh], [hx - ww, wy + wh]];
  hardFill(p, seed + 6, STEEL, band);
  inkLine(p, seed + 7, band, {weight: 1.2, curve: 0});
};
