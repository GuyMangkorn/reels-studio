import {BONE, shoulderHeight, type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import type {FaceState} from '../kit/head';
import {paintFigureAt, type FigureAtOpts, viewAtCam} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camUnit, type YCam} from '../kit/ycam';
import {CUP_BIG, CUP_SMALL, type CupSize} from './cup41';
import {anchorsOf, faceDecals, mitten, rec} from './looks';
import {C, PAO, W, YAI, YAI_LAP, YAI_SOCK, sunShadow} from './set';
import {washAt} from './wash';

// EDU-EP41 W5.2 shared figure layer (Boss, 27 Nov 2026; BOARD-R2 cast table): PAO front at figure scale with the 2D cup twin (SP41-1),
// the feathered cheek rim (M1), sweat by beat; YAI seated with her small cup and the sit-sip cycle (CAST-YAI, `new: sit-sip-small-cup`);
// the tongue decal (SP41-2 `new: tongue-up-open`); the jagged pain star (VD41-11); the new poses as arm chains. React-free.

export const DEG = Math.PI / 180;
/** PAO's arm bone (m): the kit bone on the 1.55 m teen card with armScale 0.86 (0.204 m; measure-looks). */
export const PAO_BONE = (BONE * (PAO.armScale ?? 1) * PAO.height) / 1.7;
const YAI_BONE = (BONE * (YAI.armScale ?? 1) * YAI.height) / 1.7;

/** Floor-plane frame of a figure at `at` squared to camera `c`: `fw` toward the lens, `sr` screen right; P(f, r, y) a world point. */
export const frameAt = (c: YCam, at: V3) => {
  const n2 = (x: number, z: number): [number, number] => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  const fw = n2(c.x - at[0], c.z - at[2]), sr = n2(Math.cos(c.yaw), Math.sin(c.yaw));
  return {fw, sr, P: (f: number, r: number, y: number): V3 => [at[0] + fw[0] * f + sr[0] * r, y, at[2] + fw[1] * f + sr[1] * r]};
};
/** Two-bone elbow in the picture: shoulder S, wrist T, bone `l` px; `bend` +1 bends the elbow to the clockwise side of S -> T (y down). */
export const ik2 = (S: Pt, T: Pt, l: number, bend: 1 | -1): Pt => {
  const dx = T[0] - S[0], dy = T[1] - S[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, 2 * l * 0.999), h = Math.sqrt(Math.max(0, l * l - (d / 2) ** 2));
  const mx = S[0] + (dx / d0) * d * 0.5, my = S[1] + (dy / d0) * d * 0.5;
  return [mx - (dy / d0) * h * bend, my + (dx / d0) * h * bend];
};
/** The two-bone elbow on the lower side (elbows down by the ribs, AN05/AN13 for a front figure). */
export const ikDown = (S: Pt, T: Pt, l: number): Pt => { const a = ik2(S, T, l, 1), b = ik2(S, T, l, -1); return a[1] >= b[1] ? a : b; };
/** Reach-limited wrist: pulls T toward S so the arm is never longer than 2 bones (AN04). */
export const reach2 = (S: Pt, T: Pt, l: number): Pt => { const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy), k = Math.min(1, (2 * l * 0.995) / (d || 1)); return [S[0] + dx * k, S[1] + dy * k]; };
const len = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ------------------------------------------------------------------------------------------------------------------- M1 rim light
/** M1 (STOP-R2-M1, F-11): the screen-right cheek light as a feathered rim along the head contour (temple to jaw), four nested soft washes
 *  narrowing toward the edge, no hard-edged polygon. Front head only. */
export const cheekRim = (p: Painter, seed: number, a: FigAnchors, k = 1) => {
  const hp = a.chin - a.headTop, cx = a.head[0], cy = a.headTop + hp * 0.5, rx = hp * 0.4, ry = hp * 0.5;
  for (let i = 0; i < 4; i++) {
    const w = 0.03 + i * 0.022, outer: Pt[] = [], inner: Pt[] = [];
    for (let j = 0; j <= 10; j++) { const t = (-35 + j * 9) * DEG; outer.push([cx + Math.cos(t) * rx * 0.97, cy + Math.sin(t) * ry * 0.97]); inner.unshift([cx + Math.cos(t) * rx * (0.97 - w), cy + Math.sin(t) * ry * (0.97 - w * 0.7)]); }
    washAt(p, seed + i, '#fff1c8', (0.16 - i * 0.025) * k, [...outer, ...inner], 0.35, 0.25);
  }
};
/** Sweat by beat (BOARD-R2: brow and upper lip throughout; two more beads on the temples from B03-SH01). */
export const sweatMore = (p: Painter, seed: number, a: FigAnchors) => {
  const hp = a.chin - a.headTop;
  for (const [s, i] of [[-1, 0], [1, 1]] as const) {
    const at: Pt = [a.head[0] + s * hp * 0.36, a.headTop + hp * 0.42], r = hp * 0.022;
    hardFill(p, seed + i * 3, '#d9eff7', ell(at[0], at[1], r, r * 1.4, 10)); inkLine(p, seed + i * 3 + 1, ell(at[0], at[1], r, r * 1.4, 10), {weight: 1, color: '#7fa9bd'});
    hardFill(p, seed + i * 3 + 2, '#ffffff', ell(at[0] - r * 0.3, at[1] - r * 0.3, r * 0.3, r * 0.4, 6));
  }
};

