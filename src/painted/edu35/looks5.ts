import type {CastDef, FigAnchors, FigPose} from '../kit/cast';
import {ell, hardFill, inkLine} from '../kit/draw';
import {EXPRESSIONS} from '../kit/expressions';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {hash} from '../kit/hash';
import {paintHeadSide} from '../kit/head';
import {lerp, mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {wp as camPolyClip} from '../kit/world';
import {gap} from './action35';
import {cyl, DM, flakeStand, longShadow} from './dm1';
import {flakeOutline, group, paintFlake, reedStroke} from './flake';
import {VILLAGE_BOY, VILLAGE_WOMAN} from './looks2';
import {figRec, lineSet, type Placement} from './looks4';
import {MEASURE} from './measure';
import {EG} from './style';
import {CREW3D, dryAnchors, KILT_SCRIBE_HEM, LINEN, paintHeadBand, paintScribe, SEBA_BAND} from './village-cast';
import type {LookDef} from './looks';

// EDU-EP35-SHORT W5.1 look frames, group 3b (Film, 2026-11-22; scene sheet EDU-EP35-SCENES-R1.1, Q7 framing LF-DM1-B where the sheet asks):
//   LF-PAY / LF-PAY-END  B06-SH01 payday in grain (f1300 the scoop into W6's sack; f1354 three sacks beside each man, Seba hugging his, W1
//                        staggering under one), women and a child dressed in two house doorways of the wall run, no overseer, no stick.
//                        The grain-pay line L15 rests on a tertiary source (FACT-R1.1), so the picture stays a joke picture: sacks, not chains.
//   LF-VOW-FRONT / LF-VOW-BACK  B07-SH01 insert: the hero flake full on both sides on the scribe's reed mat (VD35-23); no brewing or embalming.
//   LF-VOW               B07-SH01 after the cut (f1405): the scribe holding the flake up beside his face, smug, the pile of 14 other flakes.
//   LF-PILE              B05-SH01 end (f961, optional): the hero flake's back half written, slid left, six greyer flakes on the mat.
// Set SET-DM1 (`dm1.ts`, cliff from `paintCliff`, no pyramid). The story label is off in every still here (VD35-12: faded by f147).

const DEG = Math.PI / 180;
const rnd = (v: number) => Math.round(v);
const reach = (a: FigAnchors, side: 'r' | 'l', u: number) => {
  const h = side === 'r' ? a.rHand : a.lHand, s = side === 'r' ? a.rShoulder : a.lShoulder;
  return Math.round((Math.hypot(h[0] - s[0], h[1] - s[1]) / (2 * 0.26 * u)) * 100) / 100;
};
const wfill = (p: Painter, c: YCam, seed: number, col: string, pts: V3[]) => { const q = camPolyClip(c, pts); if (q.length >= 3) hardFill(p, seed, col, q); };

// ---------------------------------------------------------------- B06-SH01: payday in grain ---------------------------------------------------

/** B06-SH01 camera (scene sheet: pos (-6.3, 1.15, 3.40) -> (-6.0, 1.15, 3.45), yaw 40 -> 41, f 950, hy 700 over f1244-1363, 119 f). */
export const payCam = (local: number, frames = 119): YCam => {
  const k = local / frames;
  return {x: -6.3 + 0.3 * k, y: 1.15, z: 3.4 + 0.05 * k, yaw: (40 + k) * DEG, f: 950, hy: 700};
};
const SACK_FULL = '#c9a463', SACK = '#cdb88e', SACK_SHADE = '#ad9a70', SACK_LINE = '#7a6a48', GRAIN = '#d6aa5a', GRAIN_DARK = '#b88a3e';
/** Granary man `new: granary-man + new: kilt-scribe`: `man-ginger` card with black hair, the scribe's long kilt, a linen shoulder cloth. */
export const GRANARY3D: CastDef = (() => {
  const b = PEOPLE['man-ginger'], skin = '#a8744c';
  return {...b, height: 1.7, seed: 38100, head: {...b.head, skin, hair: '#1a1512', brows: '#1a1512'},
    outfit: {...b.outfit, shirt: skin, sleeve: skin, longSleeves: false, pants: skin, shoes: skin, skirt: LINEN, skirtHem: KILT_SCRIBE_HEM, jacket: undefined, gear: undefined}};
})();
export const GRANARY_AT: V3 = [-0.9, 0, 1.0];
export const HEAP_AT: V3 = [-0.4, 0, 1.5];
/** Women of the village (VD35-13 care set: dressed, full linen dress with sleeves, no bare torso), a step under the crew's value (UT12a). */
const skinned = (d: CastDef, seed: number, skin: string, hair: string): CastDef => ({...d, seed, head: {...d.head, skin, hair}, outfit: {...d.outfit, pants: skin, shoes: skin}});
const WOMAN_A = skinned(VILLAGE_WOMAN, 38000, '#b07a52', '#161210');
const WOMAN_B: CastDef = skinned({...PEOPLE['woman-long'], outfit: {...VILLAGE_WOMAN.outfit}}, 38010, '#9c6844', '#141110');
// R2.4.1: the small boy in a short linen tunic (sleeved, to the knee), no longer bare-chested
const CHILD: CastDef = (() => { const b = skinned(VILLAGE_BOY, 38020, '#a8724a', '#161210'); return {...b, outfit: {...b.outfit, shirt: LINEN, sleeve: LINEN, skirt: LINEN, skirtHem: 0.5}}; })();
/** Two house doorways cut into the wall run for this shot only (Film deviation G3B-1): x centres on the wall, chosen in the gaps between the
 *  crew's heads at the B06 camera so no woman's face sits on a workman's. */
const DOORS = [-3.62, -2.3];

const doorway = (p: Painter, c: YCam, seed: number, xc: number) => {
  const z = -1.985;
  wfill(p, c, seed, DM.redOchre, [[xc - 0.48, 0, z], [xc + 0.48, 0, z], [xc + 0.48, 1.96, z], [xc - 0.48, 1.96, z]]);
  wfill(p, c, seed + 1, DM.doorDark, [[xc - 0.4, 0, z + 0.002], [xc + 0.4, 0, z + 0.002], [xc + 0.4, 1.86, z + 0.002], [xc - 0.4, 1.86, z + 0.002]]);
  // the lit reveal on the +x jamb (sun from -x) and a pale threshold stone
  wfill(p, c, seed + 2, mixColor(DM.doorDark, '#c8a878', 0.45), [[xc + 0.3, 0, z + 0.003], [xc + 0.4, 0, z + 0.003], [xc + 0.4, 1.86, z + 0.003], [xc + 0.3, 1.86, z + 0.003]]);
  wfill(p, c, seed + 3, mixColor(DM.white, '#b9a888', 0.35), [[xc - 0.52, 0.004, z + 0.16], [xc + 0.52, 0.004, z + 0.16], [xc + 0.52, 0.004, z], [xc - 0.52, 0.004, z]]);
};

/** Doorways, the women and the child (drawn after the wall, before the animals and the crew). */
export const doorwayWatchers = (p: Painter, c: YCam, t: number, key: string) => {
  DOORS.forEach((x, i) => doorway(p, c, 38030 + i * 10, x));
  const tint = {to: '#b8a283', u: 0.12};
  const a = paintFigureAt(p, c, WOMAN_A, {at: [DOORS[0] - 0.08, 0, -1.92], view: 'front', pose: 'P01', face: 'happy', t, seed: 38001, tint, shadow: {op: 30}});
  figRec(`${key}-WOMAN-A`, a);
  const k = paintFigureAt(p, c, CHILD, {at: [DOORS[0] + 0.26, 0, -1.8], view: 'front', pose: 'P01', face: 'happy', t, seed: 38021, tint, shadow: {op: 30}});
  figRec(`${key}-CHILD`, k);
  const b = paintFigureAt(p, c, WOMAN_B, {at: [DOORS[1], 0, -1.92], view: 'front', pose: 'P01', face: 'happy', t, seed: 38011, tint, shadow: {op: 30}});
  figRec(`${key}-WOMAN-B`, b);
};

/** An empty sack hanging from a fist: the gathered neck in the fist, the limp body below, two folds. */
const emptySack = (p: Painter, seed: number, hand: Pt, u: number, dir: number) => {
  const w = 0.2 * u, h = 0.4 * u, x = hand[0], y = hand[1];
  const pts: Pt[] = [[x - 0.025 * u, y], [x + 0.025 * u, y], [x + dir * w * 0.55, y + h * 0.5], [x + dir * w * 0.42, y + h], [x - dir * w * 0.48, y + h * 0.96], [x - dir * w * 0.45, y + h * 0.45]];
  hardFill(p, seed, SACK, pts);
  hardFill(p, seed + 1, SACK_SHADE, [pts[1], pts[2], pts[3], [x + dir * w * 0.1, y + h * 0.98]]);
  inkLine(p, seed + 2, [[x, y + 0.04 * u], [x - dir * w * 0.15, y + h * 0.85]], {color: SACK_LINE, weight: 0.4, still: true});
  inkLine(p, seed + 3, pts, {color: SACK_LINE, weight: 0.45, still: true, closed: true});
};

/** A full sack standing at `at` (bulging, tied neck), lit from -x. */
const fullSack = (p: Painter, c: YCam, seed: number, at: V3) => {
  cyl(p, c, seed, at, 0.15, 0.44, SACK_FULL, {bulge: 1.28, rTop: 0.08});
  const s0 = camPoint(c, [at[0], at[1] + 0.12, at[2] + 0.17]), s1 = camPoint(c, [at[0], at[1] + 0.36, at[2] + 0.12]);
  if (s0 && s1) inkLine(p, seed + 6, [s0, s1], {color: SACK_LINE, weight: 0.45, still: true});
  const n = camPoint(c, [at[0], at[1] + 0.4, at[2]]), u = camUnit(c, at);
  if (n) {
    inkLine(p, seed + 4, [[n[0] - 0.05 * u, n[1]], [n[0] + 0.05 * u, n[1] + 0.005 * u]], {color: SACK_LINE, weight: 0.7, still: true});
    hardFill(p, seed + 5, SACK_FULL, [[n[0] - 0.04 * u, n[1]], [n[0] - 0.06 * u, n[1] - 0.08 * u], [n[0], n[1] - 0.06 * u], [n[0] + 0.06 * u, n[1] - 0.08 * u], [n[0] + 0.04 * u, n[1]]]);
    inkLine(p, seed + 7, [[n[0] - 0.04 * u, n[1]], [n[0] - 0.06 * u, n[1] - 0.08 * u], [n[0], n[1] - 0.06 * u], [n[0] + 0.06 * u, n[1] - 0.08 * u], [n[0] + 0.04 * u, n[1]]], {color: SACK_LINE, weight: 0.45, still: true});
  }
};
/** Three full sacks beside a man: two standing, one on top (`new: grain-sacks`). `n` lets W1's stack keep two while he carries the third. */
export const sackStack = (p: Painter, c: YCam, seed: number, at: V3, n = 3, shadowAt = at) => {
  longShadow(p, c, seed, shadowAt, 0.7, 0.28, 40);
  const pos: V3[] = [[at[0] - 0.14, at[1], at[2] - 0.02], [at[0] + 0.14, at[1], at[2] + 0.02], [at[0], at[1] + 0.4, at[2]]];
  pos.slice(0, n).forEach((q, i) => fullSack(p, c, seed + 10 + i * 8, q));
};

/** The grain heap (1.0 m wide, 0.5 m high) with a lit left flank and grains. */
export const heap = (p: Painter, c: YCam, seed: number) => {
  longShadow(p, c, seed, HEAP_AT, 0.5, 0.55, 45);
  cyl(p, c, seed + 1, HEAP_AT, 0.5, 0.5, GRAIN, {bulge: 0.7, rTop: 0.08});
  for (let i = 0; i < 26; i++) {
    const a = hash(seed + i * 3.1) * 6.283, r = 0.45 * Math.sqrt(hash(seed + i * 7.7)), y = 0.5 * (1 - r / 0.5) * 0.9;
    const q = camPoint(c, [HEAP_AT[0] + r * Math.cos(a), y, HEAP_AT[2] + r * Math.sin(a)]);
    if (q) hardFill(p, seed + 10 + i, i % 2 ? GRAIN_DARK : mixColor(GRAIN, '#ffffff', 0.25), ell(q[0], q[1], 2.2, 1.6, 6));
  }
};

type Holder = 'hang' | 'front' | 'open';
/** A workman at his mark in profile right with an empty sack: `hang` from the near RIGHT fist at the hip, `front` both fists at the waist
 *  holding the sack's mouth, `open` both hands holding the mouth open forward for the scoop (W6). Returns the open mouth (for the pour). */
export const crewWithSack = (p: Painter, c: YCam, key: string, id: keyof typeof CREW3D, at: V3, t: number, seed: number, hold: Holder, face: FigureAtOpts['face'] = 'neutral'): Pt | null => {
  const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face, t, seed};
  const d = dryAnchors(c, CREW3D[id], base);
  if (!d) return null;
  const u = camUnit(c, at), R = d.rShoulder, L = d.lShoulder;
  const backR = mittenThumbSide('right', 'back'), backL = mittenThumbSide('left', 'back');
  let rArm: FigPose['rArm'], lArm: FigPose['lArm'], mouth: Pt | null = null;
  let redraw: ((q: Painter) => void) | undefined;
  if (hold === 'hang') {
    rArm = {to: [R[0] + 0.05 * u, R[1] + 0.45 * u], via: [R[0] + 0.01 * u, R[1] + 0.24 * u], exact: true, fist: backR, flatFist: true, onFlatFist: (f) => { redraw = f; }};
    lArm = {to: [L[0] - 0.03 * u, L[1] + 0.45 * u], via: [L[0] - 0.02 * u, L[1] + 0.24 * u], exact: true};
  } else {
    const fwd = hold === 'open' ? 0.24 : 0.14, down = hold === 'open' ? 0.36 : 0.42;
    rArm = {to: [R[0] + (fwd + 0.02) * u, R[1] + down * u], via: [R[0] + 0.06 * u, R[1] + 0.27 * u], exact: true, fist: backR, flatFist: true, onFlatFist: (f) => { redraw = f; }};
    lArm = {to: [L[0] + (fwd + 0.05) * u, L[1] + down * u], via: [L[0] + 0.08 * u, L[1] + 0.27 * u], exact: true, fist: backL, flatFist: true};
  }
  const a = paintFigureAt(p, c, CREW3D[id], {...base, fig: {rArm, lArm}});
  if (!a) return null;
  if (id === 'W5') paintHeadBand(p, a, 0, 'right', SEBA_BAND, seed + 3);
  if (id === 'W4') paintHeadBand(p, a, 0, 'right', LINEN, seed + 4, {eye: true});
  if (hold === 'hang') emptySack(p, seed + 20, a.rHand, u, 1);
  else {
    // the sack held by its mouth between both fists; `open` shows the mouth as a dark oval facing up
    const m: Pt = [(a.rHand[0] + a.lHand[0]) / 2, (a.rHand[1] + a.lHand[1]) / 2], w = Math.max(0.1 * u, Math.abs(a.lHand[0] - a.rHand[0]) / 2 + 0.03 * u);
    const h = (hold === 'open' ? 0.36 : 0.32) * u;
    const body: Pt[] = [[m[0] - w, m[1]], [m[0] + w, m[1]], [m[0] + w * 1.15, m[1] + h * 0.6], [m[0] + w * 0.9, m[1] + h], [m[0] - w * 0.95, m[1] + h * 0.97], [m[0] - w * 1.1, m[1] + h * 0.55]];
    hardFill(p, seed + 20, SACK, body);
    hardFill(p, seed + 21, SACK_SHADE, [body[1], body[2], body[3], [m[0] + w * 0.2, m[1] + h * 0.99]]);
    inkLine(p, seed + 22, body, {color: SACK_LINE, weight: 0.45, still: true, closed: true});
    if (hold === 'open') {
      hardFill(p, seed + 23, '#4a3a28', ell(m[0], m[1], w * 0.92, 0.035 * u, 14));
      inkLine(p, seed + 24, ell(m[0], m[1], w * 0.95, 0.04 * u, 14), {color: SACK_LINE, weight: 0.45, still: true, closed: true});
      mouth = m;
    }
  }
  redraw?.(p);
  figRec(`${key}-${id}`, a);
  MEASURE[`${key}-${id}-arm`] = {rReach: reach(a, 'r', u), lReach: reach(a, 'l', u), hold};
  return mouth;
};

