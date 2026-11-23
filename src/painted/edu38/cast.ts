import type {Brush} from '../BrushCanvas';
import {BONE, type CastDef, type FigAnchors} from '../kit/cast';
import {headElevation, headPitchOf, paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {EXPRESSIONS} from '../kit/expressions';
import {fitArms} from '../kit/fit-arms';
import {makePainter, type Painter} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../kit/ycam';
import {unproject} from './looks';
import {MEASURE, type MeasuredPainter} from './measure';
import type {ArmIK} from './plate';
import {paintHeadWrap, paintNonLa, paintPithHelmet, paintWaxedTips, type FaceFrameOpts} from './props';

// EDU-EP38-SHORT cast (Film, W3.1, 2026-11-22; EDU-EP38-BRIEF-R2 cast table, VD38-07, VD38-08). Kit bodies at native height (VD38-04) with
// the episode's period dressings, built as `Outfit` values so kit intake can file them as wardrobe entries:
// - INSPECTOR `man-parted + new: colonial-whites-1902 + new: pith-helmet + new: moustache-waxed`: white linen suit with a high standing collar
//   (no lapels, no insignia), white trousers, brown shoes, the white pith helmet (props.ts) and a waxed moustache (kit `mustache` + tips).
// - CATCHER `man-crop + new: catcher-1902`: indigo work shirt, rolled dark trousers (shorts to below the knee, bare shin), dark head wrap.
// - TOWNSWOMAN `woman-tied + new: ao-tu-than-1902`: brown four-panel tunic over a dark long skirt, black head wrap (kit `tied` bun).
// - ELDER `man-elder + new: ao-dai-plain-1902`: dark long tunic to the knee, white trousers.
// - FARM WOMAN `woman-long + new: ao-tu-than-1902 + new: non-la`; POLE CARRIER `man-spiky + new: catcher-1902 + new: carrying-pole`.
// - OFFICE `woman-bob + office`, `man-shaved + office` (kit wardrobe, unchanged).
// Head wraps are drawn as the hair colour (dark cloth over the kit cut); a cloth-wrap hat kind is a kit-intake item.

const P = PEOPLE;
export const INSPECTOR: CastDef = {
  ...P['man-parted'],
  head: {...P['man-parted'].head, facial: 'mustache'},
  outfit: {shoulder: 0.41, shirt: '#f1ede2', sleeve: '#f1ede2', longSleeves: true, jacket: '#f1ede2', pants: '#ebe6d8', shoes: '#6a4630',
    gear: {belt: {color: '#e1dbcb', h: 0.03}, pockets: true}},
};
export const CATCHER: CastDef = {
  ...P['man-crop'],
  head: {...P['man-crop'].head, hair: '#2a2622'},
  outfit: {shoulder: 0.42, shirt: '#3e4f74', sleeve: '#3e4f74', longSleeves: true, pants: '#2f2b2a', shoes: '#8a5a3c', shorts: {sock: '#8a5a3c'}, gear: {belt: {color: '#6a5a44', h: 0.04}}},
};
export const TOWNSWOMAN: CastDef = {
  ...P['woman-tied'],
  outfit: {shoulder: 0.35, shirt: '#7a5236', sleeve: '#7a5236', longSleeves: true, jacket: '#7a5236', skirt: '#2a2626', skirtHem: 0.12, pants: '#2a2626', shoes: '#2a2220', gear: {belt: {color: '#b0823f', h: 0.035}}},
};
export const ELDER: CastDef = {
  ...P['man-elder'],
  outfit: {shoulder: 0.38, shirt: '#2f3540', sleeve: '#2f3540', longSleeves: true, jacket: '#2f3540', pants: '#ece6d6', shoes: '#2a2220', gear: {overcoat: {color: '#2f3540', hem: 0.55}}},
};
export const FARM_WOMAN: CastDef = {
  ...P['woman-long'],
  outfit: {shoulder: 0.35, shirt: '#8a6a44', sleeve: '#8a6a44', longSleeves: true, jacket: '#8a6a44', skirt: '#2b2a2a', skirtHem: 0.12, pants: '#2b2a2a', shoes: '#4a3424', gear: {belt: {color: '#c7a25a', h: 0.035}}},
};
export const POLE_CARRIER: CastDef = {
  ...P['man-spiky'],
  outfit: {shoulder: 0.39, shirt: '#46597e', sleeve: '#46597e', longSleeves: false, pants: '#2f2b2a', shoes: '#8d5a3c', shorts: {sock: '#8d5a3c'}, gear: {belt: {color: '#6a5a44', h: 0.04}}},
};
export const WORKER: CastDef = dress(P['woman-bob'], 'office');
export const MANAGER: CastDef = dress(P['man-shaved'], 'office');

export type Hat = 'pith' | 'nonla' | 'wrap' | 'none';

const DRY = makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: 0, frame: 0});
/**
 * INSPECTOR arms with an authored elbow (`via`) are re-fitted on the shoulder the rig actually draws (W5.2 fix round 2, R2-1..R2-13, Boss,
 * 23 Nov 2026): a dry run gives the shoulders and `fitArms` caps each bone at the rig bone (chest-depth px), keeping the hand and the bend side.
 * A `via` is drawn as given otherwise, so a moving hand under a fixed elbow stretched the forearm to 1.89 x bone (B03-SH01).
 */
