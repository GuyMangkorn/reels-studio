import {hardFill, limb} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {clip, paintSorted, qy, qz, wFill, wInk, wp, wWash, type Item} from '../kit/world';

// SET-ESC (Oᵉ), EDU-EP67-SHORT (Boss W3.1, 4 Dec 2026; EDU-EP67-BRIEF-R1 "Set plans"). A generic elevated-station escalator in world metres on
// the kit yaw camera: origin on the lower comb plate at the centre line, +x right looking UP the escalator, +y up, +z toward the concourse.
// 30 deg incline, 6.0 m rise, 1.00 m steps, steel skirts at x +-0.504 (4 mm gap), yellow skirt brushes, glass balustrades, glass curtain wall
// at x -4 with a low morning sun from it (mullion stripes fixed to the building), concourse below, platform level above. No logo, word,
// station name or yellow step line anywhere (brief "Not shown"). Every moving part is a pure function of the step phase the caller passes.

export const TAN30 = Math.tan(Math.PI / 6);
/** Step pitch along the incline (m), tread depth and rise (m). */
export const STEP_PITCH = 0.462, TREAD = 0.4, RISE = 0.231;
/** Incline coordinate `s` (m along the incline from its foot) -> nose-line point (brief: z = -1.20 - 0.866 s, y = 0.5 s). */
export const nose = (s: number, x = 0): V3 => [x, 0.5 * s, -1.2 - 0.866 * s];
/** Nose-line height at depth z, through the lower flat (y 0), the incline and the upper flat (y 6). */
export const nlY = (z: number) => Math.max(0, Math.min(6, (-1.2 - z) * TAN30));
/** A rider stands with the foot centre this far (m, horizontal) behind the nose of its step: the heel at the nose, so the skirt brush (fixed
 *  height above the nose line, lowest over the nose) meets the shoe's heel and collar side. The rider's step nose is at s - FOOT_BACK / 0.866. */
export const FOOT_BACK = 0.14;
/** Ground point of a rider at incline coordinate `s` (m) and lateral x: on its tread, 0.081 m under the nose line (brief tolerance 0.1 m). */
export const rider = (s: number, x: number): V3 => {
  const sn = s - FOOT_BACK / 0.866;
  return [x, 0.5 * sn, -1.2 - 0.866 * s];
};
/** The step phase (m) that puts a step nose under a rider at `s`, for `stepNoses`. */
export const phaseFor = (s: number) => s - FOOT_BACK / 0.866;
/** Step noses (s values) on the incline for a phase: every STEP_PITCH from `phase`, inside 0..12. */
export const stepNoses = (phase: number): number[] => {
  const k0 = Math.ceil((0 - phase) / STEP_PITCH), out: number[] = [];
  for (let k = k0; phase + k * STEP_PITCH <= 12; k++) out.push(phase + k * STEP_PITCH);
  return out;
};

export const POST_LUNG: V3 = [1.05, 6.0, -13.3];
export const GIRL_AT: V3 = [-1.2, 6.0, -14.6];
/** Riders move 1/60 m along the incline per frame (0.5 m/s at 30 fps). */
export const RIDE_PER_FRAME = 1 / 60;

/** Colours (brief "Mood and colour key"): steel, granite and glass cool and quiet; the brush the brightest saturated yellow. */
export const C = {
  cleat: '#8e949a', cleatDark: '#5f656c', cleatLit: '#e2d3ac', riser: '#6f757c', noseEdge: '#b9bec2',
  steel: '#a9b1b8', steelDark: '#7c858e', steelLit: '#ecdcb6', gap: '#141418',
  holder: '#1d1d20', bristle: '#ffcc12', bristleDeep: '#e0a000', bristleLit: '#fff07a',
  deck: '#9aa3ab', glass: '#bcd6e2', rail: '#1e1f22', railSheen: '#6a6e74',
  granite: '#8d9096', graniteDark: '#6f7279', grout: '#5d6066', wall: '#c9c6bd', ceiling: '#d9d6cf', led: '#f6f7f2',
  mullion: '#55606a', sky: '#9fc3e0', skyLow: '#f2dcb0', city: '#9aaabb', cityFar: '#b9c6d2',
  sunWarm: '#fff1c8', shadowCool: '#34405a',
};