/** The granary man at his mark facing -x (view left) pouring a wooden scoop of grain into `mouth` (W6's open sack); both fists on the scoop. */
export const granaryPour = (p: Painter, c: YCam, key: string, t: number, mouth: Pt | null, reachMix = 1) => {
  const base: FigureAtOpts = {at: GRANARY_AT, view: 'left', pose: 'P01', face: 'happy', t, seed: 38101};
  const d = dryAnchors(c, GRANARY3D, base);
  if (!d) return;
  const u = camUnit(c, GRANARY_AT), R = d.rShoulder, L = d.lShoulder;
  // the scoop's lip sits 0.16 m above the sack mouth; the near LEFT fist holds the handle end, the far RIGHT the bowl's rim
  const rest: Pt = [L[0] - 0.4 * u, L[1] + 0.3 * u];
  const lip: Pt = mouth ? [rest[0] + (mouth[0] + 0.06 * u - rest[0]) * reachMix, rest[1] + (mouth[1] - 0.16 * u - rest[1]) * reachMix] : rest;
  const bowl: Pt = [lip[0] + 0.11 * u, lip[1] - 0.01 * u];
  const lTo: Pt = [bowl[0] + 0.16 * u, bowl[1] + 0.02 * u], rTo: Pt = [bowl[0] + 0.05 * u, bowl[1] - 0.06 * u];
  const backL = mittenThumbSide('left', 'back'), palmR = mittenThumbSide('right', 'palm');
  let redraw: ((q: Painter) => void) | undefined;
  const rArm = {to: rTo, via: [R[0] - 0.12 * u, R[1] + 0.22 * u] as Pt, exact: true, fist: palmR, flatFist: true};
  const lArm = {to: lTo, via: [L[0] - 0.05 * u, L[1] + 0.27 * u] as Pt, exact: true, fist: backL, flatFist: true, onFlatFist: (f: (q: Painter) => void) => { redraw = f; }};
  const a = paintFigureAt(p, c, GRANARY3D, {...base, fig: {rArm, lArm}});
  if (!a) return;
  // linen shoulder cloth over the near shoulder (an official, not a labourer)
  hardFill(p, 38140, LINEN, [[a.lShoulder[0] - 0.07 * u, a.lShoulder[1] - 0.02 * u], [a.lShoulder[0] + 0.08 * u, a.lShoulder[1] - 0.02 * u], [a.lShoulder[0] + 0.05 * u, a.lShoulder[1] + 0.2 * u], [a.lShoulder[0] - 0.03 * u, a.lShoulder[1] + 0.12 * u]]);
  // the scoop: a wooden bowl tipped toward the sack, a short handle to the near fist
  const bw = 0.11 * u, bh = 0.07 * u;
  const scoop: Pt[] = [[lip[0], lip[1]], [bowl[0] + bw * 0.4, bowl[1] - bh * 0.8], [bowl[0] + bw, bowl[1] - bh * 0.2], [bowl[0] + bw * 0.6, bowl[1] + bh * 0.7], [bowl[0] - bw * 0.3, bowl[1] + bh * 0.5]];
  inkLine(p, 38150, [[bowl[0] + bw * 0.8, bowl[1]], [a.lHand[0], a.lHand[1]]], {color: DM.woodDark, weight: 1.6, still: true});
  hardFill(p, 38151, DM.wood, scoop);
  hardFill(p, 38152, GRAIN, ell(lip[0] + 0.03 * u, lip[1] - 0.005 * u, 0.04 * u, 0.018 * u, 10));
  inkLine(p, 38153, scoop, {color: DM.woodDark, weight: 0.45, still: true, closed: true});
  redraw?.(p);
  figRec(`${key}-GRANARY`, a);
  MEASURE[`${key}-GRANARY-arm`] = {rReach: reach(a, 'r', u), lReach: reach(a, 'l', u), lipX: rnd(lip[0]), lipY: rnd(lip[1])};
  if (!mouth) return;
  const stream = {lipX: rnd(lip[0]), lipY: rnd(lip[1]), mouthX: rnd(mouth[0]), mouthY: rnd(mouth[1]), fall: rnd(mouth[1] - lip[1])};
  MEASURE[`${key}-pour`] = stream;
  return stream;
};

