import {hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camSpace, type YCam} from '../kit/ycam';
import {hull} from '../kit/world';

// `new: swivel-chair-office` (EDU-EP34-BRIEF-R1 VD34-10; Film W3 PR01, 2026-11-21): five-star base on casters, gas lift, black seat, grey mesh
// back, armless (so the arm moves read). A small world-metre model through the yaw camera; `facing` is the seat's front in the floor plane, so
// the chair's yaw is a story value (B04 swing, B06 steps), never a free spin. Seat top `seat` m (the kit seat height for the sitter, stylised:
// DF-20261116-painted-seated-card-low-in-cabin).

export const CHAIR = {seatTop: '#3b3b41', seatSide: '#232328', frame: '#2c2d32', mesh: '#858b92', meshLine: '#a2a8ae', metal: '#56585e', metalLit: '#8a8d94', caster: '#1f2024', shadow: '#00000026'} as const;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sc = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

type Face = {pts: V3[]; n: V3; ctr: V3; col: string};
const oboxFaces = (o: V3, ax: V3, ay: V3, az: V3, hx: number, hy: number, hz: number, col: {top: string; side: string; front?: string}): Face[] => {
  const P = (i: number, j: number, k: number) => add(o, add(sc(ax, i * hx), add(sc(ay, j * hy), sc(az, k * hz))));
  const F = (n: V3, pts: V3[], c: string): Face => ({pts, n, ctr: sc(pts.reduce((s, q) => add(s, q), [0, 0, 0] as V3), 1 / pts.length), col: c});
  return [
    F(ay, [P(-1, 1, -1), P(1, 1, -1), P(1, 1, 1), P(-1, 1, 1)], col.top),
    F(sc(ay, -1), [P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1)], col.side),
    F(az, [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], col.front ?? col.side),
    F(sc(az, -1), [P(-1, -1, -1), P(1, -1, -1), P(1, 1, -1), P(-1, 1, -1)], col.side),
    F(ax, [P(1, -1, -1), P(1, -1, 1), P(1, 1, 1), P(1, 1, -1)], col.side),
    F(sc(ax, -1), [P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1)], col.side),
  ];
};

/**
 * Paint the chair. `part` 'back' paints everything except the base legs and casters nearer the lens than the column; 'front' paints only
 * those (call it after a seated figure so the near star legs sit in front of his shins); absent = all.
 */
