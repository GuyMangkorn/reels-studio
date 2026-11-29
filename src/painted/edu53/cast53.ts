import {type CastDef, type FigAnchors, type FigPose} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {cardSquash, headElevation, headPitchOf, viewAtCam} from '../kit/figure-at';
import {CHIN, type FaceState, pitchV, turnU, turnVisible} from '../kit/head';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {facePoint} from '../kit/tongue-out';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';

// EDU-EP53-SHORT cast (Film W3.1 look pass, 29 Nov 2026; EDU-EP53-BRIEF-R1 "Cast"). One home: sets, looks and shots import from here.
// MINT: `woman-ponytail + new: wellness-set` (lavender ribbed long-sleeve top and matching wide trousers, white socks; the kit red hair tie).
// MOM: `woman-bob + kitchen-apron` recoloured mustard over `new: floral house blouse` (cream; the small coral flowers are painted by the
// look pass only where the blouse shows), grey temples and reading glasses up on the head as a painted overlay (`paintMomExtras`).

export const WELLNESS = {top: '#c9b6de', shade: '#a28fbb', sock: '#f6f4f0'} as const;
export const MOM_COL = {blouse: '#f3ece0', flower: '#e07a5f', apron: '#d9a640', apronTie: '#b8862a', grey: '#b9b3aa', skirt: '#6d7584'} as const;
// Fix round 0 (K0-2): skirt slate (was brown: with the brown kit belt it read as one brown slab under the apron); the apron's back (neck
// strap, waist bow, side edges) is painted by `paintMomExtras` in mustard, so the kit belt gear is dropped.

const mintBase = PEOPLE['woman-ponytail'];
export const MINT: CastDef = {
  ...mintBase,
  outfit: {...mintBase.outfit, shirt: WELLNESS.top, sleeve: WELLNESS.top, jacket: undefined, longSleeves: true, pants: WELLNESS.top, shoes: WELLNESS.sock},
};

const momApron = dress(PEOPLE['woman-bob'], 'kitchen-apron');
export const MOM: CastDef = {
  ...momApron,
  outfit: {...momApron.outfit, shirt: MOM_COL.blouse, sleeve: MOM_COL.blouse, longSleeves: false, skirt: MOM_COL.skirt, pants: MOM_COL.skirt, apron: MOM_COL.apron},
};

// ---- Faces (Boss W5.2 H1, 29 Nov 2026; EDU-EP53-BOARD-R2 "Cast and continuity" smile states). FaceState presets over the kit expressions plus
// two episode overlays painted from the head anchors (face frame u, v in head units, kit `facePoint`): `paintCheeksPuffed` (mouth full of
// the bitter juice: cheeks bulge past the face line, flushed) and `paintTearLines` (watery eyes: a wet lower lid and a tear line down each
// cheek). H2 reuses them for `cheeks-puffed` and `frozen-smile` (FORCED_SMILE with a held mouth).
/** `new: forced-smile`: the sweet on-air smile over crying eyes (worried brows, wide wet eyes); pair with `paintTearLines`. */
export const FORCED_SMILE: Partial<FaceState> = {brow: 'worry', eyes: 'wide', mouth: 'smile', tears: 0.2, look: [0, 0]};
/** The gag (B01-SH02): eyes squeezed shut, brows down, a queasy closed mouth; pair with `paintCheeksPuffed`. */
export const GAG_FACE: Partial<FaceState> = {brow: 'angry', eyes: 'shut', squint: 1, mouth: 'wavy', look: [0, 0]};

const kOf = (a: FigAnchors) => (a.chin - a.head[1]) / CHIN;
/** `new: cheeks-puffed` 0..1: two skin bulges over the lower cheeks reaching past the face line, a soft flush and an outer ink arc. Front and
 *  front three-quarter (`turn` radians, as `paintTongueOut`). */
