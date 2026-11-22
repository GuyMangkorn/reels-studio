import {createElement} from 'react';
import {drawMosquitoDot} from '../kit/mosquito';
import {clipPainter} from '../kit/clip-circle';
import {ell, hardFill, inkLine, INK} from '../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {handFacing} from '../kit/hand-gestures';
import {macroHand, macroSkeleton, MACRO_TONES, type HandMacro} from '../kit/hands';
import {elbowIK, paintTube, toneFromSkin} from '../kit/hand-place';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {wp as camPolyClip} from '../kit/world';
import {awning, basket, chisel, cyl, DM, flakeStand, longShadow, paintAnimals, paintDM1Back, paintForeground} from './dm1';
import {paintFlake} from './flake';
import {dm1NearDressing, street} from './looks2';
import {MEASURE} from './measure';
import {paintScorpion} from './scorpion';
import {EG, paintPlaster} from './style';
import {Hand3DLayer} from './hand3d-layer';
import {CREW3D, dryAnchors, paintCollar, paintHeadBand, paintScribe, paintStaff, SEBA_BAND, SUPERIOR3D} from './village-cast';
import type {LookDef} from './looks';

// EDU-EP35-SHORT W5.1 look frames, group 3a (Film, 2026-11-22; scene sheet EDU-EP35-SCENES-R1, Q7 framing LF-DM1-B): LF-SC (B03-SH03 start,
// the low camera at Seba's feet with the scorpion walking in), LF-SC-STING (fix round 1: f699, the sting on his RIGHT hand; fix round 2: the hand is the kit three.js `Hands3D`),
// LF-SC-END (B03-SH03 end, Seba seated holding his stung hand (fix round 1; was his ankle), W6 crouched beside him,
// end camera pos (-3.8, 1.15, 3.0) yaw 28 hy 700, D6), LF-RING and LF-RING-DOT (B03-SH04, the office ring over the live village: the forearm, the
// kit mosquito on the bite, then the pink dot; fix round 2: the hand is `Hands3D`) and LF-BOSS (B04-SH01 at f806: the superior at his mark z 0.7 with the staff UPRIGHT in his left
// hand, the beckon, W3 shouldering his basket; D8, viewer-check finding 7). The set is SET-DM1 (`dm1.ts`, cliff from `paintCliff`, no pyramid).

const DEG = Math.PI / 180;
const rnd = (v: number) => Math.round(v);
export type Placement = {at: V3; draw: () => void};
export const figRec = (key: string, a: {top: number; bottom: number; headTop: number; chin: number; head: Pt} | null) => {
  if (a) MEASURE[key] = {top: rnd(a.top), bottom: rnd(a.bottom), px: rnd(a.bottom - a.top), headTop: rnd(a.headTop), chin: rnd(a.chin), x: rnd(a.head[0])};
};
const dist = (c: YCam, at: V3) => Math.hypot(at[0] - c.x, at[2] - c.z);

/** The corner inset Fi (as LF-DM1): the hero flake small on its plaster ground, `rows` written, the last row's red reason drawn to `u`. */
export const insetFi = (p: Painter, key: string, rows: number, u: number) => {
  hardFill(p, 35950, '#2b2620', [[734, 164], [1046, 164], [1046, 386], [734, 386]]);
  paintPlaster(p, {pt: (q) => q, k: 1}, 740, 170, 1040, 380, {seed: 61, specks: 40});
  hardFill(p, 35951, EG.band, [[740, 360], [1040, 360], [1040, 380], [740, 380]]);
  const fl = paintFlake(p, {cx: 890, cy: 268, w: 250, rows, u, allRows: true, id: 31, edge: true});
  MEASURE[`${key}-inset`] = {flakeW: rnd(fl.box[2] - fl.box[0]), rows, u};
};

/**
 * SET-DM1 seen down the line with the Q7 framing (LF-DM1-B): back, long morning shadows, the given cast placements, the scribe at his stand,
 * animals, the awning front and roof, the foreground and the darker near-ground dressing. `items` are drawn far to near.
 */
export const lineSet = (p: Painter, c: YCam, t: number, key: string, items: Placement[], shadows: V3[], o: {scribe?: boolean; ground?: () => void} = {}) => {
  paintDM1Back(p, c, {t, inStreet: street(t)});
  shadows.forEach((at, i) => longShadow(p, c, 36020 + i, at, 1.72, 0.2, 50));
  o.ground?.();
  if (o.scribe !== false) {
    longShadow(p, c, 36028, [0.15, 0, -0.05], 1.07, 0.3, 45);
    let flakeBox: [number, number, number, number] | undefined;
    items.push({at: [-0.45, 0, 0.1], draw: () => { const f = flakeStand(p, c, {rows: 2, u: 0.4}); if (f) flakeBox = f.box; }});
    items.push({at: [0.15, 0, -0.05], draw: () => {
      const fb = flakeBox;
      const so = paintScribe(p, c, {at: [0.15, 0, -0.05], view: 'left', act: 'write', face: 'neutral', t, seed: 35900, writeAt: fb ? [fb[2] - 6, (fb[1] + fb[3]) / 2] : undefined});
      if (so) MEASURE[`${key}-SCRIBE`] = {top: rnd(so.top), bottom: rnd(so.bottom), px: rnd(so.bottom - so.top)};
    }});
  }
  items.sort((a, b) => dist(c, b.at) - dist(c, a.at));
  const iStand = items.findIndex((q) => q.at[0] === -0.45 && q.at[2] === 0.1), iScribe = items.findIndex((q) => q.at[0] === 0.15 && q.at[2] === -0.05);
  if (iStand > iScribe && iScribe >= 0) { const [st] = items.splice(iStand, 1); items.splice(iScribe, 0, st); }
  paintAnimals(p, c, t);
  items.forEach((q) => q.draw());
  awning(p, c, 'front');
  awning(p, c, 'roof');
  paintForeground(p, c);
  dm1NearDressing(p, c);
};

/** A crew member standing at his mark in profile right (the line faces the scribe at +x). */
export const standAt = (p: Painter, c: YCam, key: string, id: keyof typeof CREW3D, at: V3, t: number, seed: number, extra: Partial<FigureAtOpts> = {}): Placement => ({at, draw: () => {
  const a = paintFigureAt(p, c, CREW3D[id], {at, view: 'right', pose: 'P01', face: 'neutral', t, seed, ...extra} as FigureAtOpts);
  if (a && id === 'W5') paintHeadBand(p, a, 0, (extra.view as 'right' | 'left') ?? 'right', SEBA_BAND, seed + 3);
  figRec(`${key}-${id}`, a);
}});

/** A mallet (wooden head, short handle) lying on the ground at `at`, handle toward +x. */
export const malletOnGround = (p: Painter, c: YCam, seed: number, at: V3) => {
  const f = (s: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, s, col, q); };
  f(seed, DM.woodDark, [[at[0], 0.01, at[2] - 0.012], [at[0] + 0.24, 0.01, at[2] - 0.01], [at[0] + 0.24, 0.01, at[2] + 0.01], [at[0], 0.01, at[2] + 0.012]]);
  cyl(p, c, seed + 1, [at[0] - 0.04, 0, at[2]], 0.055, 0.1, DM.wood, {rTop: 0.05});
};