export const paintSwivelChair = (p: Painter, c: YCam, o: {at: V3; facing: [number, number]; seat: number; part?: 'back' | 'front'; seed?: number}) => {
  const seed = o.seed ?? 34700;
  const f: V3 = [o.facing[0], 0, o.facing[1]], r: V3 = [o.facing[1], 0, -o.facing[0]], Y: V3 = [0, 1, 0];
  const cam: V3 = [c.x, c.y, c.z];
  const P = (w: V3) => camPoint(c, w);
  const depth = (w: V3) => camSpace(c, w).d;
  const colD = depth(add(o.at, [0, 0.2, 0]));
  const camR: V3 = [Math.cos(c.yaw), 0, Math.sin(c.yaw)];
  const want = (near: boolean) => !o.part || (o.part === 'front') === near;

  // floor shadow
  if (want(false)) {
    const sh = Array.from({length: 20}, (_, i) => P(add(o.at, [0.36 * Math.cos((i / 20) * 6.283), 0.002, 0.36 * Math.sin((i / 20) * 6.283)]))).filter((q): q is Pt => !!q);
    if (sh.length > 2) hardFill(p, seed, mixColor('#c8bfae', '#5a5040', 0.35), sh);
  }
  // star legs and casters, far first
  const legs = [0, 1, 2, 3, 4].map((k) => {
    const a = (k * 72 + 18) * Math.PI / 180;
    const dir = add(sc(f, Math.cos(a)), sc(r, Math.sin(a)));
    const hub = add(o.at, [0, 0.1, 0]), end = add(o.at, add(sc(dir, 0.31), [0, 0.065, 0]));
    return {dir, hub, end, near: depth(end) < colD, z: depth(add(hub, sc(dir, 0.18)))};
  }).sort((a, b) => b.z - a.z);
  legs.forEach((L, k) => {
    if (!want(L.near)) return;
    const side = sc([L.dir[2], 0, -L.dir[0]] as V3, 0.024);
    const q = [add(L.hub, side), add(L.end, sc(side, 0.7)), add(L.end, add(sc(side, -0.7), [0, -0.02, 0])), add(L.hub, add(sc(side, -1), [0, -0.03, 0]))].map(P);
    if (!q.some((x) => !x)) hardFill(p, seed + 10 + k * 3, CHAIR.frame, q as Pt[]);
    const t0 = P(add(L.hub, [0, 0.004, 0])), t1 = P(add(L.end, [0, 0.004, 0]));
    if (t0 && t1) inkLine(p, seed + 11 + k * 3, [t0, t1], {color: CHAIR.metal, weight: 0.7, closed: false, still: true, curve: 0});
    const cc = add(L.end, [0, -0.035, 0]);
    const wheel = Array.from({length: 14}, (_, i) => { const a = (i / 14) * 6.283; return P(add(cc, add(sc(camR, 0.026 * Math.cos(a)), [0, 0.026 * Math.sin(a), 0]))); }).filter((x): x is Pt => !!x);
    if (wheel.length > 2) hardFill(p, seed + 12 + k * 3, CHAIR.caster, wheel);
  });
  if (o.part === 'front') return;
  // gas column
  {
    const b = add(o.at, [0, 0.09, 0]), t = add(o.at, [0, o.seat - 0.085, 0]);
    const q = [add(b, sc(camR, -0.03)), add(b, sc(camR, 0.03)), add(t, sc(camR, 0.024)), add(t, sc(camR, -0.024))].map(P);
    if (!q.some((x) => !x)) hardFill(p, seed + 40, CHAIR.metal, q as Pt[]);
    const l0 = P(add(b, sc(camR, -0.012))), l1 = P(add(t, sc(camR, -0.01)));
    if (l0 && l1) inkLine(p, seed + 41, [l0, l1], {color: CHAIR.metalLit, weight: 0.8, closed: false, still: true, curve: 0});
    const hub = Array.from({length: 14}, (_, i) => { const a = (i / 14) * 6.283; return P(add(o.at, [0.05 * Math.cos(a), 0.1 + 0.012 * Math.sin(a), 0.05 * Math.sin(a)])); }).filter((x): x is Pt => !!x);
    if (hub.length > 2) hardFill(p, seed + 42, CHAIR.frame, hull(hub));
  }
  // parts as oriented boxes, sorted far to near with back-face culling
  const seatC = add(o.at, add(sc(f, 0.02), [0, o.seat - 0.035, 0]));
  const tilt = 8 * Math.PI / 180;
  const by: V3 = add(sc(Y, Math.cos(tilt)), sc(f, -Math.sin(tilt))), bz: V3 = add(sc(f, Math.cos(tilt)), sc(Y, Math.sin(tilt)));
  const backC = add(o.at, add(sc(f, -0.25), [0, o.seat + 0.34, 0]));
  const faces: Face[] = [
    ...oboxFaces(add(o.at, [0, o.seat - 0.085, 0]), r, Y, f, 0.08, 0.02, 0.09, {top: CHAIR.frame, side: CHAIR.frame}),
    ...oboxFaces(add(o.at, add(sc(f, -0.215), [0, o.seat + 0.04, 0])), r, by, bz, 0.025, 0.13, 0.012, {top: CHAIR.frame, side: CHAIR.frame}),
    ...oboxFaces(seatC, r, Y, f, 0.235, 0.035, 0.235, {top: CHAIR.seatTop, side: CHAIR.seatSide, front: mixColor(CHAIR.seatSide, CHAIR.seatTop, 0.4)}),
    ...oboxFaces(backC, r, by, bz, 0.215, 0.225, 0.016, {top: CHAIR.frame, side: CHAIR.frame}),
  ];
  faces.filter((F) => dot(F.n, sub(cam, F.ctr)) > 0).sort((a, b) => depth(b.ctr) - depth(a.ctr)).forEach((F, i) => {
    const q = F.pts.map(P);
    if (q.some((x) => !x)) return;
    hardFill(p, seed + 60 + i, F.col, q as Pt[]);
  });
  // mesh panel: an inset on whichever big face of the backrest is seen, with a few weave lines
  const seenFront = dot(bz, sub(cam, backC)) > 0;
  const n = seenFront ? 1 : -1;
  const pc = add(backC, sc(bz, n * 0.017));
  const corner = (i: number, j: number) => add(pc, add(sc(r, i * 0.185), sc(by, j * 0.195)));
  const q = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)].map(P);
  if (!q.some((x) => !x)) {
    hardFill(p, seed + 90, seenFront ? CHAIR.mesh : mixColor(CHAIR.mesh, CHAIR.frame, 0.35), q as Pt[]);
    for (let k = 1; k < 9; k++) {
      const a = P(add(pc, add(sc(r, -0.185), sc(by, -0.195 + k * 0.0433)))), b = P(add(pc, add(sc(r, 0.185), sc(by, -0.195 + k * 0.0433))));
      if (a && b) inkLine(p, seed + 91 + k, [a, b], {color: seenFront ? CHAIR.meshLine : CHAIR.mesh, weight: 0.45, closed: false, still: true, curve: 0});
      const v0 = P(add(pc, add(sc(r, -0.185 + k * 0.041), sc(by, -0.195)))), v1 = P(add(pc, add(sc(r, -0.185 + k * 0.041), sc(by, 0.195))));
      if (v0 && v1) inkLine(p, seed + 101 + k, [v0, v1], {color: seenFront ? mixColor(CHAIR.mesh, CHAIR.frame, 0.25) : CHAIR.frame, weight: 0.4, closed: false, still: true, curve: 0});
    }
  }
  // seat front edge highlight
  const e0 = P(add(seatC, add(sc(f, 0.235), add(sc(r, -0.22), [0, 0.034, 0])))), e1 = P(add(seatC, add(sc(f, 0.235), add(sc(r, 0.22), [0, 0.034, 0]))));
  if (e0 && e1 && dot(f, sub(cam, seatC)) > 0) inkLine(p, seed + 99, [e0, e1], {color: '#5c5c64', weight: 0.8, closed: false, still: true, curve: 0});
};
