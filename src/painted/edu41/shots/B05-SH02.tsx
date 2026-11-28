import {insertShot} from '../insert41';
import {easeInOut, lerp, span} from '../shot41';

// B05-SH02 (Boss W5.2 easy batch, 28 Nov 2026; BOARD-R2): INSERT-HEAD return, LF-HEAD state (frost, no branches, no dial, no glow). Picture
// stage 1.20 -> 1.30 about the mouth (740, 900). The warm tongue (#ff9a62) rises local 51-60 (f1503 "ลิ้นอุ่น ๆ") and presses flat on the
// palate; its warm glow spreads into the frost 60-86; the frost edge softens and fades 1.0 -> 0.6 over 66-88 and stays. Forehead plain.
export const shot = insertShot('B05-SH02', (f) => ({
  cam: [lerp(1.2, 1.3, easeInOut(f / 88)), 740, 900], noTongue: true,
  state: {frost: 1 - 0.4 * span(f, 66, 88), soften: easeInOut(span(f, 66, 88)), tongue: easeInOut(span(f, 51, 60)), warmth: easeInOut(span(f, 60, 86))},
}));
