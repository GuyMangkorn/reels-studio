import {blob, ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {camPoint, camPoly, camSpace, type YCam} from '../kit/ycam';
import type {V3} from '../kit/space';

// EDU-EP50 SET-BRANCH (Film, W3.1 look stills, 28 Nov 2026; EDU-EP50-BRIEF-R1 "Set plans"): a rainforest branch in morning light, world metres, origin O on the
// top of BR-1 just past LEAF-K's tip, +x along the branch toward the trunk, +y up, +z toward the default camera. Painted back to front: canopy washes (flat,
// wash-flat per DF-20261030-p5brush-large-fill-mottle), far trunks, LS-2, the leaves of LS-1 behind the branch, BR-1 and the fork BR-2 (flat strips,
// the same bark treatment), then the creature (caller), then `paintSetFront` (leaves in front).
// Deviation from the brief plan (recorded in build-notes): LEAF-K lies BEHIND BR-1 (blade z -0.005 .. -0.13, tilted up 15 deg at its back edge) instead of over the
// branch top, so Khiao's feet grip bare bark and read (SP50-1) while his body is still seen against green.

export const BR = {r: 0.0175, slope: 0.02 / 1.2, x0: -1.2, x1: 1.2} as const;
/** Top of BR-1 (world y) at x. */
export const brTop = (x: number) => BR.slope * x;
const SUN: V3 = [-0.5, 0.6, -0.6];   // toward the sun (light comes from upper left and behind)

type Leaf = {c: V3; len: number; wid: number; yaw: number; tilt: number; roll?: number; col?: string};
const nrm3 = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
/** A broad glossy leaf: blade along `yaw` (rad about y, 0 = +x), pitched up by `tilt`, rolled by `roll`; lit / shade side from the sun; midrib and edge ink. */
const paintLeaf = (p: Painter, cam: YCam, L: Leaf, seed: number) => {
  const cy = Math.cos(L.yaw), sy = Math.sin(L.yaw), ct = Math.cos(L.tilt), st = Math.sin(L.tilt), cr = Math.cos(L.roll ?? 0), sr = Math.sin(L.roll ?? 0);
  const ax: V3 = [cy * ct, st, -sy * ct], side0: V3 = [sy, 0, cy], side: V3 = nrm3([side0[0] * cr, sr, side0[2] * cr]);
  const at = (u: number, w: number, lift = 0): V3 => [L.c[0] + ax[0] * u + side[0] * w, L.c[1] + ax[1] * u + side[1] * w + lift, L.c[2] + ax[2] * u + side[2] * w];
  // W5.2 (Boss, viewer note: thin straight blades behind the head read as spikes): every blade arches (midrib up 9 % of its length at the middle, the tip
  // drooping), so a blade seen edge-on is a curved crescent, not a straight spike
  const n = 14, pts: V3[] = [], arch = (t: number) => L.len * (0.09 * Math.sin(Math.PI * t) - 0.05 * t * t);
  for (let i = 0; i <= n; i++) { const t = i / n, u = (t - 0.5) * L.len, w = (L.wid / 2) * Math.sin(Math.PI * Math.pow(t, 0.8)) * (1 - 0.15 * t); pts.push(at(u, w, arch(t) - 0.004 * Math.abs(w) / (L.wid / 2))); }
  for (let i = n - 1; i >= 1; i--) { const t = i / n, u = (t - 0.5) * L.len, w = (L.wid / 2) * Math.sin(Math.PI * Math.pow(t, 0.8)) * (1 - 0.15 * t); pts.push(at(u, -w, arch(t) - 0.004 * Math.abs(w) / (L.wid / 2))); }
  const nv = nrm3([ax[1] * side[2] - ax[2] * side[1], ax[2] * side[0] - ax[0] * side[2], ax[0] * side[1] - ax[1] * side[0]]), toCam = nrm3([cam.x - L.c[0], cam.y - L.c[1], cam.z - L.c[2]]);
  const nn: V3 = nv[0] * toCam[0] + nv[1] * toCam[1] + nv[2] * toCam[2] < 0 ? [-nv[0], -nv[1], -nv[2]] : nv, sun = nrm3(SUN), lam = Math.max(0, nn[0] * sun[0] + nn[1] * sun[1] + nn[2] * sun[2]);
  const base = L.col ?? '#5f9a3c', col = mixColor(mixColor(base, '#3a6a2c', 0.55), mixColor(base, '#8cc25a', 0.6), lam);
  const q = camPoly(cam, pts) as Pt[];
  hardFill(p, seed, col, q);
  const half = camPoly(cam, pts.slice(0, n + 1).concat([at(L.len / 2, 0, arch(1)), at(-L.len / 2, 0, arch(0))].reverse())) as Pt[];   // the upper half a touch lighter: the glossy side of the blade
  hardFill(p, seed + 1, mixColor(col, '#e6efc0', 0.12 * lam), half);
  const rib = camPoly(cam, [at(-L.len / 2, 0, arch(0)), at(-L.len / 4, 0, arch(0.25) + 0.001), at(0, 0, arch(0.5) + 0.001), at(L.len / 4, 0, arch(0.75) + 0.001), at(L.len / 2 - 0.004, 0, arch(1))]).slice(0, 5) as Pt[];
  inkLine(p, seed + 2, rib, {closed: false, weight: 0.6, color: mixColor(col, '#e6efc0', 0.35), still: true});
  inkLine(p, seed + 3, q, {closed: true, weight: 0.5, color: mixColor(col, '#1e3a18', 0.5), still: true});
};

/** LS-1 leaves behind the branch (LEAF-K first) and LS-2 near the fork; all opaque. */
const LEAVES_BACK: Leaf[] = [
  {c: [-0.30, 0.10, -0.16], len: 0.30, wid: 0.12, yaw: -0.25, tilt: 0.95, col: '#558f36'},
  {c: [-0.12, 0.08, -0.15], len: 0.28, wid: 0.11, yaw: 0.35, tilt: 0.75, col: '#5a9638'},
  {c: [-0.42, 0.05, -0.12], len: 0.26, wid: 0.10, yaw: -0.6, tilt: 0.55, col: '#5f9a3c'},
  {c: [-0.18, 0.035, -0.10], len: 0.30, wid: 0.12, yaw: 0.12, tilt: 0.45, col: '#649e40'},
  {c: [-0.23, 0.004, -0.065], len: 0.32, wid: 0.13, yaw: 0.02, tilt: 0.26, col: '#5f9a3c'},   // LEAF-K, behind BR-1
  {c: [0.68, 0.16, -0.18], len: 0.28, wid: 0.11, yaw: 0.4, tilt: 0.9, col: '#5a9638'},
  {c: [0.82, 0.10, -0.14], len: 0.26, wid: 0.10, yaw: -0.3, tilt: 0.6, col: '#5f9a3c'},
];
const LEAVES_FRONT: Leaf[] = [{c: [-0.36, -0.035, 0.07], len: 0.22, wid: 0.09, yaw: -0.5, tilt: -0.35, roll: 0.3, col: '#5a9638'}];

/** Smooth vertical colour ramp in 6 px flat bands (each step under one 8-bit level, so no visible bands: fix pass 1, the 7 stacked washes read as stripes). */
const STOPS: [number, string][] = [[0, '#b4cf86'], [380, '#8fb46a'], [760, '#5f8c4c'], [980, '#3c6236'], [1150, '#1f3420'], [1500, '#16261a'], [1920, '#101c12']];
const rampAt = (y: number, stops = STOPS) => { let k = 0; while (k < stops.length - 2 && y > stops[k + 1][0]) k++; const [ya, ca] = stops[k], [yb, cb] = stops[k + 1], t = Math.max(0, Math.min(1, (y - ya) / (yb - ya))); return mixColor(ca, cb, t * t * (3 - 2 * t)); };
const ramp = (p: Painter, seed: number, stops: [number, string][], y0 = 0, y1 = 1920) => {
  for (let y = y0, i = 0; y < y1; y += 6, i++) {
    const yc = y + 3; let k = 0; while (k < stops.length - 2 && yc > stops[k + 1][0]) k++;
    const [ya, ca] = stops[k], [yb, cb] = stops[k + 1], t = Math.max(0, Math.min(1, (yc - ya) / (yb - ya)));
    hardFill(p, seed + i, mixColor(ca, cb, t * t * (3 - 2 * t)), [[-20, y - 0.5], [1100, y - 0.5], [1100, y + 6.5], [-20, y + 6.5]]);
  }
};
const hs = (n: number) => { const v = Math.sin(n * 91.7 + 17.3) * 43758.5453; return v - Math.floor(v); };
/** A painted leaf in screen space: blade fill, a lighter glossy half, midrib and a few side veins (brush marks), soft dark edge. */
const leafS = (p: Painter, seed: number, cx: number, cy: number, len: number, ang: number, col: string, o: {wid?: number; gloss?: number; veins?: boolean; edge?: number} = {}) => {
  const ca = Math.cos(ang), sa = Math.sin(ang), n = 12, up: Pt[] = [], dn: Pt[] = [], wid = o.wid ?? 0.2;
  for (let i = 0; i <= n; i++) { const t = i / n, u = (t - 0.5) * len, w = wid * len * Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - 0.2 * t); up.push([cx + u * ca - w * sa, cy + u * sa + w * ca]); dn.push([cx + u * ca + w * sa, cy + u * sa - w * ca]); }
  hardFill(p, seed, col, [...up, ...dn.slice(1, -1).reverse()]);
  if (o.gloss) hardFill(p, seed + 1, mixColor(col, '#e8f0c0', o.gloss), [...up.slice(1, -1), [cx + (len * 0.38) * ca, cy + (len * 0.38) * sa], [cx - (len * 0.4) * ca, cy - (len * 0.4) * sa]]);
  const rib = mixColor(col, '#e8f0c0', 0.25);
  inkLine(p, seed + 2, [up[0], [cx, cy], up[n]], {closed: false, weight: 0.7, color: rib, still: true, curve: 0.4});
  if (o.veins) for (let v = 1; v < 5; v++) { const t = v / 5, b: Pt = [cx + (t - 0.5) * len * ca, cy + (t - 0.5) * len * sa]; for (const e of [up, dn]) { const q = e[Math.min(n, Math.round(t * n) + 1)]; inkLine(p, seed + 10 + v * 2 + (e === up ? 0 : 1), [b, [b[0] * 0.4 + q[0] * 0.6, b[1] * 0.4 + q[1] * 0.6]], {closed: false, weight: 0.45, color: rib, still: true}); } }
  inkLine(p, seed + 3, [...up, ...dn.slice().reverse()], {closed: false, weight: o.edge ?? 0.5, color: mixColor(col, '#142410', 0.45), still: true, curve: 0.3});
};
/** A rainforest trunk in screen space: tapered, slight lean, buttress flare, bark strokes and moss, pushed back by haze `haze` (0..1). */
const trunkS = (p: Painter, seed: number, x: number, w: number, lean: number, col: string, haze: number, hazeCol: string) => {
  const c = mixColor(col, hazeCol, haze), dk = mixColor(mixColor(col, '#1a2014', 0.4), hazeCol, haze), lt = mixColor(mixColor(col, '#c8d0a0', 0.35), hazeCol, haze);
  const at = (t: number, sd: number): Pt => { const y = -40 + t * 2000, ww = w * (1 + 0.5 * Math.pow(Math.max(0, t - 0.8) / 0.2, 2)) * (1 - 0.15 * (1 - t)); return [x + lean * t * 200 + Math.sin(t * 5 + seed) * w * 0.12 + sd * ww / 2, y]; };
  // 330 pieces (6 px each, so the fade has no visible steps), each pulled toward the backdrop ramp below the branch line so the trunk sinks into the shade (no pale poles through the caption band)
  for (let i = 0; i < 330; i++) { const t0 = i / 330, t1 = (i + 1.2) / 330, fy = Math.max(0, Math.min(1, ((at(t0, 0)[1] - 860) / 330))), fade = fy * fy * (3 - 2 * fy), bg = rampAt(at(t0, 0)[1]);
    hardFill(p, seed * 64 + i, mixColor(c, bg, fade), [at(t0, -1), at(t1, -1), at(t1, 1), at(t0, 1)]);
    hardFill(p, seed * 64 + 3200 + i, mixColor(dk, bg, fade), [at(t0, 0.25), at(t1, 0.25), at(t1, 1), at(t0, 1)]); }   // shade side (light from the left)
  // W5.2 (viewer note): the bark strokes end above the trunk fade (t 0.44, y 860)
  for (let k = 0; k < 7; k++) { const sd = -0.8 + 1.6 * hs(seed + k), t0 = hs(seed + k * 3) * 0.3, t1 = Math.min(0.44, t0 + 0.15 + 0.3 * hs(seed + k * 7)); inkLine(p, seed + 20 + k, Array.from({length: 6}, (_, i) => { const q = at(t0 + ((t1 - t0) * i) / 5, sd); return [q[0] + Math.sin(i * 1.9 + k) * 1.5, q[1]] as Pt; }), {closed: false, weight: 0.6 + 0.8 * hs(seed + k * 11), color: sd > 0.2 ? mixColor(dk, '#0e140c', 0.3) : lt, still: true}); }
  for (let k = 0; k < 4; k++) { const t = 0.08 + 0.35 * hs(seed + 40 + k), q = at(t, -0.6), mw = w * (0.35 + 0.3 * hs(seed + 50 + k)); washAt(p, seed + 60 + k, mixColor(mixColor('#6f8f3a', hazeCol, haze), c, 0.3), 120, blob(seed + 60 + k, q[0] + mw * 0.3, q[1], mw * 0.6, mw * 0.9, 0), 0.2, 0.35); }
};
/** A hanging vine: a sagging curve from off the top with small leaves along it. */
const vineS = (p: Painter, seed: number, x0: number, x1: number, sag: number, col: string, leafCol: string, weight: number) => {
  const pts: Pt[] = Array.from({length: 14}, (_, i) => { const t = i / 13; return [x0 + (x1 - x0) * t + Math.sin(t * 7 + seed) * 6, -30 + sag * Math.sin(Math.PI * t) + t * 60]; });
  inkLine(p, seed, pts, {closed: false, weight, color: col, still: true, curve: 0.4});
  pts.forEach(([x, y], i) => { if (i > 0 && i < 13 && hs(seed + i) > 0.35) leafS(p, seed + 100 + i * 20, x + 10, y + 10, 26 + 16 * hs(seed + i * 5), 1.2 + (hs(seed + i * 3) - 0.5) * 1.4, leafCol, {wid: 0.28}); });
};

