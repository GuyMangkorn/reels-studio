import {type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {pitchV} from '../kit/head';
import {type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';
import {camPoly, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';

// EDU-EP63-SHORT cast and world-metre helpers (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 "Cast"). One home: sets, looks and (later)
// shots import from here; Boss hardens at W5.2 and files reusable outfits into WARDROBE at intake (KIT-P01) only after approval.
// PONG (`man-spiky`, 1.72 m) in three looks: `new: home-sleep` (faded navy tee to mid-thigh drawn as the kit skirt field, bare legs and feet,
//   plaid boxers bunched round the ankles = `paintAnkleBoxers`), `new: gym-newbie` (neon-lime sleeveless tank = short sleeves in skin, black
//   knee shorts, white socks and sneakers, red terry headband = `paintHeadband`), kit `office`.
// JAE MUAY (`woman-elder`, 1.52 m, kit white perm and glasses) in `new: aerobics-aunty` (teal track jacket over a black tee, black leggings,
//   white sneakers, pink headband, jade bangle = `paintBangle`; the magenta side stripes are an open Boss item).
// The geometry helpers (lens, quads, filler) are copied from edu62/cast62.ts (kit-intake candidate on this second use: one home in the kit).

const spiky = PEOPLE['man-spiky'], elder = PEOPLE['woman-elder'];
export const SKIN_PONG = spiky.head.skin;
export const SKIN_JAE = elder.head.skin;
export const PAL63 = {sleepNavy: '#3d4a6b', boxerRed: '#b8423a', boxerNavy: '#24304a', boxerCream: '#efe4cf', lime: '#b9e62f', limeDark: '#93bb1c',
  shortsBlack: '#202226', sneaker: '#f6f6f2', headRed: '#d8352b', teal: '#1f9a95', magenta: '#d23f8a', teeBlack: '#26262b', leggings: '#1d1d22',
  headPink: '#f07aa8', jade: '#4fae7e', phone: '#2a2e35'};

export const PONG_SLEEP: CastDef = {...spiky, outfit: {...spiky.outfit, shirt: PAL63.sleepNavy, sleeve: PAL63.sleepNavy, longSleeves: false, jacket: undefined,
  skirt: PAL63.sleepNavy, skirtHem: 0.56, pants: SKIN_PONG, shoes: SKIN_PONG}};
export const PONG_GYM: CastDef = {...spiky, outfit: {...spiky.outfit, shirt: PAL63.lime, sleeve: SKIN_PONG, longSleeves: false, jacket: undefined,
  pants: PAL63.shortsBlack, shorts: {sock: PAL63.sneaker}, shoes: PAL63.sneaker}};
export const PONG_OFFICE: CastDef = dress(spiky, 'office');
/** LF63-04: the track jacket is zipped (shirt + sleeves teal, no open `jacket` panel): the open jacket hung behind her squat as a cape in profile. */
export const JAE: CastDef = {...elder, outfit: {...elder.outfit, shirt: PAL63.teal, sleeve: PAL63.teal, longSleeves: true, jacket: undefined,
  skirt: undefined, pants: PAL63.leggings, shoes: PAL63.sneaker}};

// ---- world-metre quads and camera (copied from edu62/cast62.ts) ----
export const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
export const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];
export const xq = (X: number, z0: number, z1: number, y0: number, y1: number): V3[] => [[X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0]];
const deg = (d: number) => (d * Math.PI) / 180;
export const lens = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number): YCam => ({x, y, z, yaw: deg(yaw), pitch: deg(pitch), f, hy, near: 0.05});
/** World-polygon helpers bound to one camera and seed base: `f` crisp flat (architecture), `w` soft wash, `ink` a line. */
export const filler = (p: Painter, c: YCam, S: number) => ({
  f: (s: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, S + s, col, q); return q; },
  w: (s: number, col: string, op: number, pts: V3[], bleed = 0.2, tex = 0.2) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, S + s, col, op, q, bleed, tex); return q; },
  ink: (s: number, pts: V3[], o: {color?: string; weight?: number; closed?: boolean} = {}) => { const q = camPoly(c, pts); if (q.length >= 2) inkLine(p, S + s, q, {curve: 0, closed: false, ...o}); },
});
export const mix = (a: string, b: string, t: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`; };
/** World ellipse (n points) in the plane spanned by unit axes `a` and `b` around `c`. */
export const ring = (c: V3, a: V3, b: V3, ra: number, rb: number, n = 24): V3[] =>
  Array.from({length: n}, (_, i) => { const t = (i / n) * Math.PI * 2, ca = Math.cos(t) * ra, sb = Math.sin(t) * rb; return [c[0] + a[0] * ca + b[0] * sb, c[1] + a[1] * ca + b[1] * sb, c[2] + a[2] * ca + b[2] * sb] as V3; });

// ---- costume details painted from the figure anchors (`held` of paintFigureAt) ----
/**
 * K0 (Boss W5.2, 5 Dec 2026): the headband as a hat kind. `HEADBAND` holds its parts in the kit's head units (`gear.ts` frame: x across,
 * y down, forehead top -1.05, chin 1.22; profile face toward +x), the shape LF63-10 approved (a thin strip curving down at the ends, 0.146
 * head units tall), so it can be filed as `HatKind` `'headband'` at kit intake (KIT-P01) without changing the picture. Until then
 * `paintHeadband` places the parts from the figure anchors (head centre, chin) the way `cast.ts` places a hat (`hc + uv * Kpx`), mirrored for
 * a left-facing profile. The kit's hat path is not used because `src/painted/kit` is frozen after the look lock.
 */
const HB_H = 0.146;
const hbStrip = (top: Pt[]): Pt[] => [...top, ...top.slice().reverse().map(([u, v]) => [u, v + HB_H] as Pt)];
export const HEADBAND = {
  front: hbStrip([-0.9, -0.45, 0, 0.45, 0.9].map((k) => [1.22 * k, -0.61 + 0.122 * k * k] as Pt)),
  side: hbStrip([-0.8, -0.3, 0.2, 0.62].map((k) => [1.22 * k, -0.61 + 0.122 * (k + 0.1) * (k + 0.1) - 0.049] as Pt)),
};
/** Head centre and px per head unit from the anchors (`cast.ts`: chin = hc + 1.22 Kpx). */
export const headFrame = (a: FigAnchors) => ({hc: a.head, K: Math.max(6.5, (a.chin - a.head[1]) / 1.22)});
/** Terry headband across the forehead, from the anchors: `view` front or a profile ('left' faces screen left); `pitch` = the figure's `headPitch` (front only). */
export const paintHeadband = (p: Painter, a: FigAnchors, u: number, color: string, view: 'front' | 'left' | 'right', seed: number, pitch = 0) => {
  const {hc, K} = headFrame(a), d = view === 'left' ? -1 : 1, parts = view === 'front' ? HEADBAND.front : HEADBAND.side;
  // R3 fix (user: the brows vanished under the band on the chin-up): a front head with `headPitch` slides its features up the head sphere (kit `pitchV`),
  // so the band goes through the same map and rides with the brows (pitch 0 = as built).
  const pts = parts.map(([x, y]): Pt => [hc[0] + d * x * K, hc[1] + (view === 'front' && pitch ? pitchV(pitch, x, y) : y) * K]);
  hardFill(p, seed, color, pts);
  inkLine(p, seed + 1, pts, {closed: true, weight: Math.max(1.2, 0.005 * u), color: '#3a2420', curve: 0.3});
};
/**
 * K0: Jae Muay's magenta track-top stripes (LF63-04 open item): one stripe down the outer edge of each visible sleeve, shoulder -> elbow ->
 * wrist, stopping short of the cuff. Front and back views stripe both sleeves; a profile stripes the near sleeve only (the far arm is under
 * the torso). Painted in `held` (after the figure), so it rides the solved arm on every frame.
 */
export const paintTrackStripes = (p: Painter, a: FigAnchors, u: number, view: 'front' | 'back' | 'left' | 'right', seed: number, color = PAL63.magenta) => {
  const arms: ('r' | 'l')[] = view === 'front' || view === 'back' ? ['r', 'l'] : [view === 'right' ? 'r' : 'l'];
  const w = Math.max(2, 0.018 * u), cx = (a.rShoulder[0] + a.lShoulder[0]) / 2;
  for (const s of arms) {
    const sh = s === 'r' ? a.rShoulder : a.lShoulder, up = s === 'r' ? a.rUpper : a.lUpper, hd = s === 'r' ? a.rHand : a.lHand;
    // `rUpper` is the middle of the upper arm (cast.ts anchors), so the elbow is 2 * upper - shoulder
    const el: Pt = [2 * up[0] - sh[0], 2 * up[1] - sh[1]];
    // outward normal of each segment, toward the screen side away from the body centre (profile: away from the back)
    const out = (q0: Pt, q1: Pt): Pt => { const dx = q1[0] - q0[0], dy = q1[1] - q0[1], l = Math.hypot(dx, dy) || 1; let nx = -dy / l, ny = dx / l;
      const side = view === 'front' || view === 'back' ? Math.sign(sh[0] - cx) || 1 : view === 'right' ? -1 : 1; if (Math.sign(nx) !== side) { nx = -nx; ny = -ny; } return [nx, ny]; };
    const n1 = out(sh, el), n2 = out(el, hd), k = 0.028 * u;
    const cuff: Pt = [hd[0] + (el[0] - hd[0]) * 0.32, hd[1] + (el[1] - hd[1]) * 0.32];
    const line: Pt[] = [[sh[0] + n1[0] * k * 0.6, sh[1] + n1[1] * k * 0.6], [el[0] + (n1[0] + n2[0]) * k * 0.5, el[1] + (n1[1] + n2[1]) * k * 0.5], [cuff[0] + n2[0] * k, cuff[1] + n2[1] * k]];
    inkLine(p, seed + (s === 'r' ? 0 : 3), line, {weight: w, color, curve: 0.35});
  }
};
/**
 * K0: figure-scale bare feet for Pong's home-sleep look (LF63 open item 4: skin-coloured shoes stood in). The kit shoe is already skin
 * (`PONG_SLEEP.shoes`); this adds the toes over it. Front: four toe bumps along the front edge of each foot, feet at `feet ± spread·u`
 * (the kit front shoe sits 0.017 m outside the ankle). Profile: three toe creases at the tip of the foot toward the facing side.
 */
export const paintBareToes = (p: Painter, a: FigAnchors, u: number, view: 'front' | 'left' | 'right', seed: number, spread = 0.12) => {
  const ink = '#7a4a36', w = Math.max(1.1, 0.0045 * u), [fx, fy] = a.feet;
  if (view === 'front') {
    for (const s of [-1, 1]) {
      const cx = fx + s * spread * u, y = fy - 0.004 * u;
      for (let k = 0; k < 4; k++) {
        const x = cx + s * (-0.045 + 0.026 * k) * u, r = (k === 0 ? 0.016 : 0.012 - 0.0012 * k) * u;
        washAt(p, seed + s * 10 + k, SKIN_PONG, 255, ell(x, y + 0.004 * u, r, r * 0.8, 10), 0.05, 0.05);
        inkLine(p, seed + 20 + s * 10 + k, [[x - r, y + 0.002 * u], [x, y + 0.006 * u + r * 0.4], [x + r, y + 0.002 * u]], {weight: w, color: ink, curve: 0.5});
      }
    }
    return;
  }
  const d = view === 'left' ? -1 : 1, tip = fx + d * 0.135 * u, y = fy - 0.012 * u;
  for (let k = 0; k < 3; k++) { const x = tip - d * (0.012 + 0.016 * k) * u; inkLine(p, seed + k, [[x, y - 0.014 * u], [x - d * 0.004 * u, y + 0.006 * u]], {weight: w, color: ink, curve: 0.3}); }
};
/** A faded round print on the chest of Pong's sleep tee (front view), so the long tee reads as a tee, not a dress. */
export const paintTeePrint = (p: Painter, a: FigAnchors, u: number, seed: number) => {
  const cx = (a.rShoulder[0] + a.lShoulder[0]) / 2, cy = a.rShoulder[1] + 0.17 * u, pts = ell(cx, cy, 0.075 * u, 0.06 * u, 18);
  washAt(p, seed, '#8d97ad', 70, pts, 0.15, 0.1);
  inkLine(p, seed + 1, [[cx - 0.04 * u, cy + 0.01 * u], [cx, cy - 0.025 * u], [cx + 0.04 * u, cy + 0.01 * u]], {weight: Math.max(1.2, 0.008 * u), color: '#b9c0cf', curve: 0.4});
};
/** Plaid boxers bunched round both ankles (home-sleep, front view): a band across the two shins just above the feet. */
export const paintAnkleBoxers = (p: Painter, a: FigAnchors, u: number, seed: number) => {
  const [fx, fy] = a.feet, x0 = fx - 0.24 * u, x1 = fx + 0.24 * u, y0 = fy - 0.17 * u, y1 = fy - 0.06 * u;
  const band: Pt[] = [[x0, y0 + 0.01 * u], [fx, y0 - 0.012 * u], [x1, y0 + 0.01 * u], [x1 + 0.012 * u, y1], [fx, y1 + 0.015 * u], [x0 - 0.012 * u, y1]];
  hardFill(p, seed, PAL63.boxerRed, band);
  for (let i = 1; i < 6; i++) { const x = x0 + ((x1 - x0) * i) / 6; hardFill(p, seed + 2 + i, PAL63.boxerNavy, [[x - 0.012 * u, y0], [x + 0.012 * u, y0], [x + 0.012 * u, y1], [x - 0.012 * u, y1]]); }
  inkLine(p, seed + 10, [[x0, (y0 + y1) / 2], [x1, (y0 + y1) / 2]], {weight: Math.max(1, 0.008 * u), color: PAL63.boxerCream, curve: 0});
  // folds: two soft creases
  inkLine(p, seed + 11, [[x0 + 0.06 * u, y0 + 0.02 * u], [x0 + 0.1 * u, y1 - 0.02 * u]], {weight: Math.max(1, 0.006 * u), color: '#6e2620', curve: 0.3});
  inkLine(p, seed + 12, [[x1 - 0.07 * u, y0 + 0.02 * u], [x1 - 0.11 * u, y1 - 0.02 * u]], {weight: Math.max(1, 0.006 * u), color: '#6e2620', curve: 0.3});
  inkLine(p, seed + 13, band, {closed: true, weight: Math.max(1.2, 0.007 * u), color: '#3a2420', curve: 0.25});
};
/** Jade bangle at a wrist (`hand` = the hand anchor, `toward` = the elbow side direction px, unit). */
export const paintBangle = (p: Painter, hand: Pt, toward: Pt, u: number, seed: number) => {
  const l = Math.hypot(toward[0], toward[1]) || 1, c: Pt = [hand[0] + (toward[0] / l) * 0.05 * u, hand[1] + (toward[1] / l) * 0.05 * u];
  const pts = ell(c[0], c[1], 0.028 * u, 0.012 * u, 14, Math.atan2(toward[1], toward[0]) + Math.PI / 2);
  hardFill(p, seed, PAL63.jade, pts);
  inkLine(p, seed + 1, pts, {closed: true, weight: Math.max(1, 0.005 * u), color: '#1f4a34', curve: 0.4});
};
