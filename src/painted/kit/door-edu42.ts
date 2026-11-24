// Kit copy of src/painted/edu42/door.ts (EDU-EP42-SHORT intake, KIT-P01, W8.4, 24 Nov 2026); the episode keeps its own file unchanged and nothing here imports an episode.
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';
import {wWash} from './world';
import {C, OHM, paintBag, paintTentInside} from './set-edu42';

// EDU-EP42-SHORT A01 DOOR family (Boss, W5.2 batch 3, 2026-11-23): SET-TENT from inside the near (+z) wall looking along -z at the door, a
// D-shaped zip door on the sunlit -z wall centred x +0.10 (0.90 m wide, 0.92 m tall). `zip` 0..1 runs the zip pull from the bottom left up
// and round the arch (a bright slit opens behind it); `open` 0..1 drops the flap outward from the top, so the bright misty morning (sun glow,
// camp washroom small in the far mist) pours in from the top down; open 1 = the flap lying folded on the ground outside the threshold.

const TX = 1.1, TZ = 0.75, TH = 1.15, NE = 4;
export const DOOR = {x: 0.1, w: 0.9, h: 0.92};
/** A point on the -z wall at (x, y): the dome's superellipse ring at that height (`looks.ts` domePt), solved for z. */
export const wallPt = (x: number, y: number): V3 => {
  const s = (2 / Math.PI) * Math.asin(Math.min(1, y / TH)), ring = Math.cos((s * Math.PI) / 2), cx = Math.min(0.999, Math.abs(x / (TX * ring)));
  const ca = cx ** (NE / 2), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
  return [x, y, -TZ * ring * sa ** (2 / NE)];
};
/** The door outline, bottom left -> up the arch -> bottom right, as world points (`n` steps). */
export const doorArch = (n = 24): V3[] => Array.from({length: n + 1}, (_, i) => {
  const a = Math.PI * (1 - i / n), x = DOOR.x + (DOOR.w / 2) * Math.cos(a), y = 0.02 + (DOOR.h - 0.02) * Math.sin(a) ** 0.55; // D-shape: flat sill, round arch
  return wallPt(x, y);
});
const proj = (c: YCam, v: V3[]) => v.map((q) => camPoint(c, q)).filter(Boolean) as Pt[];

export type DoorState = {zip?: number; open?: number; f?: number; seed?: number;
  /** Fah's bag: 'empty' (she is out, B03-SH03) or 'flat' (B06-SH01) */ fahBag?: 'empty' | 'flat'};
