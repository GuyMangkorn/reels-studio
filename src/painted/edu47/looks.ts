import type {CastDef, FigAnchors} from '../kit/cast';
import {shoulderHeight} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {dress1600s, paint1600s, paintLooseWig, type Wear1600s} from '../kit/wardrobe-1600s';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import type {Item} from '../kit/world';
import {paintHorseForehand} from './horse47';
import {MEASURE, rec} from './measure';
import {C, SHOP, W, jarLabel, paintQuay, paintShop, paintSplash, ycam, type Light} from './set';
import {SPOON_SHOP} from './spoon47';

export {MEASURE};

// EDU-EP47-SHORT W3.1 look frames, group A (Boss, 26 Nov 2026; EDU-EP47-BRIEF-R1 "Look frames needed", BOARD-R1 camera lines at the shot's
// first frame, re-measured here): LF-SHOP (B01-SH01), CK-DOCTOR (B02-SH03, optional cast check), LF-QUAY (B02-SH01, horse FALLBACK crop),
// LF-DUSK (B05-SH01). SP47-5 keys of the fall: SP-FALL-AIR (start), SP-FALL-HIT (contact); LF-QUAY is its end. React-free (measure headless).

export type LookDef = {shot: string; t: number; paper: string; caption?: string; sheet?: boolean; label?: {x: number; y: number; size: number; text: string; color?: string}; paint: (p: Painter) => void};

// ------------------------------------------------------------------------------------------------------------------- cast (brief cast table)
/** COUNT `man-parted + new: count-1600s + new: periwig-brown + new: moustache-upturned + new: bruise-decals`. */
export const COUNT: CastDef = dress1600s(PEOPLE['man-parted'], 'count-1600s');
/** DOCTOR `man-elder + new: physician-1600s`. */
export const DOCTOR: CastDef = dress1600s(PEOPLE['man-elder'], 'physician-1600s');

// R4-07 (fix round 4): the caption-band fall-off washes (shadeLow, shadeSmooth) are removed from every look and shot; a card that still fails
// the caption check gets Editor's caption-sized box (`chrome.tsx` `BOX_CARDS`), not a painted band.
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
type Wear = Omit<Wear1600s, 'view' | 'u' | 'seed'>;
/** Paint a 1600s figure; records lead px, head rows and x under `key`. `cut`: world point of the edge that hides the lower body. */
export const fig = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts, wear: Wear, id: string, key: string, x: {cut?: V3; held?: (q: Painter, a: FigAnchors, u: number) => void} = {}): FigAnchors | null => {
  const view = (o.view ?? 'front') as Wear1600s['view'];
  const a = paintFigureAt(p, c, def, {...o, held: (q, an, u) => { paint1600s(q, an, {...wear, view, u, seed: (o.seed ?? 1) + 7000}); x.held?.(q, an, u); }});
  if (a) {
    rec(id, {[`${key} lead px`]: Math.round(a.bottom - a.top), [`${key} head top y`]: Math.round(a.top), [`${key} chin y`]: Math.round(a.chin), [`${key} head px`]: Math.round(a.chin - a.headTop), [`${key} x`]: Math.round(a.head[0])});
    const q = x.cut && camPoint(c, x.cut);
    if (q) rec(id, {[`${key} visible lead px`]: Math.round(Math.min(a.bottom, q[1], 1920) - Math.max(0, a.top)), [`${key} cut y`]: Math.round(q[1])});
  }
  return a;
};

// ------------------------------------------------------------------------------------------------------------------- LF-SHOP
/** LF-SHOP, B01-SH01 frame 0: COUNTER-REV close, the count frontal, chest-up, the heaped spoon at his pursed lips in his RIGHT hand (five-finger
 *  `Hands3D`, spoon47.tsx), stage-1 bruise, mud specks; behind him, soft, the door and the leaded front window, candle haze. Restaged from
 *  BOARD-R1: the count stands at the counter edge (z -0.05, not +0.20) and the camera sits behind the counter at z -0.62 (head ~700 px). The
 *  goblet on the counter cannot be in this frame: the counter top is 0.73 m below his eyes and projects ~1 100 px below them (open item). */
export const COUNT_SHOP: V3 = [0.45, 0, -0.05];
export const LF_SHOP_CAM: YCam = {...ycam(0.45, 1.575, -0.69, 180, 1000, 590), near: 0.05};
/** W5.2 shot options (B01-SH01 push, B02-SH05 goblet): `arm` the 3D hand's wrist and elbow the painted upper arm runs to; face, face state and
 *  extra FigPose fields (nod); `bowl` false drops the spoon measure. Defaults = the approved LF-SHOP frame. */
