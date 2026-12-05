import type {Arm, CastDef, FigAnchors, FigPose} from '../kit/cast';
import {hardFill, inkLine} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import type {FaceState} from '../kit/head';
import {blinking} from '../kit/head';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {rec} from './measure';

// EDU-EP67-SHORT cast (Boss W3.1, 4 Dec 2026; EDU-EP67-BRIEF-R1 Cast). BANK is the kit `man-spiky` as is (rust jacket over cream tee, jeans,
// white sneakers) plus `new: student-backpack`, painted in the episode (ENV-P01) so no pinned scene's source hash changes. Arms take world
// points (`exact`, one solved chain per frame, hand-drawing section 8), as EDU-EP57 `figs.ts`.

export const BANK: CastDef = PEOPLE['man-spiky'];
export const BACKPACK = {body: '#2f3a4c', strap: '#263040', edge: '#1a2130'};

export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];
/** First clock value with the eyes open for this seed (a plate paints at a fixed clock). */
const calm = (seed: number) => [0, 0.3, 0.7, 1.1, 1.5, 1.9, 2.3].find((t) => [0, 1, 2, 3, 4].every((d) => !blinking(t, seed + d))) ?? 1;

export type ArmW = {to: V3; via?: V3; out?: number; fist?: 1 | -1; open?: 1 | -1};
const armPx = (c: YCam, a?: ArmW): Arm | undefined => a && {to: W(c, a.to), via: a.via && W(c, a.via), exact: true, out: a.out, fist: a.fist, open: a.open};

export type Actor = {face?: ExpressionId; faceState?: Partial<FaceState>; rArm?: ArmW; lArm?: ArmW; fig?: Partial<FigPose>; opts?: Partial<FigureAtOpts>;
  held?: (p: Painter, c: YCam, a: FigAnchors, u: number) => void};

/** Backpack straps over the jacket (front view): from each shoulder down to the waist side; the RIGHT strap runs under the right fist when
 *  the hand holds it (the strap is cut around the fist so the fist reads on top). */
export const paintStraps = (p: Painter, a: FigAnchors, u: number, holdR: boolean) => {
  const w = 0.042 * u, seg = (seed: number, q0: Pt, q1: Pt) => {
    const dx = q1[0] - q0[0], dy = q1[1] - q0[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * w / 2, ny = (dx / L) * w / 2;
    const quad: Pt[] = [[q0[0] + nx, q0[1] + ny], [q1[0] + nx, q1[1] + ny], [q1[0] - nx, q1[1] - ny], [q0[0] - nx, q0[1] - ny]];
    hardFill(p, seed, BACKPACK.strap, quad);
    inkLine(p, seed + 1, quad, {color: BACKPACK.edge, weight: 0.7});
  };
  const sh = (s: Pt, toward: Pt, k: number): Pt => [s[0] + (toward[0] - s[0]) * k, s[1] + (toward[1] - s[1]) * k];
  const mid: Pt = [(a.rShoulder[0] + a.lShoulder[0]) / 2, (a.rShoulder[1] + a.lShoulder[1]) / 2];
  const rTop = sh(a.rShoulder, mid, 0.28), lTop = sh(a.lShoulder, mid, 0.28);
  const drop = 0.36 * u;
  const rBot: Pt = [a.rShoulder[0] + 0.01 * u, rTop[1] + drop], lBot: Pt = [a.lShoulder[0] - 0.01 * u, lTop[1] + drop];
  seg(67950, lTop, lBot);
  if (holdR) {
    const h = a.rHand, r = 0.045 * u, dir = (q: Pt, k: number): Pt => { const d = Math.hypot(q[0] - h[0], q[1] - h[1]) || 1; return [h[0] + ((q[0] - h[0]) / d) * k, h[1] + ((q[1] - h[1]) / d) * k]; };
    seg(67954, rTop, dir(rTop, r));
    seg(67956, dir(rBot, r), rBot);
  } else seg(67954, rTop, rBot);
};

/** BANK standing on his step (front view, squared to the lens) with the backpack; records lead and arm numbers under `id`. */
export const bankItem = (id: string, at: V3, a: Actor): Item => ({
  at,
  draw: (p, c) => {
    // the pack's top shows behind the shoulders from a high camera (painted first, behind the card)
    const u0 = camUnit(c, at), back = add(at, [0, 0, 0.14]);
    const tl = W(c, add(back, [0.15, 1.36, 0])), tr = W(c, add(back, [-0.15, 1.36, 0])), bl = W(c, add(back, [0.16, 0.95, 0])), br = W(c, add(back, [-0.16, 0.95, 0]));
    const pack: Pt[] = [bl, [tl[0], tl[1] + 0.03 * u0], [tl[0] - 0.04 * u0, tl[1]], [tr[0] + 0.04 * u0, tr[1]], [tr[0], tr[1] + 0.03 * u0], br];
    hardFill(p, 67960, BACKPACK.body, pack);
    inkLine(p, 67961, pack, {color: BACKPACK.edge, weight: 0.8});
    const seed = 6701;
    const an = paintFigureAt(p, c, BANK, {at, view: 'front', pose: 'P01', face: a.face ?? 'smug', faceState: a.faceState, t: calm(seed), seed,
      fig: {rArm: armPx(c, a.rArm), lArm: armPx(c, a.lArm), ...a.fig},
      held: (q, anc, u) => { paintStraps(q, anc, u, !!a.rArm); a.held?.(q, c, anc, u); }, ...a.opts});
    if (an) {
      rec(id, {'bank lead px': Math.round(an.bottom - an.top), 'bank head top y': Math.round(an.top), 'bank chin y': Math.round(an.chin), 'bank feet y': Math.round(an.bottom), 'bank head x': Math.round(an.head[0])});
      if (a.rArm) {
        const d = Math.hypot(an.rHand[0] - an.rShoulder[0], an.rHand[1] - an.rShoulder[1]);
        rec(id, {'bank R shoulder->hand px': Math.round(d), 'bank px per m at feet': Math.round(u0)});
      }
    }
  },
});