export const paintCheeksPuffed = (p: Painter, a: FigAnchors, skin: string, k: number, turn = 0, seed = 7960) => {
  if (k <= 0.02) return;
  const K = kOf(a);
  for (const s of [-1, 1]) {
    // R1-14: the bulge stays inside the face line plus about 0.05 head width (outer edge u 0.88 at k 1, was 1.0) and below the ear (v 0.53)
    const c = facePoint(a, s * (0.6 + 0.04 * k), 0.53, turn), rx = (0.18 + 0.06 * k) * K, ry = (0.16 + 0.04 * k) * K, e = ell(c[0], c[1], rx, ry, 16);
    hardFill(p, seed + (s > 0 ? 0 : 4), skin, e);
    washAt(p, seed + (s > 0 ? 1 : 5), '#e9826e', 60 * k, ell(c[0], c[1] - ry * 0.15, rx * 0.65, ry * 0.5, 12), 0.25, 0.2);
    const arc = Array.from({length: 9}, (_, i): Pt => { const t = -1.1 + (2.2 * i) / 8; return [c[0] + s * Math.cos(t) * rx, c[1] + Math.sin(t) * ry]; });
    inkLine(p, seed + (s > 0 ? 2 : 6), arc, {closed: false, weight: 0.9, color: '#7a4a38'});
  }
};
// ---- Face geometry (fix R4-01/R4-03, 29 Nov 2026): the kit head maps a face point (u, v) through the turn, the pitch (`pitchV`, the scene's
// `headPitch` or the camera-elevation cue `figure-at` adds by itself), the head cock (rotation about the neck top) and the card squash; the
// anchors keep only the head centre and chin, so `facePoint` (turn only) lets an overlay slide off the face when the head bends (B02-SH03's
// bend: the eyes moved down 0.1 head unit and the wet lids stayed above them). `faceGeoOf` resolves the same numbers `paintFigureAt` uses,
// `faceAt` places a point with them.
export type FaceGeo = {turn: number; pitch: number; cock: number; sy: number; front: boolean};
export const FLAT_FACE: FaceGeo = {turn: 0, pitch: 0, cock: 0, sy: 1, front: true};
/** The face mapping of a figure `paintFig` draws: `view` (squared to the lens) or `heading` (world facing, degrees), plus its `fig` pose. */
export const faceGeoOf = (c: YCam, def: CastDef, o: {at: V3; heading?: number; view?: 'front' | 'back' | 'left' | 'right'; fig?: Partial<FigPose>}): FaceGeo => {
  const h = ((o.heading ?? 0) * Math.PI) / 180;
  const vf = viewAtCam(c, o.view ? {at: o.at, view: o.view} : {at: o.at, facing: [Math.sin(h), Math.cos(h)]});
  const g = camPoint(c, o.at), u = camUnit(c, o.at);
  const turn = vf.quarter ? (vf.quarter === 'left' ? -1 : 1) * (((vf.quarterDeg ?? 45) * Math.PI) / 180) : 0;
  const pitch = o.fig?.headPitch ?? headPitchOf(headElevation(c, o.at, def.height));
  const front = vf.view === 'front' && (o.fig?.head === undefined || o.fig.head === 'front');
  return {turn, pitch, cock: ((o.fig?.headCock ?? 0) * Math.PI) / 180, sy: g ? cardSquash(c, o.at, def.height, g, u) : 1, front};
};
/** Head-unit scale (px) of the drawn head under `g` (the chin anchor carries the squash and the cock's cosine). */
export const faceK = (a: FigAnchors, g: FaceGeo) => (a.chin - a.head[1]) / (CHIN * g.sy * Math.cos(g.cock));
/** A face point (u, v) on the drawn head, as `paintHeadFront` maps it, then cocked about the head centre and squashed. */
export const faceAt = (a: FigAnchors, g: FaceGeo, u: number, v: number): Pt => {
  const K = faceK(a, g), dx = (g.turn ? turnU(g.turn, u, v) : u) * K, dy = pitchV(g.pitch, u, v) * K;
  const cs = Math.cos(g.cock), sn = Math.sin(g.cock);
  return [a.head[0] + dx * cs - dy * sn, a.head[1] + (dx * sn + dy * cs) * g.sy];
};
const geoOf = (g: number | FaceGeo): FaceGeo => (typeof g === 'number' ? {...FLAT_FACE, turn: g} : g);

/** Watery eyes 0..1: a bright wet line under each eye and (`drop`) one thin tear line from the outer corner down the cheek with a small bead.
 *  Over a kit face with `tears` keep both light (the first W5.2 render doubled them into streams). R4-01: pass the figure's `FaceGeo`
 *  (`faceGeoOf`) so the lids and drops stay on the eyes through a bend, a tilt or a turn; a number is the old turn-only mapping. */
export const paintTearLines = (p: Painter, a: FigAnchors, k: number, geo: number | FaceGeo = 0, seed = 7980, drop = true) => {
  if (k <= 0.02) return;
  const g = geoOf(geo);
  if (!g.front) return;
  const K = faceK(a, g), F = (u: number, v: number) => faceAt(a, g, u, v);
  for (const s of [-1, 1]) {
    const lid = [F(s * 0.22, 0.1), F(s * 0.4, 0.13), F(s * 0.56, 0.1)];
    inkLine(p, seed + (s > 0 ? 0 : 4), lid, {closed: false, weight: 0.035 * K, color: '#d4f0fa', curve: 0.4});
    if (!drop) continue;
    const d = [F(s * 0.52, 0.16), F(s * 0.54, 0.16 + 0.2 * k)];
    inkLine(p, seed + (s > 0 ? 1 : 5), d, {closed: false, weight: 0.025 * K, color: '#b9e3f2'});
    const b = F(s * 0.54, 0.17 + 0.2 * k);
    hardFill(p, seed + (s > 0 ? 2 : 6), '#e2f5fc', ell(b[0], b[1], 0.03 * K, 0.04 * K * g.sy, 10));
  }
};