/** Rainforest backdrop in screen space with yaw parallax per layer (plan depths: canopy light 8 m, far trunks 4-6 m, near trunk and vines 1.5-2.5 m,
 * understorey below the branch 1-3 m). Fix pass 1 (viewer check 28 Nov 2026, UT11/UT12): painted forest instead of flat circles and plain poles: a smooth
 * light ramp, foliage masses with painted edges in three values, tapered trunks with bark strokes and moss, vines, light shafts, a dark understorey with
 * veined leaves. Large areas stay wash-flat (DF-20261030-p5brush-large-fill-mottle); texture comes from strokes and medium shapes. All of it sits below the
 * subject's value and chroma (UT12a); the caption band 1090-1344 stays dark (caption-zone re-measured). */
const paintBackdrop = (p: Painter, cam: YCam) => {
  const sh = (depth: number) => -cam.yaw * cam.f * (0.6 / depth), HZ = '#a8c488';
  ramp(p, 50001, STOPS);
  // far canopy: foliage masses in three values with painted (bled) edges, lit tops toward the upper left
  for (let i = 0; i < 16; i++) { const x = (i * 173 + 40) % 1240 - 80 + sh(8), y = 40 + ((i * 197) % 760), r = 90 + ((i * 53) % 110), v = i % 3; washAt(p, 50020 + i, ['#7fa660', '#93b872', '#6a9452'][v], 200, blob(50020 + i, x, y, r * 1.3, r * 0.85, 0, 22), 0.18, 0.12); if (v === 1) washAt(p, 50040 + i, '#c6dc9a', 110, blob(50040 + i, x - r * 0.35, y - r * 0.3, r * 0.55, r * 0.35, 0, 16), 0.2, 0.1); }
  // light shafts from the upper left through the canopy
  // W5.2 (viewer note): each shaft fades out in 8 steps from y 640 to 1060 instead of stopping on a hard edge at y 1150
  for (let i = 0; i < 3; i++) { const x = 120 + i * 300 + sh(6), L0 = (y: number): Pt => [x + (330 + i * 30) * ((y + 20) / 1170), y], R0 = (y: number): Pt => [x + 90 + i * 20 + (330 + i * 20) * ((y + 20) / 1170), y];
    washAt(p, 50060 + i, '#f2f0c4', 34, [L0(-20), R0(-20), R0(640), L0(640)], 0.3, 0.05);
    for (let j = 0; j < 8; j++) { const y0 = 640 + j * 52.5, y1 = y0 + 53.5; washAt(p, 50070 + i * 10 + j, '#f2f0c4', Math.round(34 * (1 - (j + 0.5) / 8)), [L0(y0), R0(y0), R0(y1), L0(y1)], 0.3, 0.05); } }
  // far trunks (4-6 m), hazed
  [[700, 30, 0.02, 7, 0.62], [150, 74, 0.05, 5, 0.45], [520, 52, -0.04, 6, 0.55], [900, 92, 0.03, 4.5, 0.38]].forEach(([x, w, l, d, hz], i) => trunkS(p, 50100 + i * 100, x + sh(d), w, l, '#56684a', hz, HZ));
  // mid foliage clusters (3 m): leaf sprays, mid values, a soft haze over them
  for (let c = 0; c < 7; c++) {   // drooping sprays: a curved stem with alternate leaves hanging off it
    const cx = (c * 241 + 90) % 1180 - 40 + sh(3), cy = 220 + ((c * 337) % 620), dir = c % 2 ? 1 : -1, n = 4 + (c % 3), stem: Pt[] = Array.from({length: n + 1}, (_, k) => [cx + dir * k * 46, cy + k * k * 7] as Pt), col = ['#5f8e48', '#6e9c54', '#53803f'][c % 3];
    inkLine(p, 50590 + c, stem, {closed: false, weight: 1.2, color: mixColor(col, '#2a3a1c', 0.5), still: true});
    stem.slice(1).forEach(([x, y], k) => { const sd = k % 2 ? 1 : -1, a = Math.PI / 2 + dir * 0.5 + sd * (0.55 + 0.3 * hs(c * 13 + k)), len = 80 + 50 * hs(c * 7 + k); leafS(p, 50600 + c * 200 + k * 20, x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.5, len, a, col, {gloss: 0.12, wid: 0.24}); });
  }
  // near trunk (1.8 m) at the frame edge and vines (2 m)
  trunkS(p, 52000, 1040 + sh(1.8), 120, -0.05, '#4a4a36', 0.12, HZ);
  vineS(p, 52200 + 0, -40 + sh(2), 420 + sh(2), 520, '#3f4a2c', '#4f7e3a', 2.2);
  vineS(p, 52200 + 400, 640 + sh(2.2), 1120 + sh(2.2), 380, '#3a4528', '#4a7636', 1.8);
  // understorey below the branch (1-3 m): dark veined leaves in three values, a far lower branch, a few dapples; darker than the canopy (caption band)
  const sh2 = sh(2.2), sh4 = sh(4);
  hardFill(p, 50900, '#2a2c1e', [[-40, 1640], [1120, 1500], [1120, 1548], [-40, 1696]].map(([x, y]) => [x + sh2, y]) as Pt[]);
  hardFill(p, 50901, '#3d3a28', [[-40, 1640], [1120, 1500], [1120, 1512], [-40, 1652]].map(([x, y]) => [x + sh2, y]) as Pt[]);
  const LOW: [number, number, number, number, number][] = [[90, 1420, 260, -0.5, 0], [330, 1480, 220, 0.35, 1], [610, 1430, 250, -0.2, 2], [880, 1470, 230, 0.6, 1], [200, 1720, 280, 0.25, 2], [520, 1760, 300, -0.45, 0], [820, 1740, 260, 0.15, 2], [40, 1880, 240, -0.1, 1], [700, 1900, 280, 0.4, 0], [430, 1240, 200, 0.2, 1], [960, 1200, 210, -0.6, 0], [150, 1150, 190, 0.5, 0], [760, 1300, 220, -0.3, 1]];
  const LC = ['#22392a', '#2a4630', '#325236'];
  LOW.forEach(([x, y, len, ang, v], i) => leafS(p, 51000 + i * 30, x + (y < 1400 ? sh4 : sh2), y, len, ang, LC[v], {veins: true, edge: 0.6}));
  for (let i = 0; i < 6; i++) { const x = (i * 197 + 80) % 1000 + 40 + sh2, y = 1430 + ((i * 151) % 440); washAt(p, 51500 + i, '#9cc078', 26, ell(x, y, 46 + (i % 3) * 14, 22 + (i % 2) * 8, 16), 0.3, 0.2); }
};