/** The grain stream from the scoop's lip into the sack mouth (painted over W6 and the granary man). */
export const pour = (p: Painter, c: YCam, m: NonNullable<ReturnType<typeof granaryPour>>, phase = 0) => {
  const u = camUnit(c, [-1.2, 0, 0.6]);
  const lx = m.lipX as number, ly = m.lipY as number, mx = m.mouthX as number, my = m.mouthY as number;
  hardFill(p, 38160, GRAIN, [[lx - 0.012 * u, ly], [lx + 0.012 * u, ly], [mx + 0.018 * u, my], [mx - 0.018 * u, my]]);
  for (let i = 0; i < 14; i++) {
    const k = (hash(38170 + i) + phase) % 1, x = lx + (mx - lx) * k + (hash(38190 + i) - 0.5) * 0.05 * u, y = ly + (my - ly) * k;
    hardFill(p, 38200 + i, i % 2 ? GRAIN_DARK : GRAIN, ell(x, y, 1.8, 2.4, 6));
  }
  void c;
};

/** Film deviation G3B-4: the scribe sits out B06. Seated at (0.15, -0.05) he is on the camera's sightline through the W6 / granary-man
 *  exchange (W6 at x 801, the scribe at x 889, the pour at x 863: his head sat behind the scoop on the first render). His mat, stand and the
 *  hero flake (front, full) stay; B07-SH01 cuts back to him on the mat. */