// ------------------------------------------------------------------------------------------------------------------- SP41-1 2D twin
/** SP41-1 figure-scale twin of the 3D cup (mitten shots): clear cup standing on screen point `base` (axis up the screen), red slush to
 *  `level`, dome lid, white straw to `lips` (or straight up), the "20.-" sticker as a white tab with a red rule, the yellow icon dot.
 *  `u` px per metre. Returns the lid top and the grip point (0.3 h). */
export const cup2d = (p: Painter, seed: number, base: Pt, u: number, level: number, o: {size?: CupSize; lips?: Pt; tilt?: number} = {}) => {
  const S = o.size ?? CUP_BIG, h = S.h * u, rT = S.rTop * u, rB = S.rBase * u, tl = o.tilt ?? 0, ca = Math.cos(tl), sa = Math.sin(tl);
  const at = (x: number, y: number): Pt => [base[0] + x * ca + y * sa, base[1] + x * sa - y * ca];
  const lv = Math.max(0, Math.min(1, level)), r = (k: number) => rB + (rT - rB) * k;
  const top = at(0, h), lid: Pt = at(0, h + rT * 0.62);
  if (o.lips || true) { const tip = o.lips ?? at(0, h + 0.09 * u), lo = at(0, h * 0.3); inkLine(p, seed, [lo, tip], {closed: false, weight: Math.max(2.5, 0.0064 * u), color: '#fbfbf7'}); }
  if (lv > 0.02) {
    const sl: Pt[] = [at(-r(0) * 0.95, 0), at(r(0) * 0.95, 0), at(r(lv) * 0.95, h * lv), at(-r(lv) * 0.95, h * lv)];
    if (lv > 0.97) for (let i = 0; i <= 8; i++) { const t = Math.PI - (i / 8) * Math.PI; sl.splice(3 + i, 0, at(Math.cos(t) * r(1) * 0.95 * -1 * -1, h + Math.sin(t) * rT * 0.6)); }
    hardFill(p, seed + 1, S.slush, sl);
    washAt(p, seed + 2, S.slushLit, 0.6, [at(-r(lv) * 0.6, h * lv * 0.4), at(-r(lv) * 0.2, h * lv * 0.4), at(-r(lv) * 0.2, h * lv * 0.95), at(-r(lv) * 0.6, h * lv * 0.95)], 0.2, 0.2);
    for (let i = 0; i < 7; i++) { const y = ((i * 37) % 100) / 100 * h * lv, x = (((i * 53) % 100) / 100 - 0.5) * r(lv / 2) * 1.4; hardFill(p, seed + 10 + i, '#ffffff', ell(...at(x, y), Math.max(1, 0.003 * u), Math.max(1, 0.003 * u), 6)); }
  }
  const wall: Pt[] = [at(-rB, 0), at(rB, 0), at(rT, h), at(-rT, h)];
  washAt(p, seed + 3, '#e8f4f8', 0.18, wall, 0.05, 0.05);
  inkLine(p, seed + 4, [at(rT * 0.55, h * 0.1), at(rT * 0.7, h * 0.92)], {closed: false, weight: Math.max(1, 0.004 * u), color: '#ffffff'});
  if (S.h > 0.15) { hardFill(p, seed + 5, '#ffffff', [at(-rT * 0.5, h * 0.66), at(rT * 0.25, h * 0.66), at(rT * 0.25, h * 0.8), at(-rT * 0.5, h * 0.8)]); inkLine(p, seed + 6, [at(-rT * 0.4, h * 0.73), at(rT * 0.15, h * 0.73)], {closed: false, weight: Math.max(1, 0.004 * u), color: '#d8262f'}); }
  hardFill(p, seed + 7, C.butter, ell(...at(rT * 0.45, h * (S.h > 0.15 ? 0.88 : 0.62)), Math.max(1.2, 0.0125 * u), Math.max(1.2, 0.0125 * u), 10));
  const dome: Pt[] = Array.from({length: 11}, (_, i) => { const t = Math.PI - (i / 10) * Math.PI; return at(Math.cos(t) * rT * 1.02 * -1 * -1, h + Math.sin(t) * rT * 0.62); });
  washAt(p, seed + 8, '#eef8fb', 0.25, dome, 0.05, 0.05); inkLine(p, seed + 9, dome, {closed: false, weight: Math.max(1, 0.0028 * u), color: '#4f6a6e'});
  inkLine(p, seed + 20, wall, {weight: Math.max(1, 0.0034 * u), color: '#3d5a5c'});
  return {top, lid, grip: at(0, h * 0.3), base, h};
};

