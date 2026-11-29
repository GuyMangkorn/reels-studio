import {type CastDef} from '../kit/cast';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP52-SHORT cast (Film W3.1 look pass, 28 Nov 2026; EDU-EP52-BRIEF-R2 "Cast"). One home: sets, looks and shots import from here.
// NON: `man-parted + new: office-shirt` (kit `office` without the jacket: white long sleeves, maroon tie; the halfway knot and open collar
// are the tie's own drawing at this scale) with the `new: pale-sick` skin tint as a base colour (DF-20261030-painted-glaze-pickup: not a glaze).

const office = dress(PEOPLE['man-parted'], 'office');
const {jacket: _jacket, ...shirtOnly} = office.outfit;
void _jacket;

export const NON_SKIN = {normal: '#efc9a3', pale: '#e9d8bc'} as const;
export const NON_SHIRT = '#f2f0ea';

/** Non in the office shirt; `pale` swaps the skin base colour (B01, B02-SH02 on, B04-SH04 on, B05). */
export const nonDef = (pale: boolean): CastDef => ({
  ...office,
  head: {...office.head, skin: pale ? NON_SKIN.pale : NON_SKIN.normal},
  outfit: {...shirtOnly, shirt: NON_SHIRT, sleeve: NON_SHIRT, longSleeves: true},
});
export const NON = nonDef(false);
export const NON_PALE = nonDef(true);