export const standOnly = (p: Painter, c: YCam): Placement => ({at: [-0.45, 0, 0.1], draw: () => { flakeStand(p, c, {rows: 8, u: 1}); }});

export const CREW_MARKS: [keyof typeof CREW3D, number][] = [['W1', -5.0], ['W2', -4.3], ['W3', -3.6], ['W4', -2.9], ['W5', -2.2], ['W6', -1.5]];

/** LF-PAY: B06-SH01 f1300 (local 56), "จ่ายเป็นธัญพืช": all six back with empty sacks, the granary man pours into W6's sack. */
const lfPay = (): LookDef => ({shot: 'B06-SH01', t: 43.33, paper: DM.ground, caption: 'จ่ายเป็นธัญพืช', label: false, paint: (p) => {
  const c = payCam(56), t = 43.33, key = 'LF-PAY';
  const holds: Record<string, Holder> = {W1: 'hang', W2: 'front', W3: 'hang', W4: 'front', W5: 'hang', W6: 'open'};
  let mouth: Pt | null = null;
  const items: Placement[] = CREW_MARKS.map(([id, x], i) => ({at: [x, 0, 0.3] as V3, draw: () => {
    const m = crewWithSack(p, c, key, id, [x, 0, 0.3], t, 38300 + i * 40, holds[id], id === 'W5' ? 'happy' : 'neutral');
    if (id === 'W6') mouth = m;
  }}));
  items.push({at: HEAP_AT, draw: () => heap(p, c, 38250)}, standOnly(p, c));
  lineSet(p, c, t, key, items, [...CREW_MARKS.map(([, x]) => [x, 0, 0.3] as V3), GRANARY_AT], {ground: () => doorwayWatchers(p, c, t, key), scribe: false});
  // the granary man stands 0.1 m in front of the awning's front pole (-0.9, 0.9): painted after the awning, then the pour over W6's sack
  const stream = granaryPour(p, c, key, t, mouth);
  if (stream) pour(p, c, stream);
}});

/** LF-PAY-END: B06-SH01 f1354 (local 110), "เป็นกระสอบ": three sacks beside each man, Seba hugging his stack, W1 staggering under one. */
const lfPayEnd = (): LookDef => ({shot: 'B06-SH01', t: 45.13, paper: DM.ground, caption: 'เป็นกระสอบ', label: false, paint: (p) => {
  const c = payCam(110), t = 45.13, key = 'LF-PAY-END';
  const items: Placement[] = [];
  CREW_MARKS.forEach(([id, x], i) => {
    const stackAt: V3 = id === 'W5' ? [x + 0.24, 0, 0.5] : [x + 0.36, 0, 0.02];
    items.push({at: stackAt, draw: () => sackStack(p, c, 38500 + i * 40, stackAt, id === 'W1' ? 2 : 3)});
    const at: V3 = [x, 0, 0.3], seed = 38700 + i * 40;
    if (id === 'W5') items.push({at, draw: () => sebaHug(p, c, key, t, at, stackAt, seed)});
    else if (id === 'W1') items.push({at, draw: () => w1Stagger(p, c, key, t, at, seed)});
    else items.push({at, draw: () => {
      const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face: 'happy', t, seed};
      const d = dryAnchors(c, CREW3D[id], base);
      if (!d) return;
      const u = camUnit(c, at), R = d.rShoulder, L = d.lShoulder;
      // hands rest on the top sack of the stack beside him (near RIGHT hand) or hang (far LEFT)
      const top = camPoint(c, [stackAt[0], 0.82, stackAt[2]]);
      const rTo: Pt = top ? [Math.min(top[0] - 0.06 * u, R[0] + 0.42 * u), Math.max(top[1], R[1] + 0.3 * u)] : [R[0] + 0.05 * u, R[1] + 0.5 * u];
      const rArm = {to: rTo, via: [R[0] + 0.12 * u, R[1] + 0.25 * u] as Pt, exact: true, open: mittenThumbSide('right', 'back')};
      const lArm = {to: [L[0] - 0.03 * u, L[1] + 0.45 * u] as Pt, via: [L[0] - 0.02 * u, L[1] + 0.24 * u] as Pt, exact: true};
      const a = paintFigureAt(p, c, CREW3D[id], {...base, fig: {rArm, lArm}});
      if (a && id === 'W4') paintHeadBand(p, a, 0, 'right', LINEN, seed + 4, {eye: true});
      figRec(`${key}-${id}`, a);
      if (a) MEASURE[`${key}-${id}-arm`] = {rReach: reach(a, 'r', u), lReach: reach(a, 'l', u)};
    }});
  });
  items.push({at: HEAP_AT, draw: () => heap(p, c, 38250)}, standOnly(p, c));
  lineSet(p, c, t, key, items, [...CREW_MARKS.map(([, x]) => [x, 0, 0.3] as V3), GRANARY_AT], {ground: () => doorwayWatchers(p, c, t, key), scribe: false});
  const a = paintFigureAt(p, c, GRANARY3D, {at: GRANARY_AT, view: 'left', pose: 'P01', face: 'happy', t, seed: 38101});
  figRec(`${key}-GRANARY`, a);
}});

