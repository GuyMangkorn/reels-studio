import type {Painter, Pt} from '../kit/painter';
import {hash} from '../kit/hash';

// EDU-EP35-SHORT `new: egypt-wall-style` (Film, W3.1 group 1, 2026-11-22; brief VD35-02, VD35-03). The flat Egyptian wall-painting style sheet:
// palette, the lime-plaster ground, the register bands with their red rulings, the star frieze and the deep-blue text band that sits under the
// captions. Everything is opaque flat fills (`p.flat`, flatFill.ts) and flat rotring ribbons (DF-20261121-flat-ink-lines); no washes.
// Coordinates: Space W wall px (origin top-left of register R1 at the left end of the crew section, y down), mapped to the screen by an `Xf`.

/** Palette (brief VD35-03; R1.1: skin and red ink split so the red ink keeps a value step over the bodies, see `EG.ink.red`). */
export const EG = {
  ground: '#e6d3ad', // lime-plaster ground (light)
  groundSpeckDark: '#d6c098',
  groundSpeckLight: '#efe0bf',
  stain: '#dcc59c',
  crack: '#b89c74',
  redOchre: '#a8432a', // register rulings, kilt borders
  yellowOchre: '#d9a441',
  blue: '#2f5f9e', // Egyptian blue
  malachite: '#4f8f6a',
  black: '#1d1a17', // carbon black: outlines, hair, black ink
  gypsum: '#f2ead8', // gypsum white: linen
  linenShade: '#e2d6bd',
  skin: '#b0603a', // male skin, red ochre lightened (R1.1)
  skinDeep: '#96502f',
  band: '#1f3a66', // text band under the captions (R1.1: brief #23406e darkened one step so the band passes caption-zone with its rulings)
  frieze: '#22385e',
  star: '#e9c25a',
  ink: {black: '#1d1a17', red: '#b5161f'}, // the scribe's two ink cakes; red is the only saturated red that moves (N1)
  limestone: '#efe4c8',
  limestoneEdge: '#cdbd98',
  limestoneSpeck: '#ddd0b0',
  wood: '#8a5a32',
  reed: '#c9a35a',
} as const;

/** Wall px → screen px: the wall point (cx, cy) lands on screen (540, 490) at picture-stage scale s (brief Space W). `k` scales line weights. */
export type Xf = {pt: (p: Pt) => Pt; k: number};
export const wallXf = (s = 1, cx = 540, cy = 490): Xf => ({pt: ([x, y]) => [540 + (x - cx) * s, 490 + (y - cy) * s], k: s});
export const IDENTITY: Xf = wallXf(1, 540, 490);

/** Wall bands (brief Space W, wall px). */
export const BANDS = {frieze: [-700, -560], r0: [-560, 140], r1: [140, 840], text: [860, 1248], r2: [1248, 1920]} as const;
export const BASE = {r0: 120, r1: 820, r2: 1880} as const;

const rect = (xf: Xf, x0: number, y0: number, x1: number, y1: number): Pt[] => [xf.pt([x0, y0]), xf.pt([x1, y0]), xf.pt([x1, y1]), xf.pt([x0, y1])];

/** Rotring weight for a ribbon `px` wide on screen (flatFill draws width ≈ weight × 0.75 × pressure²; measured on CK01 v1). */
export const lineW = (px: number) => px / 0.9;

/** A ruled line as a thin flat band (crisp, no wobble): register rulings are drawn with a straight edge on real walls. */
export const ruling = (p: Painter, xf: Xf, x0: number, x1: number, y: number, h: number, color: string) => p.flat(color, rect(xf, x0, y - h / 2, x1, y + h / 2));

/**
 * The lime-plaster ground over [x0, x1] × [y0, y1] (wall px): flat ground, seeded speckle (two tones), a few low-contrast stains and hairline cracks.
 * Pure function of its arguments (hash-seeded, no boil), so a panning camera sees the same wall.
 */