// ---------------------------------------------------------------------------------------------------------------- sun stripes
/** KEY-SUN from the left glass: azimuth 20 deg toward -z, so a mullion's shadow edge is the vertical plane z = zm + K_SUN (x + 4). */
export const K_SUN = -Math.tan((20 * Math.PI) / 180);
/** Mullions every 1.5 m along the glass wall; their shadow stripes (m wide on the plane of the edge) slide across riders, not with them. */
const MULLION_STEP = 1.5, MULLION_SHADOW = 0.26;
/** Clip a planar world polygon to the half space a*(v.z - K_SUN (v.x + 4)) >= a*z0 (3D Sutherland-Hodgman on that plane). */
const clipZ = (pts: V3[], z0: number, a: 1 | -1): V3[] => {
  const f = (v: V3) => a * (v[2] - K_SUN * (v[0] + 4) - z0), out: V3[] = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q);
    if (fp >= 0) out.push(p);
    if (fp >= 0 !== fq >= 0) { const k = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]); }
  }
  return out;
};
/** Mullion shadow stripes over a planar world polygon, as a cool glaze (the polygon is painted in its sunlit tone first). */
export const sunStripes = (p: Painter, c: YCam, seed: number, pts: V3[], op = 70, color = C.shadowCool) => {
  const ws = pts.map((v) => v[2] - K_SUN * (v[0] + 4)), lo = Math.floor(Math.min(...ws) / MULLION_STEP) - 1, hi = Math.ceil(Math.max(...ws) / MULLION_STEP) + 1;
  for (let m = lo; m <= hi; m++) {
    const z0 = m * MULLION_STEP;
    const s = clipZ(clipZ(pts, z0, 1), z0 + MULLION_SHADOW, -1);
    if (s.length >= 3) wWash(p, c, seed + (m & 63), color, op, s, 0.05, 0.1);
  }
};

// ---------------------------------------------------------------------------------------------------------------- hall
/** City beyond the glass (ENV-SKY): sky bands, far towers, an expressway line, palm tops, haze. Drawn in world metres far out at x -60. */
const paintCity = (p: Painter, c: YCam) => {
  const X = -60;
  wFill(p, c, 67001, C.sky, [[X, -5, 60], [X, -5, -80], [X, 70, -80], [X, 70, 60]]);
  wWash(p, c, 67002, C.skyLow, 170, [[X, -5, 60], [X, -5, -80], [X, 14, -80], [X, 14, 60]], 0.3, 0.2);
  const towers: [number, number, number][] = [[-30, 6, 40], [-18, 5, 30], [-8, 7, 52], [4, 6, 36], [16, 8, 48], [30, 5, 28], [42, 7, 44], [-42, 6, 34]];
  towers.forEach(([z, w, h], i) => wFill(p, c, 67010 + i, i % 2 ? C.cityFar : C.city, [[X + 1, -5, z], [X + 1, -5, z + w], [X + 1, h * 0.6, z + w], [X + 1, h * 0.6, z]]));
  wFill(p, c, 67030, mixColor(C.city, '#5a6878', 0.3), [[X + 2, 3.2, -80], [X + 2, 3.2, 60], [X + 2, 4.0, 60], [X + 2, 4.0, -80]]);
  wWash(p, c, 67031, '#f4ead6', 120, [[X + 3, -5, 60], [X + 3, -5, -80], [X + 3, 8, -80], [X + 3, 8, 60]], 0.3, 0.2);
};

/** Glass curtain wall at x -4 (full height, mullions every 1.5 m, transoms every 2.2 m). */
const paintGlassWall = (p: Painter, c: YCam) => {
  wWash(p, c, 67040, '#d8ecf4', 60, [[-4, 0, 10], [-4, 0, -22], [-4, 11, -22], [-4, 11, 10]], 0.05, 0.1);
  for (let z = -21; z <= 9.1; z += MULLION_STEP) wFill(p, c, 67041 + Math.round(z * 2), C.mullion, [[-4, 0, z], [-4, 0, z + 0.09], [-4, 11, z + 0.09], [-4, 11, z]]);
  for (const y of [2.2, 4.4, 6.6, 8.8]) wFill(p, c, 67100 + Math.round(y * 10), C.mullion, [[-4, y, -22], [-4, y, 10], [-4, y + 0.08, 10], [-4, y + 0.08, -22]]);
};

/** Concourse floor (granite tiles 0.6 m, sun stripes), back wall at z 9, right wall at x 4, ceiling at y 5.4 beyond z 0.5 with LED troffers,
 *  ticket-gate silhouettes at z 6 (no logo), a bench, a blank light-box sign with an up-arrow pictogram. */