// ------------------------------------------------------------------------------------------------------------------- PAO figure scale
export type PaoOpts = {at: V3; face: string; faceState?: Partial<FaceState>; level: number; seed: number; id: string; heavySweat?: boolean; t?: number;
  /** Right hand: the cup at the lips (`sip`), or a picture point for the wrist with the cup held upright in the fist. */
  /** W5.2 batch B: 'hold' = the sip placement without the straw at the lips; `{wrist, u}` blends the sip wrist (u 0, straw at the lips below
   *  u 0.1) to `wrist` (u 1, default), cup upright in the fist. */
  cup?: 'sip' | 'hold' | {wrist: Pt; u?: number; grip?: number}; cupLift?: number;
  /** Left hand: 'rest' (AN14), 'forehead' (P24 facepalm, palm on the forehead), 'base' (palm under the cup base), 'chest' (fist at the
   *  chest, 1.15 m). `leftU` 0..1 blends 'forehead' to 'rest' (the hand drops to his side, B04-SH01, B05-SH03). */
  left?: 'rest' | 'forehead' | 'base' | 'chest'; leftU?: number; knee?: number; headTurn?: number;
  /** Extra kit `FigPose` fields (rise, nod, lean, headPitch). */
  fig?: Partial<FigPose>};
/** PAO front at figure scale (mittens, 2D cup): two-pass posing (rest anchors -> picture IK at the bone length, AN04), then the cup and
 *  the mittens over it, rim light, sweat. Returns the anchors and measured arm ratios. */