type IKArm = NonNullable<FigureAtOpts['fig']>['rArm'] & {ik?: ArmIK};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** World two-bone elbow: shoulder S, hand H, bone B, bend toward `pole` (its part across the S-H line). */
const elbow3 = (S: V3, H: V3, B: number, pole: V3): V3 => {
  const d0 = sub(H, S), d = Math.max(1e-4, Math.hypot(...d0)), u = d0.map((x) => x / d) as V3;
  const pp = sub(pole, u.map((x) => x * dot(pole, u)) as V3), pn = Math.max(1e-6, Math.hypot(...pp));
  const h = Math.sqrt(Math.max(0, B * B - (Math.min(d, 2 * B) / 2) ** 2));
  return [0, 1, 2].map((i) => S[i] + d0[i] / 2 + (pp[i] / pn) * h) as V3;
};
const fitted = (c: YCam, def: CastDef, o: FigureAtOpts): FigureAtOpts => {
  const r = o.fig?.rArm as IKArm | undefined, l = o.fig?.lArm as IKArm | undefined;
  if (def !== INSPECTOR || !(r?.via || l?.via || r?.ik || l?.ik)) return o;
  const dry = paintFigureAt(DRY, c, def, {...o, held: undefined, shadow: false});
  if (!dry) return o;
  const k = (def.armScale ?? 1) * (o.scale ?? 1), L = BONE * k * camUnit(c, [o.at[0], o.at[1] + def.height * 0.72, o.at[2]]);
  const solve = (A: IKArm | undefined, sh: [number, number]): IKArm | undefined => {
    if (!A?.ik) return A;
    const S = unproject(c, sh, camDepth(c, [o.at[0], o.at[1] + def.height * 0.8, o.at[2]]));
    // A target past the reach keeps the direction and stops at 0.98 x the arm (the held prop follows the drawn hand).
    const B = 0.95 * BONE * k, d = sub(A.ik.hand, S), n = Math.hypot(...d), m = Math.min(1, (1.96 * B) / Math.max(1e-6, n));
    const H: V3 = [S[0] + d[0] * m, S[1] + d[1] * m, S[2] + d[2] * m];
    const via = camPoint(c, elbow3(S, H, B, A.ik.pole)), to = m < 1 ? camPoint(c, H) : A.to;
    return via && to ? {...A, to, via} : A;
  };
  const arms = {rArm: solve(r, dry.rShoulder), lArm: solve(l, dry.lShoulder)};
  return {...o, fig: {...o.fig, ...fitArms(arms, dry, L)}};
};
/** The kit head pose a head prop must follow (fix round 3): the scene's `headCock` (pose-sheet poses set none) and the `pitchCue` face shift
 *  that `paintFigureAt` gives a front head. */
export const headPoseOf = (c: YCam, def: CastDef, o: FigureAtOpts): FaceFrameOpts => ({
  cock: o.fig?.headCock ?? 0,
  pitch: o.pitchCue === false ? 0 : headPitchOf(headElevation(c, o.at, def.height * (o.scale ?? 1))),
});
/** Paint a cast member through the yaw camera with the episode headwear; records the figure height px under MEASURE[id][key]. */
export const castAt = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts & {hat?: Hat; rec?: [string, string]; extraHeld?: FigureAtOpts['held']}) => {
  const view = o.view ?? 'front';
  const a = paintFigureAt(p, c, def, {
    ...fitted(c, def, o),
    held: (q, an, u) => {
      o.extraHeld?.(q, an, u);
      if (def === INSPECTOR) paintWaxedTips(q, an, view, def.head.hair, (o.seed ?? def.seed) + 900, headPoseOf(c, def, o));
      if (o.hat === 'pith') paintPithHelmet(q, an, view, (o.seed ?? def.seed) + 910);
      if (o.hat === 'nonla') paintNonLa(q, an, view, (o.seed ?? def.seed) + 930);
      if (o.hat === 'wrap') paintHeadWrap(q, an, view, '#2b2b34', (o.seed ?? def.seed) + 950);
    },
  });
  if (a) (p as MeasuredPainter).observe?.({kind: 'figure', seed: o.seed ?? def.seed, anchors: a});
  if (a && def === INSPECTOR && (p as MeasuredPainter).observe) {
    const fs = {...EXPRESSIONS[o.face ?? 'neutral'], ...(o.faceState ?? {})};
    (p as MeasuredPainter).observe?.({kind: 'face', seed: o.seed ?? def.seed, anchors: a, view, pose: headPoseOf(c, def, o), mouth: fs.mouth, open: fs.open});
  }
  if (a && o.rec) {
    const [id, key] = o.rec;
    MEASURE[id] = {...(MEASURE[id] ?? {}), [`${key} h px`]: Math.round(a.bottom - a.top), [`${key} head top y`]: Math.round(a.top), [`${key} chin y`]: Math.round(a.chin), [`${key} feet y`]: Math.round(a.feet[1]), [`${key} x`]: Math.round(a.head[0])};
  }
  return a as FigAnchors | null;
};
