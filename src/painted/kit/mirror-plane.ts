import {clipConvex} from './clip-circle';
import {glaze, hardFill} from './draw';
import {tintPainter, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoly, type YCam} from './ycam';

// Planar mirror on the kit yaw camera (KIT D1, Boss W5.2 EDU-EP54-SHORT, 29 Nov 2026; brief VD54-05; promoted on its second use per
// ENV-P01: the EP54 lift mirror and the EP54 lobby mirror wall). A flat mirror on the plane z = Z shows the world as a camera reflected
// through that plane sees it, flipped left-right: the image of world point v under camera c is the picture of v under `mirrorCam(c, Z)`,
// x-flipped about the frame centre (x -> 1080 - x; exact while `cx` is mirrored too). So a set painter that takes a camera paints its own
// reflection unchanged: figures facing the mirror come out as front cards drawn mirror-reversed (their RIGHT hand on the screen side of
// the reflected face where the real RIGHT hand is), the "opposite view, mirrored card" rule of VD54-05, with no hand reversal.
// Paint order: world behind the camera's side of the glass (the scene painter, without the mirror wall) -> `paintInMirror` (the
// reflected world clipped to the glass quad, tinted cool) -> `glassCues` (glaze, sheen streaks off faces, bevel) -> real foreground.

/** A rectangular mirror on the plane z = `z` (glass x0..x1, y0..y1, metres). */
export type MirrorZ = {z: number; x0: number; x1: number; y0: number; y1: number};
export const W_PIC = 1080;

/** The camera reflected through the plane z = Z: position mirrored, yaw -> pi - yaw, principal offset negated. */
export const mirrorCam = (c: YCam, Z: number): YCam => ({...c, z: 2 * Z - c.z, yaw: Math.PI - c.yaw, cx: -(c.cx ?? 0)});
/** Image of a world point in the mirror plane z = Z. */
export const reflectZ = (Z: number) => ([x, y, z]: V3): V3 => [x, y, 2 * Z - z];
/** The glass quad on screen: [bottom-left, bottom-right, top-right, top-left] in world terms (x0 then x1). */
export const mirrorQuadZ = (c: YCam, m: MirrorZ): Pt[] => camPoly(c, [[m.x0, m.y0, m.z], [m.x1, m.y0, m.z], [m.x1, m.y1, m.z], [m.x0, m.y1, m.z]]);

/** A painter whose polygons and ink splines stay inside convex screen polygon `poly` (washes and flats too). */
export const clipTo = (p: Painter, poly: Pt[]): Painter => {
  const n = poly.length, sgn = Math.sign((poly[1][0] - poly[0][0]) * (poly[2][1] - poly[0][1]) - (poly[1][1] - poly[0][1]) * (poly[2][0] - poly[0][0])) || 1;
  const inside = (q: Pt) => poly.every((a, i) => { const b = poly[(i + 1) % n]; return sgn * ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) >= 0; });
  const raw = p.brush as unknown as Record<string | symbol, unknown>;
  const brush = new Proxy(raw, {get: (t, k) => {
    const v = Reflect.get(t, k, t);
    if (typeof v !== 'function') return v;
    if (k === 'polygon') return (pts: Pt[]) => { const q = clipConvex(pts, poly); if (q.length >= 3) v.call(t, q); };
    if (k === 'spline') return (pts: Pt[], curv?: number) => {
      let run: Pt[] = [];
      const flush = () => { if (run.length >= 2) v.call(t, run, curv); run = []; };
      for (const q of pts) { if (inside(q)) run.push(q); else flush(); }
      flush();
    };
    return v.bind(t);
  }}) as unknown as Painter['brush'];
  return {...p, brush, layer: (a, base) => clipTo(p.layer(a, base), poly),
    wash: (col, op, pts, bleed, tex) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.wash(col, op, k, bleed, tex); },
    flat: (col, pts) => { const k = clipConvex(pts, poly); if (k.length >= 3) p.flat(col, k); }};
};