/** Everything behind the creature, BR-1 included. */
export const paintSetBack = (p: Painter, cam: YCam) => {
  paintBackdrop(p, cam);
  const back = LEAVES_BACK.slice().sort((a, b) => camSpace(cam, b.c).d - camSpace(cam, a.c).d);
  back.forEach((L, i) => paintLeaf(p, cam, L, 51000 + i * 10));
  // the twig of LS-1 from BR-1 at x -0.40 up into the leaves
  const tw = camPoly(cam, [[-0.405, brTop(-0.40) - 0.004, -0.004], [-0.395, brTop(-0.40) - 0.004, -0.004], [-0.33, 0.07, -0.13], [-0.335, 0.072, -0.13]]) as Pt[];
  hardFill(p, 51900, '#6d5a46', tw);
  paintBranch(p, cam);
};
/** Bark colour of a strip whose surface normal is `n` (BR-1 and BR-2): sun from behind-left plus forest fill on the front. */
const barkShade = (n: V3): string => {
  const sun = nrm3(SUN), up = n[1], lam = Math.max(0, n[1] * sun[1] + n[2] * sun[2]), e = Math.min(1, 0.3 + lam * 1.1 + 0.3 * Math.max(0, n[2]) * Math.max(0, up + 0.3));
  let c = mixColor('#4e3e32', '#a08a70', e * e * (3 - 2 * e));
  c = mixColor(c, '#33302a', 0.35 * Math.max(0, -up - 0.2));   // cool dark underside
  return mixColor(c, '#a8a088', 0.12 * Math.max(0, up - 0.7) / 0.3);   // pale lichen-dusted top
};
/** BR-1 painted as long strips running along the branch (fix pass 1, P-C: the loft's quad grid read as stepped block strips): 72 strips over the
 * visible half-turn, each one flat colour from the light at its angle, so no station edges; fissures, ridges, lichen and moss come from `paintBark`. */
