import {ell, hardFill, inkLine} from '../../kit/draw';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {hull} from '../../kit/world';
import {airLine, CAP, lookCam, MACRO, macroGround, paintMacroCap} from '../inserts';
import {rec} from '../measure';
import {bump, lerp, lerp3, lin, shot48} from '../shot48';

// B04-SH02 (Boss W5.2; BOARD-R4): like breathing through a coffee stirrer. The clean demo cap on its stand, a white hollow stirrer on a
// second stand 9 mm beside it (open end level with the cap's tip), a soft coffee cup behind; two thin dashed lines flow out of both openings
// toward frame left and pulse together on f24; push over f0-64.
export const STIRRER = {x: 0.009, y: MACRO.y - 0.0048, r: 0.0017, rIn: 0.00125, z0: -0.03, z1: CAP.len / 2};
/** The sheet's cup position (0.09, 0, -0.12) projects off frame for this camera; moved so it shows behind, upper right. */
export const CUP = {at: [-0.036, 0, -0.112] as V3, r: 0.02, h: 0.038};
export const camAt = (f: number) => {
  const x = lin(f, 0, 64), u = 0.5 * x + 0.5 * x * x * (3 - 2 * x);
  return lookCam(lerp3([0.04, 0.02, 0.05], [0.034, 0.019, 0.046], u), [0.0045, 0.012, 0.01]);
};
const proj = (c: YCam) => (q: V3): Pt => camPoint(c, q) ?? [-9999, -9999];
const flat = (p: Painter, seed: number, color: string, pts: Pt[], op: number) => hardFill(p.layer(op, seed * 7), seed, color, pts);

const paintCup = (p: Painter, c: YCam) => {
  const P = proj(c), [x, , z] = CUP.at;
  const circle = (y: number, r: number) => Array.from({length: 28}, (_, i) => { const a = i / 28 * 2 * Math.PI; return P([x + Math.cos(a) * r, y, z + Math.sin(a) * r]); });
  const top = circle(CUP.h, CUP.r), body = hull([...top, ...circle(0.001, CUP.r * 0.72)]);
  flat(p, 4850, '#6a6054', hull(circle(0, CUP.r * 1.25)), 0.25);
  // Handle: a loop on the screen-right wall, drawn first so the body covers its root.
  const xs = top.map((q) => q[0]), w = (Math.max(...xs) - Math.min(...xs)) / 2, mid = P([x, CUP.h * 0.55, z]);
  const loop = ell(mid[0] + w * 0.92, mid[1], w * 0.36, w * 0.42, 24);
  inkLine(p, 4851, loop, {weight: 6, color: '#e6d9c2'});
  inkLine(p, 4852, loop, {weight: 1, color: '#b7a489'});
  hardFill(p, 4853, '#efe4d0', body);
  flat(p, 4854, '#bda98c', hull([...top.slice(0, 8), ...circle(0.001, CUP.r * 0.72).slice(0, 8)]), 0.45);
  hardFill(p, 4855, '#f7efdf', top);
  hardFill(p, 4856, '#8a6040', circle(CUP.h - 0.001, CUP.r * 0.84));
  inkLine(p, 4857, top, {weight: 1, color: '#b7a489'});
};

const paintStirrer = (p: Painter, c: YCam) => {
  const P = proj(c), {x, y, r, rIn, z0, z1} = STIRRER;
  const circ = (z: number, rr: number, k = 28) => Array.from({length: k}, (_, i) => { const a = i / k * 2 * Math.PI; return P([x + rr * Math.cos(a), y + rr * Math.sin(a), z]); });
  const band = (a0: number, a1: number): Pt[] => {
    const zs = Array.from({length: 13}, (_, i) => lerp(z0, z1, i / 12)), at = (z: number, a: number) => P([x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180), z]);
    return [...zs.map((z) => at(z, a0)), ...zs.slice().reverse().map((z) => at(z, a1))];
  };
  flat(p, 4860, '#4a4460', hull([z0, z1].flatMap((z) => [P([x - r, 0, z - 0.008]), P([x + r, 0, z - 0.008])])), 0.25);
  const st = hull([-0.0013, 0.0013].flatMap((dx) => [[x + dx, 0, -0.0013], [x + dx, 0, 0.0013], [x + dx, y - r * 0.9, -0.0013], [x + dx, y - r * 0.9, 0.0013]] as V3[]).map(P));
  flat(p, 4861, '#ffffff', st, 0.3);
  inkLine(p, 4862, st, {weight: 1, color: '#fbf8f0'});
  const sil = hull([...circ(z0, r), ...circ(z1, r)]);
  hardFill(p, 4863, '#f3f1ea', sil);
  flat(p, 4864, '#c9c4b8', band(-100, -20), 0.9);
  flat(p, 4865, '#ffffff', band(60, 100), 0.9);
  inkLine(p, 4866, sil, {weight: 1.2, color: '#8d877c'});
  const out = circ(z1, r), inn = circ(z1, rIn);
  hardFill(p, 4867, '#fbfaf6', out);
  hardFill(p, 4868, '#3a332c', inn);
  inkLine(p, 4869, out, {weight: 1.2, color: '#8d877c'});
  inkLine(p, 4870, inn, {weight: 1, color: '#6e675c'});
};

export const shot = shot48('B04-SH02', '#fff6e0', (p, f, sec) => {
  const c = camAt(f), P = proj(c);
  macroGround(p, c);
  paintCup(p, c);
  paintMacroCap(p, c, 'B04-SH02');
  paintStirrer(p, c);
  const pk = bump(f, 24, 9), tip = CAP.len / 2;
  const ends = ([[0, MACRO.y], [STIRRER.x, STIRRER.y]] as const).map(([x, y]) => [P([x, y, tip]), P([x, y, tip + 0.017])] as [Pt, Pt]);
  for (const [i, path] of ends.entries()) airLine(p.layer(lerp(0.85, 1, pk), 4880 + i), 4900 + i * 200, path, sec, {core: 3 + 2 * pk, key: 1.5, speed: 70, keyColor: mixColor('#24406e', '#101c34', pk)});
  const w = (x: number, y: number, rr: number) => Math.round(Math.abs(P([x + rr, y, tip])[0] - P([x - rr, y, tip])[0]));
  rec('B04-SH02', {'cap tip': ends[0][0].map(Math.round).join(','), 'stirrer end': ends[1][0].map(Math.round).join(','), 'cap bore px wide': w(0, MACRO.y, 0.0015), 'stirrer bore px wide': w(STIRRER.x, STIRRER.y, STIRRER.rIn), 'line end y': ends.map((e) => Math.round(e[1][1])).join(' / ')});
});
