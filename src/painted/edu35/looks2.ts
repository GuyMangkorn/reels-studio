import type {CastDef, FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, INK} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {wp as camPolyClip} from '../kit/world';
import {PEOPLE} from '../kit/people';
import {awning, basket, box, chisel, cyl, flakeStand, longShadow, paintAnimals, paintDM1Back, paintForeground} from './dm1';
import {paintFlake} from './flake';
import {paintTransition} from './transition';
import {EG, paintPlaster} from './style';
import {MEASURE} from './measure';
import {CREW3D, dryAnchors, KILT_SHORT_HEM, LINEN, paintCollar, paintHeadBand, paintScribe, paintStaff, SCRIBE3D, SEBA_BAND, SUPERIOR3D, type ScribeAct} from './village-cast';
import type {LookDef} from './looks';

// EDU-EP35-SHORT W3.1 group 2a look frames (Film, 2026-11-22; EDU-EP35-BRIEF-R2 "R2 W3 look frames"): CK02 cast sheets (the four-head village cast
// in its new wardrobe, the seated scribe measured), LF-DM1 (SET-DM1, B03-SH01 on "ตาเจ็บ") and LF-TR (B02-SH03 f18, the wall opens). The set lives
// in `dm1.ts`, the transition in `transition.ts`; this file stages the stills.

const DEG = Math.PI / 180;
const STUDIO = {wall: '#d8cdb8', floor: '#cbbd9f', line: '#b3a483'} as const;
const studio = (p: Painter, y0: number, y1: number, floorY: number) => {
  hardFill(p, 35900 + y0, STUDIO.wall, [[-10, y0], [1090, y0], [1090, floorY], [-10, floorY]]);
  hardFill(p, 35901 + y0, STUDIO.floor, [[-10, floorY], [1090, floorY], [1090, y1], [-10, y1]]);
  inkLine(p, 35902 + y0, [[-10, floorY], [1090, floorY]], {color: STUDIO.line, weight: 0.5, still: true});
};
const rowCam = (y: number, f: number, hy: number, cx: number, z = 4): YCam => ({x: 0, y, z, yaw: 0, f, hy, cx});
const figRec = (key: string, a: FigAnchors | null, u: number, groundY: number) => {
  if (!a) return;
  MEASURE[key] = {px: Math.round(groundY - a.top), m: Math.round(((groundY - a.top) / u) * 100) / 100, heads: Math.round(((groundY - a.headTop) / (a.chin - a.headTop)) * 100) / 100, headTop: Math.round(a.headTop), chin: Math.round(a.chin)};
};

/** CK02-SCRIBE: the scribe standing in four views (front, right, back, left), then seated cross-legged in profile left (write, pen up, sigh, point
 *  up, hold up) and seated front (write, B03-SH02). Seated height measured mat to crown in metres (DF-20261116-painted-seated-card-low-in-cabin). */
const ck02Scribe = (): LookDef => ({shot: 'CK02-SCRIBE', t: 1, paper: STUDIO.wall, paint: (p) => {
  studio(p, 0, 640, 600);
  const f = 1000, d = 4;
  (['front', 'right', 'back', 'left'] as const).forEach((v, i) => {
    const c = rowCam(0.85, f, 600 - (0.85 * f) / d, -405 + i * 270, d);
    const a = paintFigureAt(p, c, SCRIBE3D, {at: [0, 0, 0], view: v, pose: 'P01', face: 'smug', t: 1, seed: 35200 + i * 7});
    figRec(`CK02-SCRIBE-stand-${v}`, a, f / d, 600);
  });
  studio(p, 640, 1920, 1220);
  studio(p, 1240, 1920, 1840);
  const acts: [ScribeAct, 'left' | 'front', FigureAtOpts['face'], number, number][] = [
    ['write', 'left', 'neutral', -300, 1220], ['penUp', 'left', 'smug', 45, 1220], ['sigh', 'left', 'tired', 390, 1220],
    ['pointUp', 'left', 'smug', -300, 1840], ['holdUp', 'left', 'happy', 45, 1840], ['write', 'front', 'neutral', 360, 1840],
  ];
  const fs = 1150, ds = 3.2;
  acts.forEach(([act, view, face, cx, gy], i) => {
    const c = rowCam(0.55, fs, gy - (0.55 * fs) / ds, cx, ds);
    // reed mat
    const u = fs / ds;
    hardFill(p, 35260 + i, '#c9a35a', [[540 + cx - 0.62 * u, gy - 0.03 * u], [540 + cx + 0.62 * u, gy - 0.03 * u], [540 + cx + 0.66 * u, gy + 0.02 * u], [540 + cx - 0.66 * u, gy + 0.02 * u]]);
    const o = paintScribe(p, c, {at: [0, 0, 0], view, act, face, t: 1, seed: 35300 + i * 40});
    if (!o) return;
    if (act === 'holdUp') {
      // the hero flake held up between both hands (P17-like), a plain limestone card here; `flake.ts` paints the real one in the shots
      const m: Pt = [(o.a.rHand[0] + o.a.lHand[0]) / 2, Math.min(o.a.rHand[1], o.a.lHand[1]) - 0.02 * u];
      hardFill(p, 35290, '#efe4c8', ell(m[0], m[1], 0.19 * u, 0.165 * u, 16));
      inkLine(p, 35291, ell(m[0], m[1], 0.19 * u, 0.165 * u, 16), {color: '#a8987a', weight: 0.5, still: true, closed: true});
    }
    MEASURE[`CK02-SCRIBE-seat-${act}-${view}`] = {px: Math.round(o.bottom - o.top), m: Math.round(((o.bottom - o.top) / o.u) * 100) / 100, headTop: Math.round(o.a.headTop), chin: Math.round(o.a.chin), ...(o.penTip ? {penTip: o.penTip.map(Math.round).join(',')} : {})};
  });
}});