const paintBranch = (p: Painter, cam: YCam) => {
  const x0 = Math.max(BR.x0, cam.x - 1.8), x1 = Math.min(BR.x1, cam.x + 1.0), dy = cam.y - (BR.slope * cam.x - BR.r), dz = cam.z, dist = Math.hypot(dy, dz);
  if (dist <= BR.r) return;
  const phi = Math.atan2(dz, dy), al = Math.acos(BR.r / dist) * 0.995, N = 72;
  const edge = (th: number) => { const pts: V3[] = []; for (let x = x0; x <= x1 + 1e-9; x += 0.01) pts.push([x, BR.slope * x - BR.r + BR.r * Math.cos(th), BR.r * Math.sin(th)]); return pts; };
  for (let j = 0; j < N; j++) {
    const ta = phi - al + (2 * al * j) / N, tb = phi - al + (2 * al * (j + 1.08)) / N, tm = (ta + tb) / 2, c = barkShade([0, Math.cos(tm), Math.sin(tm)]);
    const A = edge(ta), B = edge(tb), q = camPoly(cam, [...A, ...B.reverse()]) as Pt[];
    if (q.every((v) => v && Number.isFinite(v[0]))) hardFill(p, 52000 + j, c, q);
  }
  // bark plates: long soft washes of warmer, greyer and darker bark along the branch (painted under the strokes, before the creatures)
  for (let i = 0; i < 46; i++) { const x = x0 + (x1 - x0) * hs(58000 + i), len = 0.03 + 0.08 * hs(58100 + i), th = phi - al * 0.85 + 1.7 * al * hs(58200 + i), wt = 0.15 + 0.25 * hs(58300 + i);
    const q = Array.from({length: 16}, (_, j) => { const a = (j / 16) * 6.283; return camPoint(cam, [x + (len / 2) * Math.cos(a), BR.slope * x - BR.r + (BR.r + 0.0001) * Math.cos(th + wt * Math.sin(a)), (BR.r + 0.0001) * Math.sin(th + wt * Math.sin(a))]); });
    if (q.every(Boolean)) washAt(p, 58400 + i, ['#7a6450', '#8a8270', '#4a3a2e', '#94785a'][i % 4], 70, q as Pt[], 0.2, 0.3); }
  for (const th of [phi - al, phi + al]) { const q = camPoly(cam, edge(th)) as Pt[]; if (q.every(Boolean)) inkLine(p, 52100 + (th > phi ? 1 : 0), q, {closed: false, weight: 0.7, color: '#2a2018', still: true, curve: 0}); }
};
/** AQ05 contact shade painted on the branch before the creatures: a soft dark wash round each grip and a band under the belly (deeper when the
 * belly is nearer the bark). `feet` and `belly` are world x positions; `gap` the belly's height over the bark in metres. */