export const paoFigure = (q: Painter, cc: YCam, o: PaoOpts) => {
  const {P} = frameAt(cc, o.at), u = camUnit(cc, [o.at[0], 1.2, o.at[2]]), bone = PAO_BONE * u;
  sunShadow(q, cc, o.seed + 80, o.at, 1.55);
  const base: FigureAtOpts = {at: o.at, view: 'front', pose: 'P01', face: o.face as FigureAtOpts['face'], faceState: o.faceState, t: o.t ?? 0, seed: o.seed, fig: {headCock: o.headTurn ?? 0, ...o.fig}};
  const a0 = anchorsOf(cc, PAO, base);
  if (!a0) return null;
  // Right hand: the cup body at chest height in front of him (axis up), straw to the mouth; wrist on the cup's screen-left side.
  const lift = o.cupLift ?? 0, cupBaseW = P(0.2, -0.03, 0.86 + 0.06 * lift), cb = W(cc, cupBaseW), cu = camUnit(cc, cupBaseW);
  const hp0 = a0.chin - a0.headTop, mouth: Pt = [a0.head[0], a0.chin - hp0 * 0.25];
  let rW: Pt, cupBase: Pt;
  const sipW: Pt = [cb[0] - CUP_BIG.rBase * cu * 1.3, cb[1] - 0.3 * CUP_BIG.h * cu], cupU = typeof o.cup === 'object' ? (o.cup.u ?? 1) : 0;
  if (typeof o.cup === 'object') { rW = [sipW[0] + (o.cup.wrist[0] - sipW[0]) * cupU, sipW[1] + (o.cup.wrist[1] - sipW[1]) * cupU]; rW = reach2(a0.rShoulder, rW, bone); const gk = 0.3 + ((o.cup.grip ?? 0.3) - 0.3) * cupU; cupBase = [rW[0] + CUP_BIG.rBase * cu * 1.3, rW[1] + gk * CUP_BIG.h * cu]; }
  else { cupBase = cb; rW = sipW; }
  rW = reach2(a0.rShoulder, rW, bone);
  const rE = ikDown(a0.rShoulder, rW, bone);
  // Left hand.
  let lW: Pt, lE: Pt;
  const lft = o.left ?? 'rest';
  const lU = lft === 'forehead' ? Math.max(0, Math.min(1, o.leftU ?? 0)) : 0;
  // W5.4 F-34 (`clutch-forehead-elbow-in`, the B06-SH03/SH04 family): the wrist sits outside the face at his left temple, the palm lies on
  // the brow with the fingers toward the face centre (thumb up), the elbow out on his own side, so no forearm crosses an eye, the nose or
  // the mouth. F-35: the drop runs out and down on his own side (cubic path: out past the shoulder at head height first, then down outside
  // the torso to the rest hand), the elbow on the outer side through the rest (one solve every frame, no switch to the rig arm).
  const fhW: Pt = [a0.head[0] + hp0 * 0.5, a0.headTop + hp0 * 0.33];
  if (lft === 'forehead') {
    const p1: Pt = [a0.lShoulder[0] + 0.16 * u, fhW[1] + 0.03 * u], p2: Pt = [a0.lShoulder[0] + 0.14 * u, a0.lShoulder[1] + 0.22 * u], r3 = a0.lHand, t = lU, s = 1 - t;
    lW = [s * s * s * fhW[0] + 3 * s * s * t * p1[0] + 3 * s * t * t * p2[0] + t * t * t * r3[0], s * s * s * fhW[1] + 3 * s * s * t * p1[1] + 3 * s * t * t * p2[1] + t * t * t * r3[1]];
    lW = reach2(a0.lShoulder, lW, bone);
    const e1 = ik2(a0.lShoulder, lW, bone, 1), e2 = ik2(a0.lShoulder, lW, bone, -1);
    lE = e1[0] >= e2[0] ? e1 : e2;
  }
  else if (lft === 'chest') { lW = [(a0.lShoulder[0] + a0.rShoulder[0]) / 2 + (a0.lShoulder[0] - a0.rShoulder[0]) * 0.18, a0.lShoulder[1] + 0.1 * u]; lW = reach2(a0.lShoulder, lW, bone); lE = ikDown(a0.lShoulder, lW, bone); }
  else if (lft === 'base') { lW = [cupBase[0] + 0.05 * cu, cupBase[1] + 0.01 * cu]; lW = reach2(a0.lShoulder, lW, bone); lE = ikDown(a0.lShoulder, lW, bone); }
  else { lW = a0.lHand; lE = a0.lUpper; }
  const a = paintFigureAt(q, cc, PAO, {...base, fig: {...base.fig, rArm: {to: rW, via: rE, exact: true, noHand: true}, lArm: {to: lW, via: lE, exact: true, noHand: true}}});
  if (!a) return null;
  const hp = a.chin - a.headTop;
  rec(o.id, {'pao lead px': Math.round(Math.min(a.bottom, 1920) - Math.max(0, a.top)), 'pao head top y': Math.round(a.headTop), 'pao chin y': Math.round(a.chin), 'pao head x': Math.round(a.head[0]), 'pao feet y': Math.round(a.feet[1])});
  cheekRim(q, o.seed + 90, a);
  faceDecals(q, a, {cheeks: (o.faceState?.suck ?? 0) > 0.3, sweat: true, seed: o.seed + 100, mouthY: a.chin - hp * 0.25});
  if (o.heavySweat) sweatMore(q, o.seed + 170, a);
  // Cup, then the right mitten wrapping its front (back to the lens, fingers screen right).
  const lips: Pt | undefined = o.cup === 'sip' || !o.cup || (typeof o.cup === 'object' && cupU < 0.1) ? [mouth[0], a.chin - hp * 0.25] : undefined;
  const cup = cup2d(q, o.seed + 120, cupBase, cu, o.level, {lips});
  mitten(q, o.seed + 150, rW, [cupBase[0] + 0.02 * cu - rW[0], 0], u, mittenThumbSide('right', 'back'), {merged: true});
  if (lft === 'forehead' && lU < 0.999) {
    // F-34/F-35: palm across the brow (fingers screen left, thumb up), turning to the forearm line as the hand drops.
    const fa = [lW[0] - lE[0], lW[1] - lE[1]], fl = Math.hypot(fa[0], fa[1]) || 1, m = Math.min(1, lU / 0.45), d0: Pt = [-1, -0.3], dl = Math.hypot(d0[0], d0[1]);
    const dir: Pt = [d0[0] / dl + (fa[0] / fl - d0[0] / dl) * m, d0[1] / dl + (fa[1] / fl - d0[1] / dl) * m];
    mitten(q, o.seed + 160, lW, dir, u, mittenThumbSide('left', 'back'), {merged: true, skin: mixColor(C.skinPao, '#ffe2c0', 0.25 * (1 - m))});
    // Measure: the gap between the face features (eyes, nose, mouth: head x ± 0.3 head, from 0.42 head below the top to the chin) and the
    // forearm (half-width 0.03 m) or the mitten (0.11 m long, half-width 0.034 m); negative = overlap. Wrist x past the shoulder inner edge.
    const fx0 = a.head[0] - hp * 0.3, fx1 = a.head[0] + hp * 0.3, fy0 = a.headTop + hp * 0.42, fy1 = a.chin, dl2 = Math.hypot(dir[0], dir[1]) || 1;
    const tip: Pt = [lW[0] + (dir[0] / dl2) * 0.11 * u, lW[1] + (dir[1] / dl2) * 0.11 * u];
    const gap = (A: Pt, B: Pt, w: number) => { let g = Infinity; for (let i = 0; i <= 24; i++) { const x = A[0] + (B[0] - A[0]) * (i / 24), y = A[1] + (B[1] - A[1]) * (i / 24); g = Math.min(g, Math.hypot(Math.max(fx0 - x, 0, x - fx1), Math.max(fy0 - y, 0, y - fy1)) - w); } return g; };
    rec(o.id, {'L face gap px (forearm, hand)': `${Math.round(gap(lE, lW, 0.03 * u))}, ${Math.round(gap(lW, tip, 0.034 * u))}`, 'L wrist - shoulder inner edge px': Math.round(lW[0] - (a.lShoulder[0] - 0.04 * u))});
  }
  else if (lft === 'chest') mitten(q, o.seed + 160, lW, [-0.3, -1], u, mittenThumbSide('left', 'back'), {merged: true, fist: true});
  else if (lft === 'base') mitten(q, o.seed + 160, lW, [-1, 0.05], u, mittenThumbSide('left', 'palm'), {merged: true, scale: 0.9});
  else mitten(q, o.seed + 160, lW, [lW[0] - lE[0], lW[1] - lE[1]], u, mittenThumbSide('left', 'back'), {merged: true});
  const ratio = Math.max(len(a.rShoulder, rE), len(rE, rW), ...(lft === 'rest' ? [] : [len(a.lShoulder, lE), len(lE, lW)])) / bone; // a resting LEFT is the rig's own arm
  rec(o.id, {'pao arm max / bone': +ratio.toFixed(2), 'cup lid y': Math.round(cup.lid[1]), 'cup px tall': Math.round(cup.h)});
  return {a, cup, rW, lW, u};
};