/** CK02-CREW: W1-W6 in `new: kilt-short` (front lineup), W3 in four views, then the actions: W5 Seba walk / hop / sits holding his ankle, W1 carry,
 *  the superior with the staff (profile right) and beckoning (front, P07 base). */
const ck02Crew = (): LookDef => ({shot: 'CK02-CREW', t: 1, paper: STUDIO.wall, paint: (p) => {
  const f = 960, d = 4.6;
  const row = (gy: number, i: number, n: number) => rowCam(0.85, f, gy - (0.85 * f) / d, -540 + (1080 / n) * (i + 0.5), d);
  studio(p, 0, 640, 600);
  (['W1', 'W2', 'W3', 'W4', 'W5', 'W6'] as const).forEach((id, i) => {
    const c = row(600, i, 6), u = f / d;
    const a = paintFigureAt(p, c, CREW3D[id], {at: [0, 0, 0], view: 'front', pose: id === 'W2' ? 'P42' : 'P01', face: id === 'W2' ? 'worried' : id === 'W4' ? 'tired' : 'neutral', t: 1, seed: 35400 + i * 9});
    if (a && id === 'W5') paintHeadBand(p, a, u, 'front', SEBA_BAND, 35480);
    if (a && id === 'W4') paintHeadBand(p, a, u, 'front', LINEN, 35484, {eye: true});
    figRec(`CK02-CREW-${id}`, a, u, 600);
  });
  studio(p, 640, 1260, 1220);
  (['front', 'right', 'back', 'left'] as const).forEach((v, i) => {
    const c = row(1220, i, 6), u = f / d;
    const a = paintFigureAt(p, c, CREW3D.W3, {at: [0, 0, 0], view: v, pose: 'P01', t: 1, seed: 35500 + i * 7});
    figRec(`CK02-CREW-W3-${v}`, a, u, 1220);
  });
  // superior: profile right with the staff upright in his LEFT hand (near hand facing right is the RIGHT; the staff goes in the far/LEFT hand)
  {
    const c = row(1220, 4, 6), u = f / d;
    // profile right: the LEFT hand is the far hand, so the staff is painted first and the body overlaps it
    const so: FigureAtOpts = {at: [0, 0, 0], view: 'right', pose: 'P01', face: 'neutral', t: 1, seed: 35560};
    const d0 = dryAnchors(c, SUPERIOR3D, so);
    if (d0) {
      // LEFT forearm forward so the staff stands in front of him (upright, foot on the ground)
      const sh = d0.lShoulder, hand: Pt = [sh[0] + 0.24 * u, sh[1] + 0.36 * u];
      so.fig = {lArm: {to: hand, via: [sh[0] + 0.04 * u, sh[1] + 0.25 * u], exact: true}};
      paintStaff(p, hand, 1220, u, 35575);
    }
    const a = paintFigureAt(p, c, SUPERIOR3D, so);
    if (a) paintCollar(p, a, u, 'right', 35570);
    figRec('CK02-CREW-SUPERIOR-right', a, u, 1220);
  }
  {
    const c = row(1220, 5, 6), u = f / d;
    const a = paintFigureAt(p, c, SUPERIOR3D, {at: [0, 0, 0], view: 'front', pose: 'P07', face: 'smug', t: 1, seed: 35580});
    if (a) { paintCollar(p, a, u, 'front', 35590); paintStaff(p, a.lHand, 1220, u, 35595); }
    figRec('CK02-CREW-SUPERIOR-front', a, u, 1220);
  }
  studio(p, 1260, 1920, 1840);
  const acts: {id: keyof typeof CREW3D; view: 'right' | 'left' | 'front'; o: Partial<FigureAtOpts>; label: string}[] = [
    {id: 'W5', view: 'right', o: {pose: 'P01', fig: {walk: 0.25}}, label: 'walk'},
    {id: 'W5', view: 'right', o: {pose: 'P12', face: 'surprised', fig: {lift: 0.14}, shadow: {op: 35}}, label: 'hop'},
    {id: 'W5', view: 'right', o: {pose: 'P33', face: 'ouch'}, label: 'sit-ankle'},
    {id: 'W6', view: 'right', o: {pose: 'P01', fig: {walk: 0.6}}, label: 'W6-walk'},
    {id: 'W1', view: 'front', o: {pose: 'P26', face: 'happy', fig: {crouch: 0.12}}, label: 'carry'},
    {id: 'W2', view: 'left', o: {pose: 'P42', face: 'worried', fig: {walk: 0.1}}, label: 'W2-belly'},
  ];
  acts.forEach((s, i) => {
    const c = row(1840, i, 6), u = f / d;
    const a = paintFigureAt(p, c, CREW3D[s.id], {at: [0, 0, 0], view: s.view, t: 1, seed: 35600 + i * 11, ...s.o} as FigureAtOpts);
    if (a && s.id === 'W5') paintHeadBand(p, a, u, s.view, SEBA_BAND, 35680 + i * 3);
    if (a && s.label === 'carry') {
      const m: Pt = [(a.rHand[0] + a.lHand[0]) / 2, (a.rHand[1] + a.lHand[1]) / 2 - 0.06 * u];
      hardFill(p, 35690, '#d8c08c', ell(m[0], m[1], 0.24 * u, 0.15 * u, 16));
      inkLine(p, 35691, ell(m[0], m[1], 0.24 * u, 0.15 * u, 16), {color: '#8a6a3a', weight: 0.5, still: true, closed: true});
    }
    figRec(`CK02-CREW-act-${s.label}`, a, u, 1840);
  });
  void KILT_SHORT_HEM; void DEG; void mixColor; void INK;
}});


