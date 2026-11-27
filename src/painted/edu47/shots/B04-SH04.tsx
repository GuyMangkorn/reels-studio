import {shoulderHeight, type CastDef} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import type {Item} from '../../kit/world';
import {COUNT, fig} from '../looks';
import {GENT, LADY, armRec} from '../looks-b';
import {camUnit} from '../../kit/ycam';
import {W, paintGoblet} from '../set';
import {paintBall} from '../set-b';
import {camLook, easeInOut, keyed, lerp, lerp3, shot47, span} from '../shot47';

// B04-SH04 (Boss W5.2, 26 Nov 2026; BOARD-R5): BALL toast. Hold to f30, crane (+0.10, 1.40, +2.40) -> (+0.10, 3.00, +4.40) f30-85 ease-in-out,
// aimed at (+0.30, 1.30, 0) (pitch follows from the aim: -2 -> -21 deg; the sheet's -5 -> -28 was estimated). Restaged (open item): the three
// stand closer than B03-SH05 (count -0.05, lady +0.50, gentleman +0.75) so three RIGHT hands can meet at one clink point inside reach. Glasses
// raise f10-34, clink f35, red wine with brown grit at the bottom; the count's smile hangs from f85. Two-bone elbows, bones 0.26 m.
const ID = 'B04-SH04', CNT: V3 = [-0.05, 0, 0], LAD: V3 = [0.4, 0, -0.3], GEN: V3 = [0.75, 0, 0.2], CLINK: V3 = [0.32, 1.38, 0.0];
const cam = (f: number): YCam => { const k = easeInOut(span(f, 30, 85)); return camLook([0.1, lerp(1.4, 3.0, k), lerp(2.4, 4.4, k)], [0.3, 1.3, 0], 950, 760); };
const solve = (def: CastDef, at: V3, dz: number, hand: V3, pole: V3) => {
  const sh: V3 = [at[0], shoulderHeight(def), at[2] + dz], d: V3 = [hand[0] - sh[0], hand[1] - sh[1], hand[2] - sh[2]], L = Math.hypot(...d), k = Math.min(1, 0.49 / L);
  const h: V3 = [sh[0] + d[0] * k, sh[1] + d[1] * k, sh[2] + d[2] * k], n: V3 = [d[0] / L, d[1] / L, d[2] / L], pd = pole[0] * n[0] + pole[1] * n[1] + pole[2] * n[2];
  const q: V3 = [pole[0] - pd * n[0], pole[1] - pd * n[1], pole[2] - pd * n[2]], ql = Math.hypot(...q) || 1, half = Math.min(L, 0.49) / 2, b = Math.sqrt(Math.max(0, 0.26 * 0.26 - half * half));
  return {hand: h, elbow: [sh[0] + (h[0] - sh[0]) / 2 + (q[0] / ql) * b, sh[1] + (h[1] - sh[1]) / 2 + (q[1] / ql) * b, sh[2] + (h[2] - sh[2]) / 2 + (q[2] / ql) * b] as V3};
};
export const shot = shot47(ID, '#3a2616', (p, f) => {
  const c = cam(f), up = easeInOut(span(f, 10, 34)), bump = keyed(f, [[33, 0], [35, 0.015], [38, 0]]), warm = {to: '#ffcf80', u: 0.08};
  const target = (rest: V3, off: V3): V3 => lerp3(rest, [CLINK[0] + off[0], CLINK[1] + off[1] + bump, CLINK[2] + off[2]], up);
  const cH = solve(COUNT, CNT, 0.1, target([CNT[0] + 0.22, 1.05, 0.12], [-0.06, 0, 0.03]), [0, -1, 0.3]);
  const lH = solve(LADY, LAD, -0.1, target([LAD[0] - 0.2, 1.02, -0.25], [0.04, 0.01, -0.04]), [0, -1, -0.3]);
  const gH = solve(GENT, GEN, -0.1, target([GEN[0] - 0.22, 1.05, 0.12], [0.05, 0, 0.04]), [0, -1, 0.3]);
  // R3-09: the upright figure card puts its shoulder higher on screen than the 3D point once the camera cranes, which stretched the drawn upper
  // arm (1.19); elbow, hand and glass move by that offset so the drawn arm keeps its solved length.
  const fit = (def: CastDef, at: V3, dz: number, a: {hand: V3; elbow: V3}) => {
    const shH = shoulderHeight(def), sh: V3 = [at[0], shH, at[2] + dz], dy = (W(c, [at[0], 0, at[2]])[1] - shH * camUnit(c, [at[0], 0, at[2]]) - W(c, sh)[1]) / camUnit(c, sh);
    const up = (q: V3): V3 => [q[0], q[1] - dy, q[2]];
    return {hand: up(a.hand), elbow: up(a.elbow)};
  };
  const cF = fit(COUNT, CNT, 0.1, cH), lF = fit(LADY, LAD, -0.1, lH), gF = fit(GENT, GEN, -0.1, gH);
  const smile = f < 85 ? 'happy' : 'worried';
  const glass = (h: V3, seed: number): Item => ({at: [h[0], 0, h[2] + 0.02], draw: (q, cc) => paintGoblet(q, cc, seed, [h[0], h[1] - 0.045, h[2]], {s: 1, fill: 0.55, grit: true})});
  const items: Item[] = [
    {at: CNT, draw: (q, cc) => { const a = fig(q, cc, COUNT, {at: CNT, view: 'right', pose: 'P01', face: smile, faceState: {look: [0.8, 0]}, t: 0, seed: 4801, tint: warm,
      fig: {rArm: {to: W(cc, cF.hand), via: W(cc, cF.elbow), exact: true, fist: mittenThumbSide('right', 'back')}}}, {id: 'count-1600s', wig: {}, moustache: true, bruise: 3, powder: true}, ID, 'count');
      if (a && f % 10 === 0) armRec(ID, `f${f} count R arm`, cc, a.rShoulder, W(cc, cF.elbow), W(cc, cF.hand), [CNT[0], shoulderHeight(COUNT), CNT[2] + 0.1]); }},
    {at: LAD, draw: (q, cc) => { fig(q, cc, LADY, {at: LAD, view: 'left', pose: 'P01', face: 'happy', faceState: {look: [-0.7, 0]}, t: 0, seed: 4820, tint: warm,
      fig: {lean: 0.04, rArm: {to: W(cc, lF.hand), via: W(cc, lF.elbow), exact: true, fist: mittenThumbSide('right', 'back')}}}, {id: 'gown-1600s', wig: {color: '#d8b265'}}, ID, 'lady'); }},
    {at: GEN, draw: (q, cc) => { fig(q, cc, GENT, {at: GEN, view: 'left', pose: 'P01', face: 'happy', faceState: {look: [-0.8, 0.1]}, t: 0, seed: 4840, tint: warm,
      fig: {rArm: {to: W(cc, gF.hand), via: W(cc, gF.elbow), exact: true, fist: mittenThumbSide('right', 'back')}}}, {id: 'count-1600s', look: {doublet: '#2f4a7a', cape: false}, wig: {color: '#9a5230'}, moustache: true}, ID, 'gentleman'); }},
    glass(cF.hand, 47600), glass(lF.hand, 47630), glass(gF.hand, 47660),
  ];
  paintBall(p, c, {extra: items});
});
