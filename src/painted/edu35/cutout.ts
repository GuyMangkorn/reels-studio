import type {Painter, Pt} from '../kit/painter';
import {mittenThumbSide} from '../kit/hand-gestures';
import {EG, lineW, type Xf} from './style';

// EDU-EP35-SHORT `new: egypt-cutout-rig` engine (Film, W3.1 group 1, 2026-11-22; brief VD35-04). A figure is a set of rigid flat pieces hinged at
// named pivots. Each piece holds shapes in its own local frame (pivot at the origin, a limb hanging along +y); a pose sets one angle per piece
// (degrees, positive = counter-clockwise on screen for a figure facing +x, so a hanging arm swings forward and a torso leans back). Facing −x
// mirrors the whole figure. Keys are held on twos by the caller (`onTwos`). Proposed for the kit at intake (`kit/cutout.ts`, Boss names the API).

export type M = [number, number, number, number, number, number];
const mul = (m: M, n: M): M => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const tr = (x: number, y: number): M => [1, 0, 0, 1, x, y];
const rot = (deg: number): M => {
  const a = (-deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [c, s, -s, c, 0, 0];
};
export const apply = (m: M, [x, y]: Pt): Pt => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

/** One flat shape: an opaque fill and, unless `line: false`, a carbon-black outline. `stroke` = an open line only (no fill). */
/** `outline`: an open path drawn instead of the closed outline (a limb leaves its top cap unlined, so the joint under the parent reads as one limb). */
export type Shape = {pts: Pt[]; fill?: string; line?: boolean; w?: number; stroke?: string; curve?: number; outline?: Pt[]};
/** `prop`: a held object (pen, staff, sack, flake), left out of the figure's bounding box so heights measure the body. */
export type Piece = {id: string; parent: string | null; at: Pt; z: number; prop?: boolean; shapes: Shape[] | ((ctx: PieceCtx) => Shape[])};
export type PieceCtx = {facing: 1 | -1; side: (local: 'back' | 'front') => 'right' | 'left'};
export type Rig = {pieces: Piece[]; scale?: number};
/** A pose: angle per piece, the root pivot's offset, which pieces touch the ground (their lowest point lands on the baseline) and a lift. */
export type Pose = {a: Record<string, number>; ground?: string[]; lift?: number; root?: Pt; shapes?: Record<string, Shape[]>};

/** Frame held on twos: keyed drawings change on even frames only (15 drawings a second at 30 fps). */
export const onTwos = (frame: number) => frame - (frame % 2);

/** Smooth closed outline through `pts` with rounded corners (a few points per corner), for limb and body silhouettes. */
export const capsule = (len: number, w0: number, w1: number, n = 6): Pt[] => {
  // Points: the top cap (n + 1, left → over the top → right), then the bottom cap (n + 1, right → under → left).
  const r0 = w0 / 2, r1 = w1 / 2, pts: Pt[] = [];
  for (let i = 0; i <= n; i++) { const a = Math.PI + (i / n) * Math.PI; pts.push([Math.cos(a) * r0, Math.sin(a) * r0]); }
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; pts.push([Math.cos(a) * r1, len + Math.sin(a) * r1]); }
  return pts;
};
/** A limb piece: capsule fill with the outline open at the top cap (`capsule` point order). */
export const limbShape = (len: number, w0: number, w1: number, fill: string, n = 6): Shape => {
  const pts = capsule(len, w0, w1, n);
  return {pts, fill, curve: 0.3, outline: [pts[n], ...pts.slice(n + 1), pts[0]]};
};
export const ellipse = (cx: number, cy: number, rx: number, ry: number, n = 16): Pt[] => Array.from({length: n}, (_, i) => [cx + rx * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)] as Pt);

/**
 * Mitten hand along +y from the wrist (UT14: a full figure keeps the mitten; thumb lobe plus short finger strokes). `thumbX` is the local side of
 * the thumb lobe (−1 or +1), from `thumbLocal`. `kind`: open mitten, fist (round, thumb across) or point (fist plus a straight index).
 */
export const mitten = (len: number, w: number, thumbX: 1 | -1, kind: 'open' | 'fist' | 'point', fill: string): Shape[] => {
  const t = thumbX;
  if (kind === 'open') {
    const body: Pt[] = [[-w / 2, 0], [-w / 2 - 1, len * 0.55], [-w * 0.4, len * 0.92], [0, len * 1.02], [w * 0.4, len * 0.92], [w / 2 + 1, len * 0.55], [w / 2, 0]];
    const thumb: Pt[] = [[t * w * 0.35, len * 0.12], [t * w * 0.85, len * 0.3], [t * w * 0.82, len * 0.52], [t * w * 0.42, len * 0.48]];
    return [{pts: thumb, fill}, {pts: body, fill},
      {pts: [[-t * w * 0.12, len * 0.62], [-t * w * 0.12, len * 0.92]], stroke: EG.black, w: 1.6}, {pts: [[-t * w * 0.34, len * 0.6], [-t * w * 0.34, len * 0.86]], stroke: EG.black, w: 1.6}];
  }
  const ball = ellipse(0, len * 0.42, w * 0.6, len * 0.42, 14);
  const thumb: Pt[] = [[t * w * 0.5, len * 0.2], [t * w * 0.2, len * 0.55], [-t * w * 0.25, len * 0.62], [-t * w * 0.2, len * 0.48], [t * w * 0.15, len * 0.36]];
  const out: Shape[] = [{pts: ball, fill}, {pts: thumb, fill}];
  if (kind === 'point') out.unshift({pts: [[-w * 0.16, len * 0.6], [-w * 0.18, len * 1.45], [0, len * 1.55], [w * 0.18, len * 1.45], [w * 0.16, len * 0.6]], fill});
  return out;
};