export const paintContact = (p: Painter, cam: YCam, feet: number[], belly: [number, number] | null, gap: number) => {
  const surf = (x: number, th: number): V3 => { const r = BR.r + 0.0002; return [x, BR.slope * x - BR.r + r * Math.cos(th), r * Math.sin(th)]; };
  const patch = (seed: number, x: number, rx: number, th0: number, rt: number, op: number) => { const q = Array.from({length: 18}, (_, j) => { const a = (j / 18) * 6.283; return camPoint(cam, surf(x + rx * Math.cos(a), th0 + rt * Math.sin(a))); }); if (q.every(Boolean)) washAt(p, seed, '#1c140e', op, q as Pt[], 0.25, 0.15); };
  feet.forEach((x, i) => { patch(57000 + i * 2, x, 0.009, 0.5, 0.75, 70); patch(57001 + i * 2, x, 0.005, 0.4, 0.45, 60); });
  if (belly) { const op = Math.round(120 * Math.max(0, 1 - gap / 0.03)); if (op > 8) patch(57100, (belly[0] + belly[1]) / 2, Math.abs(belly[1] - belly[0]) / 2, 0.1, 0.55, op); }
};
/** Leaves in front of the creature (LS-1 front leaf near the tail). */
export const paintSetFront = (p: Painter, cam: YCam, show = true) => { if (show) LEAVES_FRONT.forEach((L, i) => paintLeaf(p, cam, L, 53000 + i * 10)); };

