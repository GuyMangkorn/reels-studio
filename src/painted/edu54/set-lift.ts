import {clipConvex} from '../kit/clip-circle';
import {type FigAnchors} from '../kit/cast';
import {glaze, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {hash} from '../kit/hash';
import {tintPainter, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {TEE, teeExtras} from './cast54';

// EDU-EP54-SHORT SET-LIFT (Film W3.1 look pass, 29 Nov 2026; EDU-EP54-BRIEF-R1 "Set plans / SET-LIFT", VD54-05 reflection).
// Look-defining prototype in its production owner module (docs/film-visual-brief-workflow.md#look-assets); Boss hardens it at W5.2.
// Space Oℓ: origin on the car floor at its centre, +x right seen from the doors looking in, +y up, +z toward the doors. Yaw 0 looks -z
// (at the mirror). The mirror MIR lies on the rear wall z = -0.70; the image of a point is (x, y, -1.40 - z) (`mirrored`).
// Reflection paint order (VD54-05): reflected door wall and side walls -> reflected figures (front card mirrored left-right) -> cool
// glaze and sheen -> frame. Real figures in front of the mirror are painted after the quad. Straight bars are flat fills
// (DF-20261030-painted-straight-bars); the sheen stays low over faces (DF-20261030-painted-glass-sheen-veil).

export const LIFT = {x0: -0.55, x1: 0.55, z0: -0.7, z1: 0.7, h: 2.25, mir: {x0: -0.5, x1: 0.5, y0: 0.85, y1: 2.1}, door: {x: 0.4, h: 2.1}} as const;
/** TEE-M as built in the look pass (LF54-01): x +0.15, z -0.15 instead of the brief's (-0.25, -0.30) (0.55 m from the glass: the reflected hand clears his real head, v6), so CAM-OTS can stand over his LEFT shoulder (see
 *  `CAM_OTS_0` in look.tsx): from his right, the raised RIGHT elbow sits on the sight line to the reflected face (v1 sheet). */
/** Fix round 1 (LF54-04, F2): x +0.22 (was +0.15), so the high CAM-OTS lens sees more parallax between him and his image and the
 *  reflected elbow clears his real head; the raised RIGHT elbow stays 0.03 m inside the right wall. */
export const TEE_M: V3 = [0.22, 0, -0.15];
/** Hair-smooth arm (`new: hair-smooth`, action line B01-SH01), RIGHT arm, offsets from the ground point in Oℓ for a figure facing -z (his
 *  RIGHT is +x): elbow up and out to his right, palm flat on the right side of the crown. Bones 0.25 / 0.25 m (BONE 0.26). */
/** Not used by the look frames (v5: the kit's two-bone solve from this hand put the arm straight up, reading "hand raised"); kept for
 *  Boss's world-arm build. The looks use pose P04 as drawn by the kit (hand on the crown, elbow out). */
export const HAIR_ARM = {E: [0.29, 1.66, -0.12] as V3, H: [0.1, 1.79, -0.03] as V3};
export const mirrored = ([x, y, z]: V3): V3 => [x, y, -1.4 - z];

export type LiftPal = {wall: string; wallTop: string; wallLow: string; seam: string; floor: string; speck: string; ceil: string; light: string;
  rail: string; railHi: string; kick: string; frame: string; door: string; doorWall: string; mirTint: string; mirU: number; sheen: string};
export const LIFT_PAL: LiftPal = {wall: '#c4ad86', wallTop: '#d9c6a0', wallLow: '#9e8865', seam: '#6f5c42', floor: '#383533', speck: '#6a655e',
  ceil: '#e9dcbf', light: '#fff6e2', rail: '#cdbb94', railHi: '#f3e8cf', kick: '#a38f6c', frame: '#8e7d60', door: '#b9a682', doorWall: '#c9b896',
  mirTint: '#e3edf3', mirU: 0.14, sheen: '#ffffff'};
/** TH-LIFT-C: warmer walls, cooler mirror. */
export const LIFT_PAL_WARM: LiftPal = {...LIFT_PAL, wall: '#c99c62', wallTop: '#ddb57c', wallLow: '#9a7246', seam: '#6a4a2c', rail: '#d3ad74', railHi: '#f3dcb0',
  kick: '#a9804f', frame: '#87683f', door: '#bf9864', doorWall: '#cfa774', mirTint: '#d6e6f2', mirU: 0.26};

export type LiftOpts = {pal?: LiftPal; draft?: boolean; seed?: number; floor?: string};

const deg = (d: number) => (d * Math.PI) / 180;
/** Lens line `pos (x, y, z), yaw, pitch, f, hy` (degrees) as a YCam. */
export const lens = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number): YCam => ({x, y, z, yaw: deg(yaw), pitch: deg(pitch), f, hy, near: 0.05});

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

export type Ctx = {p: Painter; c: YCam; refl: boolean; pal: LiftPal; draft: boolean; S: number};
const P = (x: Ctx, pts: V3[]) => camPoly(x.c, x.refl ? pts.map(mirrored) : pts);
const fill = (x: Ctx, s: number, col: string, pts: V3[]) => { const q = P(x, pts); if (q.length >= 3) hardFill(x.p, x.S + s, col, q); };
const wash = (x: Ctx, s: number, col: string, op: number, pts: V3[]) => { const q = P(x, pts); if (q.length >= 3) washAt(x.p, x.S + s, col, op, q, 0.12, 0.35); };
/** Quad on the plane x = const between z0..z1 and y0..y1. */
const xq = (X: number, z0: number, z1: number, y0: number, y1: number): V3[] => [[X, y0, z0], [X, y0, z1], [X, y1, z1], [X, y1, z0]];
const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];

