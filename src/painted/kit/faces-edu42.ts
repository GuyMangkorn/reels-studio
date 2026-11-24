// Kit copy of src/painted/edu42/faces.ts (EDU-EP42-SHORT intake, KIT-P01, W8.4, 24 Nov 2026); the episode keeps its own file unchanged and nothing here imports an episode.
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';

// EDU-EP42-SHORT A07 face states painted over kit head cards (Boss, W5.2 batch 2, 2026-11-23). React-free, no cast imports (looks.ts and
// situp.ts both use it). All sizes are fractions of the card's measured head px (chin - head top) from the kit anchors.

/** Both cheeks round and pushed out past the jaw line (front view): a lit top and a soft blush. `new: gum-cheeks` (Ohm); the breath hold has
 *  its own cheeks in `paintBreathHold` (fix batch 3). */
export const paintPuffCheeks = (p: Painter, seed: number, skin: string, head: Pt, chin: number, px: number, k: number, spread = 0.25) => {
  if (k <= 0) return;
  [-1, 1].forEach((s, j) => {
    const cx = head[0] + s * (spread + 0.03 * k) * px, cy = chin - 0.2 * px, rx = (0.07 + 0.05 * k) * px, ry = (0.07 + 0.03 * k) * px;
    hardFill(p, seed + j * 4, skin, ell(cx, cy, rx, ry, 18));
    washAt(p, seed + j * 4 + 1, mixColor(skin, '#fff0dc', 0.5), 110, ell(cx - s * 0.02 * px, cy - 0.04 * px, rx * 0.55, ry * 0.45, 12), 0.3, 0.2);
    washAt(p, seed + j * 4 + 2, '#e8806a', 45, ell(cx, cy + 0.02 * px, rx * 0.6, ry * 0.5, 12), 0.4, 0.2);
    inkLine(p, seed + j * 4 + 3, ell(cx, cy, rx, ry, 18).filter(([x, y]) => (x - cx) * s > -rx * 0.1 && y > cy - ry * 0.7), {closed: false, weight: 1.1, color: '#5a3324', curve: 0.4, still: true});
  });
};

/** `new: cheeks-puffed-breath-hold` (front view, Fah): cheeks fully puffed, lips pressed into a small tight line between them, the face
 *  flushed red, both eyes wet (a bright rim under each) and one tear from her right eye (frame left) that slides down with `tear` 0..1.
 *  Paint after the card with its mouth 'flat'. `k` 0..1 is the puff. */
export const paintBreathHold = (p: Painter, seed: number, skin: string, head: Pt, chin: number, px: number, k: number, tear = 0) => {
  if (k <= 0) return;
  // fix batch 3 (user R3: the puffed cheeks looked very odd): the batch-3 `soft` discs were lighter and greyer than the skin and stood
  // 0.48 head px out from the centre, past the face like ear muffs. Now each cheek is a bulge in the face's own skin that swells just past
  // the jaw (outer edge at 0.39 px), lit from above (warm pale crown), shaded under its lower curve, a rosy blush low on the front, an ink
  // contour only where it passes the jaw, and a short crease from the nose wing; the flush goes on after the cheeks so they take it too.
  [-1, 1].forEach((s, j) => {
    const cx = head[0] + s * (0.22 + 0.03 * k) * px, cy = chin - 0.23 * px, rx = (0.1 + 0.04 * k) * px, ry = (0.1 + 0.025 * k) * px, q = seed + 10 + j * 6;
    hardFill(p, q, skin, ell(cx, cy, rx, ry, 24));
    washAt(p, q + 1, mixColor(skin, '#5a2a1a', 0.45), 72, ell(cx + s * 0.1 * rx, cy + 0.5 * ry, 0.8 * rx, 0.42 * ry, 18), 0.4, 0.2);
    washAt(p, q + 2, mixColor(skin, '#ffdcb4', 0.5), 100, ell(cx + s * 0.05 * rx, cy - 0.38 * ry, 0.62 * rx, 0.36 * ry, 18), 0.4, 0.2);
    washAt(p, q + 3, '#d65a46', 45, ell(cx - s * 0.12 * rx, cy + 0.1 * ry, 0.55 * rx, 0.4 * ry, 16), 0.5, 0.2);
    inkLine(p, q + 4, ell(cx, cy, rx, ry, 32).filter(([x, y]) => (x - cx) * s > rx * 0.35 && y > cy - ry * 0.15), {closed: false, weight: 1.0, color: mixColor(skin, '#2a140c', 0.6), curve: 0.4, still: true});
    inkLine(p, q + 5, [[head[0] + s * 0.085 * px, chin - 0.32 * px], [head[0] + s * 0.105 * px, chin - 0.25 * px], [head[0] + s * 0.09 * px, chin - 0.19 * px]], {closed: false, weight: 0.9, color: mixColor(skin, '#2a140c', 0.45), curve: 0.5, still: true});
  });
  washAt(p, seed, '#e06a50', 30 * k, ell(head[0], chin - 0.28 * px, 0.36 * px, 0.2 * px, 20), 0.5, 0.2);
  const my = chin - 0.16 * px;
  inkLine(p, seed + 20, [[head[0] - 0.05 * px, my + 0.004 * px], [head[0], my - 0.006 * px], [head[0] + 0.05 * px, my + 0.004 * px]], {closed: false, weight: 2.2, color: '#5a2a24', curve: 0.4, still: true});
  // wet eyes: a bright rim under each eye (eye line at about head y)
  const ey = head[1] + 0.02 * px;
  [-1, 1].forEach((s, j) => inkLine(p, seed + 30 + j, [[head[0] + s * 0.07 * px, ey + 0.05 * px], [head[0] + s * 0.15 * px, ey + 0.06 * px], [head[0] + s * 0.22 * px, ey + 0.045 * px]], {closed: false, weight: 1.6, color: '#e9f6ff', curve: 0.5, still: true}));
  const tx = head[0] - 0.2 * px, ty = ey + 0.07 * px + tear * 0.22 * px, r = 0.025 * px;
  if (tear > 0) inkLine(p, seed + 40, [[tx, ey + 0.07 * px], [tx - 0.005 * px, ty]], {closed: false, weight: 1.2, color: '#cfe8f5', still: true});
  hardFill(p, seed + 41, '#cfe8f5', [[tx, ty - 1.6 * r], [tx + r, ty], [tx, ty + r], [tx - r, ty]]);
  hardFill(p, seed + 42, '#ffffff', ell(tx - 0.3 * r, ty - 0.1 * r, 0.3 * r, 0.3 * r, 8));
};

