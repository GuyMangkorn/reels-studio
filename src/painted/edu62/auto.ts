import {type FigAnchors} from '../kit/cast';
import {ell, washAt} from '../kit/draw';
import {tintPainter, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {AUTO_ALPHA, AUTO_GLOW, AUTO_TINT, campaignHat, h01, whistle} from './cast62';
import {paintClimber, type ClimberOpts} from './climb62';
import {type Pic62} from './shots62';

// EDU-EP62-SHORT AUTO layer (Boss W5.2 K0-03, 4 Dec 2026; EDU-EP62-BOARD-R3 D3, brief VD62-09/VD62-10, LF62-06/LF62-10).
// AUTO and the B04-SH01 GHOST exist only in the BrushCanvas `layer` pass. The layer repaints the WHOLE frame (set, Mild, AUTO, in depth
// order) on its own paper and `BrushCanvas` composites it over the main pass (the same frame without AUTO) at the layer's CSS opacity:
// where the two passes match nothing changes, so only AUTO shows, at `opacity`, with the steps and Mild through it and Mild still in front
// of it where she is nearer (an image composite; ink alpha on one canvas does not do this, DF-20261029-painted-timeline-dissolve; the
// LF-AUTO look frame used the same two passes). Runtime: `BrushCanvas` `layer` = existing (one layer per frame), wired in
// `shots-index.tsx` via `Pic62.layer`. Cost: the frame is painted twice. A shot builds `layer: autoLayer((p) => frame(p, true))`.
// AUTO = `new: AUTO` (tint u 0.85 toward #8fe1ff, alpha 0.7, no white rim, glow halo + speckle, campaign hat, whistle on a cord);
// GHOST = the same tint without hat, whistle or halo, at the B04-SH01 alpha schedule (`ghostAlpha`).

/** `Pic62.layer` from the whole-frame paint WITH AUTO (the main pass paints the same frame without it) and an opacity (default AUTO_ALPHA). */
export const autoLayer = (paint: (p: Painter) => unknown, opacity = AUTO_ALPHA): NonNullable<Pic62['layer']> => ({paint, opacity});

/** The soft cyan halo behind AUTO (layer pass only, so it reads as light). `at` = ground point, `scale` the card factor. */
export const autoHalo = (p: Painter, c: YCam, at: V3, seed: number, scale = 1, strength = 1) => {
  const g = camPoint(c, at), uu = camUnit(c, at) * scale;
  if (g) for (let k = 0; k < 3; k++) washAt(p, seed + 900 + k, AUTO_GLOW, Math.round((45 - k * 12) * strength), ell(g[0], g[1] - 0.8 * uu, (0.42 + k * 0.1) * uu, (0.98 + k * 0.08) * uu, 24), 0.4, 0.2);
};
/** White speckle and a light cyan glaze over the painted card (from its anchors). */
export const autoSpeckle = (p: Painter, a: FigAnchors, seed: number) => {
  const u = a.bottom - a.top;
  for (let k = 0; k < 18; k++) {
    const x = a.head[0] + (h01(seed + k) - 0.5) * 0.42 * u, y = a.top + h01(seed + 40 + k) * u * 0.95, r = (0.004 + 0.006 * h01(seed + 80 + k)) * u;
    washAt(p, seed + 300 + k, '#ffffff', 200, ell(x, y, r, r, 8), 0.1, 0.1);
  }
  washAt(p, seed + 400, AUTO_GLOW, 60, ell(a.head[0], (a.top + a.bottom) / 2, 0.24 * u, 0.5 * u, 24), 0.3, 0.2);
};

export type AutoOpts = ClimberOpts & {seed?: number; /** 'chest' = hanging on its cord on the chest (B04-SH02, SH05, SH06; batch A) */ whistleAt?: 'hand' | 'mouth' | 'chest'; hat?: boolean; halo?: boolean;
  /** halo opacity factor (B04-SH01 GHOST: 0.5 -> 1.0 over the three locks, BOARD-R4 D6 replacing the white rim) */ haloStrength?: number};

/**
 * AUTO on a gait (march-surge, on-the-spot march, rider wait) through `c`; call inside the layer pass. The whistle hangs on its cord to the
 * RIGHT hand or is held at the mouth (`whistleAt`). `hat: false, halo: false` = the GHOST (B04-SH01).
 */
export const paintAutoGait = (p: Painter, c: YCam, o: AutoOpts) => {
  const seed = o.seed ?? 62800, at = o.gait.at, cv = o.carry ?? [0, 0, 0];
  if (o.halo !== false) autoHalo(p, c, [at[0] + cv[0], at[1] + cv[1], at[2] + cv[2]], seed, 1, o.haloStrength ?? 1);
  // the tint goes through the painter with `brush: true`: kit `paintLegs3D` tints only wash/flat/ink, not its `hardFill` (brush) fills, so
  // AUTO's 3D legs came out untinted with `FigureAtOpts.tint` (K0 v1, kit list KIT-EP62-01); one painter tint covers body, legs, hat, whistle
  const q = tintPainter(p, AUTO_TINT.to, AUTO_TINT.u, {brush: true});
  const r = paintClimber(q, c, {...o, seed, flipFlops: o.flipFlops ?? false, bag: o.bag ?? true, held: (q, an, u) => {
    if (o.hat !== false) {
      campaignHat(q, an, u, seed + 100, !!o.back);
      const at2: Pt = o.whistleAt === 'mouth' ? [an.head[0] + 0.02 * u, an.chin - 0.02 * u]
        : o.whistleAt === 'chest' ? [(an.rShoulder[0] + an.lShoulder[0]) / 2, (an.rShoulder[1] + an.lShoulder[1]) / 2 + 0.16 * u] : an.rHand;
      whistle(q, an, u, at2, seed + 150);
    }
    o.held?.(q, an, u);
  }});
  if (r.anchors && o.halo !== false) autoSpeckle(p, r.anchors, seed);
  return r;
};

/** B04-SH01 GHOST opacity: 0.25 -> 0.45 -> 0.65 stepped on the footfalls at local 20, 42, 63, each flash peaking +0.2 for 4 f. */
export const ghostAlpha = (local: number, at: [number, number, number] = [20, 42, 63], lv: [number, number, number] = [0.25, 0.45, 0.65]) => {
  let a = 0;
  for (let k = 0; k < 3; k++) if (local >= at[k]) a = lv[k] + 0.2 * Math.max(0, 1 - (local - at[k]) / 4);
  return Math.min(1, a);
};