// ------------------------------------------------------------------------------------------------------------------- CAST-YAI
/** YAI's sip phase 0..1 on her own clock: shot-local phase 0 at frame 40, one sip every 100 frames (lift 15, hold 20, lower 15). */
export const yaiSip = (f: number) => { const ph = (((f - 40) % 100) + 100) % 100, e = (x: number) => x * x * (3 - 2 * x); return ph < 15 ? e(ph / 15) : ph < 35 ? 1 : ph < 50 ? 1 - e((ph - 35) / 15) : 0; };
/** Convex hull (monotone chain). */
const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (v: Pt[]) => { const h: Pt[] = []; for (const q of v) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(s), ...half([...s].reverse())];
};
/** F-42: YAI's legs without the kit's sock (its outline drew a line across each ankle): the sock-coloured fill and the stroke that
 *  follows it are skipped, leaving the plain skin shin. */
const bareAnkle = (q: Painter): Painter => {
  const socks = [YAI_SOCK, mixColor(YAI_SOCK, '#000000', 0.18)];
  let sock = false, last: Pt | undefined;
  const brush = new Proxy(q.brush as unknown as Record<string | symbol, unknown>, {get: (t, k) => {
    const v = Reflect.get(t, k, t);
    if (typeof v !== 'function') return v;
    if (k === 'fill') return (c: unknown, ...r: unknown[]) => { sock = socks.includes(c as string); return v.call(t, c, ...r); };
    if (k === 'polygon') return (x: Pt[], ...r: unknown[]) => { if (sock) { last = x[0]; return undefined; } return v.call(t, x, ...r); };
    if (k === 'spline') return (x: Pt[], ...r: unknown[]) => { if (last && x[0][0] === last[0] && x[0][1] === last[1]) { last = undefined; sock = false; return undefined; } return v.call(t, x, ...r); };
    return v.bind(t);
  }}) as unknown as Painter['brush'];
  return {...q, brush};
};
/** F-42, front and three-quarter views: seen head-on the thighs point at the lens, so the kit draws each as a separate knee cap with the
 *  blouse showing across the lap. One skirt panel (the convex hull of both legs' cloth fills, so nothing lies outside the thighs) is laid
 *  over them: a dry pass records the leg fills, and the real pass paints the panel at the first shoe fill after the last of them, before the
 *  arms. */
const lapSkirt = (q: Painter, draw: (p: Painter) => FigAnchors | null): FigAnchors | null => {
  const cloth = [YAI_LAP, mixColor(YAI_LAP, '#000000', 0.1), mixColor(YAI_LAP, '#000000', 0.18)];
  let on = false, count = 0;
  const pts: Pt[] = [];
  const spy = (b: Record<string | symbol, unknown>, onFill: (c: unknown) => void, onPoly: (v: Pt[]) => void) => new Proxy(b, {get: (t, k) => {
    const v = Reflect.get(t, k, t);
    if (typeof v !== 'function') return v;
    if (k === 'fill') return (c: unknown, ...r: unknown[]) => { onFill(c); return v.call(t, c, ...r); };
    if (k === 'polygon') return (x: Pt[], ...r: unknown[]) => { onPoly(x); return v.call(t, x, ...r); };
    return v.bind(t);
  }}) as unknown as Painter['brush'];
  const noop = new Proxy({} as Record<string | symbol, unknown>, {get: (t, k) => (k in t ? t[k] : (t[k] = () => undefined))});
  let seen = '';
  draw({...q, brush: spy(noop, (c) => { on = cloth.includes(c as string); }, (v) => { if (on) { const s = JSON.stringify(v); pts.push(...v); if (s !== seen) count++; seen = s; } }), wash: () => undefined, flat: () => undefined, ink: () => undefined, inkStill: () => undefined});
  const hull = hullOf(pts), real = q.brush as unknown as Record<string | symbol, unknown>;
  let n = 0, last = '', done = false;
  on = false;
  return draw({...q, brush: spy(real, (c) => {
    on = cloth.includes(c as string);
    if (!done && !on && n >= count && count > 0 && c === YAI.outfit.shoes) {
      done = true;
      hardFill(q, 4695, YAI_LAP, hull); inkLine(q, 4696, hull, {weight: 1.0, color: '#3a1e30'});
      q.brush.noStroke();
    }
  }, (v) => { if (on) { const s = JSON.stringify(v); if (s !== last) n++; last = s; } })});
};
/** YAI seated on the bench (P31) with the small pale-green cup in both mittens (`new: sit-sip-small-cup`): the cup from the lap (0.62 m
 *  centre) to the straw at the mouth (0.92 m) by `sip`; elbows down by the ribs; looks at the road. `facing` [x, z] (default +z). */