/** Limestone chips round a chiselling spot (UT12: the work leaves marks on the ground); darker than the lit sand, under the subject (UT12a). */
export const chips = (p: Painter, c: YCam, seed: number, cx: number, cz: number, n: number, spread: number, tone = 0) => {
  for (let i = 0; i < n; i++) {
    const h1 = Math.abs(Math.sin(seed * 0.13 + i * 12.9898) * 43758.5453) % 1, h2 = Math.abs(Math.sin(seed * 0.29 + i * 78.233) * 12345.678) % 1;
    const x = cx + (h1 - 0.5) * spread, z = cz + (h2 - 0.5) * spread * 0.8, r = 0.008 + h1 * h2 * 0.022;
    const pts: V3[] = Array.from({length: 5}, (_, k) => [x + r * Math.cos(k * 1.257 + i), 0.003, z + r * 0.75 * Math.sin(k * 1.257 + i)]);
    const q = camPolyClip(c, pts);
    if (q.length >= 3) hardFill(p, seed + i, mixColor(i % 3 ? '#e8dcc2' : '#c8b490', mixColor(DM.ground, '#7d6c58', 0.2), tone), q);
  }
};

// ---------------------------------------------------------------- B03-SH03 start: LF-SC (f650, local f19) -------------------------------------

/** B03-SH03 start camera (scene sheet: held f631-661): low at Seba's feet. Film deviation G3A-1: the sheet's pitch -8 at hy 560 puts his feet at
 *  y 661 with 1260 px of bare sand under them; pitch 0 and hy 470 put the feet at y 715 and let the scorpion come close to the lens above the
 *  caption band (the subject of the start, BOARD-R2 "เห็นชัด"). Position and yaw unchanged. */
export const LF_SC_CAM: YCam = {x: -2.7, y: 0.25, z: 1.2, yaw: 22 * DEG, f: 1000, hy: 470, near: 0.05};
/** Scorpion ground point at f650 (about a third of its walk from the right edge to Seba's near foot at f690), crossing screen-left in front of
 *  the foot (side-on to the lens, claws leading) before it turns to the foot. */
export const SC_AT: V3 = [-2.25, 0, 0.66];
/** Near ground in shade (UT12a, the start camera only): the lens is 0.25 m over the sand, so the strip nearest it is darker and grainier. */
export const nearShade = (p: Painter, c: YCam) => {
  const f = (s: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, s, col, q); };
  f(36390, mixColor(DM.ground, '#7d6c58', 0.14), [[-3.4, 0.002, 0.95], [-1.6, 0.002, 0.7], [-1.6, 0.002, 1.4], [-3.4, 0.002, 1.4]]);
  f(36391, mixColor(DM.ground, '#6f604f', 0.24), [[-3.4, 0.003, 1.08], [-1.6, 0.003, 0.86], [-1.6, 0.003, 1.4], [-3.4, 0.003, 1.4]]);
};
const lfSc = (): LookDef => ({shot: 'B03-SH03', t: 21.7, paper: DM.ground, caption: 'แต่เซบา…', paint: (p) => {
  const c = LF_SC_CAM, t = 21.7, key = 'LF-SC';
  const items: Placement[] = [
    standAt(p, c, key, 'W6', [-1.5, 0, 0.3], t, 36115),
    // Seba (W5) at his mark, the chisel in the LEFT (far) hand and the mallet in the RIGHT (near) hand held low in front of the knees (the tap)
    {at: [-2.2, 0, 0.3], draw: () => {
      const base: FigureAtOpts = {at: [-2.2, 0, 0.3], view: 'right', pose: 'P01', face: 'neutral', t, seed: 36122};
      const d = dryAnchors(c, CREW3D.W5, base);
      // feet apart in a working stance (a frozen walk phase), so both shins read at this distance
      const a = paintFigureAt(p, c, CREW3D.W5, d ? {...base, fig: {walk: 0.25, stride: 0.45}} : base);
      if (a) paintHeadBand(p, a, 0, 'right', SEBA_BAND, 36125);
      figRec(`${key}-W5`, a);
      if (a) MEASURE[`${key}-W5-feet`] = {x: rnd(a.feet[0]), y: rnd(a.feet[1])};
    }},
  ];
  // the scorpion walking in from frame right along the ground toward Seba's near foot (f635-690; at f650 about a third of the way)
  items.push({at: SC_AT, draw: () => {
    const b = paintScorpion(p, c, {at: [SC_AT[0], SC_AT[2]], heading: Math.atan2(-0.6, -0.8), len: 0.13, walk: 0.3, seed: 36200, shadow: mixColor(DM.ground, DM.shadow, 0.35)});
    if (b) MEASURE[`${key}-scorpion`] = {x0: rnd(b[0]), y0: rnd(b[1]), x1: rnd(b[2]), y1: rnd(b[3]), w: rnd(b[2] - b[0]), h: rnd(b[3] - b[1])};
  }});
  paintDM1Back(p, c, {t, inStreet: street(t)});
  [[-5.0, 0, 0.3], [-3.6, 0, 0.3], [-2.2, 0, 0.3], [-1.5, 0, 0.3]].forEach((at, i) => longShadow(p, c, 36020 + i, at as V3, 1.72, 0.2, 50));
  nearShade(p, c);
  chips(p, c, 36300, -2.15, 0.5, 30, 0.55);
  chips(p, c, 36340, -2.45, 0.8, 22, 0.5, 0.45);
  chips(p, c, 36420, -2.62, 1.0, 12, 0.35, 0.7);
  items.sort((a, b) => dist(c, b.at) - dist(c, a.at));
  paintAnimals(p, c, t);
  items.forEach((q) => q.draw());
  insetFi(p, key, 3, 1);
}});

// ---------------------------------------------------------------- B03-SH03 contact: LF-SC-STING (f699, local f68) ------------------------------

/** Fix round 1 (user, 2026-11-22: "3D แค่ช็อต แมงป่องต่อย ตบยุง"): the scorpion stings Seba's RIGHT hand, a five-finger hand (kit
 *  `macroHand('flat')` skeleton, rendered by `Hands3D` since fix round 2, the pose of the B03-SH04 office hand: a deliberate rhyme, sand then desk) at close-up
 *  size. Seba squats at his mark (P35 profile base) and puts his RIGHT hand flat on the sand beside his right foot to sweep the chips aside;
 *  the scorpion, come in from the right, arches its tail and stings the back of the hand. Camera at f697-700 (scene sheet SCENES-R1.3): the start
 *  camera cranes up from 0.25 to 0.40 m, tilts down to pitch -55 and pushes the lens to f 1600 over f661-697, 0.5 m from the wrist; his foot and
 *  body are just outside the frame, the forearm enters from the top left. Everything sits above the caption band. */
export const LF_SC_STING_CAM: YCam = {x: -2.04, y: 0.4, z: 1.0, yaw: 26 * DEG, pitch: -55 * DEG, f: 1400, hy: 700, near: 0.05};
/** Seba's RIGHT shoulder in the squat (leaning forward-right over the knee); the elbow from a two-bone solve toward the wrist. */
export const STING_SHOULDER: V3 = [-2.08, 0.5, 0.45];
/** Seba's RIGHT hand flat on the sand (back up, fingers spread toward +x and out toward the street at +z), thumb toward his body (-z). */
export const stingHand = (): HandMacro => macroHand('flat', {side: 1, base: 36600, size: 1.15, unit: 0.01, plane: 0, at: [-2.02, 0.66], yaw: 120,
  tone: toneFromSkin(CREW3D.W5.head.skin), shadowDir: [0.35, -1, -0.25]});