/** W5 Seba (walking fine) hugs his stack: leans in, both arms round the top sack, happy (`P26` hold at the chest, CP-P10 elbows back). */
export const sebaHug = (p: Painter, c: YCam, key: string, t: number, at: V3, stackAt: V3, seed: number, progress = 1) => {
  const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face: 'happy', t, seed, fig: {lean: 0.1 * progress}};
  const d = dryAnchors(c, CREW3D.W5, base);
  if (!d) return;
  const u = camUnit(c, at), R = d.rShoulder, L = d.lShoulder;
  const top = camPoint(c, [stackAt[0], 0.78, stackAt[2]]);
  // arms round the top sack, held inside 0.9 of the arm (the figure leans in rather than the arms stretching)
  const clamp = (s0: Pt, q: Pt, k = 0.44 * u): Pt => { const dx = q[0] - s0[0], dy = q[1] - s0[1], l = Math.hypot(dx, dy); return l > k ? [s0[0] + (dx * k) / l, s0[1] + (dy * k) / l] : q; };
  const near = clamp(R, top ? [top[0] - 0.04 * u, top[1] + 0.06 * u] : [R[0] + 0.38 * u, R[1] + 0.3 * u]);
  const far = clamp(L, top ? [top[0] + 0.08 * u, top[1] - 0.02 * u] : [L[0] + 0.42 * u, L[1] + 0.28 * u]);
  const blend = (shoulder: Pt, upper: Pt, hand: Pt, to: Pt, via: Pt) => {
    const start = clamp(shoulder, hand, 0.49 * u);
    return {
      to: [lerp(start[0], to[0], progress), lerp(start[1], to[1], progress)] as Pt,
      via: [lerp(2 * upper[0] - shoulder[0], via[0], progress), lerp(2 * upper[1] - shoulder[1], via[1], progress)] as Pt,
      exact: true,
    };
  };
  const rArm = {...blend(R, d.rUpper, d.rHand, near, [R[0] + 0.14 * u, R[1] + 0.24 * u]), open: mittenThumbSide('right', 'back')};
  const lArm = blend(L, d.lUpper, d.lHand, far, [L[0] + 0.16 * u, L[1] + 0.2 * u]);
  const a = paintFigureAt(p, c, CREW3D.W5, {...base, fig: {...base.fig, rArm, lArm}});
  if (!a) return;
  paintHeadBand(p, a, 0, 'right', SEBA_BAND, seed + 3);
  figRec(`${key}-W5`, a);
  MEASURE[`${key}-W5-arm`] = {rReach: reach(a, 'r', u), lReach: reach(a, 'l', u)};
};

/** W1 staggers once under a full sack on his near shoulder (`new: stagger-load`): leans back, knees soft, near RIGHT hand up holding the
 *  sack, far LEFT arm out for balance, grinning. */
export const w1Stagger = (p: Painter, c: YCam, key: string, t: number, at: V3, seed: number, sway = 0, fall = 1, squash = 0) => {
  const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face: 'happy', t, seed, fig: {lean: -0.08 + sway, rise: -Math.abs(sway) * 0.3}};
  const d = dryAnchors(c, CREW3D.W1, base);
  if (!d) return;
  const u = camUnit(c, at), R = d.rShoulder, L = d.lShoulder;
  // The broad tail projects behind the neck, and the gathered lower corner rests on the near shoulder.
  const x = d.head[0] - 45 + 2 * squash, fallY = 850 * (1 - fall);
  const top = d.headTop - 16 + 11 * squash - fallY;
  const bottom = R[1] + 10 - fallY;
  const h = bottom - top, left = Math.max(5, x - 0.17 * u);
  const grip: Pt = [x + 0.24 * u, bottom - 0.065 * u];
  const bulge = Math.min(0.09 * u, (x - left) * 0.41);
  const pts: Pt[] = [[left, top + 0.20 * h], [left + 0.04 * u, top + 0.035 * h], [x, top],
    [x + bulge, top + 0.17 * h], [x + bulge, top + 0.55 * h], grip,
    [x + 0.10 * u, bottom], [left + 0.045 * u, bottom - 0.07 * h], [left, top + 0.67 * h]];
  const shoulderCloth = mixColor(SACK_FULL, '#653e20', 0.38);
  const drawSack = () => {
    hardFill(p, seed + 30, shoulderCloth, pts);
    hardFill(p, seed + 31, mixColor(shoulderCloth, '#3a2a1c', 0.24), [pts[4], grip, pts[6], pts[7], [x - 0.055 * u, top + 0.69 * h]]);
    inkLine(p, seed + 32, pts, {color: '#59452e', weight: 0.8, still: true});
    inkLine(p, seed + 33, [pts[1], [x - 0.065 * u, top + 0.48 * h], grip], {color: '#795936', weight: 0.75, still: true});
  };
  const redraws: ((q: Painter) => void)[] = [];
  // The right elbow points down and toward the lens. Both segments foreshorten as the fist comes back to the shoulder.
  const hangElbow: Pt = [2 * d.rUpper[0] - R[0], 2 * d.rUpper[1] - R[1]];
  const elbow: Pt = [lerp(hangElbow[0], R[0] + 0.10 * u, fall), lerp(hangElbow[1], R[1] + 0.15 * u, fall)];
  const hand: Pt = [lerp(d.rHand[0], grip[0], fall), lerp(d.rHand[1] - 0.03 * u, grip[1] + fallY, fall)];
  const rArm = {to: hand, via: elbow, exact: true, fist: mittenThumbSide('right', 'back'), flatFist: true,
    onFlatFist: (draw: (q: Painter) => void) => { redraws.push(draw); }};
  const lArm = {to: [L[0] - 0.05 * u, L[1] + 0.46 * u] as Pt, via: [L[0] - 0.02 * u, L[1] + 0.24 * u] as Pt, exact: true, open: mittenThumbSide('left', 'palm')};
  if (fall < 1) drawSack();
  const a = paintFigureAt(p, c, CREW3D.W1, {...base, fig: {...base.fig, ...(fall > 0 ? {rArm, lArm} : {})}});
  if (!a) return;
  if (fall === 1) {
    drawSack();
    // The load crosses the shoulder in the foreground, with the profile head and touching fist over it.
    paintHeadSide(p, seed + 1, a.head[0], a.head[1], (a.head[1] - a.headTop) / 1.17, EXPRESSIONS.happy, CREW3D.W1.head, 1, t);
    redraws.forEach((f) => f(p));
  }
  figRec(`${key}-W1`, a);
  MEASURE[`${key}-W1-arm`] = {rReach: reach(a, 'r', u), lReach: reach(a, 'l', u), sackTop: rnd(top), headTop: rnd(a.headTop),
    behindNeck: d.head[0] - x, gripGap: fall === 1 ? gap(rArm.to, grip) : -1,
    upperBone: gap(R, elbow), foreBone: gap(elbow, hand)};
};