/** Test for a screen point lying under any of the polygons. */
const covered = (masks: Pt[][]) => {
  const bb = masks.map((q) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of q) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; });
  const inPoly = (x: number, y: number, q: Pt[]) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [xi, yi] = q[i], [xj, yj] = q[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  return ([x, y]: Pt) => bb.some((b, i) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && inPoly(x, y, masks[i]));
};

/** Fix pass 1 (viewer check 28 Nov 2026, P-C "block-strip bark"): painted bark on BR-1, drawn after the creatures: long wavy fissure strokes, pale ridge
 * strokes on the lit half, lichen blooms and moss tufts, all placed on the branch surface in world metres (so they hold on the branch as the camera
 * moves) and cut where a creature polygon covers them (`creatures`: the creatures' drawn polygons without their perch copy and far-side mittens). `fork` is
 * `paintFork`'s silhouette: BR-1's strokes stop at it and BR-2 gets its own strokes. */
export const paintBark = (p: Painter, cam: YCam, creatures: Pt[][], fork: Pt[][] = []) => {
  if (fork.length) paintForkBark(p, cam, creatures);
  const masks = [...fork, ...creatures];
  const hidden = covered(masks);
  const surf = (x: number, th: number, lift = 0): V3 => { const r = BR.r + lift; return [x, BR.slope * x - BR.r + r * Math.cos(th), r * Math.sin(th)]; };
  const vis = (x: number, th: number) => { const q = surf(x, th); return Math.cos(th) * (cam.y - q[1]) + Math.sin(th) * (cam.z - q[2]) > 0; };
  const onScreen = ([x, y]: Pt) => x > -60 && x < 1140 && y > -60 && y < 1980;
  const stroke = (id: number, pts: [number, number][], o: {color: string; weight: number}) => {
    let run: Pt[] = [], k = 0;
    const flush = () => { if (run.length >= 2) inkLine(p, id * 8 + k++, run, {closed: false, weight: o.weight, color: o.color, still: true, curve: 0.3}); run = []; };
    for (const [x, th] of pts) { const q = vis(x, th) ? (camPoint(cam, surf(x, th, 0.0002)) as Pt | null) : null; if (q && onScreen(q) && !hidden(q)) run.push(q); else flush(); }
    flush();
  };
  const xs0 = Math.max(BR.x0, cam.x - 1.7), span = Math.min(BR.x1, cam.x + 0.9) - xs0;
  for (let i = 0; i < 300; i++) {   // fissures: long, wavy, darker on the lit half (deep cracks), weight by a per-stroke hash
    const x0 = xs0 + span * hs(54000 + i), len = 0.025 + 0.07 * hs(54300 + i), th0 = -0.5 + 3.2 * hs(54600 + i), n = Math.max(4, Math.round(len / 0.003));
    const pts = Array.from({length: n + 1}, (_, j) => { const x = x0 + (len * j) / n; return [x, th0 + 0.06 * Math.sin(x * 140 + i) + 0.03 * Math.sin(x * 410 + i * 2)] as [number, number]; });
    stroke(54000 + i, pts, {color: th0 < 1.0 ? '#3e3024' : '#2c221a', weight: 0.6 + 1.3 * hs(54900 + i)});
  }
  for (let i = 0; i < 140; i++) {   // pale ridges between the fissures on the lit half
    const x0 = xs0 + span * hs(55000 + i), len = 0.02 + 0.05 * hs(55200 + i), th0 = -0.3 + 1.4 * hs(55400 + i), n = Math.max(3, Math.round(len / 0.004));
    stroke(55000 + i, Array.from({length: n + 1}, (_, j) => { const x = x0 + (len * j) / n; return [x, th0 + 0.05 * Math.sin(x * 120 + i)] as [number, number]; }), {color: '#b09a7a', weight: 0.5 + 0.5 * hs(55600 + i)});
  }
  for (let i = 0; i < 60; i++) {   // lichen blooms (pale grey-green) and moss tufts on the top
    const x = xs0 + span * hs(56000 + i), th = -0.3 + 1.6 * hs(56200 + i), rx = 0.003 + 0.005 * hs(56400 + i), rt = 0.08 + 0.14 * hs(56600 + i);
    const ring = Array.from({length: 12}, (_, j) => { const a = (j / 12) * 6.283, w = 1 + 0.25 * Math.sin(a * 3 + i); return camPoint(cam, surf(x + rx * w * Math.cos(a), th + rt * w * Math.sin(a), 0.0003)); });
    if (!ring.every(Boolean) || !vis(x, th) || ring.some((q) => hidden(q as Pt) || !onScreen(q as Pt))) continue;
    washAt(p, 56800 + i, i % 3 === 0 ? '#5f7a34' : '#9a9878', i % 3 === 0 ? 150 : 80, ring as Pt[], 0.2, 0.35);
  }
};

