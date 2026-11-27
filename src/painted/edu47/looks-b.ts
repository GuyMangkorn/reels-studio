import {shoulderHeight, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {dress1600s} from '../kit/wardrobe-1600s';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {FigureAtOpts} from '../kit/figure-at';
import type {Item} from '../kit/world';
import {COUNT, LOOK_DEFS as LOOK_DEFS_A, fig, type LookDef} from './looks';
import {rec} from './measure';
import {W, ycam} from './set';
import {BOOK, YARD, paintBall, paintBook, paintYard, shadowOf} from './set-b';

// EDU-EP47-SHORT W3.1 look frames, group B (Boss, 26 Nov 2026; EDU-EP47-BRIEF-R1 "Look frames needed", BOARD-R2 camera lines at each shot's
// first frame): LF-YARD (B03-SH04, spike SP47-4 the dealer's cast shadow), LF-BALL (B03-SH05, three figures, the count's `powder` layer),
// LF-BOOK (B04-SH01, spike SP47-2 the engraved insert). LOOK_DEFS here is group A + group B (look.tsx and measure-looks.ts read this one).

// ------------------------------------------------------------------------------------------------------------------- LF-YARD
/** B03-SH04 frame 0, BOARD-R2 `cam: yaw -10, truck x +1.20 -> -0.60 at z +3.80, eye 1.20, f 900, hy 760`. The dealer stands off frame at the
 *  camera's right (feet at (3.8, 0, 1.6), out of picture); his shadow lies across the ground toward the near trestle. No figure, no text. */
// BOARD-R3 (Film restage after viewer check r1): locked off, the back wall fills the frame, the shadow stands on it.
export const LF_YARD_CAM: YCam = ycam(0.3, 1.45, 0.6, 0, 1250, 345);
export const MAN_AT: V3 = [2.4, 0, -2.5];
const lfYard = (): LookDef => {
  const c = LF_YARD_CAM, id = 'LF-YARD';
  return {shot: 'B03-SH04', t: 0, paper: '#efe9da', caption: 'พ่อค้าบางคนเลยเอาศพใหม่ ๆ มาตากแห้ง', paint: (p) => {
    paintYard(p, c, {man: {at: MAN_AT, lay: 0}});
    const [x, z] = YARD.trestles[0], a = camPoint(c, [x - 0.8, YARD.top, z]), b = camPoint(c, [x + 0.8, YARD.top, z]);
    const feet = camPoint(c, MAN_AT), head = camPoint(c, shadowOf([MAN_AT[0], 1.715, MAN_AT[2]])), base = camPoint(c, [0, 0, YARD.back]);
    rec(id, {'near bundle px': a && b ? Math.round(Math.hypot(b[0] - a[0], b[1] - a[1])) : 'n/a', 'man feet x': feet ? Math.round(feet[0]) : 'behind', 'shadow head x': head ? Math.round(head[0]) : 'n/a', 'shadow head y': head ? Math.round(head[1]) : 'n/a', 'wall base y': base ? Math.round(base[1]) : 'n/a', 'shadow px (base to head)': head && base ? Math.round(base[1] - head[1]) : 'n/a'});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-BALL
/** LADY `woman-blonde + new: gown-1600s` (periwig in her own blonde); GENTLEMAN `man-ginger + count-1600s {doublet #2f4a7a, cape false}`. */
export const LADY = dress1600s(PEOPLE['woman-blonde'], 'gown-1600s');
export const GENT = dress1600s(PEOPLE['man-ginger'], 'count-1600s', {doublet: '#2f4a7a', cape: false});
/** B03-SH05 frame 0. Restaged from BOARD-R2 `pos (+0.20, 1.45, +3.00) -> (+0.05, 1.45, +2.30), f 1000, hy 760` (measured: at 3.0 m the three
 *  figures stood 530-620 px tall with 40% empty floor, UT03/UT13): start (+0.35, 1.45, +2.10) yaw 0, hy 700, centred between the count and the
 *  gentleman so all three stay in frame; the push continues toward the count's face (Film to re-time). Count (-0.30, 0, 0) profile facing +x; lady (+0.60, 0, -0.20) and gentleman
 *  (+1.00, 0, +0.25) facing -x. Action lines in build-notes. */
export const LF_BALL_CAM: YCam = ycam(0.35, 1.45, 2.1, 0, 1000, 700);
export const CNT: V3 = [-0.3, 0, 0], LADY_AT: V3 = [0.6, 0, -0.2], GENT_AT: V3 = [1.0, 0, 0.25];
export const BONE = 0.26;
/** Two-bone elbow (world): shoulder over the ground point at shoulder height, hand target, `pole` the side the elbow bends toward (AN04/AN05). */
export const elbow = (def: CastDef, at: V3, dz: number, hand: V3, pole: V3): V3 => {
  const sh: V3 = [at[0], shoulderHeight(def), at[2] + dz], d: V3 = [hand[0] - sh[0], hand[1] - sh[1], hand[2] - sh[2]], L = Math.hypot(...d) || 1, n: V3 = [d[0] / L, d[1] / L, d[2] / L];
  const pd = pole[0] * n[0] + pole[1] * n[1] + pole[2] * n[2], q: V3 = [pole[0] - pd * n[0], pole[1] - pd * n[1], pole[2] - pd * n[2]], ql = Math.hypot(...q) || 1;
  const h = Math.sqrt(Math.max(0, BONE * BONE - (L / 2) ** 2));
  return [sh[0] + d[0] / 2 + (q[0] / ql) * h, sh[1] + d[1] / 2 + (q[1] / ql) * h, sh[2] + d[2] / 2 + (q[2] / ql) * h];
};
export const armRec = (id: string, key: string, c: YCam, sh: Pt, el: Pt, hd: Pt, at: V3) => {
  const u = camUnit(c, at), b = BONE * u;
  rec(id, {[`${key} upper / bone`]: +(Math.hypot(el[0] - sh[0], el[1] - sh[1]) / b).toFixed(2), [`${key} fore / bone`]: +(Math.hypot(hd[0] - el[0], hd[1] - el[1]) / b).toFixed(2)});
};
/** W5.2 B03-SH05 options: purse and chin lift (m), the lady's lean back (radians toward screen right: she faces screen left, so + is away from
 *  the count; the look had -0.06, which leaned her in, AN08 open), the gentleman's face, the count's mouth. Defaults = the approved LF-BALL. */
export type BallShot = {lift?: number; ladyLean?: number; gentFace?: FigureAtOpts['face']; countFace?: FigureAtOpts['face']};
export const lfBall = (c: YCam = LF_BALL_CAM, o: BallShot = {}): LookDef => {
  const id = 'LF-BALL', warm = {to: '#ffcf80', u: 0.08}, lift = o.lift ?? 0;
  const hR: V3 = [0.04, 1.47 + lift, 0.12], hL: V3 = [-0.34, 1.0, -0.1], fan: V3 = [0.47, 1.2, -0.1];
  const cR = {to: hR, via: elbow(COUNT, CNT, 0.1, hR, [1, -1, 0])}, cL = {to: hL, via: elbow(COUNT, CNT, -0.1, hL, [-1, 0.2, 0])};
  const lL = {to: fan, via: elbow(LADY, LADY_AT, -0.1, fan, [0.4, -1, 0])};
  const items: Item[] = [
    {at: CNT, draw: (q, cc) => {
      const a = fig(q, cc, COUNT, {at: CNT, view: 'right', pose: 'P01', face: o.countFace ?? 'smug', faceState: {look: [0.8, -lift * 2]}, t: 0, seed: 4801, tint: warm,
        fig: {rArm: {to: W(cc, cR.to), via: W(cc, cR.via), exact: true, open: mittenThumbSide('right', 'palm')}, lArm: {to: W(cc, cL.to), via: W(cc, cL.via), exact: true, fist: mittenThumbSide('left', 'back')}}},
      {id: 'count-1600s', wig: {}, moustache: true, bruise: 3, powder: true}, id, 'count', {held: (qq, an, uu) => {
        // Fix r1 (viewer check: the round sack read as a ball or potato): a leather purse hanging from his RIGHT mitten by its gathered neck: a
        // ruffled top above the fist, the drawstring with two tasselled ends, a pear-shaped sagging body with coin bulges, lit on the upper left.
        const h = an.rHand, k = 1.3 * uu, top = h[1] + 0.035 * k, s0: Pt = [h[0] + 0.012 * k, top + 0.09 * k], body: Pt[] = [];
        for (let i = 0; i <= 24; i++) { const t = -Math.PI / 2 + (i / 24) * Math.PI * 2, sy = Math.sin(t), rx = (0.07 + 0.022 * Math.max(0, sy)) * k * (sy < -0.6 ? 0.55 + 0.45 * (1 + sy) / 0.4 : 1); body.push([s0[0] + rx * Math.cos(t), s0[1] + 0.09 * k * sy]); }
        hardFill(qq, 4810, '#7a5232', body);
        washAt(qq, 4815, '#3a2414', 60, ell(s0[0] + 0.03 * k, s0[1] + 0.04 * k, 0.06 * k, 0.05 * k, 14), 0.2, 0.2);
        washAt(qq, 4816, '#c08a55', 70, ell(s0[0] - 0.03 * k, s0[1] - 0.02 * k, 0.025 * k, 0.035 * k, 12), 0.2, 0.2);
        for (const [i, dx] of [[0, -0.025], [1, 0.02]] as const) inkLine(qq, 4813 + i, ell(s0[0] + dx * k, s0[1] + 0.035 * k, 0.022 * k, 0.016 * k, 10).slice(5, 11), {closed: false, weight: 0.9, color: '#3a2414', curve: 0.5});
        inkLine(qq, 4811, body, {weight: 1.1, color: '#2a1a10'});
        for (let i = 0; i < 5; i++) inkLine(qq, 4820 + i, [[h[0] + (i - 2) * 0.008 * k, top - 0.005 * k], [s0[0] + (i - 2) * 0.022 * k, top + 0.035 * k]], {closed: false, weight: 0.8, color: '#3a2414'});
        const frill: Pt[] = [[h[0] - 0.02 * k, h[1] - 0.03 * k], [h[0] - 0.012 * k, h[1] - 0.05 * k], [h[0] - 0.002 * k, h[1] - 0.034 * k], [h[0] + 0.008 * k, h[1] - 0.055 * k], [h[0] + 0.018 * k, h[1] - 0.034 * k], [h[0] + 0.026 * k, h[1] - 0.048 * k], [h[0] + 0.03 * k, h[1] - 0.025 * k]];
        hardFill(qq, 4825, '#8a5e3a', frill); inkLine(qq, 4826, frill, {weight: 0.9, color: '#2a1a10'});
        inkLine(qq, 4827, [[h[0] - 0.02 * k, top], [h[0] + 0.03 * k, top]], {closed: false, weight: 0.01 * k, color: '#c9a24a'});
        for (const [i, dx] of [[0, -0.01], [1, 0.012]] as const) { const e: Pt = [h[0] + 0.035 * k + dx * k, top + 0.07 * k + i * 0.015 * k]; inkLine(qq, 4828 + i, [[h[0] + 0.03 * k, top], [h[0] + 0.04 * k + dx * k, top + 0.035 * k], e], {closed: false, weight: 0.006 * k, color: '#c9a24a', curve: 0.5}); hardFill(qq, 4830 + i, '#d8b45a', ell(e[0], e[1] + 0.01 * k, 0.007 * k, 0.013 * k, 8)); }
      }});
      if (a) armRec(id, 'count R arm', cc, a.rShoulder, W(cc, cR.via), W(cc, cR.to), CNT);
      if (a) armRec(id, 'count L arm', cc, a.lShoulder, W(cc, cL.via), W(cc, cL.to), CNT);
    }},
    {at: LADY_AT, draw: (q, cc) => {
      const a = fig(q, cc, LADY, {at: LADY_AT, view: 'left', pose: 'P01', face: 'happy', faceState: {look: [-0.7, 0]}, t: 0, seed: 4820, tint: warm,
        fig: {lean: o.ladyLean ?? -0.06, lArm: {to: W(cc, lL.to), via: W(cc, lL.via), exact: true, fist: mittenThumbSide('left', 'back')}}},
      {id: 'gown-1600s', wig: {color: '#d8b265'}}, id, 'lady', {held: (qq, an: FigAnchors, uu) => {
        // Open lace fan in her LEFT mitten, ribs from the pivot, held at the chest.
        const h = an.lHand, r = 0.15 * uu, pts: Pt[] = [h];
        for (let i = 0; i <= 10; i++) { const t = -2.3 + (i / 10) * 1.5; pts.push([h[0] + r * Math.cos(t), h[1] + r * Math.sin(t)]); }
        hardFill(qq, 4830, '#f3ede0', pts); inkLine(qq, 4831, pts, {weight: 0.9, color: '#8a7f70'});
        for (let i = 1; i < 10; i += 2) inkLine(qq, 4832 + i, [h, pts[i + 1]], {closed: false, weight: 0.6, color: '#b5aa98'});
      }});
      if (a) armRec(id, 'lady L arm', cc, a.lShoulder, W(cc, lL.via), W(cc, lL.to), LADY_AT);
    }},
    {at: GENT_AT, draw: (q, cc) => fig(q, cc, GENT, {at: GENT_AT, view: 'left', pose: 'P01', face: o.gentFace ?? 'worried', faceState: {look: [-0.8, 0.1]}, t: 0, seed: 4840, tint: warm},
      {id: 'count-1600s', look: {doublet: '#2f4a7a', cape: false}, wig: {color: '#9a5230'}, moustache: true}, id, 'gentleman')},
  ];
  return {shot: 'B03-SH05', t: 0, paper: '#3a2616', caption: 'ของแท้จากอียิปต์นะ', paint: (p) => {
    paintBall(p, c, {extra: items});
    // R4-05 / R4-07 (fix round 4): the BOARD-R4 skirt wash and the caption fall-off are removed (the wash made the gown read see-through).
  }};
};

// ------------------------------------------------------------------------------------------------------------------- LF-BOOK
/** B04-SH01 frame 0 (scale 1.00 of the picture-stage push): the left-page drawing (rock, seep, pot, tag "mumia"), text as grey wavy lines. */
const lfBook = (): LookDef => ({shot: 'B04-SH01', t: 0, paper: '#2a1a10', caption: 'แต่ที่พีคคือ ยามูมิยาของแท้', label: {x: BOOK.tag[0] + 6, y: BOOK.tag[1] + 2, size: 34, text: 'mumia', color: '#221a14'}, paint: (p: Painter) => paintBook(p)});
/** SP47-2 key of SH03 (the right-page bundle) for the spike's 360 px read; not a look frame. */
const spBook3 = (): LookDef => ({shot: 'B04-SH03 end', t: 0, paper: '#2a1a10', caption: 'ชื่อยาเลยไปติดที่มัมมี่', label: {x: 726, y: 692, size: 34, text: 'mumia', color: '#221a14'}, paint: (p: Painter) => paintBook(p, {shine: 1, bundle: true, tag: [720, 690]})});

export const LOOK_DEFS: Record<string, () => LookDef> = {...LOOK_DEFS_A, 'LF-YARD': lfYard, 'LF-BALL': lfBall, 'LF-BOOK': lfBook, 'SP-BOOK-3': spBook3};
export {LF_SHOP_CAM, MEASURE} from './looks';
