import {paintFigureAt} from '../../kit/figure-at';
import {camPoint} from '../../kit/ycam';
import {blobB0401, BLOB_THIGH, NOOP_PAINTER, paintBlob} from '../blob63';
import {lens, PAL63, PONG_GYM, paintHeadband} from '../cast63';
import {GYM_PAL, paintGym, paintGymNear} from '../set-gym';
import type {Pt} from '../../kit/painter';
import type {GradedPic63} from '../grade63';
import {camLine, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B04-SH01 [762, 853), 91 f (Boss H4, 5 Dec 2026; EDU-EP63-BOARD-R3 incl. K0 conflict pass K0-2): day one again, replay grade,
// Pong frozen in the B02-SH02 flex (P22, `smug`, a slow breath only). LACTIC (`new: LACTIC blob`, `blob63.ts` `blobB0401`) peeks out of his
// LEFT thigh at (-0.33, 0.45, 0.10) on "กรดแลคติก" (local 16-22), the suitcase pops in on the zip (45), it hops to the floor at
// (-0.30, 0, 0.60) (45-52), waves 52-70, toddles -x along z 0.60 from 60 and is out of frame left by 86, looks back at the lens 64-70.
// Camera CAM-GYM-MIRROR-PONG (-0.40, 1.40, 2.20) -> (-0.55, 1.20, 2.10), f 1350, hy 440 -> 500, slow straight push over the shot.
// Grade: `replay` (D5, cooler, about 30 % desaturated) by the picture stage (`grade63.tsx`, batch H1); the blob is to stay at full colour
// (BRIEF-R1), so its bounds are logged as `keep` for the grade's mask.

const CAM0 = lens(-0.4, 1.4, 2.2, 0, 0, 1350, 440), CAM1 = lens(-0.55, 1.2, 2.1, 0, 0, 1350, 500);
const r1 = (n: number) => Math.round(n);

/** Convex hull (monotone chain) of the points, each pushed out by `pad` px (Minkowski sum with a 12-gon: exact outward offset of the hull). */
export const paddedHull = (pts: Pt[], pad = 4): Pt[] => {
  const q = pts.flatMap(([x, y]) => Array.from({length: 12}, (_, i): Pt => [x + pad * Math.cos((i / 12) * 2 * Math.PI), y + pad * Math.sin((i / 12) * 2 * Math.PI)]))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (arr: Pt[]) => { const h: Pt[] = []; for (const pt of arr) { while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], pt) <= 0) h.pop(); h.push(pt); } h.pop(); return h; };
  return q.length < 3 ? [] : [...half(q), ...half([...q].reverse())];
};

export const shot: ShotFn63 = (local): GradedPic63 => {
  const c = camLine(CAM0, CAM1, local, 0, 90), G = 762 + local;
  // R4-09: the grade's full-colour hole is the convex hull of the blob's drawn outline pushed out 4 px (one polygon), on frames where it is drawn.
  // The Pic63 is built before paint, so the outline comes from a dry run of `paintBlob` on a no-op painter (same state, same camera).
  const s = blobB0401(local, camPoint(c, BLOB_THIGH)?.[1]), dry = paintBlob(NOOP_PAINTER, c, s);
  const hull0 = dry && dry.outline.length > 2 ? paddedHull(dry.outline) : [];
  // not yet drawn (emerge 0: only a clipped sliver below the thigh line): no hole
  const hull = hull0.length > 2 && Math.max(...hull0.map((q) => q[1])) - Math.min(...hull0.map((q) => q[1])) > 20 ? hull0 : [];
  return {paper: GYM_PAL.paper, label: true, grade: 'replay', gradeKeep: hull.length > 2 ? [{kind: 'poly', pts: hull}] : [], paint: (p) => {
    paintGym(p, c);
    // held flex: the breath lifts the body by a few millimetres; the blink clock runs on the composition frame
    const a = paintFigureAt(p, c, PONG_GYM, {at: [-0.45, 0, 0], view: 'front', pose: 'P22', face: 'smug', t: G / 30 + 0.3, seed: 63500,
      fig: {rise: 0.006 * Math.sin((G / 30) * 2)}, held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'front', 63560)});
    const bl = paintBlob(p, c, s);
    paintGymNear(p, c);
    const bw = bl ? 0.16 * 1.3 * bl.u : 0;
    return {pong: a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin)},
      blob: bl && {g: bl.ground.map(r1), top: r1(bl.top), h: r1(bl.ground[1] - bl.top), right: r1(bl.ground[0] + bw / 2 + 0.06 * bl.u)},
      keepHull: hull.length ? {n: hull.length, x: [r1(Math.min(...hull.map((q) => q[0]))), r1(Math.max(...hull.map((q) => q[0])))], y: [r1(Math.min(...hull.map((q) => q[1]))), r1(Math.max(...hull.map((q) => q[1])))]} : null,
      at: s.at.map((v) => Math.round(v * 1000) / 1000), facing: s.facing, feet: s.feet && [s.feet.lx, s.feet.rx].map((v) => Math.round((v + s.at[0]) * 1000) / 1000)};
  }};
};