const paintConcourse = (p: Painter, c: YCam) => {
  const floor: V3[] = [[-4, 0, 9], [4, 0, 9], [4, 0, -13], [-4, 0, -13]];
  wFill(p, c, 67120, mixColor(C.granite, C.sunWarm, 0.35), floor);
  for (let x = -3.6; x < 4; x += 0.6) wInk(p, c, 67121 + Math.round(x * 10), [[x, 0, 9], [x, 0, -13]], {closed: false, color: C.grout, weight: 0.45});
  for (let z = -12.4; z < 9; z += 0.6) wInk(p, c, 67200 + Math.round(z * 10), [[-4, 0, z], [4, 0, z]], {closed: false, color: C.grout, weight: 0.45});
  sunStripes(p, c, 67300, floor, 110);
  wFill(p, c, 67380, C.wall, qz(9, -4, 4, 0, 5.4));
  wFill(p, c, 67381, mixColor(C.wall, '#7a7a80', 0.15), [[4, 0, 9], [4, 0, -13], [4, 5.4, -13], [4, 5.4, 9]]);
  wFill(p, c, 67382, C.ceiling, qy(5.4, -4, 4, 0.5, 9));
  for (let z = 1.2; z < 9; z += 1.6) wFill(p, c, 67383 + Math.round(z * 5), C.led, qy(5.39, -2.6, 2.6, z, z + 0.14));
  // ticket gates: low grey cabinets with dark flaps, no marks
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.9;
    wFill(p, c, 67420 + i, '#9aa0a6', qz(6.0, x - 0.12, x + 0.12, 0, 1.0));
    wFill(p, c, 67430 + i, '#c3c8cc', qy(1.0, x - 0.12, x + 0.12, 5.4, 6.0));
    wFill(p, c, 67440 + i, '#3c4a5c', qz(6.01, x + 0.12, x + 0.45, 0.55, 0.85));
  }
  // bench and the blank light box (up-arrow pictogram only)
  wFill(p, c, 67450, '#6d5844', qy(0.45, -3.4, -1.8, 2.4, 2.8));
  wFill(p, c, 67451, '#4a3c30', qz(2.8, -3.4, -1.8, 0, 0.45));
  wFill(p, c, 67452, '#f3f1e6', qz(3.0, -3.1, -1.9, 2.1, 2.7));
  const a = (x: number, y: number): V3 => [-2.5 + x, 2.4 + y, 2.99];
  wFill(p, c, 67453, '#3a4a5a', [a(0, 0.2), a(0.14, 0.04), a(0.05, 0.04), a(0.05, -0.2), a(-0.05, -0.2), a(-0.05, 0.04), a(-0.14, 0.04)]);
};

/** Platform level at the top: granite floor y 6 for z < -12.79, blank screen-door glass at z -19, the column the girl leans on, the void edge. */
const paintPlatform = (p: Painter, c: YCam) => {
  const fl: V3[] = [[-4, 6, -12.79], [4, 6, -12.79], [4, 6, -22], [-4, 6, -22]];
  wFill(p, c, 67500, mixColor(C.granite, C.sunWarm, 0.12), fl);
  sunStripes(p, c, 67510, fl, 50);
  wFill(p, c, 67520, '#cfe0e8', qz(-19, -4, 4, 6, 8.2));
  for (let x = -3.5; x <= 4; x += 1.25) wFill(p, c, 67530 + Math.round(x * 4), '#8a959e', qz(-18.99, x, x + 0.06, 6, 8.2));
  wFill(p, c, 67550, C.ceiling, qy(11, -4, 4, -22, 0.5));
  // platform slab front face over the concourse (underside of the upper floor, y 5.4..6.0) at z -12.79
  wFill(p, c, 67551, '#b8b6ae', qz(-12.79, -4, 4, 5.4, 6.0));
};