export const paintPlaster = (p: Painter, xf: Xf, x0: number, y0: number, x1: number, y1: number, o: {seed?: number; ground?: string; specks?: number} = {}) => {
  const seed = o.seed ?? 35;
  p.flat(o.ground ?? EG.ground, rect(xf, x0, y0, x1, y1));
  const area = (x1 - x0) * (y1 - y0);
  // Stains: soft irregular blots a step darker than the ground.
  const nStain = Math.max(1, Math.round(area / 260000));
  for (let i = 0; i < nStain; i++) {
    const cx = x0 + hash(seed + i * 3.1) * (x1 - x0), cy = y0 + hash(seed + i * 5.7) * (y1 - y0), r = 50 + hash(seed + i * 7.3) * 110;
    const pts: Pt[] = [];
    for (let j = 0; j < 11; j++) {
      const a = (j / 11) * Math.PI * 2, rr = r * (0.65 + 0.35 * hash(seed + i * 13 + j));
      pts.push(xf.pt([cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr * 0.8]));
    }
    p.flat(EG.stain, pts);
  }
  // Speckle: tiny quads, light and dark.
  const n = o.specks ?? Math.round(area / 2600);
  for (let i = 0; i < n; i++) {
    const x = x0 + hash(seed * 7 + i * 1.37) * (x1 - x0), y = y0 + hash(seed * 11 + i * 2.11) * (y1 - y0), r = 1.2 + hash(seed + i * 0.77) * 2.4;
    const c = hash(seed + i * 4.4) > 0.5 ? EG.groundSpeckDark : EG.groundSpeckLight;
    p.flat(c, [xf.pt([x - r, y]), xf.pt([x, y - r * 0.8]), xf.pt([x + r, y]), xf.pt([x, y + r * 0.8])]);
  }
  // Hairline cracks.
  const nCrack = Math.max(1, Math.round(area / 900000));
  for (let i = 0; i < nCrack; i++) {
    let x = x0 + hash(seed + 40 + i) * (x1 - x0), y = y0 + hash(seed + 60 + i) * (y1 - y0);
    const pts: Pt[] = [xf.pt([x, y])];
    for (let j = 0; j < 6; j++) {
      x += 18 + hash(seed + i * 9 + j) * 26; y += (hash(seed + i * 17 + j) - 0.4) * 30;
      pts.push(xf.pt([x, y]));
    }
    p.inkStill(3500 + i, 'rotring', EG.crack, lineW(1.3 * xf.k));
    p.brush.spline(pts, 0.4);
  }
};

/** Five-point star (the frieze star) centred at (x, y), radius r (wall px). */
export const star = (xf: Xf, x: number, y: number, r: number): Pt[] =>
  Array.from({length: 10}, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
    return xf.pt([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  });

/** The star frieze band (blue ground, yellow stars, yellow and red rulings). */
export const paintFrieze = (p: Painter, xf: Xf, x0: number, x1: number, y0: number, y1: number) => {
  p.flat(EG.frieze, rect(xf, x0, y0, x1, y1));
  const h = y1 - y0, step = h * 0.62;
  for (let i = 0, x = x0 + step / 2; x < x1; i++, x += step) {
    p.flat(EG.star, star(xf, x, y0 + h * (i % 2 ? 0.36 : 0.62), h * 0.17));
  }
  ruling(p, xf, x0, x1, y0 + 3, 6, EG.yellowOchre);
  ruling(p, xf, x0, x1, y1 - 3, 6, EG.redOchre);
};

/** The deep-blue text band under the captions with its yellow-ochre rulings and a thin red line outside each. */
export const paintTextBand = (p: Painter, xf: Xf, x0: number, x1: number, y0 = BANDS.text[0], y1 = BANDS.text[1]) => {
  p.flat(EG.band, rect(xf, x0, y0, x1, y1));
  ruling(p, xf, x0, x1, y0 + 5, 6, EG.yellowOchre);
  ruling(p, xf, x0, x1, y1 - 5, 6, EG.yellowOchre);
  ruling(p, xf, x0, x1, y0 - 6, 6, EG.redOchre);
  ruling(p, xf, x0, x1, y1 + 6, 6, EG.redOchre);
};

/**
 * The wall from `top` to `bottom` (wall px) over [x0, x1]: plaster, the register rulings (red, 6 px), the frieze when `top` reaches it, the text band
 * and the dado R2 (a plaster register with a yellow-ochre base strip). Register baselines are drawn as a red ruling under each register.
 */
export const paintWall = (p: Painter, xf: Xf, o: {x0?: number; x1?: number; top?: number; bottom?: number; seed?: number} = {}) => {
  const x0 = o.x0 ?? -60, x1 = o.x1 ?? 1140, top = o.top ?? 0, bottom = o.bottom ?? 1920;
  paintPlaster(p, xf, x0, top, x1, bottom, {seed: o.seed});
  if (top < BANDS.frieze[1]) paintFrieze(p, xf, x0, x1, BANDS.frieze[0], BANDS.frieze[1]);
  if (top < BANDS.r0[1]) ruling(p, xf, x0, x1, BANDS.r0[1], 6, EG.redOchre);
  if (top < BANDS.r1[1]) ruling(p, xf, x0, x1, BASE.r1 + 4, 6, EG.redOchre);
  if (bottom > BANDS.text[0]) paintTextBand(p, xf, x0, x1);
  if (bottom > BANDS.r2[1] - 60) {
    p.flat(EG.yellowOchre, rect(xf, x0, BASE.r2, x1, BANDS.r2[1]));
    ruling(p, xf, x0, x1, BASE.r2, 6, EG.redOchre);
  }
};