/** Fix round 2: the contact shadow of a `Hands3D` hand on its plane, painted in the canvas under the 3D layer (the same drop the macro hand paints:
 *  one ground capsule per phalanx and the palm outline, along `shadowDir`, at `shadowAlpha` default 0.3). `Hands3D` itself casts no shadow. */
export const handShadow = (p: Painter, c: YCam, h: HandMacro, seed: number) => {
  if (h.plane === undefined) return;
  const sk = macroSkeleton(h, p.t), pl = h.plane, d0 = h.shadowDir ?? [0.14, -0.9, 0.11], dl = Math.hypot(d0[0], d0[1], d0[2]);
  const L: V3 = [d0[0] / dl, d0[1] / dl, d0[2] / dl], sp = p.layer(h.shadowAlpha ?? 0.3, seed * 16), col = h.shadowColor ?? '#2a1c14';
  const drop = (v: V3): V3 => { const k = Math.max(0, v[1] - pl) / Math.max(0.2, -L[1]); return [v[0] + L[0] * k, pl, v[2] + L[2] * k]; };
  let sid = 0;
  for (const f of Object.values(sk.fingers)) for (let k = 0; k < 3; k++, sid++) {
    const a = drop(f.joints[k]), b = drop(f.joints[k + 1]), ra = f.radii[k], rb = f.radii[k + 1], ang = Math.atan2(b[2] - a[2], b[0] - a[0]);
    const pts: V3[] = [];
    for (let i = 0; i <= 6; i++) { const t = ang - Math.PI / 2 + (Math.PI * i) / 6; pts.push([b[0] + rb * Math.cos(t), pl, b[2] + rb * Math.sin(t)]); }
    for (let i = 0; i <= 6; i++) { const t = ang + Math.PI / 2 + (Math.PI * i) / 6; pts.push([a[0] + ra * Math.cos(t), pl, a[2] + ra * Math.sin(t)]); }
    const poly = pts.map((v) => camPoint(c, v)).filter((v): v is Pt => !!v);
    if (poly.length === pts.length) hardFill(sp, seed + sid, col, poly);
  }
  const pal = sk.palm.map((v) => camPoint(c, drop([v[0] - sk.normal[0] * sk.S * 0.6, v[1] - sk.normal[1] * sk.S * 0.6, v[2] - sk.normal[2] * sk.S * 0.6])));
  if (pal.every(Boolean)) hardFill(sp, seed + 40, col, pal as Pt[]);
};
/** Fix round 2 (user, 2026-11-22, answers FX1-Q1): the sting hand and forearm as the kit three.js hand (`Hands3D`), same skeleton and elbow as the
 *  painted chain, so every measured point stays; the forearm is 3D too (wrist to the elbow, which is off frame at -200,-257), so no painted/3D
 *  join shows in the frame. The scorpion's tail end is drawn over the hand as SVG (svgPainter), as the canvas repaint did before. */
export const stingLayer = () => {
  const hand = stingHand(), sk = macroSkeleton(hand), elbow = elbowIK(STING_SHOULDER, hand.wrist, [0.25, 0.4, 1]);
  const mf = sk.fingers.middle, L = 0.13;
  const target: V3 = [mf.joints[2][0] + mf.dorsal[1][0] * mf.radii[2], mf.joints[2][1] + mf.dorsal[1][1] * mf.radii[2], mf.joints[2][2] + mf.dorsal[1][2] * mf.radii[2]];
  const fw = Math.hypot(sk.forward[0], sk.forward[2]), fx = sk.forward[0] / fw, fz = sk.forward[2] / fw;
  const scAt: [number, number] = [mf.joints[3][0] + fx * 0.44 * L, mf.joints[3][2] + fz * 0.44 * L];
  const heading = Math.atan2(-fz, -fx), tip = [Math.hypot(target[0] - scAt[0], target[2] - scAt[1]) / L, target[1] / L] as const;
  return {hand, sk, elbow, target, scAt, heading, tip, L};
};
const lfScSting = (): LookDef => ({shot: 'B03-SH03', t: 23.3, paper: DM.ground, caption: 'ต่อยหนักเลย', overlay: () => {
  const s = stingLayer();
  // lit tone = Seba's skin (#6e4429) exactly; the toon shadow step = that skin 18 % toward black, the painted rig's own far-limb shade (cast.ts),
  // because toneFromSkin's shade is within a few levels of this dark skin and the 3D hand read as a flat cut-out (fix round 2 render fix2 v1)
  const skin = CREW3D.W5.head.skin, hand = {...s.hand, tone: {...s.hand.tone!, shade: mixColor(skin, '#000000', 0.18)}};
  return createElement(Hand3DLayer, {cam: LF_SC_STING_CAM, t: 23.3, arms: [{hand, elbow: s.elbow}],
    over: (q: Painter) => { paintScorpion(q, LF_SC_STING_CAM, {at: s.scAt, heading: s.heading, len: s.L, walk: 0, strike: 1, strikeTip: s.tip, seed: 36250, shadow: false, tailOnly: true}); }});
}, paint: (p) => {
  const c = LF_SC_STING_CAM, t = 23.3, key = 'LF-SC-STING';
  const hand = stingHand(), sk = macroSkeleton(hand);
  const elbow = elbowIK(STING_SHOULDER, hand.wrist, [0.25, 0.4, 1]);
  // the sting point: the back of the middle finger over its last joint; the scorpion stands just past the fingertips (its claws at them),
  // facing back along the fingers, side-on to the lens, and its tail arches over its head down onto that point
  const mf = sk.fingers.middle, L = 0.13;
  const target: V3 = [mf.joints[2][0] + mf.dorsal[1][0] * mf.radii[2], mf.joints[2][1] + mf.dorsal[1][1] * mf.radii[2], mf.joints[2][2] + mf.dorsal[1][2] * mf.radii[2]];
  const fw = Math.hypot(sk.forward[0], sk.forward[2]), fx = sk.forward[0] / fw, fz = sk.forward[2] / fw;
  const scAt: [number, number] = [mf.joints[3][0] + fx * 0.44 * L, mf.joints[3][2] + fz * 0.44 * L];
  const heading = Math.atan2(-fz, -fx), tip = [Math.hypot(target[0] - scAt[0], target[2] - scAt[1]) / L, target[1] / L] as const;
  paintDM1Back(p, c, {t, inStreet: street(t)});
  // the sand under the lens (the lower half of this frame, below the caption band): two darker steps toward the lens (UT12a), the chips of his
  // chiselling scattered down to the lens, a few pebbles; the subject stays in the upper half, above the band
  const f = (sd: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, sd, col, q); };
  f(36392, mixColor(DM.ground, '#7d6c58', 0.12), [[-2.6, 0.002, 0.8], [-1.4, 0.002, 0.88], [-1.4, 0.002, 1.3], [-2.6, 0.002, 1.3]]);
  f(36393, mixColor(DM.ground, '#6f604f', 0.22), [[-2.6, 0.003, 0.9], [-1.4, 0.003, 0.97], [-1.4, 0.003, 1.3], [-2.6, 0.003, 1.3]]);
  chips(p, c, 36300, -1.9, 0.6, 24, 0.36);
  chips(p, c, 36340, -1.75, 0.66, 10, 0.3, 0.45);
  chips(p, c, 36360, -1.95, 0.84, 18, 0.5, 0.5);
  chips(p, c, 36380, -1.98, 0.93, 12, 0.36, 0.75);
  // (his chisel and mallet are in his LEFT hand above the frame; he drops them at the sting, f700, where the end frame finds them: DROP)
  const b = paintScorpion(p, c, {at: scAt, heading, len: L, walk: 0, strike: 1, strikeTip: tip, seed: 36200, shadow: mixColor(DM.ground, DM.shadow, 0.35)});
  if (b) MEASURE[`${key}-scorpion`] = {x0: rnd(b[0]), y0: rnd(b[1]), x1: rnd(b[2]), y1: rnd(b[3]), w: rnd(b[2] - b[0]), lenM: L, tipFwd: Math.round(tip[0] * 100) / 100, tipH: Math.round(tip[1] * 100) / 100, atX: Math.round(scAt[0] * 100) / 100, atZ: Math.round(scAt[1] * 100) / 100, headingDeg: rnd(heading * 180 / Math.PI)};
  // the arm as one solved chain shoulder -> elbow -> wrist: the upper arm tube from the shoulder (above the frame); fix round 2: the forearm and
  // hand are the `Hands3D` overlay (stingLayer), with their contact shadow painted here; the tail end over the hand is in that overlay too
  const skin = CREW3D.W5.head.skin;
  paintTube(p, c, 36590, STING_SHOULDER, elbow, 0.05, 0.042, skin);
  handShadow(p, c, hand, 36860);
  const hp = [...Object.values(sk.fingers).flatMap((f) => f.joints), hand.wrist].map((v) => camPoint(c, v)).filter((v): v is Pt => !!v);
  const xs = hp.map((q) => q[0]), ys = hp.map((q) => q[1]);
  const ix = sk.fingers.index, w = camPoint(c, hand.wrist), e = camPoint(c, elbow), tg = camPoint(c, target), u = camUnit(c, ix.joints[2]);
  const hf = handFacing(c, hand);
  const len = (a: V3, b2: V3) => Math.hypot(a[0] - b2[0], a[1] - b2[1], a[2] - b2[2]);
  MEASURE[key + '-hand'] = {x0: rnd(Math.min(...xs)), y0: rnd(Math.min(...ys)), x1: rnd(Math.max(...xs)), y1: rnd(Math.max(...ys)), indexWidthPx: rnd(2 * ix.radii[2] * u),
    wrist: w ? w.map(rnd).join(',') : 'off', elbow: e ? e.map(rnd).join(',') : 'off', sting: tg ? tg.map(rnd).join(',') : 'off', shows: hf.shows, thumbOnScreen: hf.thumbOnScreen,
    upperArmM: Math.round(len(STING_SHOULDER, elbow) * 100) / 100, forearmM: Math.round(len(elbow, hand.wrist) * 100) / 100, reach: Math.round((len(STING_SHOULDER, hand.wrist) / 0.55) * 100) / 100,
    foot: (camPoint(c, [-2.08, 0.02, 0.42]) ?? [NaN, NaN]).map(rnd).join(','), wristW: hand.wrist.map((v) => Math.round(v * 100) / 100).join(','), elbowW: elbow.map((v) => Math.round(v * 100) / 100).join(','), stingW: target.map((v) => Math.round(v * 1000) / 1000).join(',')};
  // the Fi inset writes the scorpion reason f700-711 (chip f703): at f699 it is not there yet, so one row fewer than the end frame (5)
  insetFi(p, key, 4, 1);
}});