// ---------------------------------------------------------------------------------------------------------------- escalator
export type EscOpts = {
  /** Step phase (m along the incline; `phaseFor(s)` of the lead rider). */
  phase: number;
  /** Cleat groove spacing (m) on the treads: 0.012 for macros, 0.05 for wides, 0 none. */
  cleat?: number;
  /** Handrail mark offset (m along the rail): the rail moves with the steps. */
  railShift?: number;
  /** Bristle bend field: contact shapes that bend the right brush's tips (macro family). */
  bend?: (z: number, side: 1 | -1) => {dx: number; dy: number} | null;
  /** Paint the brushes as tufts every `brushFine` m (macros); with `bend`, the bent tufts are painted after the items (over the shoe). */
  brushFine?: number;
  /** Limits of the incline painted (s range), for speed. */
  sMin?: number; sMax?: number;
  /** Paint only the right-hand side's skirt, brush and balustrade (macros looking at the right skirt). */
  rightOnly?: boolean;
  /** W5.2 plates (D7): ragged bristle edges (irregular teeth 3-6 px) on the band runs where the band is 12 px tall or more; flat band below that. */
  serrate?: boolean;
  /** W5.2 plates (D8): minimum screw-head radius in px (default 1.2, the look frames); plates use 3 so the heads stream visibly. */
  screwPx?: number;
  /** B03-SH01: screw row height above the nose line in m (default 0.22) and the red dot's minimum diameter in px. */
  screwDy?: number;
  dotPx?: number;
  /** B03-SH01 dot placement: x on the tread end (default 0.455) and distance behind the nose in m (default 0.2). */
  dotX?: number;
  dotBack?: number;
  /** W5.2 plates (D8): opacity of the mullion shadow glaze on the treads (default 120, the look frames); plates raise it for a luma step >= 0.08. */
  sunOp?: number;
  /** B03-SH01 (SEC-A): the step whose nose is at this s carries a small red dot on its right tread end. */
  dot?: number;
};

/** Nose-line path points (z) for skirts and brushes: lower flat from the comb, incline, upper flat. */
const PATH_Z = [-0.3, -1.2, -11.59, -12.49];

/** One skirt panel (steel), its screw heads, and the shadow seam of the gap at its foot, for z in [za, zb]. */
const paintSkirt = (p: Painter, c: YCam, side: 1 | -1, za: number, zb: number, seed: number) => {
  const x = 0.504 * side, pts: V3[] = [[x, nlY(za) - 0.25, za], [x, nlY(zb) - 0.25, zb], [x, nlY(zb) + 0.3, zb], [x, nlY(za) + 0.3, za]];
  const lit = side > 0; // the right skirt faces the sun (-x)
  wFill(p, c, seed, lit ? mixColor(C.steel, C.steelLit, 0.35) : C.steelDark, pts);
  // brushed-steel grain: a few long faint lines
  for (let k = 0; k < 4; k++) {
    const h = 0.09 + k * 0.055;
    wInk(p, c, seed + 1 + k, [[x, nlY(za) + h, za], [x, nlY(zb) + h, zb]], {closed: false, color: mixColor(lit ? C.steelLit : C.steel, '#ffffff', 0.25), weight: 0.35});
  }
  if (lit) sunStripes(p, c, seed + 10, pts, 100);
};

const paintScrews = (p: Painter, c: YCam, side: 1 | -1, za: number, zb: number, seed: number, minPx = 1.2, dy = 0.22) => {
  const x = 0.503 * side;
  for (let z = Math.ceil(za / 0.6) * 0.6; z >= zb; z -= 0.6) {
    const q = camPoint(c, [x, nlY(z) + dy, z]);
    if (!q) continue;
    const r = Math.max(minPx, 0.006 * camUnit(c, [x, nlY(z) + dy, z]));
    hardFill(p, seed + Math.round(-z * 10), '#5d646b', [[q[0] - r, q[1]], [q[0], q[1] - r], [q[0] + r, q[1]], [q[0], q[1] + r]]);
  }
};

/** Brush holder and bristles along one skirt. `fine` paints individual tufts (macro); otherwise one yellow band per run. */
/** D7 ragged bristle edge (W5.2): where the band is 12 px tall or more on screen, irregular yellow teeth (3-6 px) rise over the dark holder
 *  strip along the root edge and a few ragged tips break the tip line; a deep strand line every few teeth. Teeth are spaced by screen px, so the
 *  count follows the lens; a seeded size table keeps every tooth the same on every frame of a riding shot (fixed to the building by z). */
