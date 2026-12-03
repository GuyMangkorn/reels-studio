import type {CastDef} from '../kit/cast';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP57-SHORT cast (Boss W3.1, 3 Dec 2026; EDU-EP57-BRIEF-R1 Cast table). Same kit people as the brief names; the two new outfits live in
// the episode (ENV-P01), not in the shared wardrobe, so no pinned scene's source hash changes.

/** MIKE `man-ginger + new: tourist-tee`: height override 1.95 m, shoulder 0.52 (was 0.43), sunburn in the skin tone (pink nose, cheeks, forearms
 *  come from the pinker base skin), plain white crew tee, khaki knee shorts (bare shin, sock in the skin tone), brown sandals. */
export const MIKE_SHOULDER = 0.52;
export const MIKE: CastDef = {
  ...PEOPLE['man-ginger'], height: 1.95, seed: 5760,
  head: {...PEOPLE['man-ginger'].head, skin: '#e8a58a'},
  outfit: {shoulder: MIKE_SHOULDER, shirt: '#f6f3ec', sleeve: '#f6f3ec', longSleeves: false, pants: '#bfa77a', shoes: '#6a4630', shorts: {sock: '#e9ae8e'}},
};
/** YAI `woman-elder + yai-blouse` (kit as is). */
export const YAI: CastDef = dress(PEOPLE['woman-elder'], 'yai-blouse');
/** MC `man-shaved + new: ring-announcer`: white short-sleeve shirt, black bow tie, black trousers, black shoes. */
export const MC: CastDef = {
  ...PEOPLE['man-shaved'],
  outfit: {shoulder: PEOPLE['man-shaved'].outfit.shoulder, shirt: '#f4f1ea', sleeve: '#f4f1ea', longSleeves: false, pants: '#1f1d22', shoes: '#151315', gear: {tie: {color: '#141214', bow: true}}},
};

/** PROBE (LF57-RING-P72): the same Mike with the existing `shoulder` field at 0.72 (torso 0.61 m across), no new rig field. */
export const MIKE_P72: CastDef = {...MIKE, outfit: {...MIKE.outfit, shoulder: 0.72}};