// ---------------------------------------------------------------- the reed-mat insert (VD35-23): B05-SH01, B07-SH01 --------------------------

export const MAT = {reed: '#c9a35a', reedLight: '#d6b46c', reedDark: '#a8843f', cord: '#6a4a24', edge: '#8a6a34', earth: '#cdb791', earthDark: '#b8a07a', shade: '#5a4632'} as const;
const OTHER = {stone: '#d8d2c4', edge: '#aaa292', speck: '#c4bdae', ink: '#3a3530'} as const;

/** `new: reed-mat-ground`: the scribe's reed mat seen from above (reeds across, twined cords down), a strip of sandy earth past its top edge,
 *  morning light from the upper left, the awning's deep shade over the lower part (it carries the caption band and the palette). */
export const reedMat = (p: Painter) => {
  p.flat(MAT.earth, [[0, 0], [1080, 0], [1080, 150], [0, 150]]);
  for (let i = 0; i < 40; i++) { const x = hash(39000 + i) * 1080, y = hash(39050 + i) * 140, r = 2 + hash(39100 + i) * 5; p.flat(i % 2 ? MAT.earthDark : '#d9c6a2', [[x - r, y], [x, y - r * 0.7], [x + r, y], [x, y + r * 0.7]]); }
  p.flat(MAT.reed, [[0, 150], [1080, 150], [1080, 1920], [0, 1920]]);
  for (let k = 0, y = 166; y < 1920; k++, y += 21) {
    const tone = hash(39200 + k);
    if (tone > 0.55) p.flat(tone > 0.8 ? MAT.reedLight : mixColor(MAT.reed, MAT.reedLight, 0.5), [[0, y], [1080, y + 1], [1080, y + 12], [0, y + 11]]);
    inkLine(p, 39300 + k, [[0, y + 19], [1080, y + 20]], {color: MAT.reedDark, weight: 0.3, still: true});
  }
  for (let j = 0, x = 70; x < 1080; j++, x += 168) {
    const pts: Pt[] = [];
    for (let y = 160; y < 1920; y += 21) pts.push([x + (hash(39400 + j * 7 + y) - 0.5) * 4, y]);
    pts.forEach((q, i) => { if (i % 1 === 0) inkLine(p, 39500 + j * 100 + i, [[q[0] - 5, q[1] + 3], [q[0] + 5, q[1] + 15]], {color: MAT.cord, weight: 0.5, still: true}); });
  }
  p.flat(MAT.edge, [[0, 146], [1080, 146], [1080, 166], [0, 166]]);
  inkLine(p, 39950, [[0, 166], [1080, 166]], {color: MAT.cord, weight: 0.6, still: true});
  // the awning's shade: a soft edge across y 840-900, the mat below a darker, cooler value
  // deep enough that the outline caption reads with no backdrop (caption-zone band 860-1248 under 0.25 mean)
  const shade = mixColor(MAT.shade, '#2a2018', 0.35);
  p.flat(mixColor(MAT.reed, MAT.shade, 0.4), [[0, 852], [1080, 836], [1080, 858], [0, 874]]);
  p.flat(shade, [[0, 868], [1080, 852], [1080, 1920], [0, 1920]]);
  for (let k = 0, y = 868; y < 1920; k++, y += 21) inkLine(p, 39960 + k, [[0, y + 19], [1080, y + 20]], {color: mixColor(shade, '#000000', 0.2), weight: 0.3, still: true});
  // the scribe's palette in the shade below the caption band (real size 0.32 x 0.07 m at the insert's 2340 px per metre): a wooden slab, the
  // black and the red ink cake, two reed pens in the slot (the two inks of the flake, N1)
  const rot = (x: number, y: number): Pt => { const a = -0.05, cx = 540, cy = 1500; return [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]; };
  const dk = (col: string) => mixColor(col, MAT.shade, 0.45);
  const slab = [rot(165, 1418), rot(915, 1418), rot(915, 1582), rot(165, 1582)];
  p.flat(mixColor(shade, '#000000', 0.25), slab.map(([x, y]) => [x + 22, y + 18] as Pt));
  p.flat(dk('#8a5a32'), slab);
  inkLine(p, 39990, [...slab, slab[0]], {color: dk('#4a2e18'), weight: 0.6, still: true});
  p.flat(dk('#5a3a22'), [rot(430, 1470), rot(890, 1470), rot(890, 1530), rot(430, 1530)]);
  [[245, EG.ink.black], [345, EG.ink.red]].forEach(([x, col], i) => { const q = rot(x as number, 1500); p.flat(dk('#5a3a22'), ell(q[0], q[1], 44, 44, 18)); p.flat(mixColor(col as string, MAT.shade, 0.25), ell(q[0], q[1], 36, 36, 18)); inkLine(p, 39992 + i, ell(q[0], q[1], 44, 44, 18), {color: dk('#3a2412'), weight: 0.5, still: true, closed: true}); });
  [[1482, 1486], [1510, 1514]].forEach(([y0, y1], i) => { p.flat(dk('#c9a35a'), [rot(440, y0 - 6), rot(905, y1 - 6), rot(905, y1 + 6), rot(440, y0 + 6)]); p.flat(dk(EG.ink.black), [rot(440, y0 - 6), rot(458, y0 - 6), rot(458, y0 + 6), rot(440, y0 + 6)]); void i; });
};