// ---------------------------------------------------------------- B03-SH03 end: LF-SC-END (f716, local f85) ----------------------------------

/** B03-SH03 end camera. Scene sheet (D6): pos (-3.8, 1.15, 3.0), yaw 28, f 1000, hy 700. Film deviation G3A-2 (measured on the frame): there the
 *  seated Seba's chin sits at y 865 (the sheet estimated 818), in the caption band; the camera moves 0.7 m back along its own view line to
 *  (-4.13, 1.15, 3.62), eye 1.15 and hy 700 kept (Q7), yaw kept. Held as the backdrop of B03-SH04 (D7). */
export const LF_SC_END_CAM: YCam = {x: -3.8 - 0.7 * Math.sin(28 * DEG), y: 1.15, z: 3.0 + 0.7 * Math.cos(28 * DEG), yaw: 28 * DEG, f: 1000, hy: 700};
export const SEBA_SIT: V3 = [-2.2, 0, 0.22];
export const W6_KNEEL: V3 = [-2.62, 0, 0.36];
/** Where Seba dropped his chisel and mallet (in front of him, clear of W6). */
export const DROP: V3 = [-1.85, 0, 0.6];

/** Seba seated on the ground at his mark (P33 base + `new: clutch-hand`, `ouch`; fix round 1: was `hold-ankle`), his stung RIGHT hand held to his
 *  chest and gripped at the wrist by his LEFT, and W6 kneeling just
 *  behind him (P34, `worried`), W6's near RIGHT hand on Seba's shoulder from behind, looking down at the ankle: help, not an embrace (care set:
 *  Seba helped, never laughed at). W6 is 0.27 m nearer the lens, so he is painted after Seba. */
