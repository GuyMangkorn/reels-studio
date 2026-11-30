import {type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {toneFromSkin} from '../kit/hand-place';
import {type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {KNOCK_KNEES} from './pee-dance';
import {paintLanyard} from '../kit/lanyard';
import {dress} from '../kit/wardrobe';
import {camPoly, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';

// EDU-EP55-SHORT cast and shared geometry helpers (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "Cast"). One home: sets, looks
// and shots import from here; Boss hardens at W5.2.
// BANK: `man-spiky + office-shirt` (kit: off-white long sleeves, red tie, charcoal trousers) + `new: lanyard` (the EDU-EP54 lanyard shape,
// strap and card only: Bank wears no watch). Pee dance on the four-head rig: the kit `FigPose.knock` legs (`PEE_LEGS`; presets and the
// bounce and waddle cycles in `pee-dance.ts`; Boss K0, 30 Nov 2026).
// OPERATOR: `man-crop + new: navy jumpsuit, yellow hard hat` (the kit `rider` outfit recoloured: helmet shape, no pack or badge).

export const BANK: CastDef = dress(PEOPLE['man-spiky'], 'office-shirt');
/** LF-PORCH r2 (viewer check look r1: the eyes read closed): the kit brow drop (0.07 head) sat on the almond eye under a low lens, so the
 *  shock frame lifts the brows clear of the eye. Look stand-in; Boss decides at W5.2 whether the kit `wide` eye needs it. */
export const BANK_WIDE: CastDef = {...BANK, head: {...BANK.head, look: {...BANK.head.look!, browDrop: -0.03}}};
export const BANK_TONE = toneFromSkin(PEOPLE['man-spiky'].head.skin, '#f2f0ea');

const rider = dress(PEOPLE['man-crop'], 'rider');
export const OPERATOR: CastDef = {...rider, outfit: {...rider.outfit, shirt: '#2c3b5e', sleeve: '#2c3b5e', pants: '#2c3b5e', shoes: '#2a2523',
  gear: {hat: {kind: 'helmet', color: '#f2c230', band: '#d9a514'}}}};

/** The pee-dance legs for every Bank look and shot: the kit knock-kneed stance (`FigPose.knock`, `new: knock-knees bounce` rest; Boss K0,
 *  30 Nov 2026, replacing the Film W3.1 stand-ins `sit`/`kneesIn` and the episode `paintPeeLegs`). Cycles: `pee-dance.ts`. */
export const PEE_LEGS: Partial<FigPose> = {knock: KNOCK_KNEES};

/** The supermarket bag in Bank's LEFT hand (brief: `new: supermarket bag`, a bunch of morning glory poking out): handles from the hand
 *  anchor, a white plastic body hanging below it. `u` px per metre. */
export const paintBag = (p: Painter, hand: Pt, u: number, seed = 55800, /** swing about the hand, radians, + = the bottom toward screen right (W5.2 P1) */ tilt = 0) => {
  const [x, y] = hand, w = 0.17 * u, top = y + 0.07 * u, bot = y + 0.36 * u, cs = Math.cos(tilt), sn = Math.sin(tilt);
  const R = (q: Pt[]): Pt[] => (tilt ? q.map(([qx, qy]): Pt => [x + (qx - x) * cs + (qy - y) * sn, y - (qx - x) * sn + (qy - y) * cs]) : q);
  for (const [k, lf] of [[-0.05, '#4f8a3a'], [0.02, '#3f7a30'], [0.07, '#5d9a44']] as const) {
    washAt(p, seed + 20 + k * 100, lf, 235, R(ell(x + k * u, top - 0.04 * u, 0.035 * u, 0.09 * u, 12, k * 4)), 0.1, 0.2);
  }
  const body: Pt[] = R([[x - w * 0.55, top], [x + w * 0.55, top], [x + w * 0.62, bot - 0.03 * u], [x + w * 0.4, bot], [x - w * 0.45, bot], [x - w * 0.62, bot - 0.03 * u]]);
  hardFill(p, seed, '#eef0ee', body);
  washAt(p, seed + 1, '#c9cec9', 140, R([[x + w * 0.05, top], [x + w * 0.55, top], [x + w * 0.6, bot - 0.03 * u], [x + w * 0.3, bot]]), 0.2, 0.2);
  inkLine(p, seed + 2, body, {weight: 1.3, color: '#7d827d', curve: 0.3});
  for (const sx of [-1, 1]) inkLine(p, seed + 3 + sx, R([[x + sx * w * 0.45, top], [x + sx * 0.02 * u, y - 0.005 * u], [x, y]]), {closed: false, weight: 3, color: '#dfe2df', curve: 0.6});
};

/** Lanyard on a front or three-quarter card (`held` callback of `paintFigureAt`; `u` px per metre): the kit `paintLanyard` (filed at W8.4)
 *  with this episode's approved strap spread, card offset and seeds. */
export const bankLanyard = (p: Painter, a: FigAnchors, u: number, seed = 55400) => paintLanyard(p, a, u, {seed, half: 0.05, dx: 0.01, strapSeed: 0});

// ---- world-metre quads (shared by the EP55 sets) ----
export const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
export const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];
export const xq = (X: number, z0: number, z1: number, y0: number, y1: number): V3[] => [[X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0]];
const deg = (d: number) => (d * Math.PI) / 180;
export const lens = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number): YCam => ({x, y, z, yaw: deg(yaw), pitch: deg(pitch), f, hy, near: 0.05});
/** World-polygon fill helpers bound to one camera and seed base: `f` crisp flat (architecture), `w` a soft wash. */
export const filler = (p: Painter, c: YCam, S: number) => ({
  f: (s: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, S + s, col, q); return q; },
  w: (s: number, col: string, op: number, pts: V3[], bleed = 0.3, tex = 0.3) => { const q = camPoly(c, pts); if (q.length >= 3) washAt(p, S + s, col, op, q, bleed, tex); return q; },
  ink: (s: number, pts: V3[], o: {color?: string; weight?: number; closed?: boolean} = {}) => { const q = camPoly(c, pts); if (q.length >= 2) inkLine(p, S + s, q, {curve: 0, ...o}); },
});
/** A world circle (centre, radius, plane normal axis) as a polygon. */
export const circle3 = (c: V3, r: number, axis: 'x' | 'y' | 'z', n = 20, ry = r): V3[] => Array.from({length: n}, (_, i) => {
  const a = (i / n) * Math.PI * 2, u = r * Math.cos(a), v = ry * Math.sin(a);
  return axis === 'z' ? [c[0] + u, c[1] + v, c[2]] : axis === 'x' ? [c[0], c[1] + v, c[2] + u] : [c[0] + u, c[1], c[2] + v];
});