const paintFloor = (x: Ctx) => {
  const {x0, x1, z0, z1} = LIFT;
  fill(x, 1, x.pal.floor, yq(0, x0, x1, z0, z1));
  if (!x.draft) {
    for (let i = 0; i < 140; i++) {
      const px = x0 + 0.02 + hash(x.S + i * 3) * (x1 - x0 - 0.04), pz = z0 + 0.02 + hash(x.S + i * 3 + 1) * (z1 - z0 - 0.04), r = 0.006 + hash(x.S + i * 3 + 2) * 0.01;
      wash(x, 100 + i, i % 3 ? x.pal.speck : '#1f1d1c', 120, yq(0.001, px - r, px + r, pz - r, pz + r));
    }
    // ceiling light pooled on the granite
    wash(x, 300, '#8a7f70', 70, yq(0.002, -0.35, 0.35, -0.45, 0.4));
  }
  fill(x, 2, '#272524', yq(0.003, x0, x1, -0.004, 0.004));
};

const paintCeiling = (x: Ctx) => {
  const {x0, x1, z0, z1, h} = LIFT;
  fill(x, 10, x.pal.ceil, yq(h, x0, x1, z0, z1));
  fill(x, 11, x.refl ? x.pal.light : x.pal.ceil, yq(h - 0.002, -0.45, 0.45, -0.55, 0.55));
  if (!x.draft) for (let i = -2; i <= 2; i++) fill(x, 12 + i, '#efe2c4', yq(h - 0.003, -0.45, 0.45, i * 0.22 - 0.004, i * 0.22 + 0.004));
};