export const sebaAndW6 = (p: Painter, c: YCam, key: string, t: number): Placement[] => {
  const sebaBase: FigureAtOpts = {at: SEBA_SIT, view: 'right', pose: 'P33', face: 'ouch', t, seed: 36410};
  return [
    {at: SEBA_SIT, draw: () => {
      const d = dryAnchors(c, CREW3D.W5, sebaBase);
      if (!d) return;
      const hh = d.chin - d.headTop;
      // fix round 1 (2026-11-22): the sting is on the RIGHT hand now (LF-SC-STING), so he holds that hand to his chest, fingers up, and his LEFT
      // hand grips it at the wrist (`new: clutch-hand` on the P33 base; was `hold-ankle`). Head units from the shoulders (estimates, measured below).
      // two-bone elbows in the picture with the rig's bone (0.26 m at his distance), bending down (the elbows low, in front of the belly)
      const bn = 0.26 * camUnit(c, SEBA_SIT);
      const elbow2 = (sh: Pt, to: Pt): Pt => {
        const dx = to[0] - sh[0], dy = to[1] - sh[1], dd = Math.min(Math.hypot(dx, dy), 1.98 * bn), a = dd / 2, h = Math.sqrt(Math.max(0, bn * bn - a * a));
        const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
        const n1: Pt = [-uy, ux], n2: Pt = [uy, -ux], nn = n1[1] > n2[1] ? n1 : n2; // the side that puts the elbow lower
        return [sh[0] + ux * a + nn[0] * h, sh[1] + uy * a + nn[1] * h];
      };
      const rTo: Pt = [d.rShoulder[0] + 0.48 * hh, d.rShoulder[1] + 0.02 * hh];
      const lTo: Pt = [rTo[0] - 0.08 * hh, rTo[1] + 0.3 * hh];
      const ankle = rTo;
      const rArm = {to: rTo, via: elbow2(d.rShoulder, rTo), exact: true};
      const lArm = {to: lTo, via: elbow2(d.lShoulder, lTo), exact: true};
      // R2.4.1: the seated kilt hem is a pale wedge between the feet that read as a blade at 270 px; Seba sits in the awning's shade, so his linen is one step shaded
      const shaded: typeof CREW3D.W5 = {...CREW3D.W5, outfit: {...CREW3D.W5.outfit, skirt: '#9c8a68'}};
      const a = paintFigureAt(p, c, shaded, {...sebaBase, fig: {rArm, lArm, bend: 0.12}});
      if (a) {
        paintHeadBand(p, a, 0, 'right', SEBA_BAND, 36415);
        figRec(`${key}-W5`, a);
        const u = camUnit(c, SEBA_SIT), bone = 0.26 * u;
        MEASURE[`${key}-W5-arms`] = {rReach: Math.round((Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (2 * bone)) * 100) / 100, lReach: Math.round((Math.hypot(a.lHand[0] - a.lShoulder[0], a.lHand[1] - a.lShoulder[1]) / (2 * bone)) * 100) / 100, rHandToTarget: rnd(Math.hypot(a.rHand[0] - ankle[0], a.rHand[1] - ankle[1])), rUpperBone: Math.round((Math.hypot(rArm.via[0] - a.rShoulder[0], rArm.via[1] - a.rShoulder[1]) / bone) * 100) / 100, rForeBone: Math.round((Math.hypot(a.rHand[0] - rArm.via[0], a.rHand[1] - rArm.via[1]) / bone) * 100) / 100, lUpperBone: Math.round((Math.hypot(lArm.via[0] - a.lShoulder[0], lArm.via[1] - a.lShoulder[1]) / bone) * 100) / 100, lForeBone: Math.round((Math.hypot(a.lHand[0] - lArm.via[0], a.lHand[1] - lArm.via[1]) / bone) * 100) / 100};
        SEBA_SHOULDER.pt = a.rShoulder;
        SEBA_SHOULDER.hh = hh;
      }
    }},
    {at: W6_KNEEL, draw: () => {
      const base: FigureAtOpts = {at: W6_KNEEL, view: 'right', pose: 'P34', face: 'worried', t, seed: 36430};
      const d = dryAnchors(c, CREW3D.W6, base);
      const sh = SEBA_SHOULDER.pt, sh0 = SEBA_SHOULDER.hh ?? 0;
      if (!d || !sh) return;
      const to: Pt = [sh[0] - 0.12 * sh0, sh[1] - 0.06 * sh0];
      const rArm = {to, via: [(d.rShoulder[0] + to[0]) / 2 - 0.02 * sh0, (d.rShoulder[1] + to[1]) / 2 + 0.28 * sh0] as Pt, exact: true};
      const w6Shaded: typeof CREW3D.W6 = {...CREW3D.W6, outfit: {...CREW3D.W6.outfit, skirt: '#cdbf9f'}}; // R2.4.1: the same awning shade as Seba's linen
      const a = paintFigureAt(p, c, w6Shaded, {...base, fig: {rArm, nod: [0.06, 0.1]}});
      figRec(`${key}-W6`, a);
      if (a) {
        const u = camUnit(c, W6_KNEEL);
        MEASURE[`${key}-W6-arm`] = {rReach: Math.round((Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (2 * 0.26 * u)) * 100) / 100, handToTarget: rnd(Math.hypot(a.rHand[0] - to[0], a.rHand[1] - to[1]))};
      }
    }},
  ];
};
export const SEBA_SHOULDER: {pt?: Pt; hh?: number} = {};

/** Darker near-ground dressing for the B03-SH03 end camera (Q7 / UT12a, the LF-DM1-B idea moved to where this camera sees the near ground): two
 *  water jars at the lower left, a tool basket with a mallet handle at the lower right, a few larger flakes. */
export const nearDressingEnd = (p: Painter, c: YCam) => {
  const dk = (col: string) => mixColor(col, '#4a3a2a', 0.4);
  const f = (s: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, s, col, q); };
  cyl(p, c, 36800, [-3.62, 0, 1.78], 0.12, 0.36, dk('#b8724a'), {rTop: 0.06, bulge: 1.25});
  cyl(p, c, 36802, [-3.38, 0, 1.92], 0.1, 0.28, dk('#a8643e'), {rTop: 0.05, bulge: 1.2});
  cyl(p, c, 36804, [-2.62, 0, 2.02], 0.16, 0.22, dk('#c49a5a'), {rTop: 0.19});
  f(36806, dk('#b0703a'), [[-2.68, 0.22, 1.98], [-2.65, 0.22, 1.98], [-2.5, 0.5, 2.0], [-2.53, 0.5, 2.0]]);
  for (let i = 0; i < 6; i++) {
    const x = -3.4 + i * 0.2 + (i % 2) * 0.07, z = 1.55 + (i % 3) * 0.12, r = 0.03 + (i % 2) * 0.015;
    f(36810 + i, dk('#d8cdb3'), Array.from({length: 5}, (_, k): V3 => [x + r * Math.cos(k * 1.257 + i), 0.004, z + r * 0.7 * Math.sin(k * 1.257 + i)]));
  }
};
const lfScEnd = (): LookDef => ({shot: 'B03-SH03', t: 23.9, paper: DM.ground, caption: 'ต่อยหนักเลย', chip: {text: 'แมงป่องต่อย', box: [720, 395, 1040, 455]}, paint: (p) => {
  const c = LF_SC_END_CAM, t = 23.9, key = 'LF-SC-END';
  SEBA_SHOULDER.pt = undefined;
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 36401),
    standAt(p, c, key, 'W3', [-3.6, 0, 0.3], t, 36405),
    {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
    {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
    {at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }},
    // the scorpion leaving to the right (f705-721), small at this distance
    {at: [-1.15, 0, 0.62], draw: () => {
      const b = paintScorpion(p, c, {at: [-1.15, 0.62], heading: -0.15, len: 0.085, walk: 0.6, seed: 36460, shadow: mixColor(DM.ground, DM.shadow, 0.35)});
      if (b) MEASURE[`${key}-scorpion`] = {x0: rnd(b[0]), y0: rnd(b[1]), w: rnd(b[2] - b[0])};
    }},
  ];
  // Seba, then W6 (nearer, his hand on Seba's shoulder)
  const pair = sebaAndW6(p, c, key, t);
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], SEBA_SIT, W6_KNEEL], {ground: () => chips(p, c, 36470, -2.0, 0.5, 18, 0.6)});
  pair.forEach((q) => q.draw());
  nearDressingEnd(p, c);
  insetFi(p, key, 5, 1);
}});

// ---------------------------------------------------------------- B03-SH04: LF-RING (f754 bite), LF-RING-DOT (f765) ------------------------------

export const OFFICE = {desk: '#d9d6cf', deskShade: '#bdb9b0', deskEdge: '#8f8a80', key: '#3a3d44', keyTop: '#4a4e57', keyLine: '#2a2c31', shirt: '#cfdcec', shirtShade: '#a9bdd6', paper: '#f4f2ec', mug: '#3f8f8a'} as const;
/** Ring camera (desk space in cm, desk top y 0): 0.39 m from the bite point, looking down 55 deg at desk point (0, 0, 2); principal point at the
 *  ring centre (540, 490). The scene sheet's in-ring push s 1.00 -> 1.05 is f 1100 -> 1155 (f754 about 1.03). */