/** The DOOR set: the tent inside, the bags (Ohm's red bag along +z near the lens, Fah's teal one), the door. Returns the door outline (px). */
export const paintDoorSet = (p: Painter, c: YCam, o: DoorState = {}) => {
  const seed = o.seed ?? 48000, zip = o.zip ?? 0, open = o.open ?? 0, f = o.f ?? 0;
  paintTentInside(p, c);
  const arch = doorArch(), A = proj(c, arch);
  if (A.length < 3) return A;
  const ys = A.map((q) => q[1]), top = Math.min(...ys), bot = Math.max(...ys), xs = A.map((q) => q[0]), left = Math.min(...xs), right = Math.max(...xs);
  const u = camUnit(c, wallPt(DOOR.x, 0.4));
  // closed panel: the door fabric a shade lighter (thinner fabric, more sun), its zip line round the arch
  hardFill(p, seed, mixColor(C.glow, '#ffe3a6', 0.3), A);
  washAt(p, seed + 1, '#fff0c8', 70, A.map(([x, y]): Pt => [x + (x - (left + right) / 2) * -0.15, y + 0.04 * u]), 0.5, 0.3);
  // the outside, revealed from the top down as the flap drops (and through the zip slit)
  const cut = top + (bot - top) * open, sky = A.map(([x, y]): Pt => [x, Math.min(y, cut)]);
  if (open > 0.01) {
    hardFill(p, seed + 2, '#f8eed6', sky);
    washAt(p, seed + 3, '#fff8e6', 160, ell((left + right) / 2 + 0.1 * u, top + (bot - top) * 0.35, 0.3 * u, 0.25 * u, 18).map(([x, y]): Pt => [x, Math.min(y, cut)]), 0.5, 0.3);
    // far mist bands, the hills faint, a small camp washroom (a low pale block with a dark door) in the far mist
    washAt(p, seed + 4, '#b8c7cf', 90 * open, [[left, top + (bot - top) * 0.55], [right, top + (bot - top) * 0.5], [right, Math.min(cut, bot)], [left, Math.min(cut, bot)]].map(([x, y]) => [x, Math.min(y, cut)] as Pt), 0.5, 0.3);
    const wx = (left + right) / 2 - 0.18 * u, wy = top + (bot - top) * 0.62;
    if (wy < cut) { hardFill(p, seed + 5, '#d9dccf', [[wx, wy], [wx + 0.12 * u, wy], [wx + 0.12 * u, wy + 0.05 * u], [wx, wy + 0.05 * u]]); hardFill(p, seed + 6, '#8e9a8e', [[wx - 0.01 * u, wy], [wx + 0.06 * u, wy - 0.03 * u], [wx + 0.13 * u, wy]]); hardFill(p, seed + 7, '#5d6a64', [[wx + 0.05 * u, wy + 0.02 * u], [wx + 0.07 * u, wy + 0.02 * u], [wx + 0.07 * u, wy + 0.05 * u], [wx + 0.05 * u, wy + 0.05 * u]]); }
    // drifting mist puffs on the ambient clock
    for (let k = 0; k < 4; k++) { const mx = left + ((k * 0.29 + f * 0.004) % 1) * (right - left), my = top + (bot - top) * (0.4 + 0.12 * k); if (my < cut) washAt(p, seed + 10 + k, '#ffffff', 70, ell(mx, my, 0.12 * u, 0.04 * u, 14), 0.5, 0.3); }
    // the flap: dropping outward from the top, its fold edge at `cut`; fully open it lies folded beyond the threshold (a band at the bottom)
    const fh = Math.max(0.03 * u, (bot - cut) * 0.9);
    if (open < 1) hardFill(p, seed + 20, mixColor(C.glow, C.fold, 0.35), A.map(([x, y]): Pt => [x, Math.max(y, cut)]).filter(([, y]) => y >= cut - 0.5).concat([[right, cut], [left, cut]]));
    inkLine(p, seed + 21, [[left + 4, Math.min(bot, cut + 2)], [right - 4, Math.min(bot, cut + 2)]], {closed: false, weight: 1.6, color: C.seam, still: true});
    if (open >= 1) hardFill(p, seed + 22, mixColor(C.fold, '#6a4a2a', 0.2), [[left + 0.04 * u, bot - fh * 0.0 - 0.05 * u], [right - 0.04 * u, bot - 0.05 * u], [right - 0.02 * u, bot], [left + 0.02 * u, bot]]);
    // gold light pouring in across the groundsheet toward the lens
    wWash(p, c, seed + 30, '#ffe7a8', 120 * open, [[DOOR.x - 0.4, 0.004, -0.72], [DOOR.x + 0.4, 0.004, -0.72], [DOOR.x + 0.7, 0.004, 0.2], [DOOR.x - 0.6, 0.004, 0.2]], 0.5, 0.3);
  }
  // the zip slit: bright along the opened run of the arch, the pull at its end
  if (zip > 0 && open < 1) {
    const n = Math.max(2, Math.round(zip * (A.length - 1)) + 1), run = A.slice(0, n);
    inkLine(p, seed + 40, run, {closed: false, weight: Math.max(2, 0.012 * u), color: '#fff6dc', still: true});
  }
  inkLine(p, seed + 41, A, {closed: false, weight: 1.2, color: C.seam, curve: 0.2, still: true});
  const pull = A[Math.min(A.length - 1, Math.round(zip * (A.length - 1)))];
  if (open < 1) hardFill(p, seed + 42, '#3d3a36', [[pull[0] - 0.008 * u, pull[1]], [pull[0] + 0.008 * u, pull[1]], [pull[0] + 0.006 * u, pull[1] + 0.035 * u], [pull[0] - 0.006 * u, pull[1] + 0.035 * u]]);
  return A;
};

/** The bags in the DOOR view: Fah's (empty, lying open) behind, Ohm's red bag near the lens. Paint after the figures that are behind them. */
export const paintDoorBags = (p: Painter, c: YCam, seed: number, ohm = true) => {
  paintBag(p, c, seed, -1.0, 0.95, -0.31, 0.6, 0.07, C.fahBag, C.fahBagShade, 0, 0.75);
  // Ohm's bag kept low in the DOOR views (0.26 m, no knee hump) so the near red edge does not fill the lower half (batch 3 review)
  if (ohm) paintBag(p, c, seed + 40, -0.68, 0.98, 0.34, 0.6, 0.26, C.ohmBag, C.ohmBagShade, 0, Math.PI - 0.75);
};