export type ShopShot = {arm?: {wrist: V3; elbow: V3}; face?: FigureAtOpts['face']; faceState?: FigureAtOpts['faceState']; fig?: FigureAtOpts['fig']; bowl?: boolean};
export const lfShop = (c: YCam = LF_SHOP_CAM, o: ShopShot = {}): LookDef => {
  const id = 'LF-SHOP', sp = o.arm ?? SPOON_SHOP;
  const items: Item[] = [{at: COUNT_SHOP, draw: (q, cc) => {
    const a = fig(q, cc, COUNT, {at: COUNT_SHOP, view: 'front', pose: 'P01', face: o.face ?? 'smug', faceState: o.faceState ?? {look: [0, 0]}, t: 0, seed: 4701, tint: {to: C.candle, u: 0.06},
      fig: {...o.fig, rArm: {to: W(cc, sp.wrist), via: W(cc, sp.elbow), exact: true, noHand: true}}}, {id: 'count-1600s', wig: {}, moustache: true, bruise: 1, bruiseClose: true, mud: true}, id, 'count');
    // Fix r2 (viewer check r2: the sleeve read as a separate tube with a cream hole of window between it and the coat): the upper sleeve from the
    // shoulder to the elbow, full width, and the armpit fold from the arm to the coat side at elbow height in the sleeve shade, so shoulder ->
    // elbow -> 3D forearm (hand47.tsx, drawn over) is one red arm and no window shows between arm and body.
    if (a) {
      const S = a.rShoulder, E = W(cc, sp.elbow), u = camUnit(cc, sp.elbow), T = W(cc, [COUNT_SHOP[0] + 0.12, sp.elbow[1] - 0.04, COUNT_SHOP[2]]);
      const dx = E[0] - S[0], dy = E[1] - S[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w0 = 0.058 * u, w1 = 0.04 * u;
      const up: Pt[] = [[S[0] + nx * w0, S[1] + ny * w0], [E[0] + nx * w1, E[1] + ny * w1], [E[0] - nx * w1, E[1] - ny * w1], [S[0] - nx * w0, S[1] - ny * w0]];
      hardFill(q, 4702, '#5a1a26', [S, [E[0], E[1]], T]);
      hardFill(q, 4703, '#7a2333', up);
      hardFill(q, 4704, '#7a2333', ell(E[0], E[1], w1, w1, 12));
      inkLine(q, 4705, [up[0], up[1]], {closed: false, weight: 1.2, color: '#2a0d12'});
      inkLine(q, 4706, [[E[0], E[1]], T], {closed: false, weight: 0.9, color: '#3a1018'});
    }
  }}];
  return {shot: 'B01-SH01', t: 0, paper: C.umber, caption: 'มัมมี่…', paint: (p) => {
    paintShop(p, c, {extra: items});
    // Candle haze behind him (soft, warm), the window rim from frame left is the cool edge.
    washAt(p, 4990, C.candle, 14, ell(820, 1300, 420, 380, 24), 0.4, 0.2);
    const lips = o.bowl !== false && camPoint(c, SPOON_SHOP.bowl);
    if (lips) rec(id, {'spoon bowl x': Math.round(lips[0]), 'spoon bowl y': Math.round(lips[1]), 'spoon bowl px wide': Math.round(0.09 * camUnit(c, SPOON_SHOP.bowl))});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- CK-DOCTOR
/** CK-DOCTOR, B02-SH03 first frame: COUNTER over the count's LEFT shoulder (back view, screen left, muddy cape, crooked wig) toward the doctor
 *  frontal behind the counter, grinding with the pestle in his RIGHT fist, LEFT mitten on the mortar rim; three linen-wrapped fingertips and the
 *  wrapped back of a hand above the rim in brown powder (VD47-03); the MUMIA jar at screen right. Restaged from BOARD-R1 so the doctor stands
 *  clear of the count: camera (-0.05, 1.50, 0.90) yaw 0, count at (-0.62, 0, 0.10), doctor at (-0.25, 0, -0.95) square behind the mortar, hy 700 (the mortar reveal above y 1060). */
export const CK_DOCTOR_CAM: YCam = ycam(-0.05, 1.5, 0.9, 0, 1050, 700);
const COUNT_CK: V3 = [-0.55, 0, 0.1];
export const MORTAR = SHOP.mortar, PESTLE_TOP0: V3 = add(MORTAR, [-0.02, 0.24, -0.03]), RIM_L0: V3 = add(MORTAR, [0.19, 0.09, 0]);
// AN04: the doctor stands right behind the counter (z -0.95, not -1.20: from -1.20 the mortar at z -0.60 is out of reach); elbows solved so
// upper arm and forearm stay within 1.05 x bone (right 0.257 / 0.27 m, left 0.244 / 0.274 m; bone 0.26 m).
// Fix r1: the fist rides the pestle 0.07 m above the larger rim and the LEFT hand steadies the bowl at its belly (screen right), so neither
// covers the mouth; elbows re-solved (right 0.26 / 0.26, left 0.258 / 0.244 m from the shoulder at 1.12 m).
export const DOC_AT: V3 = [-0.25, 0, -0.95], R_ELB0: V3 = [-0.457, 1.018, -0.684], L_ELB0: V3 = [0.1, 1.0, -0.78];
/** The doctor's forearms and mittens repainted over the mortar (the hands are in front of it; the figure is sorted behind it): the same
 *  elbow -> wrist segments the rig draws (`exact`), sleeve colour, then the mitten with its thumb on the side `mittenThumbSide` gives. */
export const armOver = (p: Painter, c: YCam, seed: number, sh: Pt, elb: V3, wr: V3, thumb: 1 | -1, fist: boolean, part: 'all' | 'sleeve' | 'hand' = 'all') => {
  // Fix pass (AN03): the whole sleeve from the shoulder, a shade lighter than the gown, a candle rim on its lower edge and a white turned-back
  // cuff, so the arm reads against the black gown and the wrist meets the hand (the separate forearm blocks are gone).
  const e = W(c, elb), w = W(c, wr), u = camUnit(c, wr), skin = '#e0b48c';
  const seg = (a: Pt, b: Pt, w0: number, w1: number): Pt[] => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; return [[a[0] + nx * w0, a[1] + ny * w0], [b[0] + nx * w1, b[1] + ny * w1], [b[0] - nx * w1, b[1] - ny * w1], [a[0] - nx * w0, a[1] - ny * w0]]; };
  if (part !== 'hand') for (const [i, pts] of [seg(sh, e, 0.065 * u, 0.058 * u), seg(e, w, 0.058 * u, 0.05 * u)].entries()) { hardFill(p, seed + i * 2, '#4b4148', pts); inkLine(p, seed + i * 2 + 1, pts, {weight: 0.9, color: '#120f11'}); }
  if (part !== 'hand') hardFill(p, seed + 4, '#4b4148', ell(e[0], e[1], 0.058 * u, 0.058 * u, 12));
  const low = (a: Pt, b: Pt, k: number): Pt[] => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, s1 = dx > 0 ? 1 : -1; return [[a[0] - s1 * (dy / l) * k, a[1] + s1 * (dx / l) * k], [b[0] - s1 * (dy / l) * k, b[1] + s1 * (dx / l) * k]]; };
  // Fix r2: the candle rim line ran outside the sleeve edge and read as loose sticks beside the arm; dropped (`low` kept for reuse).
  void low;
  if (part === 'sleeve') return;
  const dx = w[0] - e[0], dy = w[1] - e[1], l = Math.hypot(dx, dy) || 1;
  const cuff = seg([w[0] - (dx / l) * 0.035 * u, w[1] - (dy / l) * 0.035 * u], w, 0.056 * u, 0.056 * u);
  hardFill(p, seed + 6, '#ece6d8', cuff); inkLine(p, seed + 7, cuff, {weight: 0.8, color: '#8f8577'});
  const f: Pt = [w[0] + (dx / l) * 0.05 * u, w[1] + (dy / l) * 0.05 * u];
  const mit = ell(f[0], f[1], (fist ? 0.045 : 0.055) * u, 0.04 * u, 14, Math.atan2(dy, dx));
  hardFill(p, seed + 8, skin, mit); inkLine(p, seed + 9, mit, {weight: 0.8, color: '#5a3a24'});
  // thumb lobe on the clockwise (+1) or counter-clockwise (-1) side of wrist -> fingers (hand-drawing section 2; y down: clockwise = (-dy, dx))
  const tx = f[0] + thumb * (-dy / l) * 0.04 * u - (dx / l) * 0.015 * u, ty = f[1] + thumb * (dx / l) * 0.04 * u - (dy / l) * 0.015 * u, th = ell(tx, ty, 0.022 * u, 0.032 * u, 10, Math.atan2(dy, dx));
  hardFill(p, seed + 10, skin, th); inkLine(p, seed + 11, th, {weight: 1.1, color: '#3a2214'});
};
/** Fix r1 (viewer check: the flat trapezoid read as an apron and the wrapped fingertips as pale sticks): a round bronze mortar (Ø 0.28 m, foot,
 *  waist, bellied bowl, moulding, thick lip) with its dark mouth, a thick pale pestle with a knob in the doctor's RIGHT fist, and one dried
 *  mummy hand (dark skin, linen strips at the wrist, curled claw fingers) standing out of the bowl: the silhouette carries VD47-03. */
export const paintMortarHand = (p: Painter, c: YCam, PESTLE_TOP: V3 = PESTLE_TOP0, R_ELB: V3 = R_ELB0, hand = true) => {
  const m = MORTAR, u = camUnit(c, m), R = 0.17, top = 0.17;
  const prof: [number, number][] = [[0.12, 0], [0.12, 0.014], [0.09, 0.034], [0.135, 0.07], [0.174, 0.115], [R, top]];
  const side = (sd: number) => prof.map(([r, y]) => W(c, add(m, [sd * r, y, 0])));
  const body: Pt[] = [...side(-1), ...side(1).reverse()];
  const mouth = W(c, add(m, [0, top, 0])), ry = 0.3;
  // Fix r2 (viewer check r2: the body read as a see-through wire frame): the single concave outline plus the half-ellipse crossed itself and the
  // brush wash left it unfilled; the body is now opaque convex bands between profile rings, and the front half of the mouth ellipse on its own.
  const L = side(-1), Rr = side(1);
  for (let i = 0; i < prof.length - 1; i++) hardFill(p, 4618 + i, '#a3692f', [L[i], L[i + 1], Rr[i + 1], Rr[i]]);
  hardFill(p, 4624, '#a3692f', [[mouth[0] - R * u, mouth[1]], ...ell(mouth[0], mouth[1], R * u, R * ry * u, 24).filter((q) => q[1] > mouth[1]).sort((a, b) => a[0] - b[0]), [mouth[0] + R * u, mouth[1]]]);
  washAt(p, 4611, '#3a2410', 70, [W(c, add(m, [0.03, 0.01, 0])), W(c, add(m, [0.18, 0.11, 0])), W(c, add(m, [0.17, top, 0])), W(c, add(m, [0.05, top, 0]))], 0.2, 0.2);
  washAt(p, 4612, '#e2b064', 90, [W(c, add(m, [-0.145, 0.08, 0])), W(c, add(m, [-0.095, 0.08, 0])), W(c, add(m, [-0.105, 0.16, 0])), W(c, add(m, [-0.155, 0.16, 0]))], 0.15, 0.1);
  inkLine(p, 4613, [W(c, add(m, [-0.15, 0.085, 0])), W(c, add(m, [0, 0.08, 0])), W(c, add(m, [0.15, 0.085, 0]))], {closed: false, weight: 0.006 * u, color: '#5a3818', curve: 0.6});
  inkLine(p, 4614, body, {weight: 1.2, color: '#22140a'});
  // The mouth: lit lip ring, dark inside, brown powder low in the bowl.
  hardFill(p, 4615, '#c7914a', ell(mouth[0], mouth[1], R * u, R * ry * u, 26));
  hardFill(p, 4616, '#2a180c', ell(mouth[0], mouth[1] + 0.003 * u, R * 0.82 * u, R * ry * 0.72 * u, 24));
  hardFill(p, 4617, C.powder, ell(mouth[0] + 0.01 * u, mouth[1] + 0.012 * u, R * 0.6 * u, R * ry * 0.4 * u, 18));
  // The front lip, then the pestle from the fist into the bowl (thick pale ash, rounded knob).
  inkLine(p, 4640, ell(mouth[0], mouth[1], R * u, R * ry * u, 26).filter((q) => q[1] >= mouth[1] - 1), {closed: false, weight: 0.018 * u, color: '#c7914a'});
  inkLine(p, 4641, ell(mouth[0], mouth[1], R * u, R * ry * u, 26), {weight: 1.2, color: '#22140a'});
  // Pestle through the RIGHT fist (armOver puts the mitten 0.05 m past the wrist along the forearm): from the bowl floor up past the fist to a knob.
  const wr = W(c, PESTLE_TOP), el = W(c, R_ELB), fl = Math.hypot(wr[0] - el[0], wr[1] - el[1]) || 1, fist: Pt = [wr[0] + ((wr[0] - el[0]) / fl) * 0.05 * u, wr[1] + ((wr[1] - el[1]) / fl) * 0.05 * u];
  const pb = W(c, add(m, [0.0, top - 0.07, -0.02])), al = Math.hypot(fist[0] - pb[0], fist[1] - pb[1]) || 1, ax: Pt = [(fist[0] - pb[0]) / al, (fist[1] - pb[1]) / al], pa: Pt = [fist[0] + ax[0] * 0.07 * u, fist[1] + ax[1] * 0.07 * u];
  const bar = (a: Pt, b: Pt, wa: number, wb: number): Pt[] => [[a[0] - ax[1] * wa, a[1] + ax[0] * wa], [b[0] - ax[1] * wb, b[1] + ax[0] * wb], [b[0] + ax[1] * wb, b[1] - ax[0] * wb], [a[0] + ax[1] * wa, a[1] - ax[0] * wa]];
  const pst = bar(pb, pa, 0.028 * u, 0.02 * u);
  hardFill(p, 4650, '#d9b77e', pst); inkLine(p, 4651, pst, {weight: 1.1, color: '#2a1a0e'});
  hardFill(p, 4652, '#ecd3a0', ell(pa[0], pa[1], 0.028 * u, 0.024 * u, 14)); inkLine(p, 4653, ell(pa[0], pa[1], 0.028 * u, 0.024 * u, 14), {weight: 1, color: '#2a1a0e'});
  // The front lip again over the pestle's foot (it stands inside the bowl).
  inkLine(p, 4654, ell(mouth[0], mouth[1], R * u, R * ry * u, 26).filter((q) => q[1] >= mouth[1] + 0.4 * R * ry * u), {closed: false, weight: 0.018 * u, color: '#c7914a'});
  // The dried mummy hand on the counter beside the mortar (palm up, fingers curled into a claw, linen strips at wrist and palm), the
  // next thing to be ground: a dark hand silhouette on the lit counter reads at 270 px where fingertips in the bowl did not.
  if (!hand) return;
  const hb: V3 = [MORTAR[0] + 0.24, MORTAR[1], -0.42], MS = '#4a2e1a', H = (x: number, y: number, z = 0) => W(c, add(hb, [x, y, z]));
  washAt(p, 4660, '#2a1a0e', 60, ell(H(0.1, 0)[0], H(0.1, 0)[1] + 0.008 * u, 0.13 * u, 0.025 * u, 14), 0.2, 0.2);
  const palm: Pt[] = [H(0, 0.0), H(0, 0.04), H(0.06, 0.05), H(0.13, 0.045), H(0.14, 0.01), H(0.06, 0.0)];
  // W5.2 (OI-1 taken, viewer r3 "reads as a claw"): the whole hand is wrapped: linen palm and linen-wound fingers over a dark under-stroke, with
  // wrap seams across them, so no skin or nail shows; the curl of the fingers keeps the hand silhouette.
  const LIN = '#cdb98e', SEAM = '#7d6646';
  void MS;
  hardFill(p, 4661, LIN, palm); inkLine(p, 4662, palm, {weight: 1, color: '#3a2a1a'});
  const fingers: Pt[][] = [];
  for (const [i, dz] of [[0, -0.03], [1, -0.01], [2, 0.01], [3, 0.03]] as const) {
    const L = i === 0 || i === 3 ? 0.85 : 1;
    fingers.push([H(0.13, 0.03, dz), H(0.16 * L + 0.02, 0.07 * L, dz), H(0.15 * L + 0.02, 0.11 * L, dz), H(0.12 * L + 0.02, 0.12 * L, dz)]);
  }
  fingers.push([H(0.05, 0.045), H(0.07, 0.1), H(0.1, 0.12)]);
  fingers.forEach((f, i) => inkLine(p, 4663 + i, f, {closed: false, weight: 0.024 * u, color: '#3a2a1a', curve: 0.35}));
  fingers.forEach((f, i) => inkLine(p, 4700 + i, f, {closed: false, weight: 0.017 * u, color: i % 2 ? LIN : '#c2ad80', curve: 0.35}));
  // wrap seams: short diagonal ticks across each finger and across the palm
  fingers.forEach((f, i) => f.slice(1).forEach((q, j) => inkLine(p, 4710 + i * 4 + j, [[q[0] - 0.007 * u, q[1] - 0.006 * u], [q[0] + 0.007 * u, q[1] + 0.006 * u]], {closed: false, weight: 0.6, color: SEAM})));
  for (let i = 0; i < 4; i++) inkLine(p, 4735 + i, [H(0.015 + i * 0.03, 0.002), H(0.04 + i * 0.03, 0.045)], {closed: false, weight: 0.7, color: SEAM});
  for (const [i, x0] of [[0, -0.045], [1, -0.02], [2, 0.03]] as const) {
    const band: Pt[] = [H(x0, -0.002), H(x0 + 0.03, -0.002), H(x0 + 0.032, 0.05), H(x0 + 0.002, 0.05)];
    hardFill(p, 4670 + i * 2, '#d8c69c', band); inkLine(p, 4671 + i * 2, band, {weight: 0.8, color: '#5a4630'});
  }
};
/** W5.2 B02-SH03 options: pestle top and right elbow (the grind circle), left hand target, elbow and face (palm up on "ของแพง"), mouth open. */
export type DoctorShot = {top?: V3; rElb?: V3; lTo?: V3; lElb?: V3; lShows?: 'back' | 'palm'; open?: number};
export const ckDoctor = (c: YCam = CK_DOCTOR_CAM, o: DoctorShot = {}): LookDef => {
  const id = 'CK-DOCTOR', lab = jarLabel(c);
  const PESTLE_TOP = o.top ?? PESTLE_TOP0, R_ELB = o.rElb ?? R_ELB0, RIM_L = o.lTo ?? RIM_L0, L_ELB = o.lElb ?? L_ELB0, lSide = mittenThumbSide('left', o.lShows ?? 'back');
  let doc: FigAnchors | null = null;
  const items: Item[] = [
    {at: DOC_AT, draw: (q, cc) => {
      doc = fig(q, cc, DOCTOR, {at: DOC_AT, view: 'front', pose: 'P01', face: 'talk', faceState: {open: o.open ?? 0.45, look: [0.35, 0.1]}, t: 0, seed: 4720, tint: {to: C.candle, u: 0.16},
        fig: {rArm: {to: W(cc, PESTLE_TOP), via: W(cc, R_ELB), exact: true, fist: mittenThumbSide('right', 'back')},
          lArm: {to: W(cc, RIM_L), via: W(cc, L_ELB), exact: true, open: lSide}}},
      {id: 'physician-1600s', coif: true, wig: false}, id, 'doctor', {cut: [0, SHOP.counter.top, SHOP.counter.z1]});
    }},
    {at: add(MORTAR, [0, 0, 0.02]), draw: (q, cc) => {
      // Fix r1: sleeves first (they reach in from behind the bowl), the mortar over them, then cuffs and mittens on the pestle and the belly.
      const a = doc as FigAnchors | null, arms = (part: 'all' | 'sleeve' | 'hand') => { if (a) { armOver(q, cc, 4660, a.rShoulder, R_ELB, PESTLE_TOP, mittenThumbSide('right', 'back'), true, part); armOver(q, cc, 4680, a.lShoulder, L_ELB, RIM_L, lSide, false, part); } };
      // Fix r2 (viewer check r2: forearms missing or see-through): the mortar first, then the whole arm over it (the forearms reach over the
      // back rim to the pestle and round the belly, so they are in front of the bowl), opaque sleeve to a cuff at each wrist, then the mitten.
      paintMortarHand(q, cc, PESTLE_TOP, R_ELB);
      arms('all');
    }},
    {at: COUNT_CK, draw: (q, cc) => fig(q, cc, COUNT, {at: COUNT_CK, view: 'back', pose: 'P01', face: 'neutral', t: 0, seed: 4730, tint: {to: '#2a1d16', u: 0.18}}, {id: 'count-1600s', wig: {askew: 0.18}, mud: true}, id, 'count (back)')},
  ];
  return {shot: 'B02-SH03', t: 0, paper: C.umber, caption: 'ผงมัมมี่ ชงไวน์แดง…', label: lab ? {...lab, text: 'MUMIA'} : undefined, paint: (p) => {
    paintShop(p, c, {extra: items, mortarHand: true});
    const r = camPoint(c, add(MORTAR, [0.08, 0.36, -0.05]));
    if (r) rec(id, {'mummy hand top y': Math.round(r[1]), 'mortar rim y': Math.round(W(c, add(MORTAR, [0, 0.14, 0]))[1])});
  }};
};

// ------------------------------------------------------------------------------------------------------------------- SET-QUAY: the fall
/** The count lying (or flying) face-down along +x/-x: the profile card facing screen left rolled -90 deg about the hips (head toward -x). `hipAt`
 *  world point of the hips; arms in the card's own frame before the roll (up = toward the head, +x = toward the sky). Restaged from BOARD-R1:
 *  the RIGHT upper arm reaches past his head with the elbow lifted and the forearm upright (a prone body cannot hold a straight arm up at 0.70 m), the letter at about 0.5 m. */
export type Fall = {hip: V3; roll: number; face: FigureAtOpts['face']; r: [number, number, number, number]; l?: [number, number, number, number]; wig?: boolean; letter?: boolean; /** W5.2: wig tilt, bruise stage, card view (default 'left'). */ askew?: number; bruise?: 0 | 1 | 2 | 3; face2?: FigureAtOpts['faceState']; bruiseClose?: boolean};
export const countFall = (p: Painter, c: YCam, id: string, f: Fall) => {
  const hipH = 0.5 * COUNT.height, at: V3 = [f.hip[0], f.hip[1] - hipH, f.hip[2]];
  const g = W(c, at), u = camUnit(c, at), shY = g[1] - shoulderHeight(COUNT) * u;
  const arm = (v: [number, number, number, number]) => ({via: [g[0] + v[0] * u, shY + v[1] * u] as Pt, to: [g[0] + v[2] * u, shY + v[3] * u] as Pt});
  const ra = arm(f.r), la = f.l && arm(f.l);
  const a0 = fig(p, c, COUNT, {at, view: 'left', pose: 'P01', face: f.face, faceState: f.face2, t: 0, seed: 4740, roll: f.roll, shadow: false, pitchCue: false,
    fig: {rArm: {...ra, exact: true, open: mittenThumbSide('right', 'palm')}, ...(la ? {lArm: {...la, exact: true}} : {})}},
  {id: 'count-1600s', wig: f.wig ? {askew: f.askew ?? 0} : false, moustache: true, mud: true, bruise: f.bruise ?? 0, bruiseClose: f.bruiseClose}, id, 'count', {held: (q, a, uu) => {
    if (!f.letter) return;
    // The sealed invitation in the RIGHT mitten (dry), red wax; drawn in the rolled card frame beside the hand.
    const h = a.rHand, w = 0.16 * uu, hh = 0.11 * uu;
    const pts: Pt[] = [[h[0] - hh * 0.1, h[1] - w * 0.5], [h[0] + hh, h[1] - w * 0.5], [h[0] + hh, h[1] + w * 0.5], [h[0] - hh * 0.1, h[1] + w * 0.5]];
    hardFill(q, 4760, '#efe6cf', pts); inkLine(q, 4761, pts, {weight: 0.8, color: '#6a5a44'});
    hardFill(q, 4762, '#a8242a', ell(h[0] + hh * 0.5, h[1], 0.018 * uu, 0.018 * uu, 10));
  }});
  // Lying or flying: the lead is the body length across the frame (head top to feet), measured on the rolled anchors.
  if (a0) rec(id, {'count body length px': Math.round(Math.hypot(a0.feet[0] - a0.head[0], a0.feet[1] - a0.head[1]) + 0.5 * (a0.chin - a0.headTop || 0)), 'count head y': Math.round(a0.head[1]), 'count feet x': Math.round(a0.feet[0]), 'count head x': Math.round(a0.head[0])});
  return a0;
};
// Fix pass (26 Nov 2026): closer (1.9 m from the hips, was 2.7) so the count and the puddle are the subject; the horse moved behind him (z -0.1)
// so its forehand and lowered head stand over him instead of entering as a cut-out at the frame edge; the wig in the near puddle edge.
export const LF_QUAY_CAM: YCam = ycam(-1.0, 0.45, 2.85, 0, 950, 760);
export const HORSE_AT: V3 = [-2.5, 0, -0.1]; // fix r1: 0.25 m further left so the raised letter stands clear of its muzzle
// Fix r1 (viewer check: the letter arm rose from behind the head into the horse's legs): the RIGHT arm starts at the shoulder, right of the
// ruff, elbow lifted toward the feet side, forearm upright, the letter above his back clear of the horse (upper 0.77, fore 0.85 x bone:
// foreshortened, the arm also comes toward the lens).
export const PRONE: Fall = {hip: [-1.05, 0.12, 0.92], roll: -90, face: 'ouch', r: [0.18, 0.14, 0.4, 0.24], letter: true};
/** `o` (W5.2 B02-SH01): camera, horse head lift and ear flick, no foreground shade. Defaults = the approved keys. */
export const quayFall = (id: string, shot: string, f: Fall, splash: number, wigAt: V3 | undefined, lt: Light = 'morning', o: {cam?: YCam; lift?: number; ear?: number} = {}): LookDef => {
  const c = o.cam ?? LF_QUAY_CAM;
  const items: Item[] = [
    {at: HORSE_AT, draw: (q, cc) => paintHorseForehand(q, cc, {at: HORSE_AT, ear: o.ear ?? 0, lift: o.lift ?? 0})},
    // R4-01 (BOARD-R6): B02-SH01 passes no `wigAt` (the wig stays on his head); the approved look frames keep the thrown wig.
    ...(wigAt ? [{at: [wigAt[0], 0, wigAt[2] + 0.1] as V3, draw: (q: Painter, cc: YCam) => { const w = W(cc, wigAt); paintLooseWig(q, 4770, w, 0.12 * camUnit(cc, wigAt), wigAt[1] > 0.05 ? 0.9 : 0.65); }}] : []),
    {at: [f.hip[0], 0, f.hip[2] - 0.05], draw: (q, cc) => {
      if (f.hip[1] > 0.3) { const s = W(cc, [f.hip[0], 0.005, f.hip[2]]), uu = camUnit(cc, [f.hip[0], 0, f.hip[2]]); washAt(q, 4780, '#3b3226', 45, ell(s[0], s[1], 0.85 * uu, 0.1 * uu, 20), 0.2, 0.2); }
      countFall(q, cc, id, f);
      // Puddle surface over his lower face and chest side when lying in it (ripples, depth cue VD seams).
      if (f.hip[1] < 0.3) { const hd = W(cc, [f.hip[0] - 0.78, 0.01, f.hip[2] + 0.02]), uu = camUnit(cc, [f.hip[0], 0, f.hip[2]]); washAt(q, 4785, '#6b5a44', 30, ell(hd[0], hd[1] + 0.02 * uu, 0.12 * uu, 0.03 * uu, 16), 0.3, 0.2); for (let i = 0; i < 3; i++) inkLine(q, 4786 + i, ell(hd[0], hd[1] + 0.02 * uu, (0.24 + i * 0.12) * uu, (0.05 + i * 0.025) * uu, 20), {weight: 0.8, color: '#8a7860'}); }
      paintSplash(q, cc, 4790, [f.hip[0] - 0.2, 0.01, f.hip[2]], splash, lt);
    }},
  ];
  return {shot, t: 0, paper: '#c9c6bb', caption: 'อย่างท่านเคานต์คนนี้ ตกม้าก่อนงานเต้นรำ', paint: (p) => { paintQuay(p, c, {light: lt, extra: items}); }};
};
// The wig thrown toward the lens: the foreground prop under the caption band (fills the near cobbles the user flagged as empty).
export const WIG_PUDDLE: V3 = [-0.85, 0.01, 2.2]; // fix r1: in from the frame edge so the whole wig shape shows
const lfQuay = () => quayFall('LF-QUAY', 'B02-SH01', PRONE, 0, WIG_PUDDLE);
export const spAir = () => quayFall('SP-FALL-AIR', 'B02-SH01 start', {hip: [-1.0, 0.62, 0.92], roll: -78, face: 'shock', r: [-0.22, -0.18, -0.36, -0.4], l: [-0.18, -0.2, -0.3, -0.44], wig: false}, 0, [-1.6, 1.0, 1.0]);
export const spHit = () => quayFall('SP-FALL-HIT', 'B02-SH01 contact', {hip: [-1.05, 0.14, 0.92], roll: -88, face: 'ouch', r: [-0.12, -0.26, -0.14, -0.5], l: [-0.1, -0.2, -0.2, -0.42], wig: false}, 1, [-1.55, 0.3, 1.35]);

// ------------------------------------------------------------------------------------------------------------------- LF-DUSK
/** LF-DUSK, B05-SH01 first frame: QUAY at dusk toward the water; the count (stage-3 bruises, cape torn, wig askew) on the quay beside the open
 *  tar barrel, slightly hunched, looking down into it, RIGHT mitten loosely at the torn cape hem; orange sky, the moored boat, a slow bubble. */
// Fix pass: 1.85 m from the count (was 2.65), so he carries the frame (UT13) with the open barrel beside him.
export const LF_DUSK_CAM: YCam = ycam(0.45, 1.4, 3.0, 180, 950, 760);
const COUNT_DUSK: V3 = [0.3, 0, 4.85];
const lfDusk = (): LookDef => {
  const c = LF_DUSK_CAM, id = 'LF-DUSK';
  const items: Item[] = [{at: COUNT_DUSK, draw: (q, cc) => {
    const g = W(cc, COUNT_DUSK), u = camUnit(cc, COUNT_DUSK);
    fig(q, cc, COUNT, {at: COUNT_DUSK, view: 'left', pose: 'P01', face: 'worried', faceState: {look: [-0.6, 0.8]}, t: 0, seed: 4750, tint: {to: '#f08a4b', u: 0.12},
      fig: {headPitch: 0.35, rArm: {to: [g[0] + 0.1 * u, g[1] - 0.74 * u], exact: true, fist: mittenThumbSide('right', 'back')}}},
    {id: 'count-1600s', wig: {askew: 0.22}, moustache: true, bruise: 3, torn: true, rim: '#f0904e'}, id, 'count');
  }}];
  return {shot: 'B05-SH01', t: 0, paper: '#3d4f6b', caption: 'ยางมะตอย…', paint: (p) => {
    paintQuay(p, c, {light: 'dusk', extra: items, bubble: 1});
    const b = camPoint(c, [0.8, 0.77, 5.2]);
    if (b) rec(id, {'tar surface y': Math.round(b[1]), 'tar x': Math.round(b[0])});
  }};
};

export const LOOK_DEFS: Record<string, () => LookDef> = {'LF-SHOP': lfShop, 'CK-DOCTOR': ckDoctor, 'LF-QUAY': lfQuay, 'LF-DUSK': lfDusk, 'SP-FALL-AIR': spAir, 'SP-FALL-HIT': spHit};