/**
 * Paint the reflected world inside the glass. `paint(q, mc)` is the scene painter run through the reflected camera on a painter that is
 * flipped about the frame centre, clipped to the glass and tinted toward `tint` by `u` (the mirror is the cool, lifted surface). The
 * painter must leave out the mirror's own wall (the reflected camera stands behind it). Returns the glass quad on screen.
 */
export const paintInMirror = (p: Painter, c: YCam, m: MirrorZ, tint: {to: string; u: number}, paint: (q: Painter, mc: YCam) => void): Pt[] => {
  const quad = mirrorQuadZ(c, m);
  if (quad.length < 3) return quad;
  const flipQuad = quad.map(([x, y]): Pt => [W_PIC - x, y]);
  const q = tintPainter(clipTo(p, flipQuad), tint.to, tint.u, {brush: true});
  p.brush.push(); p.brush.translate(W_PIC, 0); p.brush.scale(-1, 1);
  paint(q, mirrorCam(c, m.z));
  p.brush.pop();
  return quad;
};
/** A point painted by `paintInMirror` (picture of v under the reflected camera) back in real screen space. */
export const unflip = ([x, y]: Pt): Pt => [W_PIC - x, y];

export type GlassCues = {tint: string; sheen?: string; frame?: string; draft?: boolean; seed: number;
  /** Streaks as [u0 on the top edge, width, v0 on the left edge, opacity] in glass coordinates ((0, 0) top-left, (1, 1) bottom-right). */
  streaks?: [number, number, number, number][]; glazeOp?: number};
/** Glass cues over a mirror quad (zq order): cool glaze, sheen streaks slanting to the left edge (keep them off faces:
 *  DF-20261030-painted-glass-sheen-veil), a bright bevel inside the top and left edges, a cool line inside the bottom and right. */
export const glassCues = (p: Painter, quad: Pt[], o: GlassCues) => {
  if (quad.length < 4) return;
  const cp = clipTo(p, quad), S = o.seed;
  glaze(p, S, o.tint, o.glazeOp ?? (o.draft ? 26 : 34), quad, {bleed: 0.02, border: 0.1, split: 0});
  const [bl, br, tr, tl] = quad, at = (u: number, v: number): Pt => {
    const top: Pt = [tl[0] + (tr[0] - tl[0]) * u, tl[1] + (tr[1] - tl[1]) * u], bot: Pt = [bl[0] + (br[0] - bl[0]) * u, bl[1] + (br[1] - bl[1]) * u];
    return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v];
  };
  const fillA = (seed: number, col: string, pts: Pt[], op: number) => hardFill({...cp, alpha: cp.alpha * (op / 255)}, seed, col, pts);
  (o.streaks ?? []).forEach(([u0, w, v0, op], k) => fillA(S + 10 + k, o.sheen ?? '#ffffff', [at(u0, -0.02), at(u0 + w, -0.02), at(-0.02, v0 + w * 1.6), at(-0.02, v0)], op));
  fillA(S + 15, '#ffffff', [at(0, 0), at(1, 0), at(1, 0.012), at(0.008, 0.012), at(0.008, 1), at(0, 1)], 200);
  fillA(S + 16, '#5d6e7a', [at(0, 0.99), at(1, 0.99), at(1, 1), at(0, 1)], 160);
  fillA(S + 17, '#5d6e7a', [at(0.993, 0), at(1, 0), at(1, 1), at(0.993, 1)], 160);
};
/** Point (u, v) of a mirror quad in glass coordinates. */
export const glassAt = (quad: Pt[], u: number, v: number): Pt => {
  const [bl, br, tr, tl] = quad;
  const top: Pt = [tl[0] + (tr[0] - tl[0]) * u, tl[1] + (tr[1] - tl[1]) * u], bot: Pt = [bl[0] + (br[0] - bl[0]) * u, bl[1] + (br[1] - bl[1]) * u];
  return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v];
};
export const insideQuad = (quad: Pt[], q: Pt) => clipConvex([[q[0] - 0.5, q[1] - 0.5], [q[0] + 0.5, q[1] - 0.5], [q[0] + 0.5, q[1] + 0.5]], quad).length >= 3;
