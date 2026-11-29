import type {CastDef} from './cast';
import {dress, type OutfitInfo} from './wardrobe';

// Outfit filed from EDU-EP52-SHORT (KIT-P01 intake, W8.4, 29 Nov 2026): a copy of `new: office-shirt` and the `new: pale-sick` skin tint in
// src/painted/edu52/cast52.ts, which keeps its own code. Beside `wardrobe.ts` (as `wardrobe-edu48.ts` is) because delivered episodes import
// `wardrobe.ts`: any edit there changes the scene-cache source hash of every pinned scene. Merge into `WARDROBE` / `OUTFIT_IDS` when
// `wardrobe.ts` is next edited for another reason. Wear it with `dressEdu52`. Sheet: KIT-WARDROBE.

export const OUTFIT_EDU52_IDS = ['office-shirt'] as const;
export type OutfitEdu52Id = (typeof OUTFIT_EDU52_IDS)[number];

export const WARDROBE_EDU52_INFO: Record<OutfitEdu52Id, OutfitInfo> = {
  'office-shirt': {group: 'work', description: 'Office worker without the jacket (EDU-EP52 Non, on `man-parted`): white long sleeves, the `office` maroon tie.'},
};

/** Keeps the wearer's height and build: `office` minus the jacket, shirt and sleeves off-white. */
export const dressEdu52 = (def: CastDef, _id: OutfitEdu52Id = 'office-shirt'): CastDef => {
  const d = dress(def, 'office');
  const {jacket: _jacket, ...shirtOnly} = d.outfit;
  return {...d, outfit: {...shirtOnly, shirt: '#f2f0ea', sleeve: '#f2f0ea', longSleeves: true}};
};

/** The pale-sick skin base colour for a light-skin head (`man-parted`): a base colour, never a glaze (DF-20261030-painted-glaze-pickup). */
export const PALE_SICK_SKIN = '#e9d8bc';
export const paleSick = (def: CastDef): CastDef => ({...def, head: {...def.head, skin: PALE_SICK_SKIN}});
