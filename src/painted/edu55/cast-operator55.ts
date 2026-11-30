import {type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import {OPERATOR} from './cast55';

// EDU-EP55-SHORT OPERATOR with the headset (Boss W5.2 batch B brain, 30 Nov 2026; EDU-EP55-BOARD-R2 cast line
// `man-crop + new: navy jumpsuit, yellow hard hat, headset`; LF open item "headset still missing"). `OPERATOR` in `cast55.ts` stays read
// only (P1 owns that file): this module adds the jumpsuit's belt and breast pockets and the headset, painted from the figure's own head
// anchors (AN17: it travels with the head) through the `held` callback of `paintFigureAt`.

/** `OPERATOR` + the jumpsuit's belt (one shade darker than the suit) and two breast pockets (front view). */
export const OPERATOR_HS: CastDef = {...OPERATOR, outfit: {...OPERATOR.outfit, gear: {...OPERATOR.outfit.gear, belt: {color: '#1d2742', h: 0.04}, pockets: true}}};
export const OPERATOR_SKIN = OPERATOR.head.skin;

const CUP = '#25282e', CUP_HI = '#59606b', BAND = '#30343b';
/**
 * The headset over the hard hat: a band across the crown of the helmet, an ear cup on each side of the head, and on the character's LEFT
 * cup a mic boom curving forward to the mouth (front view; the back view shows only its root behind the cheek). `view` is the figure's
 * four-view (front: his LEFT is screen right; back: screen left). Sizes from the head height in px (`chin - headTop`).
 */
export const paintHeadset = (p: Painter, a: FigAnchors, view: 'front' | 'back', seed = 55900) => {
  const hh = a.chin - a.headTop, [hx] = a.head, cy = a.headTop + hh * 0.56, rx = hh * 0.5;
  const cupW = hh * 0.12, cupH = hh * 0.19, leftSx = view === 'front' ? 1 : -1;
  // band: over the helmet crown, from cup to cup (the helmet dome sits about 0.12 head above the head top)
  const band: Pt[] = Array.from({length: 13}, (_, i): Pt => {
    const t = Math.PI * (i / 12), x = hx - Math.cos(t) * (rx + cupW * 0.2), y = cy - cupH * 0.3 - Math.sin(t) * (cy - a.headTop + hh * 0.18);
    return [x, y];
  });
  inkLine(p, seed, band, {closed: false, weight: Math.max(3, hh * 0.05), color: BAND, curve: 0.5});
  inkLine(p, seed + 1, band.map(([x, y]) => [x, y - hh * 0.012] as Pt), {closed: false, weight: Math.max(1, hh * 0.012), color: CUP_HI, curve: 0.5});
  for (const sx of [-1, 1]) {
    const cx = hx + sx * (rx + cupW * 0.15), cup = ell(cx, cy, cupW, cupH, 16);
    hardFill(p, seed + 3 + (sx > 0 ? 1 : 0), CUP, cup);
    hardFill(p, seed + 6 + (sx > 0 ? 1 : 0), CUP_HI, ell(cx + sx * cupW * 0.25, cy - cupH * 0.15, cupW * 0.35, cupH * 0.45, 12));
    inkLine(p, seed + 9 + (sx > 0 ? 1 : 0), cup, {closed: true, weight: 1.4, color: '#111317'});
  }
  // mic boom from his LEFT cup
  const root: Pt = [hx + leftSx * (rx + cupW * 0.1), cy + cupH * 0.55];
  if (view === 'front') {
    const tip: Pt = [hx + leftSx * hh * 0.12, a.chin - hh * 0.2];
    inkLine(p, seed + 12, [root, [hx + leftSx * rx * 0.75, a.chin - hh * 0.06], tip], {closed: false, weight: Math.max(2.5, hh * 0.035), color: BAND, curve: 0.7});
    hardFill(p, seed + 13, CUP, ell(tip[0], tip[1], hh * 0.045, hh * 0.035, 12));
  } else {
    inkLine(p, seed + 12, [root, [root[0] - leftSx * hh * 0.06, root[1] + hh * 0.08]], {closed: false, weight: Math.max(2.5, hh * 0.035), color: BAND, curve: 0.4});
  }
};