/** `new: pucker` on a profile card facing `dir` (+1 screen right): the lips pushed forward as a round bump with a small dark opening at
 *  the front. `lips` is the mouth corner point in picture px; `k` 0..1. */
export const paintPuckerProfile = (p: Painter, seed: number, skin: string, lips: Pt, px: number, dir: 1 | -1, k: number) => {
  if (k <= 0) return;
  const lip = mixColor(skin, '#b0504a', 0.45), bx = lips[0] + dir * 0.05 * k * px, rx = (0.045 + 0.02 * k) * px, ry = 0.05 * px;
  hardFill(p, seed, skin, ell(lips[0] + dir * 0.02 * k * px, lips[1], rx * 1.1, ry * 1.25, 16));
  hardFill(p, seed + 1, lip, ell(bx, lips[1], rx, ry, 16));
  hardFill(p, seed + 2, '#3a1612', ell(bx + dir * rx * 0.75, lips[1], rx * 0.22, ry * 0.4, 10));
  washAt(p, seed + 3, '#ffd9c0', 90, ell(bx - dir * rx * 0.1, lips[1] - ry * 0.45, rx * 0.5, ry * 0.25, 10), 0.3, 0.2);
  inkLine(p, seed + 4, ell(bx, lips[1], rx, ry, 16).filter(([x]) => (x - bx) * dir > -rx * 0.2), {closed: false, weight: 1.0, color: '#5a2a24', curve: 0.4, still: true});
};

/** `new: bedhead tufts` (A10): three stiff tufts sticking up and out of the hair, from the head anchors. */
export const paintTuftsHair = (p: Painter, seed: number, hair: string, head: Pt, top: number, px: number) => {
  [[-0.32, -1.1, 0.10], [0.05, -0.2, 0.16], [0.36, 1.0, 0.12]].forEach(([dx, lean, len], k) => {
    const b: Pt = [head[0] + dx * px * 0.5, top + 0.06 * px], tip: Pt = [b[0] + lean * 0.12 * px, top - len * px], w = 0.035 * px;
    hardFill(p, seed + k, hair, [[b[0] - w, b[1]], [b[0] + w, b[1]], [(b[0] + tip[0]) / 2 + w * 0.5, (b[1] + tip[1]) / 2], tip, [(b[0] + tip[0]) / 2 - w * 0.6, (b[1] + tip[1]) / 2]]);
  });
};

/** `new: nose-wrinkle` (front view, B04-SH03 disgust): two short curved ink ticks across the nose bridge between the eyes, each about 0.06
 *  head heights long, at 50 % ink and `k` 0..1 (fade in with the `disgusted` face). `head` is the kit head anchor, `px` the head height;
 *  the eye line sits at about head y + 0.02 px, so the bridge ticks lie just under it. */
export const paintNoseWrinkle = (p: Painter, seed: number, skin: string, head: Pt, px: number, k: number, dy = 0, strong = false) => {
  if (k <= 0) return;
  // `strong` (fix batch 2, readable at 540 px wide): darker ink, three thicker ticks, plus a short diagonal crease on each side of the bridge
  // (the cheeks pushed up into the nose) and a darker shade under the lower lids
  const ink = strong ? 0.85 : 0.5, col = mixColor(skin, '#3a2018', ink * Math.min(1, k)), y0 = head[1] + (0.07 + dy) * px, hl = (strong ? 0.04 : 0.03) * px;
  const wt = strong ? Math.max(2, 0.009 * px) : Math.max(1.2, 0.006 * px);
  (strong ? [0, 1, 2] : [0, 1]).forEach((j) => {
    const y = y0 + j * 0.028 * px, w = hl * (1 - 0.15 * j);
    inkLine(p, seed + j, [[head[0] - w, y + 0.006 * px], [head[0], y - 0.004 * px], [head[0] + w, y + 0.006 * px]], {closed: false, weight: wt, color: col, curve: 0.5, still: true});
  });
  if (!strong) return;
  [-1, 1].forEach((s, j) => {
    const x0 = head[0] + s * 0.055 * px, yA = y0 + 0.01 * px;
    inkLine(p, seed + 5 + j, [[x0, yA], [x0 + s * 0.03 * px, yA + 0.05 * px]], {closed: false, weight: wt * 0.9, color: col, curve: 0.3, still: true});
    washAt(p, seed + 8 + j, mixColor(skin, '#5a3020', 0.6), 60 * Math.min(1, k), ell(head[0] + s * 0.16 * px, head[1] + 0.06 * px, 0.07 * px, 0.022 * px, 12), 0.3, 0.2);
  });
};
