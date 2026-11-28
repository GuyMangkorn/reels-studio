// Geometry of the EDU-EP48 caption box (channels/edu/edit.md EC02): pure, so tests/edu48-caption.test.ts runs it without a canvas.

/** Canvas `measureText` of one line with `textAlign = 'center'`. */
export type InkLine = {advance: number; left: number; right: number; ascent: number; descent: number; fontAscent: number; fontDescent: number};
export type CardRect = {left: number; top: number; width: number; height: number; sx: number};

/**
 * The box round a centred caption block whose bottom edge is `bottom`: lines are `lineHeight * fontSize` tall, each baseline placed as CSS
 * places it (half-leading round the font's ascent and descent). A block wider than `glyphWidth` shrinks as a whole about its bottom centre
 * (`sx`), and the box shrinks with it. The box is the widest line's ink by the card's ink (first line's top to last line's bottom) plus `pad`.
 */
export const cardRect = (lines: InkLine[], o: {fontSize: number; lineHeight: number; bottom: number; centerX: number; glyphWidth: number; pad: number}): CardRect => {
  const lh = o.lineHeight * o.fontSize, n = lines.length;
  const baseline = (i: number) => o.bottom - (n - i) * lh + (lh - lines[i].fontAscent - lines[i].fontDescent) / 2 + lines[i].fontAscent;
  const sx = Math.min(1, o.glyphWidth / Math.max(...lines.map((l) => l.advance)));
  const inkLeft = Math.max(...lines.map((l) => l.left)), inkRight = Math.max(...lines.map((l) => l.right));
  const top = Math.min(...lines.map((l, i) => baseline(i) - l.ascent)), bottom = Math.max(...lines.map((l, i) => baseline(i) + l.descent));
  const y = (v: number) => o.bottom - (o.bottom - v) * sx;
  const left = o.centerX - inkLeft * sx - o.pad, right = o.centerX + inkRight * sx + o.pad;
  return {left, top: y(top) - o.pad, width: right - left, height: y(bottom) - y(top) + 2 * o.pad, sx};
};
