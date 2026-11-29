import type {CastDef} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {glassCues, paintInMirror} from '../kit/mirror-plane';
import {tintPainter, type Painter, type Pt} from '../kit/painter';
import {PEOPLE, type PersonId} from '../kit/people';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintFig, type Fig} from './lift-world';
import {LOBBY_MIRRORS, paintLobby} from './set-lobby';

// EDU-EP54-SHORT lobby (tale) shared by the easy shots B02-SH01, SH02, SH03, SH04, SH06 (boss-apply, W5.2): worker placements, the
// mitten-scale watch tap (`new: watch-tap`), the mirrors and the mirror-side crowd. The hard shot B02-SH05 keeps its own code.

/** A tale worker; man-shaved's hair one value step darker than his skin (viewer note M5). */
export const workerDef = (id: PersonId): CastDef => {
  const d = PEOPLE[id] as CastDef;
  return id === 'man-shaved' ? {...d, head: {...d.head, hair: '#120f0d'}} : d;
};
export const worker = (id: PersonId, at: V3, facing: [number, number], seed: number, extra: Partial<Fig> = {}): Fig => ({def: workerDef(id), at, facing, seed, shadow: 45, ...extra});

/** Point in a figure's own frame: `side` toward its RIGHT, `fwd` along its facing, `y` above the floor (m). */
export const own = (at: V3, [fx, fz]: [number, number], side: number, fwd: number, y: number): V3 => {
  const n = Math.hypot(fx, fz) || 1, x = fx / n, z = fz / n;
  return [at[0] - z * side + x * fwd, y, at[2] + x * side + z * fwd];
};
/** `new: watch-tap` at mitten scale: LEFT forearm raised across the chest, RIGHT hand on the watch. */
export const watchTap = (f: Fig): Partial<Fig> => ({
  lH: own(f.at, f.facing, -0.02, 0.18, f.def.height * 0.6),
  rH: own(f.at, f.facing, 0.03, 0.2, f.def.height * 0.645),
});

export const sortFigs = (c: YCam, figs: Fig[]) => [...figs].sort((a, b) => camDepth(c, b.at) - camDepth(c, a.at));
export const paintCrowd = (p: Painter, c: YCam, figs: Fig[]) => sortFigs(c, figs).map((g) => ({g, a: paintFig(p, c, g)}));

const MIRROR_TINT = {to: '#d6e6f2', u: 0.22};
/** Brass frame of lobby mirror `k` at scale `s` about its centre (screen quad). */
const mirrorRect = (k: number, s: number, pad = 0) => {
  const m = LOBBY_MIRRORS[k], cx = (m.x0 + m.x1) / 2, cy = (m.y0 + m.y1) / 2, w = ((m.x1 - m.x0) / 2 + pad) * s, h = ((m.y1 - m.y0) / 2 + pad) * s;
  return {z: m.z, x0: cx - w, x1: cx + w, y0: cy - h, y1: cy + h};
};
const quadOf = (c: YCam, r: {z: number; x0: number; x1: number; y0: number; y1: number}, dz = 0): Pt[] | null => {
  const q = ([[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]] as const).map(([x, y]) => camPoint(c, [x, y, r.z + dz]));
  return q.every(Boolean) ? (q as Pt[]) : null;
};
/** A mirror popping onto its panel (B02-SH04): scale `s` (0 = absent), flat glass with two sheen streaks and a sparkle `spark` 0..1. */
export const paintPopMirror = (p: Painter, c: YCam, k: number, s: number, spark: number) => {
  if (s <= 0.02) return;
  const outer = quadOf(c, mirrorRect(k, s, 0.04)), glass = quadOf(c, mirrorRect(k, s), 0.002);
  if (!outer || !glass) return;
  const seed = 55950 + k * 30;
  hardFill(p, seed, '#8a6428', outer);
  hardFill(p, seed + 1, '#cfe4ee', glass);
  const at = (u: number, v: number): Pt => { const l: Pt = [glass[3][0] + (glass[0][0] - glass[3][0]) * v, glass[3][1] + (glass[0][1] - glass[3][1]) * v];
    const r: Pt = [glass[2][0] + (glass[1][0] - glass[2][0]) * v, glass[2][1] + (glass[1][1] - glass[2][1]) * v]; return [l[0] + (r[0] - l[0]) * u, l[1] + (r[1] - l[1]) * u]; };
  hardFill(p, seed + 2, '#eef7fb', [at(0.18, 0.05), at(0.34, 0.05), at(0.74, 0.95), at(0.58, 0.95)]);
  hardFill(p, seed + 3, '#eef7fb', [at(0.42, 0.05), at(0.47, 0.05), at(0.87, 0.95), at(0.82, 0.95)]);
  inkLine(p, seed + 4, outer, {weight: 1.6, curve: 0, color: '#5b4630'});
  if (spark > 0) for (const [j, [u, v]] of ([[0.02, 0.02], [0.98, 0.14], [0.9, 1.0]] as const).entries()) {
    const q = at(u, v), r = 30 * spark * (j ? 0.7 : 1);
    hardFill(p, seed + 10 + j, '#ffffff', [[q[0], q[1] - r], [q[0] + r * 0.22, q[1] - r * 0.22], [q[0] + r, q[1]], [q[0] + r * 0.22, q[1] + r * 0.22], [q[0], q[1] + r], [q[0] - r * 0.22, q[1] + r * 0.22], [q[0] - r, q[1]], [q[0] - r * 0.22, q[1] - r * 0.22]]);
    inkLine(p, seed + 14 + j, [[q[0] - r, q[1]], [q[0] + r, q[1]]], {closed: false, weight: 0.8, color: '#b8893a'});
  }
};

/** The lobby with its three real mirrors (kit mirror plane, as B02-SH05) and the figures: room, reflections, glass, figures. */
export const paintMirrorLobby = (p: Painter, c: YCam, figs: Fig[], lit: [number, number], extraRefl: Fig[] = []) => {
  paintLobby(p, {cam: c, crowd: false, lit, pendantGlow: false});
  for (const [k, m] of LOBBY_MIRRORS.entries()) {
    const glass = quadOf(c, mirrorRect(k, 1), 0.001);
    if (glass) hardFill(p, 55880 + k, '#cfe4ee', glass);
    const quad = paintInMirror(p, c, m, MIRROR_TINT, (q, mc) => {
      paintLobby(q, {cam: mc, crowd: false, wall: false, lit, pendantGlow: false});
      paintCrowd(q, mc, [...figs, ...extraRefl]);
    });
    glassCues(p, quad, {tint: MIRROR_TINT.to, seed: 55900 + k * 20, streaks: [[0.12, 0.06, 0.08, 110]]});
    const frame = quadOf(c, mirrorRect(k, 1, 0.025), 0.003);
    if (frame) inkLine(p, 55920 + k, frame, {weight: 4, curve: 0, color: '#8a6428'});
  }
  return paintCrowd(tintPainter(p, '#6a5236', 0.12, {brush: true}), c, figs);
};

/** Soft contact shadow on the floor under world point `at` (for props, and a figure off the floor). */
export const floorShadow = (p: Painter, c: YCam, seed: number, at: V3, rx: number, op = 60) => {
  const g = camPoint(c, [at[0], 0, at[2]]);
  if (g) { const u = camUnit(c, [at[0], 0, at[2]]); washAt(p, seed, '#3b3226', op, ell(g[0], g[1], rx * u, rx * 0.2 * u, 16), 0.15, 0.2); }
};