/** W5.4 F-40: the tongue decal scale for B05-SH01 (1.15 x 1.3). W5.6: the pointing index length is solved per frame (`pFinger`). */
export const YAI_TONGUE_K = 1.5;
export const yaiSeated = (q: Painter, cc: YCam, at: V3, sip: number, seed: number, id: string, o: {face?: string; faceState?: Partial<FaceState>; facing?: [number, number]; point?: number; lean?: number; nod?: Pt} = {}) => {
  const u = camUnit(cc, [at[0], 0.7, at[2]]), bone = YAI_BONE * u;
  // F-42: in a side view the kit's seated skirt is a wedge that floats off the thighs; there the cloth is the thighs and hips alone.
  const side = ['left', 'right'].includes(viewAtCam(cc, {at, facing: o.facing ?? [0, 1]}).view as string);
  const def: CastDef = side ? {...YAI, outfit: {...YAI.outfit, skirt: undefined}} : YAI;
  const base: FigureAtOpts = {at, facing: o.facing ?? [0, 1], pose: 'P31', face: (o.face ?? 'neutral') as FigureAtOpts['face'], faceState: {look: [0.1, 0.1], ...(sip > 0.6 ? {suck: 0.5 * sip} : {}), ...o.faceState}, t: 0, seed, fig: {...(o.nod ? {nod: o.nod} : {}), ...(o.lean ? {rise: -o.lean} : {})}};
  const a0 = anchorsOf(cc, def, base);
  if (!a0) return null;
  const hp = a0.chin - a0.headTop, cx = (a0.rShoulder[0] + a0.lShoulder[0]) / 2;
  // W5.6 R3 (B05-SH03 "fix the bend of the cup arm"): in a side view the lap is forward of the shoulders (the kit's P31 hands lie on the
  // thighs), so the cup no longer sits straight under the shoulder at arm's length (that left the arm straight, its elbow solved forward of
  // the shoulder-wrist line, AN05). The side chain: the upper arm hangs 12 deg back from the shoulder to the elbow at the waist, the forearm
  // runs forward and down along the thigh to the wrist with the cup's base just above the thigh top (elbow about 115 deg).
  const sideDir = side ? (viewAtCam(cc, {at, facing: o.facing ?? [0, 1]}).view === 'right' ? 1 : -1) : 0;
  const lapY = (a0.rHand[1] + a0.lHand[1]) / 2 - 0.02 * u;
  const sE: Pt = [a0.rShoulder[0] - sideDir * bone * Math.sin(12 * DEG), a0.rShoulder[1] + bone * Math.cos(12 * DEG)];
  const sTy = (a0.rHand[1] + a0.lHand[1]) / 2 - CUP_SMALL.h * 0.5 * u - 0.015 * u, sTh = Math.asin(Math.max(Math.sin(10 * DEG), Math.min(Math.sin(60 * DEG), (sTy - sE[1]) / bone)));
  const sW: Pt = [sE[0] + sideDir * bone * 0.99 * Math.cos(sTh), sE[1] + bone * 0.99 * Math.sin(sTh)];
  const lap: Pt = side ? [sW[0], sW[1]] : [cx, lapY], mouthY = a0.chin - hp * 0.25, up: Pt = [cx, mouthY + (0.06 + 0.12 * 0.5) * u];
  const c: Pt = [lap[0] + (up[0] - lap[0]) * sip, lap[1] + (up[1] - lap[1]) * sip];
  // W5.2 batch B (`new: tongue-show-point`, B05-SH01): `point` 0..1 lifts the RIGHT hand off the cup to an index point at her open mouth;
  // the LEFT hand keeps the cup on her lap.
  // W5.6 R3 (B05-SH01 "fix the pointing hand"): F-40 solved the wrist back from the lip, which put it at the shoulder joint (this cast's hand
  // is short against the head), so the arm folded flat on itself, the forearm hidden under the upper arm, and the fist floated under the
  // chin. Now the chain is built from the shoulder: the elbow hangs 32 deg out to her side (outside the torso edge), the forearm rises up and
  // in across the blouse (a clear V with the upper arm) to the wrist below the chin, just to her right of the centre line, and the index points from there at the lower lip.
  const tk = YAI_TONGUE_K, tip: Pt = [a0.head[0] - hp * 0.12 * tk * 0.25, a0.chin - hp * 0.22 + hp * 0.11 * tk * 0.9];
  const out = Math.sign(a0.rShoulder[0] - cx) || -1, pE: Pt = [a0.rShoulder[0] + out * bone * Math.sin(32 * DEG), a0.rShoulder[1] + bone * Math.cos(32 * DEG)];
  const aim: Pt = [a0.head[0] + out * 0.035 * u, a0.chin + 0.13 * u], ad = Math.hypot(aim[0] - pE[0], aim[1] - pE[1]) || 1;
  const pW: Pt = [pE[0] + ((aim[0] - pE[0]) / ad) * bone * 0.99, pE[1] + ((aim[1] - pE[1]) / ad) * bone * 0.99];
  const th = mittenThumbSide('right', 'back'), pk = 0.9 * u, tl = Math.hypot(tip[0] - pW[0], tip[1] - pW[1]) || 1, pd: Pt = [(tip[0] - pW[0]) / tl, (tip[1] - pW[1]) / tl];
  const pFinger = Math.max(0.05, Math.min(0.09, tl / pk - 0.0765)), pt = Math.max(0, Math.min(1, o.point ?? 0));
  const rT: Pt = [c[0] - 0.03 * u + (pW[0] - c[0] + 0.03 * u) * pt, c[1] + 0.01 * u + (pW[1] - c[1] - 0.01 * u) * pt];
  const rW = side ? [c[0] - sideDir * 0.02 * u, c[1]] as Pt : reach2(a0.rShoulder, rT, bone), lW: Pt = side ? [c[0] + sideDir * 0.02 * u, c[1] + 0.005 * u] : reach2(a0.lShoulder, [c[0] + 0.03 * u, c[1] + 0.01 * u], bone);
  // Side view: one elbow for both arms (the shoulders coincide in profile), behind the shoulder-wrist line (AN05).
  const sideElbow = (S: Pt, W: Pt): Pt => { const a = ik2(S, W, bone, 1), b = ik2(S, W, bone, -1); return (a[0] - b[0]) * sideDir < 0 ? a : b; };
  const rE0 = side ? sideElbow(a0.rShoulder, rW) : ikDown(a0.rShoulder, rW, bone), lE = side ? sideElbow(a0.lShoulder, lW) : ikDown(a0.lShoulder, lW, bone);
  const rE: Pt = side ? rE0 : [rE0[0] + (pE[0] - rE0[0]) * pt, rE0[1] + (pE[1] - rE0[1]) * pt];
  const paint = (p: Painter) => paintFigureAt(p, cc, def, {...base, fig: {...base.fig, rArm: {to: rW, via: rE, exact: true, noHand: true, ...(pt > 0.5 && !side ? {over: true} : {})}, lArm: {to: lW, via: lE, exact: true, noHand: true}}});
  const a = side ? paint(bareAnkle(q)) : lapSkirt(bareAnkle(q), paint);
  if (!a) return null;
  const cup = cup2d(q, seed + 40, [c[0], c[1] + CUP_SMALL.h * 0.5 * u], u, 0.7, {size: CUP_SMALL, lips: sip > 0.6 ? [a.head[0], mouthY] : undefined});
  if (pt > 0.5) { mitten(q, seed + 60, rW, pd, u, th, {fist: true, point: true, skin: YAI.head.skin, scale: 0.9, finger: pFinger, fingerW: 0.015}); rec(id, {'yai index tip (target) / wrist reach gap px': `${tip.map(Math.round).join(',')} / ${Math.round(Math.hypot(rW[0] - pW[0], rW[1] - pW[1]))}`, 'yai finger m / px': `${pFinger.toFixed(3)} / ${Math.round(pFinger * pk)}`}); }
  else mitten(q, seed + 60, rW, [1, -0.1], u, mittenThumbSide('right', 'back'), {merged: true, skin: YAI.head.skin, scale: 0.9});
  mitten(q, seed + 70, lW, [-1, -0.1], u, mittenThumbSide('left', 'back'), {merged: true, skin: YAI.head.skin, scale: 0.9});
  const ratio = Math.max(len(a.rShoulder, rE), len(rE, rW), len(a.lShoulder, lE), len(lE, lW)) / bone;
  const P = (v: Pt) => v.map(Math.round).join(',');
  rec(id, {'yai view': viewAtCam(cc, {at, facing: o.facing ?? [0, 1]}).view as string, 'yai bone px': Math.round(bone), 'yai R sh/el/wr': `${P(a.rShoulder)} ${P(rE)} ${P(rW)}`, 'yai L sh/el/wr': `${P(a.lShoulder)} ${P(lE)} ${P(lW)}`, 'yai kit hands r/l': `${P(a0.rHand)} ${P(a0.lHand)}`, 'yai u': Math.round(u)});
  rec(id, {'yai head top y': Math.round(a.headTop), 'yai chin y': Math.round(a.chin), 'yai head x': Math.round(a.head[0]), 'yai feet y': Math.round(a.feet[1]), 'yai seated px': Math.round(a.feet[1] - a.headTop), 'yai arm max / bone': +ratio.toFixed(2)});
  return {a, cup};
};