export const RING_AIM: V3 = [0, 0, 2];
const RING_PITCH = 55, RING_YAW = 8, RING_H = 32;
export const ringCam = (s = 1.03): YCam => {
  const back = RING_H / Math.tan(RING_PITCH * DEG);
  return {x: RING_AIM[0] - back * Math.sin(RING_YAW * DEG), y: RING_H, z: RING_AIM[2] + back * Math.cos(RING_YAW * DEG), yaw: RING_YAW * DEG, pitch: -RING_PITCH * DEG, f: 1100 * s, hy: 490, near: 2};
};
export const RING = {cx: 540, cy: 490, r: 320} as const;
/** The office worker's RIGHT forearm resting on the desk, the hand flat (back up), the sleeve rolled to mid-forearm (macroHand `flat` skeleton, rendered by `Hands3D`: `ringLayer`). */
export const ringHand = (): HandMacro => macroHand('flat', {side: 1, base: 37000, size: 1.12, tone: {...MACRO_TONES.generic, sleeve: OFFICE.shirt, sleeveShade: OFFICE.shirtShade}, plane: 0, at: [-2.15, 5.6], yaw: 55, elbow: [-22.15, 3.2, 21.6], sleeve: {to: [-30, 3.6, 27], color: OFFICE.shirt, shade: OFFICE.shirtShade, cuff: 0.62}, shadowDir: [0.3, -0.9, 0.2]});
/** Forearm skin point (cm) where the mosquito lands: 20 % of the way from the wrist to the elbow (the cuff starts at 62 %), on top of the forearm
 *  (axis height plus about 2.3 cm of forearm radius; an estimate, checked on the frame). */
export const biteAt = (h: HandMacro): V3 => {
  const e = h.elbow ?? h.wrist, k = 0.2;
  return [h.wrist[0] + (e[0] - h.wrist[0]) * k, h.wrist[1] + (e[1] - h.wrist[1]) * k + 2.3, h.wrist[2] + (e[2] - h.wrist[2]) * k];
};

export const officeRing = (q: Painter, mode: 'bite' | 'dot') => {
  const c = ringCam(mode === 'bite' ? 1.03 : 1.04);
  const f = (s: number, col: string, pts: V3[]) => { const k = camPolyClip(c, pts); if (k.length >= 3) hardFill(q, s, col, k); };
  // desk top and its front edge; a sheet of paper and the keyboard at the top of the ring, a mug rim at the right
  // the floor and the worker's lap below the desk's front edge (dark office blue-grey), the desk top, its shaded front strip and edge face
  f(37499, '#5b6270', [[-80, -40, 9], [80, -40, 9], [80, -40, 60], [-80, -40, 60]]);
  f(37500, OFFICE.desk, [[-80, 0, -60], [80, 0, -60], [80, 0, 9], [-80, 0, 9]]);
  f(37501, OFFICE.deskShade, [[-80, 0, 5], [80, 0, 5], [80, 0, 9], [-80, 0, 9]]);
  f(37502, OFFICE.deskEdge, [[-80, 0, 9], [80, 0, 9], [80, -3, 9], [-80, -3, 9]]);
  f(37503, mixColor(OFFICE.paper, OFFICE.desk, 0.15), [[12, 0.05, -2], [30, 0.05, -6], [33, 0.05, 8], [15, 0.05, 9]]);
  // keyboard at the upper left, beside the hand: a dark slab with rows of keys (no letters)
  f(37510, OFFICE.keyLine, [[-40, 0, -6], [4, 0, -12], [4, 2, -12], [-40, 2, -6]]);
  f(37511, OFFICE.key, [[-42, 2, -22], [2, 2, -28], [4, 2, -12], [-40, 2, -6]]);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 11; k++) {
    const x0 = -39 + k * 3.8 + (r % 2) * 0.9, z0 = -20 + r * 4.4 - k * 0.52;
    f(37520 + r * 20 + k, OFFICE.keyTop, [[x0, 2.6, z0], [x0 + 3.1, 2.6, z0 - 0.42], [x0 + 3.1, 2.6, z0 + 3.4], [x0, 2.6, z0 + 3.82]]);
  }
  // mug at the far right, half out of the ring
  const mug = camPoint(c, [26, 9, -14]), mu = camUnit(c, [26, 9, -14]);
  if (mug) { hardFill(q, 37600, OFFICE.mug, ell(mug[0], mug[1] + 2.5 * mu, 4.2 * mu, 6.5 * mu, 20)); hardFill(q, 37601, mixColor(OFFICE.mug, '#ffffff', 0.25), ell(mug[0], mug[1], 4.2 * mu, 1.6 * mu, 20)); }
  // the forearm and hand: fix round 2 (user, 2026-11-22), the kit three.js hand (`Hands3D`) in the overlay (ringLayer), same skeleton, elbow and
  // sleeve; only its contact shadow on the desk is painted here. The mosquito and the bite dot sit on the skin, so they are drawn over the 3D hand
  // in that overlay (onSkin); the flying mosquito at the ring's top right stays in the canvas.
  const hand = ringHand(), BITE = biteAt(hand);
  handShadow(q, c, {...hand, plane: 0, shadowAlpha: 0.3}, 37730);
  const bite = camPoint(c, BITE), bu = camUnit(c, BITE);
  if (mode === 'bite') {
    if (bite) MEASURE['LF-RING-mosquito'] = {x: rnd(bite[0]), y: rnd(bite[1]), pxPerCm: Math.round(bu * 10) / 10};
  } else if (bite) {
    drawMosquitoDot(q, 37725, [RING.cx + 230, RING.cy - 210], 5, [-1, 0.4], 3);
    MEASURE['LF-RING-DOT-dot'] = {x: rnd(bite[0]), y: rnd(bite[1]), dPx: rnd(0.48 * bu), haloPx: rnd(1.1 * bu)};
  }
  const hf = handFacing(c, hand);
  MEASURE[`LF-RING-hand-${mode}`] = {shows: hf.shows, thumbOnScreen: hf.thumbOnScreen};
};
/** What lies on the ring hand's skin, drawn over the 3D hand (SVG): R2.4.1 the flat-drawn resting mosquito (6 legs, 2 wings, proboscis into the
 *  skin) at f754; f764 on, a tiny pink dot with a faint pale halo where the bite was, the mosquito gone. */
export const onSkin = (mode: 'bite' | 'dot') => (q: Painter) => {
  const c = ringCam(mode === 'bite' ? 1.03 : 1.04), BITE = biteAt(ringHand()), bite = camPoint(c, BITE), bu = camUnit(c, BITE);
  if (!bite) return;
  if (mode === 'bite') drawRestingMosquito(q, 37700, bite, bu);
  else {
    hardFill(q, 37720, '#f3c9b4', ell(bite[0], bite[1], 0.55 * bu, 0.4 * bu, 14));
    hardFill(q, 37721, '#e0707a', ell(bite[0], bite[1], 0.24 * bu, 0.19 * bu, 12));
  }
};
/** Fix round 2: the ring hand as `Hands3D` (desk space in cm, so the ink hull is 0.16 cm), its sleeve from the cuff (0.62) past the elbow to the
 *  macro sleeve's end, clipped to the ring circle. */
