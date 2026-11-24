import type {CastDef, Outfit} from './cast';
import type {OutfitInfo} from './wardrobe';

// Outfit filed from EDU-EP42-SHORT (KIT-P01 intake, W8.4, 24 Nov 2026): a copy of FAH `woman-tied + new: teal-fleece` in
// src/painted/edu42/looks.ts, which keeps its own code. It sits beside `wardrobe.ts` (as `wardrobe-1995.ts` does) because delivered episodes
// import `wardrobe.ts`: any edit there changes the scene-cache source hash of every pinned scene. Merge into `WARDROBE` / `OUTFIT_IDS` when
// `wardrobe.ts` is next edited for another reason. Wear it with `dressEdu42` (same rules as `dress`). Sheet: KIT-WARDROBE.
// The zip-up fleece is a light teal top over the dark skirt; a darker stand-up collar (`v` kind, depth 0.05) with a pale zip line and a chest pocket
// make it read as a fleece, not a tee.

export const OUTFIT_EDU42_IDS = ['teal-fleece'] as const;
export type OutfitEdu42Id = (typeof OUTFIT_EDU42_IDS)[number];

export const WARDROBE_EDU42: Record<OutfitEdu42Id, Outfit> = {
  'teal-fleece': {
    shoulder: 0.35, shirt: '#7fc4bb', sleeve: '#7fc4bb', longSleeves: true, skirt: '#2b2a33', pants: '#a8724a', shoes: '#2a2220',
    gear: {collar: {kind: 'v', color: '#5a9f96', trim: '#e8efe9', depth: 0.05}, pockets: true},
  },
};

export const WARDROBE_EDU42_INFO: Record<OutfitEdu42Id, OutfitInfo> = {
  'teal-fleece': {group: 'casual', description: 'Camp morning fleece (EDU-EP42 Fah, on `woman-tied`): light teal long-sleeve zip-up with a darker stand-up collar, pale zip line and chest pocket, dark skirt, brown shoes.'},
};

/** `dress()` for the EP42 outfit: keeps the wearer's build and head and replaces the outfit (the wearer's shoulder width stays). */
export const dressEdu42 = (def: CastDef, id: OutfitEdu42Id): CastDef => {
  const spec = WARDROBE_EDU42[id], info = WARDROBE_EDU42_INFO[id];
  return {...def, outfit: {...spec, shoulder: info.bulk ? Math.max(def.outfit.shoulder, 0.34) * info.bulk : def.outfit.shoulder}};
};