// ------------------------------------------------------------------------------------------------------------------- SP41-2, VD41-11
/** SP41-2 `new: tongue-up-open` (YAI, B05-SH01): mouth open in a tall oval, the tongue tip curled up to the roof of the mouth (pink tongue
 *  against the dark cavity, its underside and the two veins showing), upper teeth line. Reads as "tongue to the palate", not stuck out.
 *  Paint over a front head whose mouth is 'flat' (the decal is the only mouth). */
export const tongueUp = (p: Painter, seed: number, a: FigAnchors, k = 1) => {
  const hp = a.chin - a.headTop, cx = a.head[0], my = a.chin - hp * 0.22, w = hp * 0.12 * k, h = hp * 0.11 * k;
  const mouth = ell(cx, my, w, h, 20);
  hardFill(p, seed, '#4a1c1c', mouth);
  hardFill(p, seed + 1, '#f6f0e6', [[cx - w * 0.8, my - h * 0.75], [cx + w * 0.8, my - h * 0.75], [cx + w * 0.7, my - h * 0.55], [cx - w * 0.7, my - h * 0.55]]);
  // The tongue: a curl from the floor of the mouth up to the roof behind the teeth, underside toward the viewer.
  const tongue: Pt[] = [[cx - w * 0.62, my + h * 0.7], [cx - w * 0.55, my - h * 0.05], [cx - w * 0.22, my - h * 0.58], [cx, my - h * 0.66], [cx + w * 0.22, my - h * 0.58], [cx + w * 0.55, my - h * 0.05], [cx + w * 0.62, my + h * 0.7]];
  hardFill(p, seed + 2, '#e07f86', tongue);
  for (const s of [-1, 1]) inkLine(p, seed + 3 + (s + 1) / 2, [[cx + s * w * 0.16, my + h * 0.6], [cx + s * w * 0.12, my - h * 0.2]], {closed: false, weight: Math.max(1, hp * 0.006), color: '#b0506a'});
  inkLine(p, seed + 5, [[cx, my + h * 0.65], [cx, my - h * 0.35]], {closed: false, weight: Math.max(1, hp * 0.005), color: '#c0606e'});
  inkLine(p, seed + 6, mouth, {weight: Math.max(1.2, hp * 0.008), color: '#5a2a24'});
};
/** VD41-11 jagged pain star: white with a red core, `d` px across, `k` 0..1 (scale and fade), 10 points. */
export const painStar = (p: Painter, seed: number, c: Pt, d: number, k: number) => {
  if (k <= 0) return;
  const r = (d / 2) * (0.6 + 0.4 * k), pts: Pt[] = Array.from({length: 20}, (_, i) => { const t = (i / 20) * Math.PI * 2 + 0.2, rr = i % 2 ? r * 0.45 : r * (0.85 + 0.15 * ((i * 7) % 3) / 2); return [c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr]; });
  hardFill(p, seed, '#ffffff', pts); inkLine(p, seed + 1, pts, {weight: Math.max(1.5, d * 0.02), color: '#a8242a'});
  hardFill(p, seed + 2, '#e8243a', ell(c[0], c[1], r * 0.28, r * 0.28, 12));
};

