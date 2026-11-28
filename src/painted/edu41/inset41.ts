import {clipPainter} from '../kit/clip-circle';
import {ell, hardFill, inkLine} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import {sticker} from './set';
import {span} from './shot41';
import {washAt} from './wash';

// EDU-EP41 W5.2 insets (VD41-03; Boss 27 Nov 2026): a circle inset painted inside the plate (kit clip-circle), white rim 8 px with a soft
// shadow, pop-in 5 frames (scale 0.6 -> 1.04 -> 1.00) and pop-out 5 frames (1.00 -> 0.6 with a fade); the live shot dims to 70 % under
// it. Contents: the rule inset (B01-SH03: a bus door's glass with the crossed-cup sticker) and the book inset (B03-SH03: a plain book open
// on a slush-cup pictogram, the red ring drawn on "น้ำแข็งเกล็ด"). No legible text in either.

/** Scale and alpha of an inset popping in at `in0` and out at `out0` (shot-local frames). */
export const insetPop = (f: number, in0: number, out0: number) => {
  if (f < in0 || f > out0 + 4) return {s: 0, a: 0};
  if (f < in0 + 5) { const u = (f - in0) / 4; return {s: u < 0.75 ? 0.6 + (1.04 - 0.6) * (u / 0.75) : 1.04 - 0.04 * ((u - 0.75) / 0.25), a: Math.min(1, 0.4 + u)}; }
  if (f >= out0) { const u = (f - out0) / 4; return {s: 1 - 0.4 * u, a: 1 - u}; }
  return {s: 1, a: 1};
};
/** Paint an inset: dim the frame, shadow, clipped content, white rim. `content(q, cx, cy, r)` paints in picture space inside the circle. */
export const paintInset = (p: Painter, seed: number, f: number, cx: number, cy: number, d: number, in0: number, out0: number, content: (q: Painter, cx: number, cy: number, r: number) => void) => {
  const {s, a} = insetPop(f, in0, out0);
  if (a <= 0) return;
  const r = (d / 2) * s;
  washAt(p, seed, '#000000', 0.3 * a, [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]], 0, 0);
  washAt(p, seed + 1, '#1a1410', 0.35 * a, ell(cx + 6, cy + 10, r + 10, r + 10, 40), 0.3, 0.2);
  content(clipPainter(p, cx, cy, r), cx, cy, r);
  if (a < 1) washAt(p, seed + 2, '#2c2630', 1 - a, ell(cx, cy, r, r, 48), 0, 0);
  inkLine(p, seed + 3, ell(cx, cy, r, r, 64), {weight: 8, color: '#ffffff'});
};
/** Rule inset content: the bus door's upper glass in its frame on the cream body, the crossed-cup sticker on the glass (Ø about 0.55 d). */
export const ruleInset = (q: Painter, cx: number, cy: number, r: number) => {
  hardFill(q, 7100, '#efe6cf', [[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]);
  hardFill(q, 7101, '#5f9fd0', [[cx - r, cy + r * 0.62], [cx + r, cy + r * 0.62], [cx + r, cy + r * 0.8], [cx - r, cy + r * 0.8]]);
  const g: Pt[] = [[cx - r * 0.62, cy - r * 0.95], [cx + r * 0.62, cy - r * 0.95], [cx + r * 0.62, cy + r * 0.55], [cx - r * 0.62, cy + r * 0.55]];
  hardFill(q, 7102, '#8c9590', g.map(([x, y]) => [x + (x < cx ? -14 : 14), y + (y < cy ? -14 : 10)] as Pt));
  hardFill(q, 7103, '#d6e7ec', g);
  washAt(q, 7104, '#ffffff', 0.4, [[cx + r * 0.2, cy - r * 0.95], [cx + r * 0.38, cy - r * 0.95], [cx - r * 0.1, cy + r * 0.55], [cx - r * 0.28, cy + r * 0.55]], 0.1, 0.1);
  sticker(q, 7105, [cx, cy - r * 0.2], r * 0.55);
};
/** Book inset content at shot-local `f`: the book opens over 8..14, the red ring draws over 106..121. */
export const bookInset = (q: Painter, cx: number, cy: number, r: number, f: number) => {
  hardFill(q, 7200, '#f3e6cf', [[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]);
  const o = span(f, 8, 14), w = r * 0.62, h = r * 0.82, top = cy - h * 0.55;
  // Single-colour cover (no title) under the pages; the right page opens from the spine.
  hardFill(q, 7201, '#3f6d8a', [[cx - w - 12, top - 8], [cx + w * o + 12, top - 8], [cx + w * o + 12, top + h + 14], [cx - w - 12, top + h + 14]]);
  hardFill(q, 7202, '#fbf7ee', [[cx - w, top], [cx - 4, top + 6], [cx - 4, top + h + 4], [cx - w, top + h]]);
  for (let i = 0; i < 6; i++) washAt(q, 7203 + i, '#b9b0a0', 0.6, [[cx - w * 0.85, top + h * (0.15 + i * 0.13)], [cx - w * 0.15, top + h * (0.15 + i * 0.13)], [cx - w * 0.15, top + h * (0.15 + i * 0.13) + 6], [cx - w * 0.85, top + h * (0.15 + i * 0.13) + 6]], 0, 0);
  if (o > 0) {
    hardFill(q, 7210, '#fdfaf2', [[cx + 4, top + 6], [cx + w * o, top], [cx + w * o, top + h], [cx + 4, top + h + 4]]);
    if (o > 0.9) {
      // Pictogram: a tall slush cup (red heap, straw) with three speed lines to its left.
      const px = cx + w * 0.55, py = top + h * 0.5, s = h * 0.32;
      hardFill(q, 7211, '#e8243a', [[px - s * 0.3, py - s * 0.4], [px + s * 0.3, py - s * 0.4], [px + s * 0.2, py + s * 0.6], [px - s * 0.2, py + s * 0.6]]);
      hardFill(q, 7212, '#e8243a', ell(px, py - s * 0.4, s * 0.3, s * 0.18, 14));
      inkLine(q, 7213, [[px - s * 0.3, py - s * 0.4], [px - s * 0.2, py + s * 0.6], [px + s * 0.2, py + s * 0.6], [px + s * 0.3, py - s * 0.4]], {closed: false, weight: 3, color: '#3d3a40'});
      inkLine(q, 7214, [[px + s * 0.05, py - s * 0.5], [px + s * 0.15, py - s * 0.85]], {closed: false, weight: 4, color: '#3d3a40'});
      for (let i = 0; i < 3; i++) inkLine(q, 7215 + i, [[px - s * 0.45, py - s * 0.2 + i * s * 0.25], [px - s * 0.85, py - s * 0.2 + i * s * 0.25]], {closed: false, weight: 3, color: '#3d3a40'});
      const ring = span(f, 106, 121);
      if (ring > 0) { const n = Math.max(2, Math.round(40 * ring)); const pts: Pt[] = Array.from({length: n}, (_, i) => { const t = -1.9 + (i / 40) * Math.PI * 2.1; return [px - s * 0.12 + Math.cos(t) * s * 0.85, py + Math.sin(t) * s * 0.95]; }); inkLine(q, 7220, pts, {closed: false, weight: 7, color: '#d8262f'}); }
      for (let i = 0; i < 3; i++) washAt(q, 7230 + i, '#b9b0a0', 0.6, [[cx + w * 0.12, top + h * (0.82 + i * 0.05)], [cx + w * 0.88, top + h * (0.82 + i * 0.05)], [cx + w * 0.88, top + h * (0.82 + i * 0.05) + 5], [cx + w * 0.12, top + h * (0.82 + i * 0.05) + 5]], 0, 0);
    }
  }
  inkLine(q, 7240, [[cx, top + 4], [cx, top + h + 4]], {closed: false, weight: 2, color: '#8a7f6e'});
};
