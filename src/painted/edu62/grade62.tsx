import type {ReactNode} from 'react';
import type {Painter, Pt} from '../kit/painter';

// EDU-EP62-SHORT picture-stage grades (Boss W5.2 batch R, 5 Dec 2026; EDU-EP62-BOARD-R4 D6, shot blocks B01-SH05 and B04-SH01). A grade wraps
// the whole painted picture of a shot (BrushCanvas, its layer, vector marks, 3D hands, sign words) and sits under the grain, the chrome and
// Editor's captions. One SVG filter per grade (sRGB maths, so the values are the board's) plus a CSS radial vignette over the picture.
// Used by `shots-index.tsx` through `Pic62.grade`; Editor's episode composition (W5.3) wraps the same shots with `<Grade62>`.
//   memory: saturation x0.92, gains R 1.06 / G 1.02 / B 0.90, black lift +6/255, bloom (luma > 0.82, blur 18 px, screened at 15 % (F2-02, was 25 %): a plain add washed the light set out),
//           warm vignette #f3d9a8 at 35 % from 55 % of the half-diagonal, centred at (540, 900).
//   replay: saturation x0.70, gains R 0.94 / G 1.00 / B 1.08, contrast x0.95 about mid-grey, vignette #2c3e50 at 20 % from 60 %.
//   imagined, specimen (B04-SH07, B02-SH01): masks, not colour grades: `paintMask62` below (batch C), painted inside the shot's BrushCanvas
//           pass between the set and the figures, so the figures and props painted after it stay in full colour ("cut out of the grade").
export type Grade62 = 'memory' | 'replay';

const HALF_DIAG = Math.hypot(540, 960);
const mat = (r: number, g: number, b: number, off: number) => `${r} 0 0 0 ${off} 0 ${g} 0 0 ${off} 0 0 ${b} 0 ${off} 0 0 0 1 0`;

const FILTERS: Record<Grade62, ReactNode> = {
  memory: <filter id="g62-memory" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="saturate" values="0.92" result="s" />
    <feColorMatrix in="s" type="matrix" values={mat(1.06, 1.02, 0.9, 6 / 255)} result="g" />
    {/* bloom: alpha = luma, hard threshold at 0.82, blurred and added at 15 % */}
    <feColorMatrix in="g" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0.2126 0.7152 0.0722 0 0" result="l" />
    <feComponentTransfer in="l" result="hi"><feFuncA type="linear" slope="50" intercept={-41} /></feComponentTransfer>
    <feGaussianBlur in="hi" stdDeviation="9" result="bl" />
    {/* "added at 25 %" as a screen blend (glow without clipping): a plain sum clipped the light mall set to white and washed out Mild's face (r2) */}
    <feColorMatrix in="bl" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.15 0" result="bq" />
    <feBlend in="bq" in2="g" mode="screen" />
  </filter>,
  replay: <filter id="g62-replay" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="saturate" values="0.70" result="s" />
    <feColorMatrix in="s" type="matrix" values={`${0.95 * 0.94} 0 0 0 0.025 0 0.95 0 0 0.025 0 0 ${0.95 * 1.08} 0 0.025 0 0 0 1 0`} />
  </filter>,
};
const VIGNETTE: Record<Grade62, string> = {
  memory: `radial-gradient(circle at 540px 900px, rgba(243,217,168,0) ${Math.round(0.55 * HALF_DIAG)}px, rgba(243,217,168,0.35) ${Math.round(HALF_DIAG)}px)`,
  replay: `radial-gradient(circle at 540px 960px, rgba(44,62,80,0) ${Math.round(0.6 * HALF_DIAG)}px, rgba(44,62,80,0.2) ${Math.round(HALF_DIAG)}px)`,
};

/** Wraps a shot's picture in its grade; no grade = the children unchanged. */
export const Grade62 = ({grade, children}: {grade?: Grade62; children: ReactNode}) => !grade ? <>{children}</> : <>
  <svg width={0} height={0} style={{position: 'absolute'}}><defs>{FILTERS[grade]}</defs></svg>
  <div style={{position: 'absolute', inset: 0, filter: `url(#g62-${grade})`}}>{children}</div>
  <div style={{position: 'absolute', inset: 0, background: VIGNETTE[grade]}} />