const ringLayer = (mode: 'bite' | 'dot') => {
  const h = ringHand();
  return createElement(Hand3DLayer, {cam: ringCam(mode === 'bite' ? 1.03 : 1.04), t: mode === 'bite' ? 25.1 : 25.5, ink: 0.16, clip: RING,
    arms: [{hand: h, elbow: h.elbow!, shoulder: h.sleeve!.to, sleeve: OFFICE.shirt, cuff: h.sleeve!.cuff}], over: onSkin(mode)});
};


/** R2.4.1 resting mosquito seen from above-oblique at the bite: proboscis into the skin at `at`, body axis up-right, 3 legs a side (6), two pale wings
 *  swept back over the abdomen, banded abdomen. `u` = px per cm; body about 0.9 cm head to tail. */
export const drawRestingMosquito = (q: Painter, seed: number, at: Pt, u0: number) => {
  const u = u0 * 1.35;
  const ax: Pt = [0.6, -0.8], nx: Pt = [0.8, 0.6];
  const P = (s: number, w = 0): Pt => [at[0] + (ax[0] * s + nx[0] * w) * u, at[1] + (ax[1] * s + nx[1] * w) * u];
  const body = '#2a2624', band = '#d9d4c8', wing = '#c9d4e0', legC = '#2e2a28';
  const rot = (s: number, w: number, a: number, b: number, n = 16): Pt[] => Array.from({length: n}, (_, i): Pt => P(s + a * Math.cos(i / n * 6.283), w + b * Math.sin(i / n * 6.283)));
  // legs first (behind the body): hips on the thorax, knee out and up, foot on the skin
  const thor = 0.5;
  [[0.32, 1], [0.5, 1], [0.68, 1], [0.32, -1], [0.5, -1], [0.68, -1]].forEach(([s, g], i) => {
    const hip = P(thor + (s - 0.5) * 0.28, g * 0.05), knee = P(thor + (s - 0.5) * 0.9, g * 0.36), foot = P(thor + (s - 0.5) * 1.5 + 0.02, g * 0.58);
    inkLine(q, seed + 10 + i, [hip, knee, foot], {color: legC, weight: 0.8, still: true, curve: 0.1});
  });
  inkLine(q, seed + 1, [P(0, 0), P(0.3, 0)], {color: body, weight: 0.45, still: true});
  hardFill(q, seed + 2, body, rot(0.4, 0, 0.1, 0.075));
  hardFill(q, seed + 3, body, rot(thor, 0, 0.2, 0.15));
  hardFill(q, seed + 4, body, rot(thor + 0.62, 0, 0.42, 0.115));
  [0.3, 0.5, 0.7].forEach((k, i) => hardFill(q, seed + 5 + i, band, [P(thor + 0.62 - 0.42 + k * 0.84 - 0.04, -0.1), P(thor + 0.62 - 0.42 + k * 0.84 + 0.04, -0.1), P(thor + 0.62 - 0.42 + k * 0.84 + 0.04, 0.1), P(thor + 0.62 - 0.42 + k * 0.84 - 0.04, 0.1)]));
  // wings: two narrow translucent blades from the thorax back over the abdomen, spread a little
  [1, -1].forEach((g, i) => {
    const pts = [P(thor + 0.08, g * 0.08), P(thor + 0.3, g * 0.3), P(thor + 0.95, g * 0.28), P(thor + 1.0, g * 0.14), P(thor + 0.5, g * 0.06)];
    hardFill(q, seed + 20 + i, wing, pts);
    inkLine(q, seed + 22 + i, [pts[0], pts[2]], {color: '#8a96a6', weight: 0.3, still: true});
    inkLine(q, seed + 24 + i, [...pts, pts[0]], {color: '#8a96a6', weight: 0.3, still: true, closed: true});
  });
};

/** B03-SH04: the village from the B03-SH03 end camera held (D7), Seba and W6 leaving left mostly behind the ring, the ring at full size. */
const lfRing = (mode: 'bite' | 'dot') => (): LookDef => ({shot: 'B03-SH04', t: mode === 'bite' ? 25.1 : 25.5, paper: DM.ground, caption: 'ออฟฟิศเราแค่ยุงกัด', overlay: () => ringLayer(mode), paint: (p) => {
  const c = LF_SC_END_CAM, t = mode === 'bite' ? 25.1 : 25.5, key = mode === 'bite' ? 'LF-RING' : 'LF-RING-DOT';
  const SEBA_W: V3 = [-3.0, 0, 0.62], W6_W: V3 = [-3.15, 0, 0.38];
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 36401),
    standAt(p, c, key, 'W3', [-3.6, 0, 0.3], t, 36405),
    {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
    {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
    {at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }},
    // the helped walk-off (behind the ring): W6 farther, walking left; Seba nearer, limping left with the hurt RIGHT foot lifted
    standAt(p, c, key, 'W6', W6_W, t, 36500, {view: 'left', fig: {walk: 0.35, stride: 0.5}}),
    standAt(p, c, key, 'W5', SEBA_W, t, 36510, {view: 'left', face: 'ouch', fig: {walk: 0.62, stride: 0.35}}),
  ];
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], SEBA_W, W6_W], {ground: () => chips(p, c, 36470, -2.0, 0.5, 18, 0.6)});
  nearDressingEnd(p, c);
  // no Fi inset under the ring (Film choice G3A-5: the 640 px ring would cover its left 126 px; the inset fades out f721-724 and back in f776)
  // the ring: gold rim 10 px, the office inside (push s 1.03 at f754, 1.04 at f765: the ring camera's f scaled)
  hardFill(p, 37900, '#c9a14a', ell(RING.cx, RING.cy, RING.r + 10, RING.r + 10, 72));
  hardFill(p, 37901, OFFICE.desk, ell(RING.cx, RING.cy, RING.r, RING.r, 72));
  const q = clipPainter(p, RING.cx, RING.cy, RING.r);
  officeRing(q, mode);
  inkLine(p, 37902, ell(RING.cx, RING.cy, RING.r + 10, RING.r + 10, 72), {color: mixColor('#c9a14a', INK, 0.5), weight: 0.6, closed: true, still: true});
  MEASURE[`${key}-ring`] = {cx: RING.cx, cy: RING.cy, d: RING.r * 2, rim: 10};
}});

// ---------------------------------------------------------------- B04-SH01: LF-BOSS (f806, local f30) ----------------------------------------

/** B04-SH01 camera at f806 (scene sheet: pos (-6.8 -> -7.1, 1.15, 3.6), yaw 28 -> 22 over f776-840; f806 = 30/64 of the way). */
const K806 = 30 / 64;
export const LF_BOSS_CAM: YCam = {x: -6.8 - 0.3 * K806, y: 1.15, z: 3.6, yaw: (28 - 6 * K806) * DEG, f: 1000, hy: 700};
/** Superior's mark. Scene sheet D8: (-4.4, 0, 0.7). Film deviation G3A-3 (measured): there his head lands 80 px from W3's (x 827 vs 907) and the
 *  beckoning hand covers W3's face; (-4.7, 0, 0.75) puts him midway between W1 (x 632) and W3 at 510 px. */