/** Villagers in the street (UT12, under the subject's value: UT12a): the quern woman kneeling at the third doorway right, the boy on a doorstep. */
export const VILLAGE_WOMAN: CastDef = {...PEOPLE['woman-tied'], seed: 35800, outfit: {...PEOPLE['woman-tied'].outfit, shirt: LINEN, sleeve: LINEN, longSleeves: false, skirt: LINEN, skirtHem: 0.06, pants: PEOPLE['woman-tied'].head.skin, shoes: PEOPLE['woman-tied'].head.skin}};
export const VILLAGE_BOY: CastDef = {...PEOPLE['boy-school'], seed: 35810, head: {...PEOPLE['boy-school'].head, skin: '#a8724a'}, outfit: {...PEOPLE['boy-school'].outfit, shirt: '#a8724a', sleeve: '#a8724a', jacket: undefined, pants: '#a8724a', shoes: '#a8724a', skirt: LINEN, skirtHem: 0.36}};
export const street = (t: number) => (p: Painter, c: YCam) => {
  const tint = {to: '#b8a283', u: 0.25};
  paintFigureAt(p, c, VILLAGE_WOMAN, {at: [2.75, 0, -12.6], view: 'left', pose: 'P34', t, seed: 35801, tint, shadow: {op: 40}});
  paintFigureAt(p, c, VILLAGE_BOY, {at: [1.45, 0, -17.6], view: 'right', pose: 'P33', face: 'happy', t, seed: 35811, tint, shadow: {op: 40}});
};

/** LF-DM1 camera: B03-SH01 at "ตาเจ็บ" (late in the truck). The storyboard end (-5.6, 1.3, 3.4) yaw 44 puts W1 off frame left, so the look
 *  frame takes the truck's first third: Film deviation, an estimate for the timed pass (truck shortened to (-6.4, 1.3, 3.2) -> (-6.1, 1.3, 3.3)).
 *  Horizon hy 450 -> 560: at 450 the W5 and W6 heads sat under the Fi inset's chip (y 395-455) and the lower 55 % was empty near ground. */