/** BR-2, the fork (brief set plan): leaves BR-1 at x +0.70 downward and toward the camera to (+1.10, -0.45, +0.12), 32 -> 40 mm. Axis in world metres. */
export const BR2 = {a: [0.70, BR.slope * 0.70 - BR.r + 0.004, 0] as V3, b: [1.10, -0.45, 0.12] as V3, r0: 0.016, r1: 0.02} as const;
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
/** A point on BR-2's top line at arc length `d` (m) from the junction, the axis direction (junction -> down) and the up normal, for a creature climbing it. */
export const br2At = (d: number): {top: V3; dir: V3; up: V3} => {
  const dir = nrm3(sub3(BR2.b, BR2.a)), up = nrm3([-dir[0] * dir[1], 1 - dir[1] * dir[1], -dir[2] * dir[1]]), len = Math.hypot(...sub3(BR2.b, BR2.a)), u = Math.max(0, Math.min(1, d / len)), r = BR2.r0 + (BR2.r1 - BR2.r0) * u;
  const ax: V3 = [BR2.a[0] + dir[0] * d, BR2.a[1] + dir[1] * d, BR2.a[2] + dir[2] * d];
  return {top: [ax[0] + up[0] * r, ax[1] + up[1] * r, ax[2] + up[2] * r], dir, up};
};
/** BR-2's surface: `d` metres from the junction, `th` round the axis from the up normal, `lift` off the bark. Also the visible half-turn from `cam`
 * (the camera's offset square to a line is the same at every point of it, so one `phi` and `al` serve the whole length). */
const forkSurf = (cam: YCam) => {
  const {dir, up} = br2At(0), side: V3 = [dir[1] * up[2] - dir[2] * up[1], dir[2] * up[0] - dir[0] * up[2], dir[0] * up[1] - dir[1] * up[0]];
  const len = Math.hypot(...sub3(BR2.b, BR2.a)), dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const v = sub3([cam.x, cam.y, cam.z], BR2.a), vu = dot(v, up), vs = dot(v, side), dist = Math.hypot(vu, vs);
  const nrm = (th: number): V3 => [0, 1, 2].map((i) => up[i] * Math.cos(th) + side[i] * Math.sin(th)) as V3;
  const at = (d: number, th: number, lift = 0): V3 => { const r = BR2.r0 + (BR2.r1 - BR2.r0) * (d / len) + lift, n = nrm(th); return [0, 1, 2].map((i) => BR2.a[i] + dir[i] * d + n[i] * r) as V3; };
  const vis = (d: number, th: number) => { const n = nrm(th), q = at(d, th); return n[0] * (cam.x - q[0]) + n[1] * (cam.y - q[1]) + n[2] * (cam.z - q[2]) > 0; };
  return {len, nrm, at, vis, dist, phi: Math.atan2(vs, vu), al: Math.acos(Math.min(1, BR2.r1 / dist)) * 0.995};
};
/** Paint BR-2 with BR-1's bark treatment (FR1-S2: it is a near foreground element in B02-SH02): long strips along the axis in the same colour range, bark
 * plate washes and edge ink; painted after BR-1 and before the creatures (`paintBark` adds its strokes). Returns its screen silhouette (a mask for
 * BR-1's strokes). Skipped when the junction and the far end both project off frame. */