const serrateBand = (p: Painter, c: YCam, side: 1 | -1, za: number, zb: number, seed: number) => {
  const xr = 0.502 * side, xt = 0.444 * side, yr = 0.0625, yt = yr - 0.06 * Math.tan((10 * Math.PI) / 180);
  let z = za, i = 0;
  while (z > zb && i < 4000) {
    const root: V3 = [xr, nlY(z) + yr + 0.006, z], tip: V3 = [xt, nlY(z) + yt, z];
    const a = camPoint(c, root), b = camPoint(c, tip), u = camUnit(c, root);
    if (!a || !b || !Number.isFinite(u) || u <= 0) { z -= 0.05; continue; }
    const tall = Math.hypot(a[0] - b[0], a[1] - b[1]);
    // world step for about 7 px between teeth, never finer than 4 mm
    const dz = Math.max(0.004, 7 / u);
    if (tall >= 12 && a[1] > -50 && a[1] < 1970 && a[0] > -50 && a[0] < 1130) {
      const k = Math.round(z / dz), h = 3 + (((k * 7919) % 97 + 97) % 97) / 97 * 3, w = 2.2 + (((k * 104729) % 13 + 13) % 13) / 13 * 2.4;
      const n = camPoint(c, [xr, nlY(z - dz * 0.5) + yr + 0.006, z - dz * 0.5]);
      if (n) {
        // tooth: base on the root edge, apex pushed away from the tip side (over the holder) by h px
        const ux = a[0] - b[0], uy = a[1] - b[1], L = Math.hypot(ux, uy) || 1, ex = (ux / L) * h, ey = (uy / L) * h;
        const tx = n[0] - a[0], ty = n[1] - a[1], tl = Math.hypot(tx, ty) || 1, wx = (tx / tl) * w * 0.5, wy = (ty / tl) * w * 0.5;
        const m: Pt = [(a[0] + n[0]) / 2, (a[1] + n[1]) / 2];
        hardFill(p, seed + (k & 1023), k % 3 ? C.bristle : C.bristleLit, [[m[0] - wx, m[1] - wy], [m[0] + ex, m[1] + ey], [m[0] + wx, m[1] + wy]]);
        // ragged tip every other tooth: a short spike past the tip line
        if (k % 2 === 0) {
          const bt = camPoint(c, [xt, nlY(z - dz * 0.5) + yt, z - dz * 0.5]);
          if (bt) hardFill(p, seed + 1100 + (k & 1023), C.bristleDeep, [[bt[0] - wx, bt[1] - wy], [bt[0] - ex * 0.6, bt[1] - ey * 0.6], [bt[0] + wx, bt[1] + wy]]);
        }
        if (k % 4 === 1) hardFill(p, seed + 2200 + (k & 1023), C.bristleDeep, limb(m, [(m[0] + (bt0(c, xt, yt, z, dz)[0])) / 2, (m[1] + bt0(c, xt, yt, z, dz)[1]) / 2], 1.1, 0.6));
      }
    }
    z -= dz; i++;
  }
};
const bt0 = (c: YCam, xt: number, yt: number, z: number, dz: number): Pt => camPoint(c, [xt, nlY(z - dz * 0.5) + yt, z - dz * 0.5]) ?? [0, 0];