</>;

// ------------------------------------------------------------------ picture masks (Boss W5.2 batch C, 5 Dec 2026; BOARD-R4 D6)
/** A keep-region mask: outside `keep` the picture goes to `color` at `alpha` (0..1), with a `feather` (px) ramp across the edge.
 *  `oval`: centre and semi-axes in px. `poly`: a closed picture polygon (px); its feather scales the polygon about its centroid
 *  (fine for a convex keep shape such as the B02-SH01 specimen outline). */
export type Mask62 = {color: string; alpha: number; feather: number} & ({kind: 'oval'; cx: number; cy: number; rx: number; ry: number} | {kind: 'poly'; pts: Pt[]});
/** D6 imagined (B04-SH07): oval (540, 900), semi-axes 470 x 820, 140 px feather, `#efe6d2` at 100 % outside. */
export const IMAGINED_MASK: Mask62 = {kind: 'oval', cx: 540, cy: 900, rx: 470, ry: 820, feather: 140, color: '#efe6d2', alpha: 1};
/** D6 specimen (B02-SH01) colour: `#efe6d2` at 90 %, eased in over local 0-10 by the shot (`alpha: 0.9 * u`); the keep shape is the shot's. */
export const SPECIMEN_COLOR = '#efe6d2';

/** The keep boundary grown by `k` px (negative = shrunk), counter-clockwise, starting on its rightmost point. */
const keepAt = (m: Mask62, k: number): Pt[] => {
  if (m.kind === 'oval') return Array.from({length: 72}, (_, i) => { const t = (-i / 72) * Math.PI * 2; return [m.cx + (m.rx + k) * Math.cos(t), m.cy + (m.ry + k) * Math.sin(t)] as Pt; });
  const cx = m.pts.reduce((a, q) => a + q[0], 0) / m.pts.length, cy = m.pts.reduce((a, q) => a + q[1], 0) / m.pts.length;
  const r = Math.max(1, Math.max(...m.pts.map((q) => Math.hypot(q[0] - cx, q[1] - cy)))), s = (r + k) / r;
  const g = m.pts.map((q) => [cx + (q[0] - cx) * s, cy + (q[1] - cy) * s] as Pt), i0 = g.reduce((b, q, i) => (q[0] > g[b][0] ? i : b), 0);
  return [...g.slice(i0), ...g.slice(0, i0)];
};
/** Frame-with-hole polygon: the outer frame clockwise from its right edge, a seam to the keep boundary, the boundary, back along the seam. */
const ring = (hole: Pt[]): Pt[] => [[1140, hole[0][1]], [1140, 1980], [-60, 1980], [-60, -60], [1140, -60], [1140, hole[0][1] - 0.01], ...hole, hole[0]];
/**
 * Paints the mask over everything painted so far in this BrushCanvas pass (call it after the set, before the figures and props that stay
 * in full colour). Flat `brush.wash` fills (no bleed, no texture, so it never boils): eight feather rings, then the solid outside.
 */
export const paintMask62 = (p: Painter, m: Mask62, seed = 62990) => {
  if (m.alpha <= 0) return;
  const {brush} = p, N = 8, a1 = 1 - Math.pow(1 - Math.min(0.995, m.alpha), 1 / (N + 1));
  const fill = (s: number, a: number, pts: Pt[]) => { brush.seed(s); brush.noiseSeed(s); brush.noStroke(); brush.noFill(); brush.wash(m.color, 255 * a * p.alpha); brush.polygon(pts); brush.noWash(); };
  for (let k = 0; k < N; k++) fill(seed + k, a1, ring(keepAt(m, -m.feather / 2 + (m.feather * k) / N)));
  // outside the feather: up to the full alpha
  const done = 1 - Math.pow(1 - a1, N), rest = m.alpha >= 1 ? 1 : Math.max(0, (m.alpha - done) / (1 - done));
  fill(seed + N, rest, ring(keepAt(m, m.feather / 2)));
};
