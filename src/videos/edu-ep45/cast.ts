import {EP45_CHOET, EP45_DA} from '../../kit/cards/kit/catalog';
import type {CardSpec} from '../../kit/cards/kit/spec';
import type {CardsCast, CardsCastChange, CardsPathKey} from '../../kit/cards/shot';

// EDU-EP45 leads (EDU-EP45-BRIEF-R1 Cast). The kit's template people are filed at W8.4; until then the casting line names a catalog person and the spec replaces the whole look.
export const CHOET: CardSpec = EP45_CHOET;
export const DA: CardSpec = EP45_DA;
const lead = (key: string, base: CardSpec) => (spec: CardSpec, path: CardsPathKey[], extra: Partial<CardsCast> & {changes?: CardsCastChange[]} = {}): CardsCast => ({key, line: key === 'ch' ? 'thai-farmer' : 'village-woman', spec: {...base, ...spec}, path, ...extra});
export const choet = lead('ch', CHOET), da = lead('da', DA);
/** A card that stays at one place. */
export const at = (x: number, y: number, z: number): CardsPathKey[] => [{f: 0, pos: [x, y, z]}];