// ------------------------------------------------------------------------------------------------------------------- new poses (POSE)
/** The new poses as world arm targets on PAO's frame (`frameAt` P(forward, right, height) m), checked inside the 2-bone reach from the
 *  shoulders (shoulder height 1.24 m on the teen card, reach 0.41 m). Used by B02-SH02 now and by the B06 shots at their build.
 *  - `clutch-forehead-cup-up` (B02-SH02): LEFT palm flat on the forehead (1.45 m), RIGHT fist round the cup raised beside the head (grip at
 *    the right temple, 1.47 m; the board's 1.55 put the fist above the head top, W5.2 open item), elbows forward and in.
 *  - `drain-head-back` (B06-SH01): head tipped back 25 deg, RIGHT fist lifts the cup bottom-up over the mouth (wrist 1.50 m), LEFT hand
 *    flat on the chest; then the crush: the RIGHT fist squeezes at chest height (1.10 m).
 *  - `step-up` (B06-SH02): back three-quarter, RIGHT foot on the first step (0.30 m), LEFT palm on the forehead, the crushed cup in the RIGHT
 *    fist by the thigh (0.80 m).
 *  - `deadpan-deflated` face (B06-SH04): half-lidded eyes, a flat line mouth, brows flat. W5.4 F-46: `squint` 1.3 brings PAO's round eye to
 *    half its open height (lid 0.019 + lower 0.12 head units against 0.28 open); the straight mouth is `PAO_DEADPAN_DEF`. */
export const POSES41 = {
  'clutch-forehead-cup-up': {l: {f: 0.12, r: 0.05, y: 1.45}, r: {f: 0.06, r: -0.16, y: 1.47}}, // W5.2 batch B item 1; W5.4 F-39: forward 0.16 -> 0.06, right -0.14 -> -0.16 (R arm 1.14 -> 1.03 x bone)
  'drain-head-back': {l: {f: 0.12, r: 0.06, y: 1.12}, r: {f: 0.14, r: -0.04, y: 1.5}, headPitch: 25},
  'drain-crush': {l: {f: 0.12, r: 0.06, y: 1.12}, r: {f: 0.2, r: -0.06, y: 1.1}},
  'step-up': {l: {f: 0.12, r: 0.05, y: 1.45}, r: {f: 0.02, r: -0.2, y: 0.8}, footUp: 0.3},
} as const;
export const DEADPAN: Partial<FaceState> = {brow: 'flat', eyes: 'half', squint: 1.3, look: [0.6, 0.1], mouth: 'flat', open: 0};
/** F-46: PAO without his closed-mouth drawing, so mouth `flat` is the rig's straight line (curve 0); his own `line` mouth turns up at the
 *  corners and read as a smile. Same body and head; used only for the deadpan frames. */
export const PAO_DEADPAN_DEF: CastDef = {...PAO, head: {...PAO.head, look: PAO.head.look ? {...PAO.head.look, mouth: undefined} : undefined}};
/** Shoulder world point of PAO's `side` on frame `P` (front view: RIGHT on screen left). */
export const paoShoulder = (P: (f: number, r: number, y: number) => V3, side: 'r' | 'l'): V3 => P(0, side === 'r' ? -0.17 : 0.17, shoulderHeight(PAO));
