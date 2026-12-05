import {clipPainter} from '../kit/clip-circle';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import {lens} from './cast63';
import {paintBundle, THIGH_PAL} from './set-thigh';

// EDU-EP63-SHORT magnifier bubble (Boss K0, 5 Dec 2026; EDU-EP63-BRIEF-R1 VD63-11, BOARD-R3 B04-SH03, D4). A round lens riding on Pong's near
// (RIGHT) thigh in the side view: radius 113 px (0.15 m world-equivalent at the CAM-GYM-SIDE-PONG distance), cream rim 6 px, a glass glint, and
// inside it SET-THIGH's hero bundle seen through its own macro camera (`bubbleCam`), clipped to the circle (`clipPainter`). The shot passes
// the centre every frame (0.10 m above the thigh midpoint, `thighMid`), so the bubble tracks the leg through the squat. Fray steps are the
// bundle's `fray` amount (0..1, `set-thigh.ts`); Boss H4 added the per-thread `frayN` (`frayNB0403`: one thread per step).

export const BUBBLE = {r: 113, rim: 6, rimColor: '#f4ead2', rimInk: '#8c7a5a'};

/** Point along the hero bundle (m from its centre) the macro lens centres on: the middle of the nine fray threads (s 0.08..0.48, `set-thigh`),
 *  so every thread that frays shows inside the lens (Boss H4; K0 centred s 0 and clipped threads 5..8). */
export const BUBBLE_S0 = 0.28;
/** Inner macro camera: the hero bundle (radius `heroR`) centred at `s0` along it on the bubble centre `c`, filling about 1.6 r. */
export const bubbleCam = (c: Pt, r = BUBBLE.r, heroR = 0.2, s0 = BUBBLE_S0) => {
  const d = 1.0, f = (r * 2 * d) / (heroR * 2 * 1.6), a = (20 * Math.PI) / 180;
  return {...lens(s0 * Math.cos(a), s0 * Math.sin(a), d, 0, 0, f, c[1]), cx: c[0] - 540};
};

/** Thigh midpoint (px) of a profile figure from its hip and ankle anchors (two equal bones, knee toward the facing `dir` +1 screen right). */
export const thighMid = (hip: Pt, ankle: Pt, legLen: number, dir: 1 | -1): Pt => {
  const dx = ankle[0] - hip[0], dy = ankle[1] - hip[1], d = Math.min(Math.hypot(dx, dy), legLen * 0.999), l = legLen / 2;
  const a = d / 2, h = Math.sqrt(Math.max(0, l * l - a * a)), ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
  // the knee lies off the hip->ankle line toward the facing side
  const nx = -uy, ny = ux, sgn = Math.sign(nx) === dir || nx === 0 ? 1 : -1;
  const knee: Pt = [hip[0] + ux * a + sgn * nx * h, hip[1] + uy * a + sgn * ny * h];
  return [(hip[0] + knee[0]) / 2, (hip[1] + knee[1]) / 2];
};

/** The bubble at `c` (px): the macro inside first, then the rim and glint. `fray` 0..1, `heroR` the bundle radius. */
export const paintBubble = (p: Painter, c: Pt, o: {fray?: number; frayN?: number; heroR?: number; tape?: number; S?: number} = {fray: 0.5}) => {
  const S = o.S ?? 67500, r = BUBBLE.r, q = clipPainter(p, c[0], c[1], r - 1), cam = bubbleCam(c, r, o.heroR ?? 0.2);
  // inside: tissue backdrop, a soft neighbour bundle above and below, the hero bundle across the middle
  hardFill(p, S, THIGH_PAL.tissue, ell(c[0], c[1], r, r, 48));
  paintBundle(q, cam, {axisY: 0.5, z: -0.3, r: 0.2, color: THIGH_PAL.bgRope, soft: true, seed: S + 20});
  paintBundle(q, cam, {axisY: -0.5, z: -0.3, r: 0.2, color: THIGH_PAL.bgRope, soft: true, seed: S + 40});
  paintBundle(q, cam, {axisY: 0, z: 0, r: o.heroR ?? 0.2, fray: o.fray, frayN: o.frayN, threadW: 4, tape: o.tape, seed: S + 100});
  // glass: a soft pale glint top-left and the cream rim with an ink edge
  washAt(p, S + 300, '#ffffff', 70, [[c[0] - 0.75 * r, c[1] - 0.25 * r], [c[0] - 0.55 * r, c[1] - 0.62 * r], [c[0] - 0.2 * r, c[1] - 0.8 * r], [c[0] - 0.3 * r, c[1] - 0.66 * r], [c[0] - 0.6 * r, c[1] - 0.4 * r]], 0.2, 0.1);
  const outer = ell(c[0], c[1], r + BUBBLE.rim / 2, r + BUBBLE.rim / 2, 64), inner = ell(c[0], c[1], r - BUBBLE.rim / 2, r - BUBBLE.rim / 2, 64);
  inkLine(p, S + 310, [...outer, outer[0]], {weight: BUBBLE.rim, color: BUBBLE.rimColor, curve: 0});
  inkLine(p, S + 311, [...outer, outer[0]].map(([x, y]): Pt => [c[0] + (x - c[0]) * (1 + 2 / r), c[1] + (y - c[1]) * (1 + 2 / r)]), {weight: 1.6, color: BUBBLE.rimInk, curve: 0});
  inkLine(p, S + 312, [...inner, inner[0]], {weight: 1.2, color: BUBBLE.rimInk, curve: 0});
  return {c, r};
};
/** B04-SH03 fray: B04-SH02's end state (0.5) at the start, one step at each new fray on the lowering (local 30, 38, 46, 53), none after 55. */
export const frayB0403 = (local: number) => 0.5 + 0.125 * [30, 38, 46, 53].filter((f) => local >= f).length;

/** Frames a new thread takes to pop loose (Boss H4). */
export const FRAY_POP = 2;
/** B04-SH03 per-thread fray (Boss H4, 5 Dec 2026): five threads loose at the start (B04-SH02's end state: E ends that shot on `frayN: 5`),
 *  one more pops at each fray on the lowering (local 30, 38, 46, 53, over `FRAY_POP` frames), done by local 55 while the hip still descends: 9 at the end. */
export const FRAYS_B0403 = [30, 38, 46, 53] as const;
export const frayNB0403 = (local: number) => 5 + FRAYS_B0403.reduce((n, f) => n + Math.min(1, Math.max(0, (local - f) / FRAY_POP)), 0);