/** A soft contact shadow under a flake on the mat (sun from the upper left: the shadow falls right and down). */
const flakeShadow = (p: Painter, poly: Pt[], w: number) => p.flat(mixColor(MAT.reed, MAT.shade, 0.55), poly.map(([x, y]) => [x + w * 0.035, y + w * 0.04] as Pt));

/** One of the other flakes (`new: ostracon-pile`, VD35-09): smaller, greyer, a different outline per seed, a few rows of black strokes only. */
export const otherFlake = (p: Painter, seed: number, cx: number, cy: number, w: number, ang: number, written = true) => {
  const base = flakeOutline(hash(seed) > 0.5 ? 'front' : 'back');
  const sx = 0.85 + hash(seed + 1) * 0.3, sy = 0.8 + hash(seed + 2) * 0.35;
  const poly = base.map(([x, y], i): Pt => {
    const j = 1 + (hash(seed + 10 + i) - 0.5) * 0.12, X = x * sx * j * w, Y = y * sy * j * w;
    return [cx + X * Math.cos(ang) - Y * Math.sin(ang), cy + X * Math.sin(ang) + Y * Math.cos(ang)];
  });
  flakeShadow(p, poly, w);
  p.flat(OTHER.edge, poly.map(([x, y]) => [x + w * 0.012, y + w * 0.016] as Pt));
  p.flat(OTHER.stone, poly);
  for (let i = 0; i < 18; i++) { const x = cx + (hash(seed + 40 + i) - 0.5) * w * 0.7, y = cy + (hash(seed + 60 + i) - 0.5) * w * 0.45, r = 1.5 + hash(seed + 80 + i) * 2.5; p.flat(OTHER.speck, [[x - r, y], [x, y - r], [x + r, y], [x, y + r]]); }
  inkLine(p, seed + 5, [...poly, poly[0]], {color: '#9a927f', weight: 0.4, still: true});
  const rows = written ? 2 + Math.floor(hash(seed + 3) * 3) : 0, sz = w * 0.05;
  for (let r = 0; r < rows; r++) {
    const ry = -0.14 + r * 0.09, x0 = 0.3 - hash(seed + 90 + r) * 0.05;
    const g = group(seed + 100 + r * 13, 3 + Math.floor(hash(seed + 110 + r) * 3), 0, 0, sz);
    g.strokes.forEach((st) => reedStroke(p, st.map(([x, y]): Pt => {
      const X = x + x0 * w * sx, Y = y + ry * w * sy;
      return [cx + X * Math.cos(ang) - Y * Math.sin(ang), cy + X * Math.sin(ang) + Y * Math.cos(ang)];
    }), Math.max(1.4, w * 0.0065), OTHER.ink));
  }
  const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] as [number, number, number, number];
};

/** The hero flake on the mat (one drawing, `flake.ts`) with its contact shadow. */
export const heroOnMat = (p: Painter, side: 'front' | 'back', cx: number, cy: number, w: number, rows?: number, u?: number) => {
  flakeShadow(p, flakeOutline(side).map(([x, y]) => [cx + x * w, cy + y * w] as Pt), w);
  return paintFlake(p, {cx, cy, w, side, rows, u, allRows: true, edge: true, id: 41});
};

/** LF-VOW-FRONT / LF-VOW-BACK: B07-SH01 insert (Space F R2, s 1.00 -> 1.04 over f1363-1395): the full front at f1365 (before the flip, no card
 *  yet) and the full back at f1388 (card "เสมียนจดหมดจริง", one frame before the pen tap). Two greyer flakes of the pile cropped at the lower right. */
const lfVowInsert = (side: 'front' | 'back') => (): LookDef => {
  const local = side === 'front' ? 2 : 25, s = 1 + (0.04 * local) / 32;
  return {shot: 'B07-SH01', t: side === 'front' ? 45.5 : 46.27, paper: MAT.reed, caption: side === 'back' ? 'เสมียนจดหมดจริง' : undefined, label: false, paint: (p) => {
    reedMat(p);
    const key = `LF-VOW-${side.toUpperCase()}`;
    const o1 = otherFlake(p, 39610, 1010, 760, 300 * s, 0.3);
    const fl = heroOnMat(p, side, 540, 500, 900 * s);
    MEASURE[key] = {s: Math.round(s * 1000) / 1000, w: rnd(fl.box[2] - fl.box[0]), top: rnd(fl.box[1]), bottom: rnd(fl.box[3]), rows: fl.rowsY.length, pileTop: rnd(o1[1])};
  }};
};

/** LF-PILE: B05-SH01 f961 (local 55): the back half written (4 of 7 rows, no chip), slid left to x 120-700; six greyer flakes landed at the
 *  right in y 520-820 (the last at f961). */
export const PILE_SPOTS = [[850, 600, 250, -0.25], [960, 690, 230, 0.35], [800, 735, 210, 0.1], [940, 590, 210, 0.6], [995, 760, 190, -0.4], [870, 680, 215, -0.05]] as const;
const lfPile = (): LookDef => ({shot: 'B05-SH01', t: 32.03, paper: MAT.reed, caption: 'ยังมีอีกนะ…', label: false, paint: (p) => {
  reedMat(p);
  const fl = heroOnMat(p, 'back', 410, 470, 580, 7);
  const boxes = PILE_SPOTS.map(([x, y, w, a], i) => otherFlake(p, 39700 + i * 37, x, y, w, a));
  MEASURE['LF-PILE'] = {heroL: rnd(fl.box[0]), heroR: rnd(fl.box[2]), heroW: rnd(fl.box[2] - fl.box[0]), heroTop: rnd(fl.box[1]), heroBottom: rnd(fl.box[3]), rows: fl.rowsY.length,
    pileL: rnd(Math.min(...boxes.map((b) => b[0]))), pileTop: rnd(Math.min(...boxes.map((b) => b[1]))), pileBottom: rnd(Math.max(...boxes.map((b) => b[3]))), n: boxes.length};
}});

// ---------------------------------------------------------------- B07-SH01 after the cut: LF-VOW -------------------------------------------------