/** A side wall (x = X): three panels, seams at z +-0.23, brushed vertical streaks, the light falling off downward. */
const paintSideWall = (x: Ctx, X: number, s: number) => {
  const {z0, z1, h} = LIFT, edges = [z0, -0.23, 0.23, z1];
  for (let i = 0; i < 3; i++) {
    const a = edges[i], b = edges[i + 1];
    fill(x, s + i * 20, x.pal.wall, xq(X, a, b, 0, h));
    fill(x, s + i * 20 + 1, x.pal.wallTop, xq(X, a, b, 1.75, h));
    fill(x, s + i * 20 + 2, x.pal.wallLow, xq(X, a, b, 0, 0.45));
    if (!x.draft) {
      for (let k = 0; k < 7; k++) {
        const zz = a + (b - a) * (0.08 + 0.84 * hash(x.S + s + i * 31 + k)), w = 0.004 + 0.006 * hash(x.S + s + i * 31 + k + 9);
        wash(x, s + i * 20 + 3 + k, k % 2 ? x.pal.wallTop : x.pal.wallLow, 55, xq(X, zz - w, zz + w, 0.1, h - 0.1));
      }
    }
  }
  for (const zz of [-0.23, 0.23]) fill(x, s + 70 + (zz > 0 ? 1 : 0), x.pal.seam, xq(X, zz - 0.004, zz + 0.004, 0, h));
};

/** Handrail on the wall x = X (round 0.035 tube at y 0.90, z -0.55..+0.45, 0.04 off the wall) with two brackets. */
const paintRail = (x: Ctx, X: number, s: number) => {
  const xr = X + (X > 0 ? -0.04 : 0.04);
  for (const zz of [-0.5, 0.4]) fill(x, s + (zz > 0 ? 1 : 0), x.pal.seam, [[X, 0.885, zz - 0.012], [xr, 0.885, zz - 0.012], [xr, 0.915, zz + 0.012], [X, 0.915, zz + 0.012]]);
  fill(x, s + 2, x.pal.rail, [[xr, 0.8825, -0.55], [xr, 0.8825, 0.45], [xr, 0.9175, 0.45], [xr, 0.9175, -0.55]]);
  fill(x, s + 3, x.pal.railHi, [[xr, 0.909, -0.55], [xr, 0.909, 0.45], [xr, 0.915, 0.45], [xr, 0.915, -0.55]]);
};

/** The car operating panel on the right wall: steel plate, display, two columns of buttons 1-12, `9` lit amber. */
const paintCop = (x: Ctx, s: number, litSet: number[] = [9]) => {
  const X = 0.545;
  fill(x, s, '#a9a49a', xq(X, 0.38, 0.58, 0.95, 1.5));
  fill(x, s + 1, '#1b1c1f', xq(X - 0.001, 0.43, 0.53, 1.425, 1.475));
  for (let n = 1; n <= 12; n++) {
    const row = Math.floor((n - 1) / 2), col = (n - 1) % 2, zz = 0.44 + col * 0.08, yy = 1.0 + row * 0.07, r = 0.015, lit = litSet.includes(n);
    fill(x, s + 2 + n, lit ? '#ffb43a' : '#d8d4cc', xq(X - 0.002, zz - r, zz + r, yy - r, yy + r));
  }
};

const SEG: Record<string, string> = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'};
/** A seven-segment digit on the door wall plane (z = Z), read from inside facing the doors (its own right is -x), centre (cx, cy), height hgt. */
const paintDigit = (x: Ctx, s: number, d: string, cx: number, cy: number, hgt: number, Z: number, col: string) => {
  const w = hgt * 0.5, t = hgt * 0.13, R = (u: number) => cx - u; // u measured toward the digit's own right
  const segs: Record<string, [number, number, number, number]> = {
    a: [-w / 2, w / 2, hgt / 2 - t, hgt / 2], g: [-w / 2, w / 2, -t / 2, t / 2], d: [-w / 2, w / 2, -hgt / 2, -hgt / 2 + t],
    f: [-w / 2, -w / 2 + t, 0, hgt / 2], b: [w / 2 - t, w / 2, 0, hgt / 2], e: [-w / 2, -w / 2 + t, -hgt / 2, 0], c: [w / 2 - t, w / 2, -hgt / 2, 0]};
  [...(SEG[d] ?? '')].forEach((k, i) => { const [u0, u1, v0, v1] = segs[k]; fill(x, s + i, col, zq(Z, R(u1), R(u0), cy + v0, cy + v1)); });
};

