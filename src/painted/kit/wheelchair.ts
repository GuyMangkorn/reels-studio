import {capsule, hardFill, inkLine, washAt} from './draw';
import type {Painter, Pt} from './painter';
import type {V3} from './space';
import {camDepth, camPoint, camPoly, camUnit, type YCam} from './ycam';

// Manual wheelchair at any heading, with push rims (KIT D2, Boss W5.2 EDU-EP54-SHORT, 29 Nov 2026; from EDU-EP48 `paintWheelchair`, which
// only faced +z; DF-20261128 seated arm targets). Built in the chair's own frame (r = the sitter's right, y up, f = forward) on the kit yaw
// convention (yaw 0 faces -z, yaw 90 faces +x), so the front, back and profile views all follow from the camera. The chair is returned as
// depth items (`wheelchairItems`) so a shot sorts them with the sitter: the far wheel and the back rest (front view) go behind her, the
// near wheel (profile) and the back rest (back view) over her. Dimensions (metres): seat 0.50 high, 0.44 wide; wheels Ø 0.62 with push
// rims Ø 0.54 0.03 outboard; hubs 0.06 behind the seat centre; back rest to 0.90; push handles 0.95; footplates 0.10 high, 0.40 forward.

export const WC = {seat: 0.5, seatW: 0.22, wheelR: 0.31, rimR: 0.27, halfW: 0.31, rimOut: 0.03, hubF: -0.06, backF: -0.22, backTop: 0.9,
  handleY: 0.95, plateF: 0.4, plateY: 0.1, castF: 0.36, castR: 0.06} as const;
/** Sitter hip (P31 seated card): centre of the seat, 0.03 above the cushion. */
export const WC_HIP = 0.53;

export type ChairPose = {at: V3; yaw: number; /** wheel turn, radians (travel / wheelR) */ spin: number};
export type DepthItem = {d: number; draw: (p: Painter, c: YCam) => void};

const frame = (s: ChairPose) => {
  const R: V3 = [Math.cos(s.yaw), 0, Math.sin(s.yaw)], F: V3 = [Math.sin(s.yaw), 0, -Math.cos(s.yaw)];
  return (r: number, y: number, f: number): V3 => [s.at[0] + R[0] * r + F[0] * f, y, s.at[2] + R[2] * r + F[2] * f];
};
/** World point in the chair frame (r right, y up, f forward). */
export const chairPoint = (s: ChairPose, r: number, y: number, f: number): V3 => frame(s)(r, y, f);
/** Top-front grip point of the push rim on side `side` (+1 right, -1 left): where a seated hand rests (about 0.57 m). `a` = angle from the
 *  hub, radians (0 = forward, pi/2 = up); default 1.15 (about 66 deg up). */
export const rimGrip = (s: ChairPose, side: 1 | -1, a = 1.15): V3 => frame(s)(side * (WC.halfW + WC.rimOut), WC.wheelR + WC.rimR * Math.sin(a), WC.hubF + WC.rimR * Math.cos(a));
/** Sitter ground point for `seatedGround`-free use: the chair seat centre on the floor. */
export const chairSeat = (s: ChairPose): V3 => frame(s)(0, 0, 0.02);

const hull = (pts: Pt[]): Pt[] => {
  const q = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (q.length < 3) return q;
  const cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const v of q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], v) <= 0) lo.pop(); lo.push(v); }
  for (const v of [...q].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], v) <= 0) up.pop(); up.push(v); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

const TYRE = '#26282d', FRAME = '#59626e', RIM = '#c4c9d0', CANVAS = '#2f333b', SEAT = '#454b55';