/** Ohm's RIGHT hand reaching after her from the frame's left edge (he lies at the head end, off frame left, on his left side: his free right
 *  arm reaches toward the door). Mitten hand (DOOR is a mid shot); back of the hand to the lens, fingers toward the door (up-right), so the
 *  thumb lobe is on the hand's upper-left edge (hand-drawing skill thumb rule: right hand, back shown, fingers up-right). `k` 0..1 reach. */
export const paintReachHand = (p: Painter, c: YCam, seed: number, k: number) => {
  if (k <= 0) return;
  const sh = camPoint(c, [-0.6, 0.34, 0.42]), hand = camPoint(c, [-0.6 + 0.5 * k, 0.36 + 0.04 * k, 0.42 - 0.3 * k]), u = camUnit(c, [-0.35, 0.35, 0.27]);
  if (!sh || !hand) return;
  const s0: Pt = [Math.min(sh[0], -20), sh[1] + 0.02 * u], dx = hand[0] - s0[0], dy = hand[1] - s0[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n, w = 0.045 * u;
  const sleeve = OHM.outfit.shirt ?? '#7a7f86';
  hardFill(p, seed, sleeve, [[s0[0] + nx * w * 1.2, s0[1] + ny * w * 1.2], [hand[0] - (dx / n) * 0.05 * u + nx * w * 0.8, hand[1] - (dy / n) * 0.05 * u + ny * w * 0.8], [hand[0] - (dx / n) * 0.05 * u - nx * w * 0.8, hand[1] - (dy / n) * 0.05 * u - ny * w * 0.8], [s0[0] - nx * w * 1.2, s0[1] - ny * w * 1.2]]);
  inkLine(p, seed + 1, [[s0[0] + nx * w * 1.2, s0[1] + ny * w * 1.2], [hand[0] - (dx / n) * 0.05 * u + nx * w * 0.8, hand[1] - (dy / n) * 0.05 * u + ny * w * 0.8]], {closed: false, weight: 0.8, color: '#3a2a1a', still: true});
  // mitten: palm oval along the reach, fingers rounded at the tip; thumb lobe on the upper-left edge (the -n side when the reach points right)
  const hc: Pt = [hand[0] + (dx / n) * 0.03 * u, hand[1] + (dy / n) * 0.03 * u], L = 0.14 * u, W = 0.08 * u, ang = Math.atan2(dy, dx);
  const mit = Array.from({length: 18}, (_, i): Pt => { const a = (i / 18) * 2 * Math.PI, x = (L / 2) * Math.cos(a) * (Math.cos(a) > 0 ? 1 : 0.8), y = (W / 2) * Math.sin(a); return [hc[0] + x * Math.cos(ang) - y * Math.sin(ang), hc[1] + x * Math.sin(ang) + y * Math.cos(ang)]; });
  const skin = OHM.head.skin, th: Pt = [hc[0] - (dx / n) * 0.01 * u - nx * W * 0.55, hc[1] - (dy / n) * 0.01 * u - ny * W * 0.55];
  hardFill(p, seed + 2, skin, ell(th[0], th[1], 0.032 * u, 0.02 * u, 10));
  hardFill(p, seed + 3, skin, mit);
  inkLine(p, seed + 4, mit, {weight: 0.9, color: '#5a3324', curve: 0.3, still: true});
  inkLine(p, seed + 5, ell(th[0], th[1], 0.032 * u, 0.02 * u, 10).filter(([x, y]) => (x - hc[0]) * -nx + (y - hc[1]) * -ny > 0), {closed: false, weight: 0.9, color: '#5a3324', still: true});
};

/** Groundsheet light under the door (always on when the door is open) and the mist breathing in, for the DOOR shots after the escape. */
export const paintDoorLight = (p: Painter, c: YCam, seed: number, k: number) => {
  wWash(p, c, seed + 1, '#fff1c8', 90 * k, [[DOOR.x - 0.3, 0.006, -0.72], [DOOR.x + 0.3, 0.006, -0.72], [DOOR.x + 0.45, 0.006, -0.1], [DOOR.x - 0.4, 0.006, -0.1]], 0.5, 0.3);
};
