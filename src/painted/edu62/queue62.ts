import type {CastDef} from '../kit/cast';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP62-SHORT B05 queue cast (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4 Cast, B05-SH01 casting lines). One home for the queue at the
// foot of the stopped flight; B05-SH01 stages it.
//   KID   `boy-school + new: weekend tee and shorts` (orange tee, navy shorts, bare shins, white sneakers), `new: point-up`, surprised -> talk
//   MUM   `woman-tied + commuter`, worried
//   SHOP-A `man-crop`, SHOP-B `woman-bob`, SHOP-C `man-buzz`, P10 phones at the chest (screens toward themselves), surprised
const boy = PEOPLE['boy-school'];
export const KID: CastDef = {...boy, outfit: {...boy.outfit, shirt: '#f08a3c', sleeve: '#f08a3c', longSleeves: false, jacket: undefined, pants: '#2f4a6d',
  shorts: {sock: boy.head.skin}, shoes: '#f4f2ec'}};
export const MUM: CastDef = dress(PEOPLE['woman-tied'], 'commuter');
export const SHOP_A: CastDef = PEOPLE['man-crop'];
export const SHOP_B: CastDef = PEOPLE['woman-bob'];
export const SHOP_C: CastDef = PEOPLE['man-buzz'];
