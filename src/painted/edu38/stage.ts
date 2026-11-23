import {ell, hardFill, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {qz, wFill, wp, wWash} from '../kit/world';

// SET-STAGE, the comic opening (Film, EDU-EP38 W3.1 LF-STAGE, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-05, set plan). Origin the centre of a round
// sepia paper floor (r 4 m, y 0); a theatre spotlight from (0, 6, 0). No building, street, skyline, map or text: a placeless stage, visibly a gag.
// Look choices (recorded in the brief change log): the pool centre moves back to z -1.6 so the near floor under the caption band falls into the
// unlit edge (VD38-06), a faint warm cone of light hangs in the air and a dim wine-red curtain closes the back at z -4.6 so the black above
// the floor is a lit theatre, not an empty void (UT03).

export const STAGE = {paper: '#d9bf8e', paperLit: '#f1dcae', paperDark: '#8a7150', edge: '#3a2e22', black: '#141012', curtain: '#4a1f24', curtainLit: '#6e2f33', cone: '#f8e6bd', dust: '#c9ad7a'} as const;
export const POOL: V3 = [0, 0, -1.6];
export const POOL_R = 2.4;

const disc = (cx: number, cz: number, r: number, y = 0, n = 40): V3[] => Array.from({length: n}, (_, i): V3 => [cx + r * Math.cos((i / n) * 6.283), y, cz + r * Math.sin((i / n) * 6.283)]);

export const paintStage = (p: Painter, c: YCam) => {
  // black surround, then the curtain at the back
  p.flat(STAGE.black, [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
  wFill(p, c, 38600, STAGE.curtain, qz(-4.6, -9, 9, 0, 6));
  for (let k = 0; k < 22; k++) {
    const x = -8.5 + k * 0.8;
    wWash(p, c, 38601 + k, k % 2 ? STAGE.curtainLit : mixColor(STAGE.curtain, '#000000', 0.35), 150, qz(-4.59, x, x + 0.4, 0, 6), 0.4, 0.3);
  }
  // spill of the spot on the curtain (warm, soft), darker toward the top
  wWash(p, c, 38630, '#a3504a', 120, qz(-4.58, -3, 3, 0, 2.6), 0.7, 0.2);
  wWash(p, c, 38631, STAGE.black, 170, qz(-4.57, -9, 9, 3.4, 6), 0.6, 0.2);
  // the paper floor (unlit), its rim, the lit pool with a hard warm edge
  const fl = wp(c, disc(0, 0, 4));
  if (fl.length >= 3) hardFill(p, 38640, STAGE.paperDark, fl);
  const pool = wp(c, disc(POOL[0], POOL[2], POOL_R, 0.001));
  if (pool.length >= 3) hardFill(p, 38641, STAGE.paper, pool);
  const hot = wp(c, disc(POOL[0], POOL[2] - 0.3, POOL_R * 0.6, 0.002));
  if (hot.length >= 3) washAt(p, 38642, STAGE.paperLit, 170, hot, 0.5, 0.2);
  // paper grain: a few painted dust marks and soft creases
  for (let k = 0; k < 40; k++) {
    const a = hash(38700 + k) * 6.283, r = Math.sqrt(hash(38750 + k)) * 3.6, x = r * Math.cos(a), z = r * Math.sin(a), q = camPoint(c, [x, 0.003, z]);
    if (!q) continue;
    const s = camUnit(c, [x, 0, z]) * (0.05 + hash(38800 + k) * 0.08);
    hardFill(p, 38850 + k, mixColor(STAGE.paper, STAGE.paperDark, 0.35), ell(q[0], q[1], s, s * 0.25, 8, hash(38900 + k) * 0.6));
  }
  // the dark front edge of the floor outside the pool (keeps the caption band low in value)
  const near = wp(c, [[-6, 0.004, 0.75], [6, 0.004, 0.75], [6, 0.004, 4.2], [-6, 0.004, 4.2]]);
  if (near.length >= 3) washAt(p, 38950, '#5e4c37', 150, near, 0.6, 0.2);
  const nearer = wp(c, [[-6, 0.005, 1.0], [6, 0.005, 1.0], [6, 0.005, 4.2], [-6, 0.005, 4.2]]);
  if (nearer.length >= 3) washAt(p, 38951, STAGE.edge, 90, nearer, 0.6, 0.2);
};

/** The spotlight cone in the air (after the cast, faint) and dust motes; drawn last. */
export const paintStageAir = (p: Painter, c: YCam) => {
  const top = camPoint(c, [0, 6, -1.6]);
  const l = camPoint(c, [-POOL_R, 0, POOL[2]]), r = camPoint(c, [POOL_R, 0, POOL[2]]);
  if (top && l && r) washAt(p, 38960, STAGE.cone, 34, [[top[0] - 40, top[1]], [top[0] + 40, top[1]], r, l] as Pt[], 0.8, 0.1);
  for (let k = 0; k < 30; k++) {
    const x = (hash(38970 + k) - 0.5) * 3.6, y = 0.1 + hash(38990 + k) * 2.4, z = -0.4 - hash(39010 + k) * 2.4, q = camPoint(c, [x, y, z]);
    if (!q) continue;
    const s = Math.max(1.5, camUnit(c, [x, y, z]) * 0.008);
    hardFill(p, 39030 + k, STAGE.cone, ell(q[0], q[1], s, s, 6));
  }
};

/** A dust puff at a running rat's feet (three soft discs behind it). */
export const dustPuff = (p: Painter, c: YCam, seed: number, at: V3, dir: 1 | -1, k = 1) => {
  for (let i = 0; i < 3; i++) {
    const q = camPoint(c, [at[0] - dir * (0.08 + i * 0.07), 0.03 + i * 0.012, at[2]]);
    if (!q) continue;
    const s = camUnit(c, at) * (0.035 + i * 0.012) * k;
    washAt(p, seed + i, STAGE.dust, 130 - i * 30, ell(q[0], q[1], s, s * 0.7, 12), 0.5, 0.2);
  }
};

/** Matte outside the aperture. Shared by the two sides of the stage-to-street cut. */
export const stageIris = (p: Painter, center: Pt, radius: number) => {
  if (radius <= 0) {
    p.flat('#000000', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
    return;
  }
  const point = (angle: number, r: number): Pt => [center[0] + Math.cos(angle) * r, center[1] + Math.sin(angle) * r];
  for (let i = 0; i < 64; i++) {
    const a = i * Math.PI / 32, b = (i + 1) * Math.PI / 32;
    p.flat('#000000', [point(a, radius), point(a, 4000), point(b, 4000), point(b, radius)]);
  }
};

const LANES: [number, number][] = [[-3, 6], [-2, 5], [-1.2, 4], [-0.5, 3], [0.05, 3]];
/** Shared crowd clock: the correction shot pauses and reverses this same traffic. */
export const stageTraffic = LANES.flatMap(([z, count], lane) =>
  Array.from({length: count}, (_, i) => {
    const k = LANES.slice(0, lane).reduce((sum, [, n]) => sum + n, 0) + i;
    const depth = 1.1 - z, speed = (2.5 + 0.3 * Math.sin(k * 4.5)) / 30;
    // Fast lead-ins spread the first crossings across the wide, distant lanes.
    const peakX = -0.45 + (540 * depth / 650) * ((2 * i + 1) / count - 1) * 0.85;
    return {k, at: (clock: number): V3 => [peakX + (clock - 51) * speed, 0, z + Math.sin(k * 2.3) * 0.055],
      phase: (clock: number) => k * 0.37 + clock / 9, scale: 1 + Math.sin(k * 3.3) * 0.06};
  }));
