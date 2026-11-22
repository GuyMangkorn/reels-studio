import {capsule, ring} from '../kit/hands';
import {hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {hull} from '../kit/world';

// EDU-EP35-SHORT B01-SH01 present-day phone (Film, W3.1 group 2b, 2026-11-22; brief VD35-11 "present-day flat style", Space O): screen px, the
// modern flat palette (cool grey #d9dde0, white, teal accent #2a8c8c, office dark #2b2f33), thin even outlines, no plaster grain. A generic
// phone (no brand, no logo, no real app UI, no time digits) held in the RIGHT hand from the lower right: the phone's back on the palm, the thumb
// comes up the right edge onto the screen (nail to the viewer), the four fingertips wrap the far (left) edge, index highest (thumb rule: right
// hand, palm toward the viewer, fingers pointing screen left -> thumb on the upper side). Text (header name, bubbles) is a DOM layer laid on the
// boxes this returns (`LookDef.texts`), like the EP18 FPOV phone (painted body, crisp text, one box shared by both).

export const MODERN = {grey: '#d9dde0', greyDark: '#b9bfc4', white: '#ffffff', teal: '#2a8c8c', dark: '#2b2f33', key: '#41464c', keyHi: '#4c5258',
  green: '#2f9e6e', desk: '#c9ced2', deskDark: '#aeb5ba', wall: '#e3e6e8', ink: '#2c2630'} as const;
export const HAND = {skin: '#e2b084', shade: '#c99468', deep: '#b98257', nail: '#f1d6c2', line: '#9c6f52'} as const;
export const PHONE = {body: [150, 120, 930, 1900] as const, screen: [190, 200, 890, 1820] as const, r: 90};

type Box = [number, number, number, number];
/** Rounded rectangle polygon. */
export const rrect = ([x0, y0, x1, y1]: readonly number[], r: number, n = 6): Pt[] => {
  const pts: Pt[] = [];
  const corner = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= n; i++) { const a = a0 + (Math.PI / 2) * (i / n); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  corner(x1 - r, y0 + r, -Math.PI / 2); corner(x1 - r, y1 - r, 0); corner(x0 + r, y1 - r, Math.PI / 2); corner(x0 + r, y0 + r, Math.PI);
  return pts;
};
const ink = (p: Painter, id: number, pts: Pt[], w = 0.6, color: string = MODERN.ink) => inkLine(p, id, [...pts, pts[0]], {color, weight: w, still: true, curve: 0.05});

export type PhoneOut = {header: Box; userBubble: Box; bossBubble: Box};
/** Text boxes (picture px) shared by the painted shapes and the DOM text layer: header name, the user's bubble (right), the boss's (left). */
export const PHONE_BOXES: PhoneOut = {header: [365, 236, 640, 294], userBubble: [560, 520, 850, 600], bossBubble: [230, 640, 470, 720]};

/** The B01-SH01 frame: desk behind, phone, chat UI shapes, keyboard and the holding hand. `stage` 0..3: 0 empty chat, 1 the user's bubble,
 *  2 + typing dots, 3 the boss's bubble ("เป็นอะไร"). */
export const paintPhoneShot = (p: Painter, stage: number): PhoneOut => {
  // office desk, flat and soft (no detail that competes with the phone): wall, desk top, a monitor foot and a mug at the edges
  hardFill(p, 37100, MODERN.wall, [[-10, -10], [1090, -10], [1090, 980], [-10, 980]]);
  hardFill(p, 37101, MODERN.desk, [[-10, 980], [1090, 980], [1090, 1930], [-10, 1930]]);
  hardFill(p, 37102, MODERN.deskDark, [[-10, 980], [1090, 980], [1090, 1010], [-10, 1010]]);
  hardFill(p, 37103, MODERN.greyDark, rrect([-60, 300, 120, 900], 18));
  hardFill(p, 37104, mixColor(MODERN.greyDark, MODERN.dark, 0.3), [[20, 900], [80, 900], [100, 990], [0, 990]]);
  hardFill(p, 37105, MODERN.teal, rrect([960, 760, 1110, 980], 24));
  hardFill(p, 37106, mixColor(MODERN.teal, MODERN.dark, 0.25), rrect([960, 760, 1110, 800], 12));
  // phone body and screen
  hardFill(p, 37110, '#1f2326', rrect(PHONE.body, PHONE.r));
  hardFill(p, 37111, MODERN.white, rrect(PHONE.screen, 56));
  const [sx0, sy0, sx1] = PHONE.screen;
  // header: back chevron, a plain avatar circle (no photo: a generic head-and-shoulders glyph), the name box, a divider
  hardFill(p, 37112, '#f4f6f7', [[sx0 + 30, sy0 + 10], [sx1 - 30, sy0 + 10], [sx1, sy0 + 60], [sx1, 330], [sx0, 330], [sx0, sy0 + 60]]);
  inkLine(p, 37113, [[sx0, 330], [sx1, 330]], {color: MODERN.greyDark, weight: 0.5, still: true});
  inkLine(p, 37114, [[250, 245], [228, 265], [250, 285]], {color: MODERN.teal, weight: 1.1, still: true});
  hardFill(p, 37115, MODERN.grey, ring(310, 265, 36, 36, 24));
  hardFill(p, 37116, MODERN.white, ring(310, 254, 13, 13, 14));
  hardFill(p, 37117, MODERN.white, [[287, 292], [296, 274], [324, 274], [333, 292], [326, 298], [294, 298]]);
  const {header} = PHONE_BOXES;
  // earlier messages, wordless (grey lines in bubbles)
  hardFill(p, 37120, MODERN.grey, rrect([230, 380, 560, 448], 30));
  hardFill(p, 37121, MODERN.white, rrect([262, 406, 520, 422], 8));
  hardFill(p, 37122, mixColor(MODERN.green, MODERN.white, 0.55), rrect([600, 462, 850, 500], 19));
  // the user's bubble (right) and the boss's bubble (left)
  const {userBubble, bossBubble} = PHONE_BOXES;
  if (stage >= 1) {
    hardFill(p, 37130, MODERN.green, rrect(userBubble, 34));
    // two small read ticks under the bubble (no time digits)
    inkLine(p, 37131, [[790, 614], [800, 624], [816, 606]], {color: MODERN.teal, weight: 0.7, still: true});
    inkLine(p, 37132, [[808, 618], [814, 624], [830, 606]], {color: MODERN.teal, weight: 0.7, still: true});
  }
  if (stage === 2) {
    hardFill(p, 37140, MODERN.grey, rrect([230, 640, 360, 712], 36));
    [265, 295, 325].forEach((x, i) => hardFill(p, 37141 + i, '#8b9298', ring(x, 676, 9, 9, 12)));
  }
  if (stage >= 3) hardFill(p, 37145, MODERN.grey, rrect(bossBubble, 36));
  // input bar
  hardFill(p, 37150, MODERN.grey, rrect([sx0 + 20, 770, sx1 - 110, 846], 38));
  hardFill(p, 37151, MODERN.white, rrect([sx0 + 24, 774, sx1 - 114, 842], 34));
  inkLine(p, 37152, [[262, 790], [262, 826]], {color: MODERN.teal, weight: 0.6, still: true});
  hardFill(p, 37153, MODERN.teal, ring(sx1 - 58, 808, 36, 36, 20));
  hardFill(p, 37154, MODERN.white, [[sx1 - 72, 790], [sx1 - 40, 808], [sx1 - 72, 826], [sx1 - 66, 808]]);
  // keyboard (office dark): four rows of keys and the space bar; the caption band sits over its top rows
  hardFill(p, 37160, MODERN.dark, [[sx0, 856], [sx1, 856], [sx1, 1764], [sx1 - 56, 1820], [sx0 + 56, 1820], [sx0, 1764]]);
  const rows = [10, 9, 9, 7];
  rows.forEach((n, r) => {
    const w = 58, gap = 10, total = n * w + (n - 1) * gap, x0 = 540 - total / 2, y = 910 + r * 128;
    for (let k = 0; k < n; k++) hardFill(p, 37170 + r * 12 + k, r === 3 && (k === 0 || k === n - 1) ? MODERN.keyHi : MODERN.key, rrect([x0 + k * (w + gap), y, x0 + k * (w + gap) + w, y + 96], 12));
  });
  hardFill(p, 37230, MODERN.key, rrect([330, 1430, 750, 1526], 14));
  hardFill(p, 37231, MODERN.keyHi, rrect([210, 1430, 310, 1526], 14));
  hardFill(p, 37232, MODERN.teal, rrect([770, 1430, 870, 1526], 14));
  ink(p, 37240, rrect(PHONE.body, PHONE.r), 0.8, '#121416');
  paintHoldingHand(p);
  return {header, userBubble, bossBubble};
};

/** The RIGHT hand holding the phone from the lower right (see the file note): palm heel over the lower right corner, the thumb up the right edge
 *  onto the keyboard (nail to the viewer), the four fingertips over the left edge (index highest, little lowest). */
export const paintHoldingHand = (p: Painter) => {
  // fingertips over the far (left) edge: each tip curls onto the bezel; their nails face the viewer
  const tips: [number, number, number][] = [[1200, 120, 54], [1345, 128, 56], [1490, 122, 52], [1625, 110, 46]];
  tips.forEach(([y, h, w], i) => {
    const pts = capsule([122, y], [184, y + 6], w, w * 0.92);
    hardFill(p, 37300 + i * 3, i === 0 ? HAND.skin : mixColor(HAND.skin, HAND.shade, 0.25 * i), pts);
    inkLine(p, 37301 + i * 3, [...pts, pts[0]], {color: HAND.line, weight: 0.55, still: true, curve: 0.2});
    hardFill(p, 37302 + i * 3, HAND.nail, ring(170, y + 5, w * 0.22, w * 0.28, 12));
    void h;
  });
  // palm heel and wrist: a large mass over the lower right corner going off frame, the forearm beyond it
  const heel: Pt[] = [[1100, 1430], [1010, 1500], [935, 1610], [900, 1740], [905, 1930], [1100, 1930]];
  hardFill(p, 37320, HAND.shade, heel);
  hardFill(p, 37321, HAND.skin, [[1100, 1470], [1030, 1530], [968, 1630], [944, 1750], [952, 1930], [1100, 1930]]);
  // thumb: base at the heel, two segments up and left over the keyboard, the nail near the tip
  const base: Pt = [960, 1640], knuckle: Pt = [840, 1520], tip: Pt = [726, 1452];
  const seg1 = capsule(base, knuckle, 124, 104), seg2 = capsule(knuckle, tip, 104, 92);
  const thumb = hull([...seg1, ...seg2]);
  hardFill(p, 37330, HAND.skin, thumb);
  inkLine(p, 37332, [...thumb, thumb[0]], {color: HAND.line, weight: 0.6, still: true, curve: 0.15});
  // nail: an oval along the thumb near the tip, a lighter free edge
  const ang = Math.atan2(tip[1] - knuckle[1], tip[0] - knuckle[0]);
  hardFill(p, 37334, HAND.nail, ring(748, 1450, 34, 24, 16).map(([x, y]) => { const dx = x - 748, dy = y - 1450; return [748 + dx * Math.cos(ang) - dy * Math.sin(ang), 1450 + dx * Math.sin(ang) + dy * Math.cos(ang)] as Pt; }));
  inkLine(p, 37335, [[848, 1530], [862, 1510]], {color: HAND.line, weight: 0.45, still: true});
};
