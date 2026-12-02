import animals from './animals.json';
import plates from './plates.json';

/**
 * Photo-animal kit manifest (docs/photo-kit-spec.md): one photoreal cutout PNG per animal view, with the real eyes,
 * mouth and ground line measured in that PNG's pixels (origin top left). Status: Design/proposed, pilot (2 Dec 2026).
 */
export type PhotoEye = {side: 'screen-left' | 'screen-right'; x: number; y: number; r: number};
export type PhotoMouth = {x: number; y: number; w: number};
export type PhotoViewName = 'front' | '3q-L' | '3q-R' | 'side-L' | 'side-R' | 'top' | 'back' | 'face';
export type PhotoView = {file: string; w: number; h: number; eyes: PhotoEye[]; mouth: PhotoMouth | null; ground_y: number; note?: string};
/** Labels (docs/photo-kit-spec.md#labels-and-reuse): what the picture shows, so episodes can find and reuse it safely. */
export const STAGES = ['egg', 'larva', 'juvenile', 'adult', 'elderly'] as const;
export const CONDITIONS = ['healthy', 'injured', 'sick', 'starving', 'exhausted', 'dying', 'dead', 'decomposing', 'remains', 'molt'] as const;
export const SENSITIVITY = ['none', 'mild', 'strong'] as const;
export type KitSource = {order: string; date: string; by: string};
export type PhotoAnimalLabels = {
  species: {en: string; th: string; sci: string};
  stage: (typeof STAGES)[number];
  sex: 'male' | 'female' | 'unknown';
  condition: (typeof CONDITIONS)[number];
  sensitivity: (typeof SENSITIVITY)[number];
  pose: string;
  tags: string[];
  baseId: string | null;
  source: KitSource;
  usedIn: string[];
};
export type PhotoAnimalEntry = {name: string; labels: PhotoAnimalLabels; views: Partial<Record<PhotoViewName, PhotoView>>};

export type PhotoPlateEntry = {
  file: string;
  w: number;
  h: number;
  description: {en: string; th: string};
  habitat: string;
  time: 'day' | 'golden' | 'night' | 'dawn';
  weather: string;
  camera: string;
  mood: string;
  condition: string;
  sensitivity: (typeof SENSITIVITY)[number];
  tags: string[];
  source: KitSource;
  usedIn: string[];
};
export const PHOTO_PLATES = plates as Record<string, PhotoPlateEntry>;

export const PHOTO_ANIMALS = animals as unknown as Record<string, PhotoAnimalEntry>;
export type PhotoAnimalId = keyof typeof animals;

/** The manifest view, or a thrown error naming the missing ID/view (a scene must not render a guessed anchor). */
export const photoView = (id: string, view: PhotoViewName): PhotoView => {
  const entry = PHOTO_ANIMALS[id];
  if (!entry) throw new Error(`photo kit: unknown animal "${id}"`);
  const v = entry.views[view];
  if (!v) throw new Error(`photo kit: "${id}" has no view "${view}" (has ${Object.keys(entry.views).join(', ')})`);
  return v;
};

/** Centre of the visible eyes in PNG pixels (the push-in focus and the default face point). */
export const eyeCentroid = (v: PhotoView): {x: number; y: number} => {
  if (!v.eyes.length) return {x: v.w / 2, y: v.h / 3};
  return {x: v.eyes.reduce((s, e) => s + e.x, 0) / v.eyes.length, y: v.eyes.reduce((s, e) => s + e.y, 0) / v.eyes.length};
};