const paintBrush = (p: Painter, c: YCam, side: 1 | -1, za: number, zb: number, seed: number, o: {fine?: number; bend?: EscOpts['bend']; behind?: boolean; tuftsOnly?: boolean; serrate?: boolean} = {}) => {
  const xr = 0.502 * side, xt = 0.444 * side, yr = 0.0625, yt = yr - 0.06 * Math.tan((10 * Math.PI) / 180);
  if (!o.tuftsOnly) wFill(p, c, seed, C.holder, [[xr, nlY(za) + 0.055, za], [xr, nlY(zb) + 0.055, zb], [xr, nlY(zb) + 0.07, zb], [xr, nlY(za) + 0.07, za]]);
  if (!o.fine) {
    const band: V3[] = [[xr, nlY(za) + yr + 0.006, za], [xr, nlY(zb) + yr + 0.006, zb], [xt, nlY(zb) + yt, zb], [xt, nlY(za) + yt, za]];
    wFill(p, c, seed + 1, C.bristle, band);
    sunStripes(p, c, seed + 2, band, 90, '#b87400');
    wInk(p, c, seed + 3, [[xt, nlY(za) + yt, za], [xt, nlY(zb) + yt, zb]], {closed: false, color: C.bristleDeep, weight: 0.5});
    if (o.serrate) serrateBand(p, c, side, za, zb, seed + 100);
    return;
  }
  // tufts every `fine` m: a deep under-colour band first, then lit strands from root to tip; the bend field moves tips over a contact
  // solid bristle mass from root to tip (the brightest saturated value in the frame), then lit strands over it
  if (!o.tuftsOnly) {
    const band: V3[] = [[xr, nlY(za) + yr + 0.006, za], [xr, nlY(zb) + yr + 0.006, zb], [xt, nlY(zb) + yt + 0.001, zb], [xt, nlY(za) + yt + 0.001, za]];
    wFill(p, c, seed + 1, C.bristle, band);
    sunStripes(p, c, seed + 5, band, 70, '#c88400');
  }
  let i = 0;
  for (let z = za; z >= zb; z -= o.fine, i++) {
    const b = o.bend?.(z, side) ?? null;
    if (o.behind !== undefined && (b !== null) === o.behind) continue;
    for (let k = 0; k < 3; k++) {
      const zz = z - k * o.fine / 3, wob = ((i * 7 + k * 3) % 5) * 0.0018, splay = ((i * 3 + k) % 4 - 1.5) * 0.004;
      const root: V3 = [xr, nlY(zz) + yr - 0.003 + k * 0.004, zz];
      const tip: V3 = [xt * (1 - wob) + (b ? b.dx * side : 0), nlY(zz) + yt + splay + (b ? b.dy : 0), zz + (b ? 0.004 * (k - 1) : splay)];
      const mid: V3 = [(root[0] + tip[0]) / 2, (root[1] + tip[1]) / 2 + (b ? b.dy * 0.15 + 0.004 : 0.002), (root[2] + tip[2]) / 2];
      const a = camPoint(c, root), m = camPoint(c, mid), t = camPoint(c, tip);
      if (!a || !m || !t) continue;
      // flat opaque strands (a textured ink line over grey read olive at full size): two quads root -> mid -> tip, tapering
      const w = Math.max(1.4, 0.0028 * camUnit(c, mid));
      const inShadow = ((((zz - K_SUN * (xr + 4)) % MULLION_STEP) + MULLION_STEP) % MULLION_STEP) < MULLION_SHADOW;
      const col = inShadow ? (k === 1 ? C.bristle : '#f2b600') : k === 1 ? C.bristleLit : k === 0 ? '#ffd83a' : C.bristle;
      hardFill(p, seed + 10 + ((i * 3 + k) % 500) * 2, col, limb(a, m, w, w * 0.85));
      hardFill(p, seed + 11 + ((i * 3 + k) % 500) * 2, col, limb(m, t, w * 0.85, w * 0.5));
    }
  }
};

/** One step at nose s: tread (cleat grooves, nose edge), riser, and the gap seam at both tread ends. */
const paintStep = (p: Painter, c: YCam, s: number, o: EscOpts, seed: number) => {
  const [, y, z] = nose(s), zb = z - TREAD;
  const tread: V3[] = [[-0.5, y, z], [0.5, y, z], [0.5, y, zb], [-0.5, y, zb]];
  // riser faces +z: seen by cameras below it looking up the escalator
  if (c.z > zb) {
    wFill(p, c, seed, C.riser, [[-0.5, y, zb], [0.5, y, zb], [0.5, y + RISE, zb], [-0.5, y + RISE, zb]]);
    if (o.cleat) for (let x = -0.49; x <= 0.49; x += o.cleat * 1.4) wInk(p, c, seed + 1 + Math.round((x + 0.5) * 300), [[x, y + 0.01, zb + 0.001], [x, y + RISE - 0.01, zb + 0.001]], {closed: false, color: C.cleatDark, weight: 0.4});
  }
  if (c.y > y) {
    wFill(p, c, seed + 400, mixColor(C.cleat, C.cleatLit, 0.5), tread);
    sunStripes(p, c, seed + 410, tread, o.sunOp ?? 120);
    if (o.dot !== undefined && Math.abs(s - o.dot) < 0.01) {
      // SEC-A red dot: a 3 cm disc on the right tread end, 0.2 m behind the nose
      const dc: V3 = [o.dotX ?? 0.455, y + 0.002, z - (o.dotBack ?? 0.2)], du = o.dotPx ? camUnit(c, dc) : 0, dr = Math.max(0.016, Number.isFinite(du) && du > 0 ? o.dotPx! / 2 / du : 0), disc = Array.from({length: 16}, (_, i) => [dc[0] + dr * Math.cos((i / 16) * 6.283), dc[1], dc[2] + dr * Math.sin((i / 16) * 6.283)] as V3);
      const q = wp(c, disc);
      if (q.length >= 3) hardFill(p, seed + 440, '#d8321e', q);
    }
    if (o.cleat) {
      for (let x = -0.49; x <= 0.495; x += o.cleat) {
        const q = wp(c, [[x, y + 0.0005, z - 0.015], [x + o.cleat * 0.38, y + 0.0005, z - 0.015], [x + o.cleat * 0.38, y + 0.0005, zb + 0.01], [x, y + 0.0005, zb + 0.01]]);
        if (q.length >= 3) hardFill(p, seed + 500 + Math.round((x + 0.5) * 400), C.cleatDark, q);
      }
    }
    wFill(p, c, seed + 420, C.noseEdge, [[-0.5, y + 0.001, z], [0.5, y + 0.001, z], [0.5, y + 0.001, z - 0.025], [-0.5, y + 0.001, z - 0.025]]);
    // the 4 mm gap between tread end and skirt: a thin dark seam
    for (const sd of o.rightOnly ? [1] : [1, -1]) wFill(p, c, seed + 430 + sd, C.gap, [[0.5 * sd, y + 0.001, z], [0.504 * sd, y + 0.001, z], [0.504 * sd, y + 0.001, zb], [0.5 * sd, y + 0.001, zb]]);
  }
};

