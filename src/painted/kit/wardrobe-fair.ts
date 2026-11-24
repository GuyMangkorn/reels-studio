import type {CastDef, FigAnchors, Outfit} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {OutfitInfo} from './wardrobe';

// Thai fair outfits (EDU-EP44-SHORT A09, Boss W3.1, 23 Nov 2026; proposed until the episode's look lock and delivery intake). They live beside
// `wardrobe.ts` (as `wardrobe-1995.ts` does) because delivered episodes import `wardrobe.ts` and an edit there changes the scene-cache source
// hash of every pinned scene (render skill). Wear them with `dressFair` (same rules as `dress`), then call `paintFairFabric` with the figure's
// anchors after `paintFigureAt` for the pattern details the base rig has no field for: the blue-grey check of `fair-uncle` and its red-white
// checked pha khao ma over the LEFT shoulder, the small white flowers of `yai-floral`, the satin sheen and gold watch of `fair-mc`. Front and
// front three-quarter views only (the overlay is skipped for profile and back views). Brief colour key: Lek #5b7a9c, Yai #c9b6d6, MC #d0517a.

export const OUTFIT_FAIR_IDS = ['fair-uncle', 'yai-floral', 'fair-mc'] as const;
export type OutfitFairId = (typeof OUTFIT_FAIR_IDS)[number];

export const WARDROBE_FAIR: Record<OutfitFairId, Outfit> = {
  // LEK: blue-grey checked short-sleeve shirt worn open over a white undershirt, dark trousers, sandals (dark brown).
  'fair-uncle': {shoulder: 0.38, shirt: '#f2f0ea', sleeve: '#5b7a9c', longSleeves: false, jacket: '#5b7a9c', pants: '#3c3a3a', shoes: '#4a3424'},
  // YAI: pale lavender floral short-sleeve blouse, dark pha thung to the ankle (skirt), brown sandals.
  'yai-floral': {shoulder: 0.35, shirt: '#c9b6d6', sleeve: '#c9b6d6', longSleeves: false, skirt: '#4a3f52', skirtHem: 0.06, pants: '#efc9a3', shoes: '#6a4a34'},
  // MC: pink satin short-sleeve shirt, black trousers, black shoes, a gold watch (overlay).
  'fair-mc': {shoulder: 0.38, shirt: '#d0517a', sleeve: '#d0517a', longSleeves: false, pants: '#1f1d22', shoes: '#151315', gear: {belt: {color: '#141214', h: 0.03, buckle: '#d4b24a'}}},
};

export const WARDROBE_FAIR_INFO: Record<OutfitFairId, OutfitInfo> = {
  'fair-uncle': {group: 'casual', description: 'Thai fair uncle (EDU-EP44 Lek): blue-grey checked short-sleeve shirt open over a white undershirt, red-white checked pha khao ma over the left shoulder (paintFairFabric), dark trousers.'},
  'yai-floral': {group: 'casual', description: 'Thai grandmother (EDU-EP44 Yai): pale lavender short-sleeve blouse with small white flowers (paintFairFabric), dark pha thung to the ankle.'},
  'fair-mc': {group: 'work', description: 'Fair MC (EDU-EP44): pink satin short-sleeve shirt with a sheen (paintFairFabric), black trousers, gold-buckle belt, gold watch.'},
};

export const dressFair = (def: CastDef, id: OutfitFairId): CastDef => ({...def, outfit: {...WARDROBE_FAIR[id], shoulder: def.outfit.shoulder}});

export type FabricOpts = {view?: 'front' | 'left' | 'right' | 'back'; seed?: number; /** px per metre at the figure (FigureAtOpts.held gives it). */ u: number; /** 0..1 how much of the pattern to draw (far figures less). */ detail?: number};

/**
 * Pattern details for a `dressFair` outfit, painted over the figure from its anchors. The torso box runs from the shoulders down 0.42 m (the
 * 4-head rig's shoulder-to-hip); marks stay inside the box's side panels so the open shirt's white front and the hands in front keep clear.
 */