export const paintFork = (p: Painter | null, cam: YCam): Pt[][] => {
  const ends = [BR2.a, BR2.b].map((q) => camPoint(cam, q) as Pt | null), off = (q: Pt | null) => !q || q[0] < -600 || q[0] > 1680 || q[1] < -600 || q[1] > 2520;
  if (ends.every(off)) return [];
  const F = forkSurf(cam), {len, phi, al} = F, N = 72;
  if (F.dist <= BR2.r1) return [];
  const edge = (th: number) => Array.from({length: 61}, (_, i) => F.at((len * i) / 60, th));
  const outline = camPoly(cam, [...edge(phi - al), ...edge(phi + al).reverse()]) as Pt[];
  if (!p) return [outline];
  for (let j = 0; j < N; j++) {
    const ta = phi - al + (2 * al * j) / N, tb = phi - al + (2 * al * (j + 1.08)) / N;
    const q = camPoly(cam, [...edge(ta), ...edge(tb).reverse()]) as Pt[];
    if (q.every((v) => v && Number.isFinite(v[0]))) hardFill(p, 59000 + j, mixColor(barkShade(F.nrm((ta + tb) / 2)), '#4e3e32', 0.08), q);   // 8% toward the ramp's low end: holds the caption band p95 under 0.40
  }
  for (let i = 0; i < 16; i++) { const d = len * hs(59100 + i), half = 0.015 + 0.04 * hs(59200 + i), th = phi - al * 0.85 + 1.7 * al * hs(59300 + i), wt = 0.15 + 0.25 * hs(59400 + i);
    const q = Array.from({length: 16}, (_, j) => { const a = (j / 16) * 6.283; return camPoint(cam, F.at(Math.max(0, Math.min(len, d + half * Math.cos(a))), th + wt * Math.sin(a), 0.0001)); });
    if (q.every(Boolean)) washAt(p, 59500 + i, ['#7a6450', '#8a8270', '#4a3a2e', '#94785a'][i % 4], 70, q as Pt[], 0.2, 0.3); }
  for (const th of [phi - al, phi + al]) { const q = camPoly(cam, edge(th)) as Pt[]; if (q.every(Boolean)) inkLine(p, 59600 + (th > phi ? 1 : 0), q, {closed: false, weight: 0.7, color: '#2a2018', still: true, curve: 0}); }
  return [outline];
};
/** BR-2's fissures, ridges, lichen and moss, at BR-1's densities per metre, cut by the creature polygons. */
const paintForkBark = (p: Painter, cam: YCam, creatures: Pt[][]) => {
  const F = forkSurf(cam), {len} = F, hidden = covered(creatures);
  const onScreen = ([x, y]: Pt) => x > -60 && x < 1140 && y > -60 && y < 1980;
  const stroke = (id: number, pts: [number, number][], o: {color: string; weight: number}) => {
    let run: Pt[] = [], k = 0;
    const flush = () => { if (run.length >= 2) inkLine(p, id * 8 + k++, run, {closed: false, weight: o.weight, color: o.color, still: true, curve: 0.3}); run = []; };
    for (const [d, th] of pts) { const q = d <= len && F.vis(d, th) ? (camPoint(cam, F.at(d, th, 0.0002)) as Pt | null) : null; if (q && onScreen(q) && !hidden(q)) run.push(q); else flush(); }
    flush();
  };
  const line = (d0: number, l: number, th0: number, step: number, wave: (d: number) => number) => { const n = Math.max(3, Math.round(l / step)); return Array.from({length: n + 1}, (_, j) => { const d = d0 + (l * j) / n; return [d, th0 + wave(d)] as [number, number]; }); };
  for (let i = 0; i < 105; i++) {
    const th0 = -0.5 + 3.2 * hs(60600 + i);
    stroke(60000 + i, line(len * hs(60000 + i), 0.025 + 0.07 * hs(60300 + i), th0, 0.003, (d) => 0.06 * Math.sin(d * 140 + i) + 0.03 * Math.sin(d * 410 + i * 2)), {color: th0 < 1.0 ? '#3e3024' : '#2c221a', weight: 0.6 + 1.3 * hs(60900 + i)});
  }
  for (let i = 0; i < 50; i++) stroke(61000 + i, line(len * hs(61000 + i), 0.02 + 0.05 * hs(61200 + i), -0.3 + 1.4 * hs(61400 + i), 0.004, (d) => 0.05 * Math.sin(d * 120 + i)), {color: '#b09a7a', weight: 0.5 + 0.5 * hs(61600 + i)});
  for (let i = 0; i < 20; i++) {
    const d = len * hs(62000 + i), th = -0.3 + 1.6 * hs(62200 + i), rx = 0.003 + 0.005 * hs(62400 + i), rt = 0.08 + 0.14 * hs(62600 + i);
    const ring = Array.from({length: 12}, (_, j) => { const a = (j / 12) * 6.283, w = 1 + 0.25 * Math.sin(a * 3 + i); return camPoint(cam, F.at(d + rx * w * Math.cos(a), th + rt * w * Math.sin(a), 0.0003)); });
    if (!ring.every(Boolean) || !F.vis(d, th) || ring.some((q) => hidden(q as Pt) || !onScreen(q as Pt))) continue;
    washAt(p, 62800 + i, i % 3 === 0 ? '#5f7a34' : '#9a9878', i % 3 === 0 ? 150 : 80, ring as Pt[], 0.2, 0.35);
  }
};