/** R4-03 `new: mom-age-lines` (user: "เพิ่มริ้วรอยให้แม่หน่อยได้ไหม"): gentle lines of a mother in her forties, painted right after Mom's figure
 *  through `faceAt`, so they follow the turn, pitch and cock. Nasolabial folds (deeper and pushed out on a smile, grin or talk), a soft arc
 *  under each eye, two crow's-feet strokes at each outer eye corner (three when the eyes are shut or smiling). No forehead line: the bob's
 *  fringe leaves only a sliver above the brows and a line there read as the fringe's edge (first R4 render). Warm brown, thinner than the features, width with the head (readable on a phone from a wide shot up). Front and
 *  front three-quarter heads only; a stroke whose points fall on the hidden side of a turned head is skipped. */
export const paintMomLines = (p: Painter, a: FigAnchors, geo: FaceGeo, face: Partial<FaceState>, seed = 8700) => {
  if (!geo.front) return;
  const K = faceK(a, geo), w = Math.max(1.1, 0.012 * K), col = mixColor(MOM.head.skin, '#5a2e1c', 0.42);
  const smile = face.mouth === 'smile' || face.mouth === 'grin' || face.mouth === 'talk' || face.mouth === 'smirk';
  const squint = face.eyes === 'shut' || face.eyes === 'half' || smile;
  let k = 0;
  const line = (pts: [number, number][], weight: number, curve = 0.5) => {
    const id = seed + k++;
    if (geo.turn && pts.some(([u, v]) => !turnVisible(geo.turn, u, v))) return;
    inkLine(p, id, pts.map(([u, v]) => faceAt(a, geo, u, v)), {closed: false, weight, color: col, curve});
  };
  for (const s of [-1, 1]) {
    const o = smile ? 0.035 : 0;
    line([[s * 0.2, 0.38], [s * (0.27 + o), 0.47], [s * (0.3 + o), 0.58]], w * 0.9);
    line([[s * 0.28, 0.225], [s * 0.4, 0.255], [s * 0.51, 0.225]], w * 0.75);
    line([[s * 0.585, 0.035], [s * 0.66, 0.005]], w * 0.8, 0);
    line([[s * 0.585, 0.085], [s * 0.66, 0.115]], w * 0.8, 0);
    if (squint) line([[s * 0.59, 0.06], [s * 0.67, 0.06]], w * 0.7, 0);
  }
};
/** `new: strangled-smile` (B04-SH03, fix R1-08): the on-air smile forced through clenched teeth: a wide closed band of teeth with the corners
 *  pulled up (no dark open mouth), the bite line across, tooth gaps and strain creases at the corners. Paint over a kit `flat` mouth with
 *  `worry` brows and `paintTearLines` at 1 (B02-SH02's size). Front view only. */
export const paintStrangledSmile = (p: Painter, a: FigAnchors, seed = 8640) => {
  const K = kOf(a), W = 0.36, n = 14, us = Array.from({length: n + 1}, (_, i) => -W + (2 * W * i) / n);
  const top = (u: number) => 0.545 + 0.035 * (1 - (u / W) ** 2), bot = (u: number) => 0.57 + 0.16 * (1 - (u / W) ** 2);
  const P = (u: number, v: number) => facePoint(a, u, v);
  const band = [...us.map((u) => P(u, top(u))), ...[...us].reverse().map((u) => P(u, bot(u)))];
  hardFill(p, seed, '#fbfaf5', band);
  inkLine(p, seed + 1, band, {weight: 0.022 * K, color: '#2b1f1a'});
  inkLine(p, seed + 2, us.map((u) => P(u, (top(u) + bot(u)) / 2 + 0.004)), {closed: false, weight: 0.018 * K, color: '#5a463c'});
  for (const u of [-0.24, -0.12, 0, 0.12, 0.24]) inkLine(p, seed + 3 + Math.round((u + 0.3) * 50), [P(u, top(u) + 0.008), P(u, bot(u) - 0.008)], {closed: false, weight: 0.012 * K, color: '#8a7a70'});
  for (const s of [-1, 1]) inkLine(p, seed + 30 + (s > 0 ? 0 : 2), [P(s * (W + 0.02), 0.53), P(s * (W + 0.05), 0.565), P(s * (W + 0.03), 0.6)], {closed: false, weight: 0.02 * K, color: '#7a4a38'});
};