/** The door wall (z = +0.70), only ever seen in the mirror from the CAM-OTS lenses: closed centre-opening doors, the sill, the indicator. */
const paintDoorWall = (x: Ctx, s: number, floor: string) => {
  const {x0, x1, h, z1} = LIFT, D = LIFT.door, Z = z1;
  fill(x, s, x.pal.doorWall, zq(Z, x0, x1, 0, h));
  fill(x, s + 1, x.pal.door, zq(Z - 0.002, -D.x, D.x, 0, D.h));
  if (!x.draft) for (const xx of [-0.3, -0.1, 0.1, 0.3]) wash(x, s + 2 + Math.round(xx * 10), x.pal.wallTop, 60, zq(Z - 0.003, xx - 0.01, xx + 0.01, 0.1, D.h - 0.1));
  fill(x, s + 8, x.pal.seam, zq(Z - 0.004, -0.004, 0.004, 0, D.h));
  fill(x, s + 9, x.pal.frame, zq(Z - 0.003, -D.x - 0.03, -D.x, 0, D.h + 0.03));
  fill(x, s + 10, x.pal.frame, zq(Z - 0.003, D.x, D.x + 0.03, 0, D.h + 0.03));
  fill(x, s + 11, x.pal.frame, zq(Z - 0.003, -D.x - 0.03, D.x + 0.03, D.h, D.h + 0.03));
  fill(x, s + 12, '#b8bcc0', yq(0.004, -D.x, D.x, 0.66, 0.74));
  fill(x, s + 13, '#141518', zq(Z - 0.005, -0.12, 0.12, 2.13, 2.23));
  paintDigit(x, s + 20, floor, -0.02, 2.18, 0.07, Z - 0.006, '#ffb43a');
  // up arrow on the digit's left (+x side seen from inside)
  fill(x, s + 30, '#ffb43a', [[0.08, 2.155, Z - 0.006], [0.06, 2.155, Z - 0.006], [0.07, 2.205, Z - 0.006]]);
};

/** The rear wall around the mirror: kick panel below, strips beside and above. */
const paintRearWall = (x: Ctx, s: number) => {
  const {x0, x1, z0, h} = LIFT, M = LIFT.mir;
  fill(x, s, x.pal.wall, zq(z0, x0, x1, 0, h));
  fill(x, s + 1, x.pal.wallTop, zq(z0, x0, x1, M.y1, h));
  fill(x, s + 2, x.pal.kick, zq(z0, x0, x1, 0, M.y0));
  if (!x.draft) for (let k = 0; k < 9; k++) {
    const xx = x0 + 0.06 + (x1 - x0 - 0.12) * (k / 8);
    wash(x, s + 3 + k, k % 2 ? x.pal.wallLow : x.pal.wallTop, 50, zq(z0, xx - 0.006, xx + 0.006, 0.05, M.y0 - 0.05));
  }
};

/** Mirror quad on screen (MIR on the rear wall). */
export const mirrorQuad = (c: YCam): Pt[] => {
  const M = LIFT.mir;
  return camPoly(c, zq(LIFT.z0, M.x0, M.x1, M.y0, M.y1));
};

export type TeeLook = {at?: V3; pose?: 'P04' | 'P01' | 'P09'; face?: 'smug' | 'angry' | 'happy' | 'neutral'; /** world RIGHT arm (offsets from `at`) */ arm?: {E: V3; H: V3} | null};
export type LiftShot = {cam: YCam; opts?: LiftOpts; tee?: TeeLook | null; floor?: string};

