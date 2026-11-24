import type {FigAnchors} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import {CHIN, type FaceState, turnU} from './head';
import type {Painter, Pt} from './painter';

// Face `tongue-out` (EDU-EP44-SHORT A03, Boss W3.1, 23 Nov 2026; proposed until the episode's look lock and delivery intake). A human tongue
// sticking out of an open mouth, comic: one soft pink tongue over the lower lip with a centre groove, no papillae, no red, no teeth (brief
// VD44-10, Boat's caution: tongues pink only, no damage). Two variants: `lek` (eyes squeezed half shut and watering, brows up in distress,
// cheeks flushed: the only red allowed is in the cheeks), `yai` (calm: half-lidded eyes, flat brows, no tears, no flush). Front and front
// three-quarter views of the kit head (`FigPose.quarter`). Kept out of `head.ts` and `expressions.ts` (imported by pinned episodes). Use:
// `paintFigureAt(..., {face: 'neutral', faceState: TONGUE_FACES.lek, ...})`, then `paintTongueOut(p, anchors, {variant: 'lek', quarter})`.
// Test: tests/fair-props.test.ts. Geometry: the head's face frame (u, v) in head units K px, K = (chin - head centre) / CHIN (`head.ts`).

export type TongueVariant = 'lek' | 'yai';
export const TONGUE_FACES: Record<TongueVariant, Partial<FaceState>> = {
  lek: {brow: 'worry', eyes: 'half', squint: 0.55, mouth: 'gape', open: 0.75, tears: 0.55, look: [0, 0]},
  yai: {brow: 'flat', eyes: 'half', mouth: 'gape', open: 0.6, look: [0, 0]},
};
export const TONGUE = {pink: '#ee9a9c', pinkShade: '#d97d84', groove: '#c96a74', ink: '#9a4a52', flush: '#e86a5a'};

export type TongueOpts = {variant: TongueVariant; quarter?: 'left' | 'right'; quarterDeg?: number; seed?: number; /** 0..1 how far out (default 1). */ out?: number};

/** Picture point of face-frame (u, v) on a head with anchors `a` (front or three-quarter). */
export const facePoint = (a: FigAnchors, u: number, v: number, turn = 0): Pt => {
  const K = (a.chin - a.head[1]) / CHIN;
  return [a.head[0] + (turn ? turnU(turn, u, v) : u) * K, a.head[1] + v * K];
};

export const paintTongueOut = (p: Painter, a: FigAnchors, o: TongueOpts) => {
  const s = o.seed ?? 9300, out = o.out ?? 1;
  const turn = o.quarter ? (o.quarter === 'left' ? -1 : 1) * ((o.quarterDeg ?? 45) * Math.PI) / 180 : 0;
  const K = (a.chin - a.head[1]) / CHIN;
  const open = TONGUE_FACES[o.variant].open ?? 0.7;
  // the gape mouth: centre v 0.63, half height 0.035 + 0.11 * open (front); turned heads drop the lower lip with the jaw, so start a bit lower
  const lip = 0.63 + 0.035 + (turn ? 0.07 : 0.11) * open;
  const len = (o.variant === 'lek' ? 0.42 : 0.34) * out, half = o.variant === 'lek' ? 0.135 : 0.12;
  const pts: Pt[] = [];
  // tongue outline in face units: root inside the mouth (a little above the lower lip), widening, round tip below the lip
  const n = 14;
  pts.push([-half * 0.9, lip - 0.08]);
  for (let i = 0; i <= n; i++) { const a2 = Math.PI * (i / n); pts.push([-half * Math.cos(a2), lip + len * 0.55 + Math.sin(a2) * len * 0.45]); }
  pts.push([half * 0.9, lip - 0.08]);
  const px = pts.map(([u, v]) => facePoint(a, u, v, turn));
  hardFill(p, s, TONGUE.pink, px);
  // soft underside shade near the tip and the centre groove
  const tip = facePoint(a, 0, lip + len * 0.85, turn);
  washAt(p, s + 1, TONGUE.pinkShade, 90, ell(tip[0], tip[1], half * K * 0.75, len * K * 0.18, 14), 0.2, 0.2);
  inkLine(p, s + 2, [facePoint(a, 0, lip - 0.02, turn), facePoint(a, 0, lip + len * 0.62, turn)], {closed: false, weight: 0.6, color: TONGUE.groove});
  const hi = facePoint(a, -half * 0.4, lip + len * 0.3, turn);
  washAt(p, s + 3, '#fbd2d0', 120, ell(hi[0], hi[1], half * K * 0.25, len * K * 0.12, 10), 0.1, 0.1);
  inkLine(p, s + 4, px, {weight: 0.7, color: TONGUE.ink});
  // the lower lip line crossing the tongue root (the tongue rests on it)
  inkLine(p, s + 5, [facePoint(a, -half * 1.05, lip - 0.005, turn), facePoint(a, 0, lip + 0.02, turn), facePoint(a, half * 1.05, lip - 0.005, turn)], {closed: false, weight: 0.8, color: TONGUE.ink});
  if (o.variant === 'lek') {
    // flushed cheeks (the only red, from effort) and three small heat strokes beside the head
    for (const sx of [-1, 1]) {
      const c = facePoint(a, sx * 0.5, 0.42, turn);
      washAt(p, s + 10 + (sx > 0 ? 1 : 0), TONGUE.flush, 70, ell(c[0], c[1], 0.17 * K, 0.1 * K, 14), 0.3, 0.2);
    }
  }
};