/** Balustrade on one side: inner decking (skirt top -> glass), glass panel to the handrail, the moving black handrail with sheen marks. */
const paintBalustrade = (p: Painter, c: YCam, side: 1 | -1, za: number, zb: number, seed: number, railShift: number) => {
  const xs = 0.504 * side, xg = 0.6 * side, xo = 0.72 * side;
  const deck: V3[] = [[xs, nlY(za) + 0.3, za], [xs, nlY(zb) + 0.3, zb], [xg, nlY(zb) + 0.4, zb], [xg, nlY(za) + 0.4, za]];
  wFill(p, c, seed, side > 0 ? mixColor(C.deck, C.steelLit, 0.3) : C.deck, deck);
  if (Math.abs(c.x) > 0.72 && Math.sign(c.x) === side) wFill(p, c, seed + 1, C.steelDark, [[xo, nlY(za) - 1.0, za], [xo, nlY(zb) - 1.0, zb], [xo, nlY(zb) + 0.4, zb], [xo, nlY(za) + 0.4, za]]);
  wFill(p, c, seed + 2, C.deck, [[xg, nlY(za) + 0.4, za], [xg, nlY(zb) + 0.4, zb], [xo, nlY(zb) + 0.4, zb], [xo, nlY(za) + 0.4, za]]);
  const glass: V3[] = [[xg, nlY(za) + 0.4, za], [xg, nlY(zb) + 0.4, zb], [xg, nlY(zb) + 0.93, zb], [xg, nlY(za) + 0.93, za]];
  wWash(p, c, seed + 3, C.glass, 55, glass, 0.05, 0.1);
  // glass reflection streaks (fixed to the building)
  for (let k = 0; k < 3; k++) {
    const z0 = za - 1.2 - k * 3.1;
    if (z0 < zb) break;
    wWash(p, c, seed + 4 + k, '#ffffff', 55, [[xg, nlY(z0) + 0.45, z0], [xg, nlY(z0 - 0.5) + 0.45, z0 - 0.5], [xg, nlY(z0 - 0.9) + 0.9, z0 - 0.9], [xg, nlY(z0 - 0.4) + 0.9, z0 - 0.4]], 0.05, 0.1);
  }
  // handrail: rubber top and side, sheen marks every 1.5 m that move with the steps
  const rail = (dy: number, dx: number, z: number): V3 => [xg + dx * side, nlY(z) + 0.95 + dy, z];
  wFill(p, c, seed + 10, C.rail, [rail(0, -0.04, za), rail(0, -0.04, zb), rail(0, 0.04, zb), rail(0, 0.04, za)]);
  wFill(p, c, seed + 11, '#2c2d31', [rail(0, -0.04, za), rail(0, -0.04, zb), rail(-0.05, -0.04, zb), rail(-0.05, -0.04, za)]);
  const zr = (s: number) => -1.2 - 0.866 * s;
  for (let s = -1.5 + (railShift % 1.5); s < 13.5; s += 1.5) {
    const z0 = zr(s), z1 = zr(s + 0.55);
    if (z0 > za || z1 < zb) continue;
    wFill(p, c, seed + 20 + Math.round(s * 3), C.railSheen, [rail(0.001, -0.015, z0), rail(0.001, -0.015, z1), rail(0.001, 0.0, z1), rail(0.001, 0.0, z0)]);
  }
  // one worn patch per rail (lighter, moves with it)
  const zw = zr(4.2 + (railShift % 6));
  if (zw < za && zw > zb) wFill(p, c, seed + 60, '#45464b', [rail(0.001, -0.035, zw), rail(0.001, -0.035, zw - 0.2), rail(0.001, 0.03, zw - 0.2), rail(0.001, 0.03, zw)]);
};