export const LF_DM1_CAM: YCam = {x: -6.2, y: 1.3, z: 3.27, yaw: 40.7 * DEG, f: 1000, hy: 560};
type Placement = {at: V3; draw: () => void};
/** LF-DM1-B (group 2b, Film's answer to the user's 2a note "much plain sand below the horizon"; a framing option, the storyboard unchanged): eye
 *  1.3 -> 1.15 m and horizon row 560 -> 700 so the line sits lower in the frame, plus a darker near-ground dressing at the bottom (two water
 *  jars at the lower right, a tool basket with a mallet at the lower left; UT12a). Estimate for the timed pass. */
export const LF_DM1_B_CAM: YCam = {...LF_DM1_CAM, y: 1.15, hy: 700};
export const dm1NearDressing = (p: Painter, c: YCam) => {
  const dk = (col: string) => mixColor(col, '#4a3a2a', 0.4);
  cyl(p, c, 35996, [-4.8, 0, 2.49], 0.12, 0.36, dk('#b8724a'), {rTop: 0.06, bulge: 1.25});
  cyl(p, c, 35998, [-4.55, 0, 2.62], 0.1, 0.28, dk('#a8643e'), {rTop: 0.05, bulge: 1.2});
  cyl(p, c, 35986, [-5.67, 0, 1.88], 0.16, 0.22, dk('#c49a5a'), {rTop: 0.19});
  fill35(p, c, 35984, dk('#b0703a'), [[-5.72, 0.22, 1.84], [-5.69, 0.22, 1.84], [-5.56, 0.5, 1.86], [-5.59, 0.5, 1.86]]);
};
const fill35 = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, seed, col, q); };
const lfDm1 = (cam: YCam = LF_DM1_CAM, key = 'LF-DM1', near = false) => (): LookDef => ({shot: 'B03-SH01', t: 3.2, paper: '#d9c49b', caption: 'บางคนตาเจ็บ', chip: {text: 'ตาเจ็บ', box: [740, 395, 1040, 455]}, paint: (p) => {
  const c = cam, t = 3.2;
  paintDM1Back(p, c, {t, inStreet: street(t)});
  const crew: [keyof typeof CREW3D, V3, Partial<FigureAtOpts>][] = [
    ['W1', [-5.0, 0, 0.3], {view: 'right', face: 'neutral'}],
    ['W3', [-3.6, 0, 0.3], {view: 'right', face: 'neutral'}],
    ['W5', [-2.2, 0, 0.3], {view: 'right', face: 'neutral'}],
    ['W6', [-1.5, 0, 0.3], {view: 'right', face: 'neutral'}],
  ];
  const W4AT: V3 = [-3.45, 0, 0.8];
  // long morning shadows first (on the ground, under every figure)
  [...crew.map(([, at]) => at), W4AT].forEach((at, i) => longShadow(p, c, 35820 + i, at, 1.72, 0.2, 50));
  longShadow(p, c, 35828, [0.15, 0, -0.05], 1.07, 0.3, 45);
  const items: Placement[] = [];
  crew.forEach(([id, at, o], i) => items.push({at, draw: () => {
    const a = paintFigureAt(p, c, CREW3D[id], {at, pose: 'P01', t, seed: 35830 + i * 7, ...o} as FigureAtOpts);
    if (a && id === 'W5') paintHeadBand(p, a, 0, 'right', SEBA_BAND, 35860);
    if (a) MEASURE[`${key}-${id}`] = {top: Math.round(a.top), bottom: Math.round(a.bottom), px: Math.round(a.bottom - a.top), headTop: Math.round(a.headTop), chin: Math.round(a.chin), x: Math.round(a.head[0])};
  }}));
  items.push({at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])});
  items.push({at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])});
  // W4 walking off toward frame left (view left, cut-on-turn done), LEFT hand (near arm) up at the linen eye band, `tired`
  items.push({at: W4AT, draw: () => {
    const base: FigureAtOpts = {at: W4AT, view: 'left', pose: 'P01', face: 'tired', t, seed: 35880, fig: {walk: 0.15}};
    const d = dryAnchors(c, CREW3D.W4, base);
    if (!d) return;
    const hh = d.chin - d.headTop;
    const lArm = {to: [d.head[0] - 0.5 * hh, d.head[1] + 0.3 * hh] as Pt, via: [d.lShoulder[0] - 0.22 * hh, d.lShoulder[1] + 0.6 * hh] as Pt, exact: true};
    const a = paintFigureAt(p, c, CREW3D.W4, {...base, fig: {walk: 0.15, lArm}});
    if (a) { paintHeadBand(p, a, 0, 'left', LINEN, 35890, {eye: true}); MEASURE[`${key}-W4`] = {top: Math.round(a.top), bottom: Math.round(a.bottom), px: Math.round(a.bottom - a.top), headTop: Math.round(a.headTop), x: Math.round(a.head[0])}; }
  }});
  // scribe writing on the flake on its stand; the stand is nearer the lens than him, so it is its own item
  let flakeBox: [number, number, number, number] | undefined;
  items.push({at: [-0.45, 0, 0.1], draw: () => { const f = flakeStand(p, c, {rows: 2, u: 0.4}); if (f) flakeBox = f.box; }});
  items.push({at: [0.15, 0, -0.05], draw: () => {
    const fb = flakeBox;
    const o = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'left', act: 'write', face: 'neutral', t, seed: 35900, writeAt: fb ? [fb[2] - 6, (fb[1] + fb[3]) / 2] : undefined});
    if (o) MEASURE[`${key}-SCRIBE`] = {top: Math.round(o.top), bottom: Math.round(o.bottom), px: Math.round(o.bottom - o.top)};
  }});
  ([[-0.9, 0, 0.9], [1.1, 0, 0.9]] as V3[]).forEach(() => undefined);
  items.sort((a, b) => Math.hypot(b.at[0] - c.x, b.at[2] - c.z) - Math.hypot(a.at[0] - c.x, a.at[2] - c.z));
  // flake stand must be drawn before the scribe so his pen hand meets the flake: measure it first with a dry pass order (stand is nearer, so it sorts later)
  const iStand = items.findIndex((q) => q.at[0] === -0.45), iScribe = items.findIndex((q) => q.at[0] === 0.15);
  if (iStand > iScribe) { const [st] = items.splice(iStand, 1); items.splice(iScribe, 0, st); }
  paintAnimals(p, c, t); // behind the crew line (cat on the wall top, dog at the wall foot)
  items.forEach((q) => q.draw());
  awning(p, c, 'front');
  awning(p, c, 'roof');
  paintForeground(p, c);
  if (near) dm1NearDressing(p, c);
  // corner inset Fi: the hero flake small, two red groups written (ป่วย, ตาเจ็บ), on its plaster ground with a thin dark frame
  const r: Pt[] = [[740, 170], [1040, 170], [1040, 380], [740, 380]];
  hardFill(p, 35950, '#2b2620', [[734, 164], [1046, 164], [1046, 386], [734, 386]]);
  paintPlaster(p, {pt: (q) => q, k: 1}, 740, 170, 1040, 380, {seed: 61, specks: 40});
  hardFill(p, 35951, EG.band, [[740, 360], [1040, 360], [1040, 380], [740, 380]]);
  const fl = paintFlake(p, {cx: 890, cy: 268, w: 250, rows: 5, u: 0.4, allRows: true, id: 31, edge: true});
  MEASURE[`${key}-inset`] = {flakeW: Math.round(fl.box[2] - fl.box[0]), flakeTop: Math.round(fl.box[1]), flakeBottom: Math.round(fl.box[3])};
  void r;
}});

/** LF-TR, B02-SH03 at f18 (the wall opens; also the feasibility spike): the village through the match camera, the wall's plaster pieces over it.
 *  Variants for the QA strip: -F14 (phase A end, wall whole), -VILLAGE (the 3D side alone), -MATCH (flat outline and match marks), -F24. */
const lfTr = (mode: 'frame' | 'wall' | 'village' | 'match', f: number) => (): LookDef => ({shot: 'B02-SH03', t: 0.6, paper: '#d9c49b', paint: (p) => paintTransition(p, {f, t: 0.6, mode})});

export const LOOK_DEFS2: Record<string, () => LookDef> = {
  'CK02-SCRIBE': ck02Scribe, 'CK02-CREW': ck02Crew, 'LF-DM1': lfDm1(), 'LF-DM1-B': lfDm1(LF_DM1_B_CAM, 'LF-DM1-B', true),
  'LF-TR': lfTr('frame', 18), 'LF-TR-F14': lfTr('wall', 14), 'LF-TR-VILLAGE': lfTr('village', 18), 'LF-TR-MATCH': lfTr('match', 18), 'LF-TR-F24': lfTr('frame', 24),
};
export type {CastDef};
