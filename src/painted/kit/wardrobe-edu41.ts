import type {CastDef, Outfit} from './cast';
import type {OutfitInfo} from './wardrobe';

// Outfits filed from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026): copies of YAI `woman-elder + new: yai-blouse` and DRIVER
// `man-elder + new: driver-shirt` in src/painted/edu41/set.ts, which keeps its own code. They sit beside `wardrobe.ts` (as
// `wardrobe-edu42.ts` does) because delivered episodes import `wardrobe.ts`: any edit there changes the scene-cache source hash of every
// pinned scene. Merge into `WARDROBE` / `OUTFIT_IDS` when `wardrobe.ts` is next edited for another reason. Wear them with `dressEdu41`.
// Not copied: the episode's `pants` / `shorts.sock` pair and the `bareAnkle` / `lapSkirt` painter wrappers (pao41.ts) that put skirt cloth on
// YAI's seated thighs. The rig has no seated skirt, so `yai-blouse` seated (P31) shows bare thighs until it has one. Sheet: KIT-WARDROBE.

export const OUTFIT_EDU41_IDS = ['yai-blouse', 'driver-shirt'] as const;
export type OutfitEdu41Id = (typeof OUTFIT_EDU41_IDS)[number];

export const WARDROBE_EDU41: Record<OutfitEdu41Id, Outfit> = {
  'yai-blouse': {shoulder: 0.35, shirt: '#f3c4cb', sleeve: '#f3c4cb', longSleeves: false, skirt: '#5a2f48', pants: '#efc9a3', shoes: '#7a5236'},
  'driver-shirt': {shoulder: 0.38, shirt: '#a9cbe6', sleeve: '#a9cbe6', longSleeves: false, pants: '#4a4c52', shoes: '#3a2e26'},
};

export const WARDROBE_EDU41_INFO: Record<OutfitEdu41Id, OutfitInfo> = {
  'yai-blouse': {group: 'casual', description: 'Hot-day elder woman (EDU-EP41 Yai, on `woman-elder`): pale pink short-sleeve blouse, plum wrap skirt, brown sandals. No seated skirt in the rig yet.', bareLegs: true},
  'driver-shirt': {group: 'work', description: 'School minibus driver (EDU-EP41, on `man-elder`): light blue short-sleeve shirt, dark grey trousers.'},
};

/** `dress()` for the EP41 outfits: keeps the wearer's build and head and replaces the outfit (shoulder width stays; bare legs take the wearer's skin). */
export const dressEdu41 = (def: CastDef, id: OutfitEdu41Id): CastDef => {
  const spec = WARDROBE_EDU41[id];
  return {...def, outfit: {...spec, shoulder: def.outfit.shoulder, ...(WARDROBE_EDU41_INFO[id].bareLegs ? {pants: def.head.skin} : {})}};
};