export const paintFairFabric = (p: Painter, id: OutfitFairId, a: FigAnchors, o: FabricOpts) => {
  if (o.view && o.view !== 'front') return;
  const s = o.seed ?? 9100, u = o.u, det = o.detail ?? 1;
  const [rs, ls] = [a.rShoulder, a.lShoulder]; // rShoulder is screen LEFT in a front view
  const top = Math.min(rs[1], ls[1]), x0 = Math.min(rs[0], ls[0]), x1 = Math.max(rs[0], ls[0]), bot = top + 0.42 * u, w = x1 - x0;
  if (w < 8) return;
  if (id === 'fair-uncle') {
    // check on the two open shirt panels: thin darker lines both ways
    const line = mixColor('#5b7a9c', '#2a3a52', 0.55), cross = mixColor('#5b7a9c', '#e9eef4', 0.35);
    const panels: [number, number][] = [[x0 + 0.02 * w, x0 + 0.33 * w], [x0 + 0.67 * w, x1 - 0.02 * w]];
    const step = Math.max(5, 0.035 * u);
    panels.forEach(([pa, pb], j) => {
      for (let x = pa + step / 2, i = 0; x < pb; x += step, i++) inkLine(p, s + j * 200 + i, [[x, top + 0.04 * u], [x, bot]], {closed: false, weight: 0.35, color: i % 2 ? line : cross, still: true});
      for (let y = top + 0.06 * u, i = 0; y < bot; y += step, i++) inkLine(p, s + j * 200 + 100 + i, [[pa, y], [pb, y]], {closed: false, weight: 0.35, color: i % 2 ? line : cross, still: true});
    });
    // pha khao ma over the LEFT shoulder (screen right in front view): a red cloth strip hanging down the chest with white checks
    const sx = ls[0], sy = ls[1];
    const strip: Pt[] = [[sx - 0.07 * u, sy - 0.015 * u], [sx + 0.035 * u, sy - 0.02 * u], [sx + 0.0 * u, sy + 0.34 * u], [sx - 0.1 * u, sy + 0.33 * u]];
    hardFill(p, s + 400, '#c8352e', strip);
    if (det > 0.3) {
      for (let i = 0; i < 6; i++) { const yy = sy + (0.02 + i * 0.055) * u; inkLine(p, s + 410 + i, [[sx - 0.075 * u - i * 0.004 * u, yy], [sx + 0.025 * u - i * 0.005 * u, yy]], {closed: false, weight: 0.5, color: '#f4ece4', still: true}); }
      for (let i = 0; i < 3; i++) { const xx = sx - 0.05 * u + i * 0.03 * u; inkLine(p, s + 420 + i, [[xx, sy], [xx - 0.012 * u, sy + 0.33 * u]], {closed: false, weight: 0.5, color: '#f4ece4', still: true}); }
    }
    hardFill(p, s + 430, '#b02a24', [[sx - 0.1 * u, sy + 0.33 * u], [sx + 0.0 * u, sy + 0.34 * u], [sx - 0.02 * u, sy + 0.38 * u], [sx - 0.04 * u, sy + 0.35 * u], [sx - 0.07 * u, sy + 0.39 * u], [sx - 0.08 * u, sy + 0.35 * u]]); // fringe
    inkLine(p, s + 431, strip, {weight: 0.45, color: '#7a1c18'});
  } else if (id === 'yai-floral') {
    // small white five-dot flowers with a yellow eye, scattered over the blouse front and short sleeves
    const n = Math.round(14 * det);
    for (let i = 0; i < n; i++) {
      const fx = x0 - 0.04 * u + ((i * 0.618) % 1) * (w + 0.08 * u), fy = top + 0.03 * u + ((i * 0.381 + 0.17) % 1) * 0.3 * u;
      const r = 0.009 * u;
      for (let k = 0; k < 5; k++) { const ang = (k / 5) * Math.PI * 2 + i; hardFill(p, s + i * 8 + k, '#f6f0f6', ell(fx + Math.cos(ang) * r, fy + Math.sin(ang) * r, r * 0.6, r * 0.6, 6)); }
      hardFill(p, s + i * 8 + 6, '#e6c35a', ell(fx, fy, r * 0.45, r * 0.45, 6));
    }
  } else {
    // satin sheen: two soft light strokes down the chest, the collar line, a gold watch on the LEFT wrist
    washAt(p, s, '#f6b8cc', 90, [[x0 + 0.2 * w, top + 0.05 * u], [x0 + 0.32 * w, top + 0.05 * u], [x0 + 0.28 * w, bot - 0.05 * u], [x0 + 0.18 * w, bot - 0.05 * u]], 0.3, 0.2);
    washAt(p, s + 1, '#f6b8cc', 70, [[x0 + 0.66 * w, top + 0.08 * u], [x0 + 0.74 * w, top + 0.08 * u], [x0 + 0.76 * w, bot - 0.1 * u], [x0 + 0.68 * w, bot - 0.1 * u]], 0.3, 0.2);
    const cx = (x0 + x1) / 2;
    inkLine(p, s + 2, [[cx - 0.06 * u, top + 0.005 * u], [cx, top + 0.07 * u], [cx + 0.06 * u, top + 0.005 * u]], {closed: false, weight: 0.6, color: '#8a2a4a'});
    // watch on the LEFT forearm, 0.06 m from the hand toward the elbow (`lUpper`)
    const lh = a.lHand, el = a.lUpper, d = Math.hypot(el[0] - lh[0], el[1] - lh[1]) || 1, rr = 0.018 * u;
    const wx = lh[0] + ((el[0] - lh[0]) / d) * 0.06 * u, wy = lh[1] + ((el[1] - lh[1]) / d) * 0.06 * u;
    hardFill(p, s + 3, '#d4b24a', ell(wx, wy, rr * 1.2, rr * 0.8, 8, Math.atan2(el[1] - lh[1], el[0] - lh[0]) + Math.PI / 2));
  }
};
