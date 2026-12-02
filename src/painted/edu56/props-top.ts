import {hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {circlePts, paintHalo} from './cast56';

// EDU-EP56-LONG props above the floor (B56-07; Boss A2, 30 Nov 2026; EDU-EP56-BRIEF-R2 "Set plans", "Technical handoff" sizes): the phone in
// its magic case with screen states, the foam cup with สู้ ๆ, sparkle, and the SET05 diagram props (Everest and the section itself are in
// set-section.ts). World props take a `YCam`; diagram and insert props are screen px. Colours of the case are a design choice (no source
// colour). The bubble-tied underwater cup stays `paintCup` in bubble.ts; `paintCupWord` adds the legible word on top of it. Owner A2.

const rot = ([x, y]: Pt, a: number): Pt => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const at2 = (o: Pt, pts: Pt[], s = 1, a = 0): Pt[] => pts.map((q) => { const r = rot(q, a); return [o[0] + r[0] * s, o[1] + r[1] * s]; });
const line = (p: Painter, S: number, pts: Pt[], color: string, weight: number, closed = false) => inkLine(p, S, pts, {closed, weight, color, curve: 0, still: true});
/** Rounded rectangle centred on 0,0 (half sizes), as a polygon. */
const roundRect = (hx: number, hy: number, r: number, n = 5): Pt[] => ([[hx - r, hy - r, 0], [-(hx - r), hy - r, 1], [-(hx - r), -(hy - r), 2], [hx - r, -(hy - r), 3]] as const)
  .flatMap(([cx, cy, k]) => Array.from({length: n}, (_, i): Pt => { const a = (k + i / (n - 1)) * Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }));

// ---------------- phone in its magic case ----------------
/** Phone 0.15 x 0.075 m in its case (brief "Scale baseline"); the case adds `margin` all round. */
export const PHONE56 = {long: 0.15, short: 0.075, margin: 0.007, thick: 0.014, case: '#23b3ad', caseDark: '#12706e', star: '#ffe27a', body: '#14181d', lit: '#e8f4ff'} as const;
export type PhoneScreen = 'off' | 'selfie' | 'on' | 'nosignal';
/** A point on the phone face in its own units: u across (-1..1 of the half short side), v up (-1..1 of the half long side). */
type Face = (u: number, v: number) => Pt;
const paintScreen = (p: Painter, S: number, F: Face, screen: PhoneScreen, px: number) => {
  const q = (pts: [number, number][]) => pts.map(([u, v]) => F(u, v));
  const disc = (u: number, v: number, ru: number, rv = ru / 2, n = 18) => q(Array.from({length: n}, (_, i) => [u + ru * Math.cos((i / n) * 2 * Math.PI), v + rv * Math.sin((i / n) * 2 * Math.PI)] as [number, number]));
  const rect = (u0: number, v0: number, u1: number, v1: number) => q([[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
  const w = (k: number) => Math.max(1, px * k);
  const base = {off: '#26303a', selfie: '#8ec3e6', on: PHONE56.lit, nosignal: '#c9d6e2'}[screen];
  hardFill(p, S, base, rect(-1, -1, 1, 1));
  if (screen === 'off') { washAt(p, S + 1, '#8fa6bc', 80, q([[-1, 0.2], [-0.2, 1], [0.35, 1], [-1, -0.35]]), 0.1, 0.1); return; }
  if (screen === 'selfie') { // Jo's unposted selfie: sea, rail, Jo grinning in the red tee, a post button
    hardFill(p, S + 1, '#2f6f9c', rect(-1, -0.7, 1, 0.05));
    hardFill(p, S + 2, '#f4f4f0', rect(-1, -0.2, 1, -0.14));
    hardFill(p, S + 3, '#c8302c', q([[-0.75, -0.72], [-0.55, -0.3], [-0.2, -0.18], [0.2, -0.18], [0.55, -0.3], [0.75, -0.72]]));
    hardFill(p, S + 4, '#e8b48c', disc(0, 0.12, 0.45, 0.25));
    hardFill(p, S + 5, '#2a1c14', q([[-0.5, 0.17], [-0.62, 0.42], [-0.3, 0.36], [-0.2, 0.55], [0.02, 0.38], [0.28, 0.54], [0.32, 0.36], [0.6, 0.38], [0.48, 0.16], [0.2, 0.28], [-0.2, 0.28]]));
    for (const [i, u] of [[0, -0.17], [1, 0.17]] as const) hardFill(p, S + 6 + i, '#1d1410', disc(u, 0.15, 0.06, 0.035, 8));
    hardFill(p, S + 8, '#7a2a24', q([[-0.2, 0.05], [0.2, 0.05], [0.12, -0.03], [0, -0.05], [-0.12, -0.03]]));
    hardFill(p, S + 9, '#14181d', rect(-1, -1, 1, -0.72));
    hardFill(p, S + 10, '#2f7fe8', disc(0, -0.86, 0.5, 0.09));
    return;
  }
  if (screen === 'on') { // a lit lock screen: a clock bar and two cards, no text
    hardFill(p, S + 1, '#9fc2e4', rect(-0.55, 0.52, 0.55, 0.68));
    for (let i = 0; i < 2; i++) hardFill(p, S + 2 + i, '#bcd3ea', rect(-0.75, 0.1 - i * 0.34, 0.75, 0.32 - i * 0.34));
    return;
  }
  // nosignal: four signal bars struck through (the words are the overlay's)
  for (let i = 0; i < 4; i++) hardFill(p, S + 1 + i, '#4a5a6a', rect(-0.6 + i * 0.32, -0.2, -0.38 + i * 0.32, -0.02 + i * 0.13));
  line(p, S + 6, q([[-0.72, 0.45], [0.72, -0.3]]), '#c8302c', w(0.09));
};
/**
 * The phone in its case in world space. `at` = centre; at rest it stands portrait, screen toward +z. `roll` turns it in its own face plane,
 * `pitch` tips the screen up (90 = lying flat, screen up, long side along -z), `yaw` turns it about the vertical (degrees, applied last).
 * Returns the projected face centre, half-length in px and corner points, or null behind the lens. `glow` adds the lit-screen halo.
 */
export const paintPhone = (p: Painter, c: YCam, o: {at: V3; yaw?: number; pitch?: number; roll?: number; screen?: PhoneScreen; scale?: number; glow?: number; tint?: {to: string; u: number}}, S = 59000) => {
  const k = o.scale ?? 1, screen = o.screen ?? 'on', r = (d = 0) => (d * Math.PI) / 180, [a, b, g] = [r(o.roll), r(o.pitch), r(o.yaw)];
  const W = (x: number, y: number, z: number): V3 => {
    const x1 = x * Math.cos(a) - y * Math.sin(a), y1 = x * Math.sin(a) + y * Math.cos(a);
    const y2 = y1 * Math.cos(b) + z * Math.sin(b), z2 = -y1 * Math.sin(b) + z * Math.cos(b);
    return [o.at[0] + x1 * Math.cos(g) + z2 * Math.sin(g), o.at[1] + y2, o.at[2] - x1 * Math.sin(g) + z2 * Math.cos(g)];
  };
  const hs = (PHONE56.short / 2) * k, hl = (PHONE56.long / 2) * k, m = PHONE56.margin * k, t = PHONE56.thick * k;
  const centre = camPoint(c, o.at, 0.02);
  if (!centre) return null;
  const px = camUnit(c, o.at) * hl;
  const proj = (x: number, y: number, z: number): Pt => camPoint(c, W(x, y, z), 0.01) ?? centre;
  const shape = (hx: number, hy: number, rad: number, z: number) => roundRect(hx, hy, rad).map(([x, y]) => proj(x, y, z));
  const tint = (col: string) => (o.tint ? mixColor(col, o.tint.to, o.tint.u) : col);
  if (o.glow) paintHalo(p, S + 40, centre, px * 2.4, '#d8ecff', 70 * o.glow, 9);
  const back = shape(hs + m, hl + m, 0.018 * k, -t), front = shape(hs + m, hl + m, 0.018 * k, 0);
  hardFill(p, S, tint(PHONE56.caseDark), back);
  line(p, S + 1, back, '#0a2a2a', Math.max(1, px * 0.02), true);
  hardFill(p, S + 2, tint(PHONE56.case), front);
  line(p, S + 3, front, '#0a2a2a', Math.max(1, px * 0.025), true);
  hardFill(p, S + 4, PHONE56.body, shape(hs, hl, 0.012 * k, 0.001));
  paintScreen(p, S + 6, (u, v) => proj(u * (hs - m * 0.7), v * (hl - m * 1.1), 0.002), screen, px);
  const star: Pt[] = Array.from({length: 8}, (_, i): Pt => { const an = (i / 8) * 2 * Math.PI, rr = (i % 2 ? 0.004 : 0.012) * k; return [rr * Math.sin(an), rr * Math.cos(an)]; });
  hardFill(p, S + 30, PHONE56.star, star.map(([x, y]) => proj(x + hs + m * 0.2, y + hl + m * 0.2, 0.004)));
  return {centre, px, corners: front};
};

/** Magic sparkle: `n` four-point stars round `at` (picture px), radius `r`; `u` 0..1 turns the ring and twinkles (a pure function of u). */
export const paintSparkle = (p: Painter, at: Pt, r: number, u: number, n = 7, S = 59100) => {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI + u * 2.4 + (i % 2) * 0.4, rr = r * (0.75 + 0.25 * ((i * 3) % 4) / 3);
    const s = r * (0.07 + 0.09 * Math.abs(Math.sin(u * Math.PI * 2 + i * 1.9)));
    const q: Pt = [at[0] + rr * Math.cos(a), at[1] + rr * 0.8 * Math.sin(a)];
    paintHalo(p, S + i * 4, q, s * 1.8, '#fff2b0', 90, 2);
    hardFill(p, S + i * 4 + 3, '#fffbe0', at2(q, Array.from({length: 8}, (_, k): Pt => { const an = (k / 8) * 2 * Math.PI, d = k % 2 ? 0.22 : 1; return [d * Math.cos(an), d * Math.sin(an)]; }), s));
  }
};

// ---------------- foam cup ----------------
/** Cup 0.09 m tall, rim 0.08 m (brief); `scale` 0.5 is the shrunk shot glass. */
export const CUP56 = {h: 0.09, rim: 0.04, foot: 0.028, white: '#f4f1ea', shade: '#cfc9bb', ink: '#5f5a4e', marker: '#1f55b8'} as const;
/** สู้ ๆ outlines from Noto Sans Thai (public/fonts, OFL): x 0..1 across the word, y 0..0.852 down. */
const WORD: [number, number][][] = JSON.parse('[[[0.272,0.648],[0.272,0.366],[0.27,0.336],[0.262,0.312],[0.249,0.295],[0.231,0.283],[0.206,0.276],[0.173,0.274],[0.148,0.275],[0.124,0.278],[0.1,0.284],[0.077,0.292],[0.055,0.302],[0.033,0.313],[0.033,0.249],[0.05,0.241],[0.07,0.234],[0.094,0.227],[0.12,0.222],[0.149,0.219],[0.18,0.217],[0.206,0.218],[0.229,0.222],[0.249,0.227],[0.267,0.235],[0.281,0.246],[0.292,0.261],[0.308,0.27],[0.321,0.283],[0.33,0.299],[0.335,0.318],[0.339,0.339],[0.34,0.362],[0.34,0.648]],[[0.14,0.655],[0.098,0.652],[0.063,0.641],[0.036,0.624],[0.016,0.6],[0.004,0.57],[0.0,0.534],[0.005,0.495],[0.021,0.462],[0.047,0.436],[0.084,0.416],[0.135,0.402],[0.198,0.395],[0.286,0.389],[0.286,0.446],[0.207,0.452],[0.16,0.457],[0.124,0.465],[0.099,0.476],[0.083,0.491],[0.073,0.51],[0.069,0.533],[0.072,0.554],[0.079,0.571],[0.091,0.584],[0.108,0.593],[0.128,0.598],[0.153,0.6],[0.161,0.6],[0.169,0.599],[0.177,0.598],[0.184,0.597],[0.191,0.595],[0.197,0.593],[0.208,0.645],[0.198,0.648],[0.187,0.651],[0.176,0.653],[0.164,0.654],[0.152,0.655]],[[0.29,0.285],[0.251,0.248],[0.264,0.245],[0.277,0.24],[0.289,0.233],[0.299,0.223],[0.305,0.212],[0.307,0.197],[0.374,0.197],[0.373,0.213],[0.369,0.227],[0.363,0.239],[0.354,0.251],[0.344,0.26],[0.332,0.269],[0.319,0.275],[0.305,0.281]],[[0.234,0.852],[0.204,0.85],[0.179,0.843],[0.159,0.832],[0.145,0.817],[0.136,0.799],[0.133,0.776],[0.133,0.763],[0.133,0.756],[0.13,0.75],[0.127,0.747],[0.122,0.746],[0.116,0.746],[0.109,0.748],[0.104,0.702],[0.111,0.7],[0.118,0.699],[0.125,0.698],[0.132,0.697],[0.137,0.697],[0.141,0.697],[0.158,0.698],[0.171,0.702],[0.181,0.709],[0.187,0.719],[0.191,0.73],[0.193,0.744],[0.193,0.77],[0.194,0.779],[0.197,0.788],[0.202,0.795],[0.21,0.8],[0.22,0.804],[0.234,0.805],[0.247,0.804],[0.258,0.8],[0.266,0.795],[0.271,0.788],[0.273,0.779],[0.274,0.77],[0.274,0.699],[0.335,0.699],[0.335,0.774],[0.332,0.797],[0.323,0.817],[0.309,0.832],[0.29,0.843],[0.265,0.85]],[[0.12,0.158],[0.12,0.124],[0.13,0.122],[0.14,0.119],[0.151,0.115],[0.161,0.111],[0.17,0.106],[0.178,0.1],[0.184,0.093],[0.188,0.085],[0.189,0.076],[0.188,0.07],[0.186,0.065],[0.183,0.061],[0.179,0.057],[0.172,0.055],[0.165,0.054],[0.16,0.054],[0.155,0.055],[0.149,0.057],[0.144,0.059],[0.139,0.061],[0.135,0.062],[0.12,0.02],[0.13,0.013],[0.142,0.007],[0.154,0.004],[0.166,0.002],[0.176,0.0],[0.184,0.0],[0.203,0.002],[0.219,0.008],[0.232,0.017],[0.242,0.029],[0.248,0.044],[0.25,0.06],[0.249,0.074],[0.245,0.086],[0.239,0.098],[0.231,0.107],[0.222,0.116],[0.213,0.123],[0.205,0.104],[0.359,0.104],[0.359,0.158]],[[0.933,0.803],[0.933,0.319],[0.932,0.304],[0.929,0.293],[0.924,0.284],[0.917,0.278],[0.908,0.275],[0.897,0.274],[0.887,0.275],[0.878,0.278],[0.871,0.284],[0.866,0.293],[0.863,0.304],[0.862,0.319],[0.862,0.352],[0.804,0.352],[0.804,0.319],[0.803,0.304],[0.8,0.293],[0.795,0.284],[0.788,0.278],[0.779,0.275],[0.769,0.274],[0.757,0.276],[0.747,0.281],[0.74,0.291],[0.734,0.305],[0.731,0.325],[0.73,0.35],[0.731,0.378],[0.735,0.4],[0.742,0.415],[0.751,0.425],[0.762,0.431],[0.776,0.433],[0.781,0.432],[0.786,0.432],[0.791,0.431],[0.797,0.43],[0.802,0.428],[0.807,0.426],[0.82,0.477],[0.812,0.481],[0.804,0.484],[0.795,0.486],[0.786,0.488],[0.776,0.489],[0.766,0.49],[0.734,0.486],[0.708,0.473],[0.689,0.453],[0.675,0.426],[0.667,0.392],[0.664,0.352],[0.667,0.308],[0.675,0.273],[0.69,0.248],[0.71,0.231],[0.733,0.221],[0.76,0.217],[0.777,0.218],[0.792,0.222],[0.806,0.227],[0.818,0.235],[0.827,0.245],[0.834,0.258],[0.837,0.258],[0.844,0.245],[0.854,0.235],[0.865,0.227],[0.879,0.222],[0.895,0.218],[0.911,0.217],[0.927,0.218],[0.942,0.221],[0.956,0.226],[0.969,0.233],[0.979,0.243],[0.988,0.255],[0.995,0.27],[0.999,0.289],[1.0,0.311],[1.0,0.803]]]');
/** The word centred at `c`, `w` px wide, turned by `a` rad (blue marker). */
export const paintThaiSuSu = (p: Painter, c: Pt, w: number, a = 0, col: string = CUP56.marker, S = 59200) => {
  WORD.forEach((ct, i) => {
    const q = at2(c, ct.map(([x, y]): Pt => [x - 0.5, y - 0.426]), w, a);
    hardFill(p, S + i * 2, col, q);
    if (w > 60) line(p, S + i * 2 + 1, q, col, Math.max(1, w * 0.012), true);
  });
};
/** The word over a cup whose rim centre is `top` and foot centre `bot` (picture px; also the return of bubble.ts `paintCup`). */
export const paintCupWord = (p: Painter, {top, bot}: {top: Pt; bot: Pt}, tint = 0, S = 59220) => {
  const h = Math.hypot(bot[0] - top[0], bot[1] - top[1]), a = Math.atan2(bot[1] - top[1], bot[0] - top[0]) - Math.PI / 2;
  const mid: Pt = [top[0] + (bot[0] - top[0]) * 0.48, top[1] + (bot[1] - top[1]) * 0.48];
  hardFill(p, S, mixColor(CUP56.white, '#1b2a40', tint), at2(mid, [[-0.34, -0.23], [0.34, -0.23], [0.31, 0.23], [-0.31, 0.23]], h, a));
  paintThaiSuSu(p, mid, h * 0.62, a, mixColor(CUP56.marker, '#0b1024', tint), S + 2);
};
/** A foam cup in screen px (inserts, hands): rim centre `top`, foot centre `bot`; rim and foot widths follow the 0.09 m cup. */
export const paintCupBody = (p: Painter, top: Pt, bot: Pt, o: {tint?: number; mark?: boolean} = {}, S = 59250) => {
  const h = Math.hypot(bot[0] - top[0], bot[1] - top[1]), a = Math.atan2(bot[1] - top[1], bot[0] - top[0]) - Math.PI / 2, t = o.tint ?? 0;
  const m = (col: string) => mixColor(col, '#1b2a40', t), wt = CUP56.rim / CUP56.h, wb = CUP56.foot / CUP56.h;
  const Q = (pts: Pt[]) => at2(top, pts, h, a);
  const foot = Array.from({length: 9}, (_, i): Pt => [wb * Math.cos((i / 8) * Math.PI), 1 + wb * 0.22 * Math.sin((i / 8) * Math.PI)]);
  const body = Q([[-wt, 0], [wt, 0], ...foot]);
  hardFill(p, S, m(CUP56.white), body);
  washAt(p, S + 1, m(CUP56.shade), 150, Q([[wt * 0.35, 0], [wt, 0], [wb, 1], [wb * 0.35, 1]]), 0.05, 0.1);
  line(p, S + 2, body, CUP56.ink, Math.max(1.2, h * 0.012), true);
  const rim = Q(circlePts(0, 0, wt * 1.04, wt * 0.24, 24));
  hardFill(p, S + 3, m('#fbf9f4'), rim);
  hardFill(p, S + 4, m(CUP56.shade), Q(circlePts(0, 0.006, wt * 0.82, wt * 0.16, 20)));
  line(p, S + 5, rim, CUP56.ink, Math.max(1.2, h * 0.012), true);
  if (o.mark !== false) paintThaiSuSu(p, at2(top, [[0, 0.53]], h, a)[0], h * 0.62, a, mixColor(CUP56.marker, '#0b1024', t), S + 10);
  return {top, bot};
};
/** A world cup centred at `at`, hanging or tied by its string from `from` (SET01 on deck: gravity, not buoyancy). */
export const paintCupAt = (p: Painter, c: YCam, at: V3, o: {from?: V3; scale?: number; tint?: number; mark?: boolean} = {}, S = 59300) => {
  const k = o.scale ?? 1, half = (CUP56.h / 2) * k;
  const top = camPoint(c, [at[0], at[1] + half, at[2]], 0.02), bot = camPoint(c, [at[0], at[1] - half, at[2]], 0.02);
  if (!top || !bot) return null;
  const ey = o.from ? camPoint(c, o.from, 0.02) : null;
  if (ey) line(p, S + 30, [ey, top], '#e8e2d0', Math.max(1.2, camUnit(c, at) * 0.004));
  paintCupBody(p, top, bot, o, S);
  return {top, bot};
};

// ---------------- SET05 diagram props (screen px; positions come from set-section.ts `secPoint`) ----------------
/** A flat phone icon in its case, `h` px tall, centred at `at`, turned `a` rad. */
export const paintPhoneIcon = (p: Painter, at: Pt, h: number, a = 0, screen: PhoneScreen = 'on', S = 59400) => {
  const hl = h / 2, hs = h / 4, Q = (pts: Pt[]) => at2(at, pts, 1, a);
  const outer = Q(roundRect(hs + h * 0.05, hl + h * 0.05, h * 0.12));
  hardFill(p, S, PHONE56.case, outer);
  line(p, S + 1, outer, '#0a2a2a', Math.max(1.5, h * 0.03), true);
  paintScreen(p, S + 2, (u, v) => Q([[u * hs * 0.82, -v * hl * 0.86]])[0], screen, hl);
};
/** One "whole sky" of pressure (F011): a pale air column with a cloud on top; `bottom` is its foot centre, `squash` 0..1 on landing. */
export const paintSkyBlock = (p: Painter, bottom: Pt, w: number, h: number, squash = 0, S = 59500) => {
  const hh = h * (1 - 0.18 * squash), ww = w * (1 + 0.14 * squash), [x, y] = bottom;
  const body: Pt[] = [[x - ww / 2, y - hh], [x + ww / 2, y - hh], [x + ww / 2, y], [x - ww / 2, y]];
  hardFill(p, S, '#d8effa', body);
  washAt(p, S + 1, '#9fcde8', 130, [[x - ww / 2, y - hh * 0.45], [x + ww / 2, y - hh * 0.55], [x + ww / 2, y], [x - ww / 2, y]], 0.1, 0.2);
  line(p, S + 2, body, '#2a5a7a', 3, true);
  const cy = y - hh * 0.68, s = Math.min(ww, hh);
  for (const [i, [dx, dy, r]] of ([[-0.2, 0.02, 0.13], [0, -0.07, 0.17], [0.2, 0.02, 0.12]] as const).entries()) hardFill(p, S + 3 + i, '#ffffff', circlePts(x + dx * s, cy + dy * s, r * s, r * s * 0.8, 18));
  hardFill(p, S + 6, '#ffffff', [[x - 0.3 * s, cy + 0.02 * s], [x + 0.3 * s, cy + 0.02 * s], [x + 0.26 * s, cy + 0.12 * s], [x - 0.26 * s, cy + 0.12 * s]]);
};
/** Lip colour at depth (F007/X02): red drains to black by 5 m. */
export const lipsColour = (depthM: number) => { const u = Math.min(1, Math.max(0, depthM / 5)); return u < 0.55 ? mixColor('#d8312e', '#5a2630', u / 0.55) : mixColor('#5a2630', '#141012', (u - 0.55) / 0.45); };
/** A lips icon `w` px wide. A pale rim keeps it readable once black. */
export const paintLips = (p: Painter, at: Pt, w: number, col: string, S = 59550) => {
  const Q = (pts: Pt[]) => at2(at, pts, w);
  const lips = Q([[-0.5, 0], [-0.3, -0.13], [-0.14, -0.22], [0, -0.14], [0.14, -0.22], [0.3, -0.13], [0.5, 0], [0.32, 0.18], [0.12, 0.27], [-0.12, 0.27], [-0.32, 0.18]]);
  line(p, S, lips, '#f4ffff', w * 0.07, true);
  hardFill(p, S + 1, col, lips);
  line(p, S + 2, Q([[-0.5, 0], [-0.2, 0.03], [0, 0], [0.2, 0.03], [0.5, 0]]), mixColor(col, '#f4ffff', 0.45), Math.max(2, w * 0.025));
};
/** A small camera icon; `flash` 0..1 is the snap. */
export const paintCameraIcon = (p: Painter, at: Pt, w: number, flash = 0, S = 59580) => {
  const Q = (pts: Pt[]) => at2(at, pts, w);
  if (flash > 0) paintHalo(p, S + 20, Q([[0.22, -0.3]])[0], w * 0.9 * flash, '#ffffff', 200, 4);
  const body = Q([[-0.5, -0.24], [-0.2, -0.24], [-0.12, -0.38], [0.14, -0.38], [0.22, -0.24], [0.5, -0.24], [0.5, 0.34], [-0.5, 0.34]]);
  hardFill(p, S, '#e8e4da', body); line(p, S + 1, body, '#1e2228', Math.max(2, w * 0.035), true);
  hardFill(p, S + 2, '#1e2228', circlePts(at[0], at[1] + w * 0.05, w * 0.2)); hardFill(p, S + 3, '#6fa8d8', circlePts(at[0], at[1] + w * 0.05, w * 0.11));
};
/** Sun (`night` false) or moon toggle in the sky strip. */
export const paintSunMoon = (p: Painter, at: Pt, r: number, night: boolean, S = 59600) => {
  paintHalo(p, S, at, r * 2, night ? '#cfd8ff' : '#ffd86a', 90, 3);
  hardFill(p, S + 4, night ? '#eef0f8' : '#ffc93a', circlePts(at[0], at[1], r));
  if (night) hardFill(p, S + 5, '#1d2c52', circlePts(at[0] + r * 0.45, at[1] - r * 0.25, r * 0.85));
  else for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI; line(p, S + 6 + i, at2(at, [[1.3, 0], [1.75, 0]], r, a), '#ffb020', Math.max(2, r * 0.16)); }
};
/** A simple fish silhouette `w` px long, heading `dir` (1 right). */
export const paintFishIcon = (p: Painter, at: Pt, w: number, col = '#f2e8c8', dir: 1 | -1 = 1, S = 59640) => {
  const Q = (pts: Pt[]) => pts.map(([x, y]): Pt => [at[0] + x * w * dir, at[1] + y * w]);
  hardFill(p, S, col, Q([[0.5, 0], [0.28, -0.18], [0, -0.2], [-0.24, -0.07], [-0.5, -0.2], [-0.42, 0], [-0.5, 0.2], [-0.24, 0.07], [0, 0.2], [0.28, 0.18]]));
  hardFill(p, S + 1, '#10202c', circlePts(at[0] + dir * w * 0.28, at[1] - w * 0.04, Math.max(2, w * 0.035), undefined, 8));
};
/** The hydrophone (L112): a cable from `from` down to the instrument at `to` (its sensor head), `h` px tall. */
export const paintHydrophone = (p: Painter, from: Pt, to: Pt, h = 70, S = 59660) => {
  line(p, S, [from, [to[0], to[1] - h]], '#e8eef4', 3);
  const Q = (pts: Pt[]) => at2(to, pts, h);
  hardFill(p, S + 1, '#ffb43a', Q([[-0.16, -1], [0.16, -1], [0.16, -0.38], [-0.16, -0.38]]));
  line(p, S + 2, Q([[-0.16, -1], [0.16, -1], [0.16, -0.38], [-0.16, -0.38]]), '#3a2408', 2.5, true);
  hardFill(p, S + 3, '#c8ced6', Q([[-0.1, -0.38], [0.1, -0.38], [0.1, -0.12], [0.05, 0], [-0.05, 0], [-0.1, -0.12]]));
  line(p, S + 4, Q([[-0.1, -0.38], [0.1, -0.38], [0.1, -0.12], [0.05, 0], [-0.05, 0], [-0.1, -0.12]]), '#2a3038', 2, true);
};
export type SoundIcon = 'whale' | 'ship' | 'quake' | 'typhoon';
/** The four sound icons of L112 on a round badge of radius `r`. */
export const paintSoundIcon = (p: Painter, at: Pt, r: number, kind: SoundIcon, S = 59700) => {
  const Q = (pts: Pt[]) => at2(at, pts, r), w = Math.max(3, r * 0.1);
  hardFill(p, S, '#f4fbff', circlePts(at[0], at[1], r)); line(p, S + 1, circlePts(at[0], at[1], r), '#ffd23a', w, true);
  if (kind === 'whale') {
    hardFill(p, S + 2, '#24507a', Q([[-0.68, 0.02], [-0.55, -0.28], [-0.15, -0.34], [0.2, -0.18], [0.46, -0.04], [0.56, -0.34], [0.72, -0.4], [0.66, -0.14], [0.76, 0], [0.52, 0.1], [0.2, 0.3], [-0.25, 0.34], [-0.58, 0.24]]));
    hardFill(p, S + 3, '#f4fbff', circlePts(at[0] - r * 0.42, at[1] - r * 0.02, r * 0.05, undefined, 8));
  } else if (kind === 'ship') {
    hardFill(p, S + 2, '#7a2a24', Q([[-0.68, 0.02], [0.68, 0.02], [0.48, 0.36], [-0.5, 0.36]]));
    hardFill(p, S + 3, '#3d5a78', Q([[-0.36, 0.02], [-0.36, -0.26], [0.2, -0.26], [0.2, 0.02]]));
    hardFill(p, S + 4, '#2c2c2c', Q([[-0.14, -0.26], [-0.14, -0.55], [0.04, -0.55], [0.04, -0.26]]));
  } else if (kind === 'quake') {
    line(p, S + 2, Q([[-0.75, 0], [-0.45, 0], [-0.32, -0.3], [-0.14, 0.45], [0.04, -0.55], [0.22, 0.34], [0.36, -0.14], [0.46, 0], [0.75, 0]]), '#a8402a', w);
  } else for (let k = 0; k < 2; k++) line(p, S + 2 + k, Q(Array.from({length: 22}, (_, i): Pt => { const t = i / 21, a = t * 4.2 + k * Math.PI, d = 0.08 + t * 0.66; return [d * Math.cos(a), d * Math.sin(a)]; })), '#2d6f8c', w * 1.2);
};
/** Bathyscaphe silhouette with two tiny people in its sphere (L119; no year, no text); `at` = the sphere's foot, `w` = float length. */
export const paintBathyscaphe = (p: Painter, at: Pt, w: number, S = 59760) => {
  const Q = (pts: Pt[]) => at2(at, pts, w);
  const hull = Q([[-0.5, -0.42], [-0.4, -0.52], [0.36, -0.52], [0.5, -0.43], [0.38, -0.3], [-0.38, -0.3]]);
  hardFill(p, S, '#e8e2d0', hull); line(p, S + 1, hull, '#1c242e', Math.max(2, w * 0.012), true);
  hardFill(p, S + 2, '#c8302c', Q([[-0.38, -0.36], [0.4, -0.36], [0.38, -0.3], [-0.38, -0.3]]));
  hardFill(p, S + 3, '#e8e2d0', Q([[-0.06, -0.52], [-0.04, -0.62], [0.06, -0.62], [0.08, -0.52]]));
  hardFill(p, S + 4, '#5a6470', Q([[-0.05, -0.3], [0.05, -0.3], [0.05, -0.2], [-0.05, -0.2]]));
  const c = Q([[0, -0.13]])[0], r = w * 0.13;
  hardFill(p, S + 5, '#8a94a0', circlePts(c[0], c[1], r)); line(p, S + 6, circlePts(c[0], c[1], r), '#1c242e', Math.max(2, w * 0.012), true);
  hardFill(p, S + 7, '#fff0c0', circlePts(c[0], c[1], r * 0.72));
  for (const [i, dx] of [[0, -0.3], [1, 0.3]] as const) {
    hardFill(p, S + 8 + i * 2, '#2a2220', circlePts(c[0] + dx * r, c[1] - r * 0.14, r * 0.17, undefined, 12));
    hardFill(p, S + 9 + i * 2, '#2a2220', [[c[0] + dx * r - r * 0.22, c[1] + r * 0.45], [c[0] + dx * r - r * 0.18, c[1] + r * 0.08], [c[0] + dx * r + r * 0.18, c[1] + r * 0.08], [c[0] + dx * r + r * 0.22, c[1] + r * 0.45]]);
  }
};