/** Comb plates (aluminium, dark teeth) at the foot (z 0) and top (z -12.79), and the flat landing plates. */
const paintCombs = (p: Painter, c: YCam) => {
  wFill(p, c, 67600, '#a8adb1', qy(0.001, -0.5, 0.5, 0.0, -0.35));
  wFill(p, c, 67601, '#3e4248', qy(0.002, -0.5, 0.5, -0.35, -0.42));
  wFill(p, c, 67602, '#a8adb1', qy(0.001, -0.62, 0.62, 1.2, 0.0));
  wFill(p, c, 67603, '#a8adb1', qy(6.001, -0.5, 0.5, -12.44, -12.79));
  wFill(p, c, 67604, '#3e4248', qy(6.002, -0.5, 0.5, -12.37, -12.44));
  wFill(p, c, 67605, '#a8adb1', qy(6.001, -0.62, 0.62, -12.79, -13.6));
  // flat steps on the lower and upper flats
  wFill(p, c, 67606, mixColor(C.cleat, C.cleatLit, 0.25), qy(0.0005, -0.5, 0.5, -0.42, -1.2));
  wFill(p, c, 67607, mixColor(C.cleat, C.cleatLit, 0.25), qy(6.0005, -0.5, 0.5, -11.59, -12.37));
};

/** The whole SET-ESC plate. `items` are riders and props, depth-sorted with the steps' far-to-near order (painted after the escalator body). */
export const paintEscSet = (p: Painter, c: YCam, o: EscOpts & {items?: Item[]; hall?: boolean; foreground?: (p: Painter, c: YCam) => void}) => {
  if (o.hall !== false) {
    paintCity(p, c);
    paintGlassWall(p, c);
    paintConcourse(p, c);
    paintPlatform(p, c);
  }
  const sides: (1 | -1)[] = o.rightOnly ? [1] : [-1, 1];
  const zA = PATH_Z[0], zB = PATH_Z[3];
  const sMin = o.sMin ?? 0, sMax = o.sMax ?? 12;
  const za = Math.min(zA, -1.2 - 0.866 * sMin + 1.0), zb = Math.max(zB, -1.2 - 0.866 * sMax - 1.0);
  for (const sd of sides) paintSkirt(p, c, sd, za, zb, 67700 + (sd > 0 ? 0 : 40));
  paintCombs(p, c);
  // steps far to near from the camera along the incline
  const noses = stepNoses(o.phase).filter((s) => s >= sMin - 0.5 && s <= sMax + 0.5);
  noses.sort((a, b) => Math.abs(nose(b)[2] - c.z) - Math.abs(nose(a)[2] - c.z)).forEach((s) => paintStep(p, c, s, o, 68000 + (Math.round(s / STEP_PITCH * 7) & 255) * 1000 % 30000));
  for (const sd of sides) {
    paintScrews(p, c, sd, za, zb, 67800 + (sd > 0 ? 0 : 50), o.screwPx, o.screwDy);
    paintBrush(p, c, sd, za, zb, 67900 + (sd > 0 ? 0 : 40), {bend: o.bend, fine: o.brushFine, behind: o.brushFine && o.bend ? true : undefined, serrate: o.serrate});
  }
  for (const sd of sides) paintBalustrade(p, c, sd, za, zb, 69000 + (sd > 0 ? 0 : 100), o.railShift ?? 0);
  if (o.items) paintSorted(p, c, o.items);
  if (o.brushFine && o.bend) for (const sd of sides) paintBrush(p, c, sd, za, zb, 67900 + (sd > 0 ? 0 : 40), {bend: o.bend, fine: o.brushFine, behind: false, tuftsOnly: true});
  o.foreground?.(p, c);
};

export {paintBrush, paintStep, paintSkirt, paintScrews, clip, serrateBand};
export type {Pt};