/** Local x side of the mitten's thumb (hand-drawing skill §2; `mittenThumbSide` +1 = clockwise of wrist→fingers, which is local −x when the
 *  figure faces +x; a mirrored figure flips the picture's chirality, so the sign flips with `facing`). */
export const thumbLocal = (side: 'right' | 'left', shows: 'palm' | 'back', facing: 1 | -1): 1 | -1 => (-mittenThumbSide(side, shows) * facing) as 1 | -1;

export type Placed = {box: [number, number, number, number]; pivots: Record<string, Pt>; pieceBox: Record<string, [number, number, number, number]>; at: (id: string, local: Pt) => Pt};

/**
 * Pose and paint one figure. `foot` = the figure anchor on the wall (x, baseline y); `s` = the figure's scale (hierarchic size); `facing` mirrors.
 * Returns the screen bounding box and each piece's pivot on screen (contact and measure checks). `dry` skips painting.
 */
export const drawFigure = (p: Painter, xf: Xf, rig: Rig, pose: Pose, o: {foot: Pt; s?: number; facing?: 1 | -1; id?: number; dry?: boolean; lineScale?: number}): Placed => {
  const s = (o.s ?? 1) * (rig.scale ?? 1), facing = o.facing ?? 1;
  const ctx: PieceCtx = {facing, side: (local) => ((local === 'back') === (facing > 0) ? 'right' : 'left')};
  const world: Record<string, M> = {};
  const byId = Object.fromEntries(rig.pieces.map((q) => [q.id, q]));
  const solve = (id: string): M => {
    if (world[id]) return world[id];
    const q = byId[id];
    const base = q.parent ? solve(q.parent) : tr(...(pose.root ?? [0, 0]));
    return (world[id] = mul(mul(base, tr(q.at[0], q.at[1])), rot(pose.a[id] ?? 0)));
  };
  rig.pieces.forEach((q) => solve(q.id));
  const shapesOf = (q: Piece) => pose.shapes?.[q.id] ?? (typeof q.shapes === 'function' ? q.shapes(ctx) : q.shapes);
  // Ground: the lowest point of the named pieces sits on the baseline (y 0 in figure space), minus the lift.
  let dy = 0;
  if (pose.ground?.length) {
    let maxY = -Infinity;
    for (const id of pose.ground) for (const sh of shapesOf(byId[id])) if (sh.fill) for (const pt of sh.pts) maxY = Math.max(maxY, apply(world[id], pt)[1]);
    dy = -maxY;
  }
  dy -= pose.lift ?? 0;
  const toWall = (pt: Pt): Pt => [o.foot[0] + facing * s * pt[0], o.foot[1] + s * (pt[1] + dy)];
  const box: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
  const pieceBox: Placed['pieceBox'] = {};
  const pivots: Record<string, Pt> = {};
  const order = [...rig.pieces].sort((a, b) => a.z - b.z);
  let n = 0;
  for (const q of order) {
    const m = world[q.id];
    pivots[q.id] = xf.pt(toWall(apply(m, [0, 0])));
    const pb: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const sh of shapesOf(q)) {
      const pts = sh.pts.map((pt) => xf.pt(toWall(apply(m, pt))));
      if (sh.fill && !q.prop) for (const [x, y] of pts) { box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); pb[0] = Math.min(pb[0], x); pb[1] = Math.min(pb[1], y); pb[2] = Math.max(pb[2], x); pb[3] = Math.max(pb[3], y); }
      if (o.dry) continue;
      const w = (sh.w ?? 2.6) * s * xf.k * (o.lineScale ?? 1);
      if (sh.fill) {
        p.flat(sh.fill, pts);
        if (sh.line !== false) {
          p.ink((o.id ?? 0) * 400 + n++, 'rotring', EG.black, lineW(w));
          p.brush.spline(sh.outline ? sh.outline.map((pt) => xf.pt(toWall(apply(m, pt)))) : [...pts, pts[0]], sh.curve ?? 0.35);
        }
      } else if (sh.stroke) {
        p.ink((o.id ?? 0) * 400 + n++, 'rotring', sh.stroke, lineW(w)); p.brush.spline(pts, sh.curve ?? 0.35);
      }
    }
    pieceBox[q.id] = pb;
  }
  return {box, pivots, pieceBox, at: (id, local) => xf.pt(toWall(apply(world[id], local)))};
};
