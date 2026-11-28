import type {CastDef} from './cast';
import {dress, type OutfitInfo} from './wardrobe';

// Outfits filed from EDU-EP48-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026): copies of `new: student-th-shorts` and `new: teacher-th` in
// src/painted/edu48/cast48.ts, which keeps its own code. Beside `wardrobe.ts` (as `wardrobe-edu42.ts` is) because delivered episodes import
// `wardrobe.ts`: any edit there changes the scene-cache source hash of every pinned scene. Merge into `WARDROBE` / `OUTFIT_IDS` when
// `wardrobe.ts` is next edited for another reason. Wear them with `dressEdu48`. Sheet: KIT-WARDROBE.

export const OUTFIT_EDU48_IDS = ['student-th-shorts', 'teacher-th'] as const;
export type OutfitEdu48Id = (typeof OUTFIT_EDU48_IDS)[number];

export const WARDROBE_EDU48_INFO: Record<OutfitEdu48Id, OutfitInfo> = {
  'student-th-shorts': {group: 'school', description: 'Thai lower-secondary boy (EDU-EP48 Beam): white short-sleeve shirt with a blank badge, navy shorts to the knee, white socks, black shoes. `student-th-trousers` with shorts.'},
  'teacher-th': {group: 'work', description: 'Thai teacher / exam proctor (EDU-EP48, on `woman-tied`): pale lilac short-sleeve blouse, long navy skirt, flat shoes, thin glasses.'},
};

/** Keeps the wearer's height and build. `student-th-shorts` keeps the wearer's shoulders; `teacher-th` also puts the glasses on the head. */
export const dressEdu48 = (def: CastDef, id: OutfitEdu48Id): CastDef => {
  if (id === 'student-th-shorts') {
    const d = dress(def, 'student-th-trousers');
    return {...d, outfit: {...d.outfit, pants: '#26334d', shorts: {sock: '#f2f0ea'}, shoes: '#1e1b1a', gear: {badge: '#e9e6dc'}}};
  }
  return {...def, head: {...def.head, glasses: true}, outfit: {...def.outfit, shoulder: 0.35, shirt: '#c9b9da', sleeve: '#c9b9da', longSleeves: false, jacket: undefined, skirt: '#2a3352', skirtHem: 0.16, pants: def.head.skin, shoes: '#2a2422'}};
};