/** B07-SH01 village camera after the cut at f1395. Scene sheet: pos (-1.0, 0.9, 1.3), yaw 60, f 1000, hy 700 (estimate). Film deviation
 *  G3B-2 (measured on the first renders): the sheet's lens sits under the awning 0.41 m behind its front pole (-0.9, 0.9), which filled the left
 *  third, and yaw 60 framed the scribe at x 184 facing out of frame; in profile the held flake covered his face (the flake is 0.385 m wide and a
 *  profile hold puts it in front of the face). The camera moves in front of him, (-1.7, 0.9, 0.25), yaw 86: he faces the lens
 *  (`front`, P17 show-beside-the-face), the front poles fall outside the frame and the back pole at (1.1, 0.9) clears the flake (it cut the flake at z -0.05); hy 650 keeps the chin above y 840. */
export const LF_VOW_CAM: YCam = {x: -1.7, y: 0.9, z: 0.25, yaw: 86 * DEG, f: 1000, hy: 650};
export const SCRIBE_AT: V3 = [0.15, 0, -0.05];
export const PILE_AT: V3 = [0.45, 0, -0.35];

/** The other-flake pile in the world (14 flakes, about 0.36 m high), drawn bottom to top: each flake an irregular slab, grey, a dark edge. */
export const worldPile = (p: Painter, c: YCam, n: number) => {
  longShadow(p, c, 39800, PILE_AT, 0.36, 0.22, 40);
  for (let i = 0; i < n; i++) {
    const y = i * 0.026, rx = 0.15 + hash(39810 + i) * 0.05, rz = 0.11 + hash(39830 + i) * 0.04, a = hash(39850 + i) * 3.1;
    const ox = PILE_AT[0] + (hash(39870 + i) - 0.5) * 0.08, oz = PILE_AT[2] + (hash(39890 + i) - 0.5) * 0.06;
    const ring = (yy: number): V3[] => Array.from({length: 9}, (_, k) => {
      const th = (k / 9) * 6.283, j = 0.85 + hash(39910 + i * 9 + k) * 0.3;
      const X = rx * j * Math.cos(th), Z = rz * j * Math.sin(th);
      return [ox + X * Math.cos(a) - Z * Math.sin(a), yy, oz + X * Math.sin(a) + Z * Math.cos(a)];
    });
    const tone = hash(39990 + i);
    wfill(p, c, 40000 + i * 3, OTHER.edge, ring(y));
    wfill(p, c, 40001 + i * 3, mixColor(OTHER.stone, '#ffffff', tone * 0.15), ring(y + 0.02));
    const q = camPolyClip(c, ring(y + 0.02));
    if (q.length >= 3) inkLine(p, 40002 + i * 3, [...q, q[0]], {color: '#8f877a', weight: 0.35, still: true});
  }
  const top = camPoint(c, [PILE_AT[0], n * 0.026, PILE_AT[2]]), base = camPoint(c, PILE_AT);
  if (top && base) MEASURE['LF-VOW-pile'] = {n, top: rnd(top[1]), base: rnd(base[1]), x: rnd(base[0])};
};

/** LF-VOW: B07-SH01 f1405 (local 42), "อย่างที่ลั่นไว้": the scribe seated on his mat facing the lens, the hero flake (front) held up beside his
 *  face on his LEFT (screen right) by its two lower corners: LEFT fist on the outer corner, RIGHT fist across the chest on the inner corner
 *  (`P17` hand placement, CP-P10 elbows in), chin up, smug; the pile of 14 behind him on his right; pen behind the ear (not drawn). */
export const paintVow = (p: Painter, t: number, lift = 1, key = 'LF-VOW', nod = 1) => {
  const c = LF_VOW_CAM;
  const items: Placement[] = [
    {at: PILE_AT, draw: () => worldPile(p, c, 14)},
    {at: SCRIBE_AT, draw: () => {
      const redraws: ((q: Painter) => void)[] = [];
      let fb: {cx: number; cy: number; w: number} | undefined;
      const o = paintScribe(p, c, {at: SCRIBE_AT, view: 'front', act: 'holdUp', face: 'smug', t, seed: 40100, fig: {nod: [0, 0.06 * nod]},
        arms: (R, L, u) => {
          const uF = u * 1.15, w = 0.385 * uF, mid = (R[0] + L[0]) / 2, sy = (R[1] + L[1]) / 2;
          const x0 = mid + 0.22 * u, cy = sy - 0.17 * u + (1 - lift) * 0.14 * u, bottom = cy + 0.13 * uF;
          fb = {cx: x0 + w / 2, cy, w};
          const inner: Pt = [x0 + 0.05 * uF, bottom], outer: Pt = [x0 + w - 0.07 * uF, bottom + 0.01 * uF];
          return {
            rArm: {to: inner, via: [R[0] + 0.16 * u, R[1] + 0.22 * u], exact: true, fist: mittenThumbSide('right', 'back'), flatFist: true, onFlatFist: (f) => { redraws.push(f); }},
            lArm: {to: outer, via: [L[0] + 0.12 * u, L[1] + 0.2 * u], exact: true, fist: mittenThumbSide('left', 'back'), flatFist: true, onFlatFist: (f) => { redraws.push(f); }},
          };
        }});
      if (!o || !fb) return;
      const fl = paintFlake(p, {cx: fb.cx, cy: fb.cy, w: fb.w, side: 'front', edge: true, id: 42});
      redraws.forEach((f) => f(p));
      MEASURE[key] = {px: rnd(o.bottom - o.top), headTop: rnd(o.a.headTop), chin: rnd(o.a.chin), headX: rnd(o.a.head[0]), flakeW: rnd(fl.box[2] - fl.box[0]), flakeTop: rnd(fl.box[1]), flakeBottom: rnd(fl.box[3]), flakeL: rnd(fl.box[0]), flakeR: rnd(fl.box[2]),
        rReach: reach(o.a, 'r', o.u), lReach: reach(o.a, 'l', o.u), rHand: o.a.rHand.map(rnd).join(','), lHand: o.a.lHand.map(rnd).join(','), seat: rnd(o.bottom)};
    }},
  ];
  // no flake stand (the flake is in his hands); the mat and palette come with the set
  lineSet(p, c, t, key, items, [SCRIBE_AT], {scribe: false});
};
const lfVow = (): LookDef => ({shot: 'B07-SH01', t: 46.83, paper: DM.ground, caption: 'อย่างที่ลั่นไว้', label: false, paint: (p) => paintVow(p, 46.83)});

export const LOOK_DEFS5: Record<string, () => LookDef> = {
  'LF-PAY': lfPay, 'LF-PAY-END': lfPayEnd, 'LF-VOW-FRONT': lfVowInsert('front'), 'LF-VOW-BACK': lfVowInsert('back'), 'LF-VOW': lfVow, 'LF-PILE': lfPile,
};