/** The chair as depth items. `shadow` paints a soft contact shadow under each wheel and castor first (its own far item). */
export const wheelchairItems = (s: ChairPose, seed: number, o: {shadow?: boolean} = {}): DepthItem[] => {
  const L = frame(s), items: DepthItem[] = [];
  const ring = (c: YCam, side: number, r: number, R0: number, off: number) => {
    const pts: V3[] = [];
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; pts.push(L(side * (WC.halfW + off), WC.wheelR + R0 * Math.sin(a), WC.hubF + R0 * Math.cos(a))); }
    return pts.map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
    void r;
  };
  if (o.shadow !== false) items.push({d: 1e6, draw: (p, c) => {
    for (const side of [-1, 1]) {
      const g = camPoly(c, [L(side * WC.halfW - 0.04, 0.001, WC.hubF - 0.12), L(side * WC.halfW + 0.04, 0.001, WC.hubF - 0.12), L(side * WC.halfW + 0.04, 0.001, WC.hubF + 0.12), L(side * WC.halfW - 0.04, 0.001, WC.hubF + 0.12)]);
      if (g.length >= 3) washAt(p, seed + 1 + side, '#2a2622', 95, g, 0.35, 0.3);
    }
    const u = camPoly(c, [L(-0.3, 0.001, -0.3), L(0.3, 0.001, -0.3), L(0.3, 0.001, 0.42), L(-0.3, 0.001, 0.42)]);
    if (u.length >= 3) washAt(p, seed + 4, '#2a2622', 45, u, 0.4, 0.3);
  }});
  const wheel = (side: 1 | -1) => ({d: 0, side, draw: (p: Painter, c: YCam) => {
    const tyre = hull([...ring(c, side, 0, WC.wheelR, -0.018), ...ring(c, side, 0, WC.wheelR, 0.018)]);
    if (tyre.length < 3) return;
    hardFill(p, seed + 20 + side, TYRE, tyre);
    const inner = hull(ring(c, side, 0, WC.wheelR * 0.86, 0.02 * side));
    if (inner.length >= 3) hardFill(p, seed + 23 + side, '#8b9098', inner);
    const hub = L(side * (WC.halfW + 0.02), WC.wheelR, WC.hubF), h = camPoint(c, hub);
    for (let i = 0; i < 10; i++) {
      const a = s.spin + (i / 10) * Math.PI * 2, e = camPoint(c, L(side * (WC.halfW + 0.01), WC.wheelR + WC.wheelR * 0.84 * Math.sin(a), WC.hubF + WC.wheelR * 0.84 * Math.cos(a)));
      if (h && e) inkLine(p, seed + 30 + i + side * 20, [h, e], {weight: 0.7, curve: 0, color: '#d5d9de'});
    }
    // push rim: a thin steel ring outboard of the tyre, with three standoffs
    const rim = ring(c, side, 0, WC.rimR, WC.rimOut);
    if (rim.length > 4) inkLine(p, seed + 60 + side, [...rim, rim[0]], {weight: Math.max(1.6, 0.012 * camUnit(c, hub)), curve: 0, color: RIM});
    if (h) hardFill(p, seed + 63 + side, '#9aa0a8', ringPts(h, 0.025 * camUnit(c, hub)));
  }});
  const ringPts = (q: Pt, r: number): Pt[] => Array.from({length: 12}, (_, i) => [q[0] + r * Math.cos((i / 12) * Math.PI * 2), q[1] + r * Math.sin((i / 12) * Math.PI * 2)] as Pt);
  // R1 FX54-11 (EDU-EP54): every frame part is a solid tube of its real diameter (`w` x 0.01 m: 2.2 -> 0.022 m) with round ends and a dark
  // edge, so the frame reads as one connected chair at figure scale (the hairlines read as loose wires); a thin light line along it is the shine.
  const tube = (p: Painter, c: YCam, k: number, a: V3, b: V3, w = 2.2, col = FRAME) => {
    const A = camPoint(c, a), B = camPoint(c, b);
    if (!A || !B) return;
    const r = Math.max(1.2, (w * 0.01 * Math.min(camUnit(c, a), camUnit(c, b))) / 2), poly = capsule(A, B, 2 * r, 2 * r, 8);
    hardFill(p, seed + k, col, poly);
    inkLine(p, seed + k + 500, [...poly, poly[0]], {weight: 0.8, curve: 0, color: '#1c1e22'});
    if (r > 2.5 && col === FRAME) inkLine(p, seed + k + 700, [A, B], {weight: Math.max(0.7, r * 0.35), curve: 0, color: '#8e97a3'});
  };
  const box = (p: Painter, c: YCam, k: number, r0: number, r1: number, y0: number, y1: number, f0: number, f1: number, col: string) => {
    const faces: V3[][] = [
      [L(r0, y1, f0), L(r1, y1, f0), L(r1, y1, f1), L(r0, y1, f1)], [L(r0, y0, f0), L(r1, y0, f0), L(r1, y1, f0), L(r0, y1, f0)],
      [L(r0, y0, f1), L(r1, y0, f1), L(r1, y1, f1), L(r0, y1, f1)], [L(r0, y0, f0), L(r0, y0, f1), L(r0, y1, f1), L(r0, y1, f0)],
      [L(r1, y0, f0), L(r1, y0, f1), L(r1, y1, f1), L(r1, y1, f0)]];
    const pts = faces.flat().map((v) => camPoint(c, v)).filter((q): q is Pt => !!q);
    const h2 = hull(pts);
    if (h2.length >= 3) { hardFill(p, seed + k, col, h2); inkLine(p, seed + k + 1, [...h2, h2[0]], {weight: 0.8, curve: 0, color: '#1c1e22'}); }
  };
  // under-seat frame, seat, footplates, castors: below the sitter, painted before her
  items.push({d: 5e5, draw: (p, c) => {
    for (const sd of [-1, 1]) {
      tube(p, c, 100 + sd, L(sd * WC.seatW, WC.seat - 0.03, -0.2), L(sd * WC.seatW, WC.seat - 0.03, 0.22));
      tube(p, c, 103 + sd, L(sd * WC.seatW, WC.seat - 0.03, 0.2), L(sd * 0.12, WC.plateY + 0.004, WC.plateF - 0.01));
      tube(p, c, 106 + sd, L(sd * WC.seatW, WC.seat - 0.03, WC.castF), L(sd * WC.seatW, WC.castR * 1.6, WC.castF));
      box(p, c, 110 + sd * 4, sd * WC.seatW - 0.012, sd * WC.seatW + 0.012, 0.0, WC.castR * 2, WC.castF - WC.castR, WC.castF + WC.castR, TYRE);
      box(p, c, 120 + sd * 4, sd > 0 ? 0.01 : -0.17, sd > 0 ? 0.17 : -0.01, WC.plateY - 0.012, WC.plateY, WC.plateF - 0.07, WC.plateF + 0.07, '#7d838c');
    }
    box(p, c, 130, -WC.seatW, WC.seatW, WC.seat - 0.05, WC.seat, -0.21, 0.22, SEAT);
  }});
  const back = {d: 0, draw: (p: Painter, c: YCam) => {
    box(p, c, 140, -WC.seatW, WC.seatW, WC.seat + 0.04, WC.backTop, WC.backF - 0.03, WC.backF, CANVAS);
    // R1 FX54-11: the canvas has a stitched top edge (lighter band) so the back reads as a sling between the posts, not a flat slab
    box(p, c, 144, -WC.seatW, WC.seatW, WC.backTop - 0.045, WC.backTop, WC.backF - 0.032, WC.backF + 0.002, '#4c535e');
    for (const sd of [-1, 1]) {
      tube(p, c, 150 + sd, L(sd * (WC.seatW + 0.01), WC.seat - 0.03, WC.backF), L(sd * (WC.seatW + 0.01), WC.handleY, WC.backF - 0.04), 2.6);
      tube(p, c, 153 + sd, L(sd * (WC.seatW + 0.01), WC.handleY, WC.backF - 0.04), L(sd * (WC.seatW + 0.01), WC.handleY, WC.backF - 0.15), 4.2, '#202226');
      tube(p, c, 156 + sd, L(sd * (WC.seatW + 0.02), 0.7, WC.backF), L(sd * (WC.seatW + 0.02), 0.7, 0.16), 2.4); // armrest rail
    }
  }};
  return [...items, back, wheel(1), wheel(-1)].map((it) => it as DepthItem & {side?: number});
};

/** Resolve the chair items' depths for camera `c` (far items first) and merge them with `extra` items (the sitter, props); paints all. */
export const paintChairScene = (p: Painter, c: YCam, s: ChairPose, chair: DepthItem[], extra: DepthItem[]) => {
  const L = frame(s), d0 = camDepth(c, L(0, WC.seat, 0));
  const withD = chair.map((it, i) => {
    const side = (it as DepthItem & {side?: number}).side;
    if (it.d === 1e6) return {...it, d: Infinity};
    if (it.d === 5e5) return {...it, d: d0 + 1e3}; // below the sitter: always before her
    if (side) return {...it, d: camDepth(c, L(side * WC.halfW, WC.wheelR, WC.hubF))};
    return {...it, d: camDepth(c, L(0, 0.7, WC.backF)) + (i * 1e-6)};
  });
  [...withD, ...extra].sort((a, b) => b.d - a.d).forEach((it) => it.draw(p, c));
};
/** Depth of the sitter for `paintChairScene`: the seat centre, a hair nearer than the back rest in a front view. */
export const sitterDepth = (c: YCam, s: ChairPose) => camDepth(c, frame(s)(0, 0.75, 0.02));