/** The whole CAM-OTS frame: the car seen toward the mirror, the reflected car and Tee inside the mirror, real Tee from behind in front. */
export const paintLiftOts = (p: Painter, s: LiftShot): {refl?: FigAnchors | null; real?: FigAnchors | null; quad: Pt[]} => {
  const c = s.cam, pal = s.opts?.pal ?? LIFT_PAL, draft = !!s.opts?.draft, S = (s.opts?.seed ?? 0) + 54000, floor = s.floor ?? '8';
  const d: Ctx = {p, c, refl: false, pal, draft, S};
  paintCeiling(d);
  paintFloor(d);
  paintSideWall(d, LIFT.x0, 400);
  paintSideWall(d, LIFT.x1, 500);
  paintCop(d, 600);
  paintRearWall(d, 700);
  paintRail(d, LIFT.x0, 760);
  paintRail(d, LIFT.x1, 770);
  // --- inside the mirror: the same car mirrored, cooled and lifted a value step (the brightest large area) ---
  const quad = mirrorQuad(c), cp = clipTo(p, quad);
  const mp = tintPainter(cp, pal.mirTint, pal.mirU, {brush: true});
  const r: Ctx = {p: mp, c, refl: true, pal, draft, S: S + 2000};
  paintDoorWall(r, 800, floor);
  paintCeiling(r);
  paintFloor(r);
  paintSideWall(r, LIFT.x0, 400);
  paintSideWall(r, LIFT.x1, 500);
  paintCop(r, 600);
  paintRail(r, LIFT.x0, 760);
  paintRail(r, LIFT.x1, 770);
  let refl: FigAnchors | null | undefined, real: FigAnchors | null | undefined;
  const tee = s.tee === null ? null : {at: TEE_M, pose: 'P04' as const, face: 'smug' as const, arm: null as {E: V3; H: V3} | null, ...s.tee};
  const off = (o: V3): V3 => tee ? [tee.at[0] + o[0], tee.at[1] + o[1], tee.at[2] + o[2]] : o;
  if (tee) {
    // reflected Tee: front card at the mirrored ground point, flipped left-right about its own ground x, so his RIGHT hand sits screen right
    const at = mirrored(tee.at), g = camPoint(c, at);
    if (g) {
      const flipQuad = quad.map(([qx, qy]): Pt => [2 * g[0] - qx, qy]);
      const fp = tintPainter(clipTo(p, flipQuad), pal.mirTint, pal.mirU * 0.7, {brush: true});
      p.brush.push(); p.brush.translate(2 * g[0], 0); p.brush.scale(-1, 1);
      // one world hand for both: the reflected hand is its mirror image, pre-flipped into the card's flipped space; elbow = kit solve
      const fl = (v: V3) => { const q = camPoint(c, mirrored(off(v))); return q ? ([2 * g[0] - q[0], q[1]] as Pt) : null; };
      const rH = tee.arm && fl(tee.arm.H);
      refl = paintFigureAt(fp, c, TEE, {at, view: 'front', pose: tee.pose, face: tee.face, t: 0, seed: 54100, shadow: {op: 40}, pitchCue: false,
        ...(rH ? {fig: {rArm: {to: rH, exact: true}}} : {}),
        held: (q, a, u) => teeExtras(q, a, u)});
      p.brush.pop();
      if (refl) refl = {...refl, head: [2 * g[0] - refl.head[0], refl.head[1]], rHand: [2 * g[0] - refl.rHand[0], refl.rHand[1]], lHand: [2 * g[0] - refl.lHand[0], refl.lHand[1]]};
    }
  }
  // cool glaze over the whole glass, then the mirror cues (fix round 1, F3: at r1 the sheen band ran upward out of the glass and the pane
  // read as an opening): two bright diagonal streaks in the upper-left corner and one in the lower-left, all off the reflected face and
  // body (DF-20261030-painted-glass-sheen-veil: nothing over a face), and a bright bevel along the glass's top and left edges.
  if (quad.length >= 3) {
    glaze(p, S + 900, pal.mirTint, draft ? 26 : 34, quad, {bleed: 0.02, border: 0.1, split: 0});
    // quad = [bottom-left, bottom-right, top-right, top-left] (zq order); (u, v) = (0, 0) top-left, (1, 1) bottom-right of the glass
    const [bl, br, tr, tl] = quad, at = (u: number, v: number): Pt => {
      const top: Pt = [tl[0] + (tr[0] - tl[0]) * u, tl[1] + (tr[1] - tl[1]) * u], bot: Pt = [bl[0] + (br[0] - bl[0]) * u, bl[1] + (br[1] - bl[1]) * u];
      return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v];
    };
    const fillA = (seed: number, col: string, pts: Pt[], op: number) => hardFill({...cp, alpha: cp.alpha * (op / 255)}, seed, col, pts);
    // a streak from the top edge (u0 .. u0 + w) slanting down-left to the left edge (v0 .. v0 + w * k)
    const streak = (u0: number, w: number, v0: number, op: number, k: number) =>
      fillA(S + 910 + k, pal.sheen, [at(u0, -0.02), at(u0 + w, -0.02), at(-0.02, v0 + w * 1.6), at(-0.02, v0)], op);
    streak(0.2, 0.07, 0.24, draft ? 120 : 130, 0);
    streak(0.31, 0.025, 0.42, draft ? 100 : 110, 1);
    // lower-left streak between the reflected rail and the frame
    fillA(S + 913, pal.sheen, [at(0.17, 0.7), at(0.22, 0.7), at(0.04, 1.02), at(-0.01, 1.02)], draft ? 90 : 100);
    // bevel: a bright line inside the top and left edges, a cool shadow line inside the bottom and right
    fillA(S + 915, '#ffffff', [at(0, 0), at(1, 0), at(1, 0.012), at(0.008, 0.012), at(0.008, 1), at(0, 1)], 200);
    fillA(S + 916, '#5d6e7a', [at(0, 0.99), at(1, 0.99), at(1, 1), at(0, 1)], 160);
    fillA(S + 917, '#5d6e7a', [at(0.993, 0), at(1, 0), at(1, 1), at(0.993, 1)], 160);
    // steel frame
    const M = LIFT.mir, f = 0.02, fr = (s2: number, pts: V3[]) => fill(d, s2, pal.frame, pts);
    fr(950, zq(LIFT.z0 + 0.003, M.x0 - f, M.x1 + f, M.y0 - f, M.y0));
    fr(951, zq(LIFT.z0 + 0.003, M.x0 - f, M.x1 + f, M.y1, M.y1 + f));
    fr(952, zq(LIFT.z0 + 0.003, M.x0 - f, M.x0, M.y0, M.y1));
    fr(953, zq(LIFT.z0 + 0.003, M.x1, M.x1 + f, M.y0, M.y1));
    if (!draft) inkLine(p, S + 960, quad, {weight: 1.3, curve: 0, color: '#4d4232'});
  }
  if (tee) {
    // real Tee from behind, foreground: the same shirt, skin and hair as his reflection, one small value step down (fix round 1, F1: at
    // r1 a 0.6 tint toward #2c2420 turned the white shirt grey and the skin and hair near black, so the two read as two different men)
    const dark = tintPainter(p, '#5a4a40', 0.16, {brush: true});
    // the elbow is the kit's own two-bone solve from its card shoulder (AN04: a world elbow drew the upper arm 1.47x the forearm, v4)
    const H = tee.arm && camPoint(c, off(tee.arm.H));
    real = paintFigureAt(dark, c, TEE, {at: tee.at, view: 'back', pose: tee.pose, face: tee.face, t: 0, seed: 54100, shadow: {op: 70}, pitchCue: false,
      ...(H ? {fig: {rArm: {to: H, exact: true}}} : {})});
  }
  void camUnit;
  return {refl, real, quad};
};

/** Boss W5.2 (29 Nov 2026): the private set parts, exported for the shot world painter (`lift-world.ts`); the look frames above are unchanged. */
export const LIFT_PARTS = {paintFloor, paintCeiling, paintSideWall, paintRail, paintCop, paintDigit, paintRearWall, fill, wash, xq, yq, zq};