export const SUP_AT: V3 = [-4.7, 0, 0.75];
const lfBoss = (): LookDef => ({shot: 'B04-SH01', t: 26.9, paper: DM.ground, caption: 'เพราะไปทำงาน', chip: {text: 'ทำงานให้เจ้านาย', box: [680, 395, 1040, 455]}, paint: (p) => {
  const c = LF_BOSS_CAM, t = 26.9, key = 'LF-BOSS';
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 36601),
    standAt(p, c, key, 'W6', [-1.5, 0, 0.3], t, 36605),
    {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
    {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
    {at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }},
    // W3 picks up his tools to go (f800-812, mid-lift at f806): the basket lifted at his hip by its rim in the near RIGHT hand, the mallet hanging
    // in the far LEFT hand (painted before the body). Still facing right (he turns at f812). Film choice G3A-4: the sheet's "shoulders" ends at
    // f812; at f806 the basket on the shoulder sat behind his head and against the superior's back, so the frame shows the lift.
    {at: [-3.6, 0, 0.3], draw: () => {
      const at: V3 = [-3.6, 0, 0.3];
      const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face: 'neutral', t, seed: 36620};
      const d = dryAnchors(c, CREW3D.W3, base);
      if (!d) return;
      const u = camUnit(c, at);
      const lHand: Pt = [d.lShoulder[0] - 0.04 * u, d.lShoulder[1] + 0.5 * u];
      hardFill(p, 36630, DM.woodDark, [[lHand[0] - 0.012 * u, lHand[1] - 0.03 * u], [lHand[0] + 0.012 * u, lHand[1] - 0.03 * u], [lHand[0] + 0.012 * u, lHand[1] + 0.2 * u], [lHand[0] - 0.012 * u, lHand[1] + 0.2 * u]]);
      hardFill(p, 36631, DM.wood, [[lHand[0] - 0.06 * u, lHand[1] + 0.2 * u], [lHand[0] + 0.06 * u, lHand[1] + 0.2 * u], [lHand[0] + 0.06 * u, lHand[1] + 0.3 * u], [lHand[0] - 0.06 * u, lHand[1] + 0.3 * u]]);
      const rim: Pt = [d.rShoulder[0] + 0.13 * u, d.rShoulder[1] + 0.44 * u];
      const rArm = {to: rim, via: [d.rShoulder[0] + 0.07 * u, d.rShoulder[1] + 0.25 * u] as Pt, exact: true};
      const a = paintFigureAt(p, c, CREW3D.W3, {...base, fig: {rArm, lArm: {to: lHand, via: [d.lShoulder[0] - 0.02 * u, d.lShoulder[1] + 0.26 * u], exact: true}}});
      figRec(`${key}-W3`, a);
      if (!a) return;
      // the basket hangs from the fist by its rim (rim at the fist, body below), painted after the body (near side), the fist repainted on the rim
      const bk: Pt = [a.rHand[0] + 0.04 * u, a.rHand[1] + 0.13 * u], bw = 0.17 * u, bh = 0.12 * u;
      const pts: Pt[] = [[bk[0] - bw, bk[1] - bh], [bk[0] + bw, bk[1] - bh], [bk[0] + bw * 0.82, bk[1] + bh], [bk[0] - bw * 0.82, bk[1] + bh]];
      hardFill(p, 36640, '#c49a5a', pts);
      hardFill(p, 36641, mixColor('#c49a5a', '#ffffff', 0.18), ell(bk[0], bk[1] - bh, bw, 0.035 * u, 16));
      for (let k = 0; k < 3; k++) inkLine(p, 36642 + k, [[bk[0] - bw * 0.93, bk[1] - bh * 0.35 + k * bh * 0.55], [bk[0] + bw * 0.93, bk[1] - bh * 0.35 + k * bh * 0.55]], {color: '#8a6a3a', weight: 0.45, still: true});
      inkLine(p, 36646, pts, {color: '#6a4a24', weight: 0.5, closed: true, still: true});
      const h = a.rHand;
      hardFill(p, 36632, CREW3D.W3.head.skin, ell(h[0], h[1], 0.04 * u, 0.036 * u, 12));
      inkLine(p, 36633, ell(h[0], h[1], 0.04 * u, 0.036 * u, 12), {color: INK, weight: 0.45, closed: true, still: true});
      MEASURE[`${key}-W3-arm`] = {rReach: Math.round((Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (2 * 0.26 * u)) * 100) / 100, lReach: Math.round((Math.hypot(a.lHand[0] - a.lShoulder[0], a.lHand[1] - a.lShoulder[1]) / (2 * 0.26 * u)) * 100) / 100, basketTop: rnd(bk[1] - bh), chin: rnd(a.chin), fistToRim: rnd(Math.hypot(h[0] - rim[0], h[1] - rim[1]))};
    }},
    // the superior at his mark (D8, moved G3A-3), profile right: the staff UPRIGHT in his far LEFT hand, its butt on the ground 0.26 m ahead of him;
    // the near RIGHT hand beckons forward at chest height (mitten at this size, palm up; the two-finger curl is f800-808)
    {at: SUP_AT, draw: () => {
      const base: FigureAtOpts = {at: SUP_AT, view: 'right', pose: 'P01', face: 'neutral', t, seed: 36700};
      const d = dryAnchors(c, SUPERIOR3D, base);
      if (!d) return;
      const u = camUnit(c, SUP_AT), g = camPoint(c, SUP_AT);
      const butt = camPoint(c, [SUP_AT[0] + 0.26, 0, SUP_AT[2] - 0.1]);
      const sh = d.lShoulder, hand: Pt = [butt ? butt[0] : sh[0] + 0.14 * u, sh[1] + 0.42 * u];
      const lArm = {to: hand, via: [sh[0] + 0.02 * u, sh[1] + 0.25 * u] as Pt, exact: true};
      if (butt) paintStaff(p, hand, butt[1], u, 36710, 0.62);
      const rsh = d.rShoulder;
      const rTo: Pt = [rsh[0] + 0.33 * u, rsh[1] + 0.12 * u];
      const rArm = {to: rTo, via: [rsh[0] + 0.1 * u, rsh[1] + 0.25 * u] as Pt, exact: true, open: 1 as const};
      const a = paintFigureAt(p, c, SUPERIOR3D, {...base, fig: {lArm, rArm}});
      if (a) paintCollar(p, a, u, 'right', 36720);
      figRec(`${key}-SUPERIOR`, a);
      if (a && butt && g) MEASURE[`${key}-staff`] = {top: rnd(hand[1] - 0.62 * u), butt: rnd(butt[1]), x: rnd(hand[0]), ground: rnd(g[1]), lReach: Math.round((Math.hypot(a.lHand[0] - a.lShoulder[0], a.lHand[1] - a.lShoulder[1]) / (2 * 0.26 * u)) * 100) / 100, rReach: Math.round((Math.hypot(a.rHand[0] - a.rShoulder[0], a.rHand[1] - a.rShoulder[1]) / (2 * 0.26 * u)) * 100) / 100, beckonX: rnd(a.rHand[0]), beckonY: rnd(a.rHand[1])};
    }},
  ];
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], [-1.5, 0, 0.3], SUP_AT]);
  insetFi(p, key, 6, 0.12);
}});

export const LOOK_DEFS4: Record<string, () => LookDef> = {
  'LF-SC': lfSc, 'LF-SC-STING': lfScSting, 'LF-SC-END': lfScEnd, 'LF-RING': lfRing('bite'), 'LF-RING-DOT': lfRing('dot'), 'LF-BOSS': lfBoss,
};
