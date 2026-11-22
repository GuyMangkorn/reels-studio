import {createElement, Fragment} from 'react';
import {EXPRESSIONS} from '../../kit/expressions';
import type {FigPose} from '../../kit/cast';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {macroSkeleton} from '../../kit/hands';
import {handFacing} from '../../kit/hand-gestures';
import {paintTube} from '../../kit/hand-place';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, mixYCam, type YCam} from '../../kit/ycam';
import {gap, reachArm} from '../action35';
import {basket, chisel, DM} from '../dm1';
import {figRec, handShadow, insetFi, LF_SC_CAM, LF_SC_END_CAM, LF_SC_STING_CAM, lineSet, malletOnGround, SEBA_SHOULDER, SEBA_SIT, sebaAndW6, standAt, STING_SHOULDER, W6_KNEEL, DROP, type Placement} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {paintScorpion} from '../scorpion';
import {Hand3DLayer} from '../hand3d-layer';
import {CREW3D, dryAnchors, paintHeadBand, SEBA_BAND} from '../village-cast';
import {paintSpotGround, paintSpotNear, scorpionAt, SCORP_LEN, sebaHand, STRIKE_TIP_SC} from '../b03-set';
import {DEG, easeInOut, easeOut, lin, mix2, mixV3, poseBlend} from '../village35';

const K_SC_STOP: YCam = {...LF_SC_CAM, yaw: 50 * DEG, f: 900};

// SCENES-R1.7. Seba squats on both feet and plants his right palm on the sand.
// He sits and clutches that wrist. W6 kneels beside him and supports his shoulder.
export const b03sh03Cam = (f: number): YCam => {
  if (f <= 524) return LF_SC_CAM;
  if (f <= 538) return mixYCam(LF_SC_CAM, K_SC_STOP, easeInOut(lin(f, 524, 538)));
  if (f <= 544) return K_SC_STOP;
  if (f <= 576) return mixYCam(K_SC_STOP, LF_SC_STING_CAM, easeInOut(lin(f, 544, 576)));
  if (f <= 580) return LF_SC_STING_CAM;
  if (f >= 611) return LF_SC_END_CAM;
  return mixYCam(LF_SC_STING_CAM, LF_SC_END_CAM, easeOut(lin(f, 580, 611)));
};

const SEBA_MARK: V3 = [-2.2, 0, 0.3], W6_MARK: V3 = [-1.5, 0, 0.3], W6_VIA: V3 = [-1.95, 0, 0.66];

/** The LF-SC-END clutch arms (sebaAndW6): RIGHT hand held at chin height in front of him, LEFT hand gripping its wrist, two-bone elbows low. */
const clutchArms = (c: YCam, d: {rShoulder: Pt; lShoulder: Pt; chin: number; headTop: number}, at: V3) => {
  const hh = d.chin - d.headTop, bn = 0.26 * camUnit(c, at);
  const elbow2 = (sh: Pt, to: Pt): Pt => {
    const dx = to[0] - sh[0], dy = to[1] - sh[1], dd = Math.min(Math.hypot(dx, dy), 1.98 * bn), a = dd / 2, h = Math.sqrt(Math.max(0, bn * bn - a * a));
    const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1), n1: Pt = [-uy, ux], n2: Pt = [uy, -ux], nn = n1[1] > n2[1] ? n1 : n2;
    return [sh[0] + ux * a + nn[0] * h, sh[1] + uy * a + nn[1] * h];
  };
  const rTo: Pt = [d.rShoulder[0] + 0.48 * hh, d.rShoulder[1] + 0.02 * hh], lTo: Pt = [rTo[0] - 0.08 * hh, rTo[1] + 0.3 * hh];
  return {rArm: {to: rTo, via: elbow2(d.rShoulder, rTo)}, lArm: {to: lTo, via: elbow2(d.lShoulder, lTo)}};
};
type ArmPx = {to: Pt; via?: Pt};
const mixArm = (a: ArmPx | undefined, b: ArmPx, u: number) => (a && a.via && b.via ? {to: mix2(a.to, b.to, u), via: mix2(a.via, b.via, u), exact: true} : {...b, exact: true});

const paintSeba = (p: Painter, c: YCam, f: number, t: number, key: string) => {
  const at = f < 604 ? SEBA_MARK : mixV3(SEBA_MARK, SEBA_SIT, easeInOut(lin(f, 604, 616)));
  const squat = easeInOut(lin(f, 546, 568)), sit = easeInOut(lin(f, 604, 616));
  const face = f < 580 ? 'neutral' : 'ouch';
  const yelp = f >= 608 && f < 618 ? {...EXPRESSIONS.ouch, mouth: 'shout' as const, open: 0.6} : undefined;
  let fig: Partial<FigPose> = sit > 0 ? poseBlend(c, CREW3D.W5, at, 'right', 'P35', 'P33', sit) : poseBlend(c, CREW3D.W5, at, 'right', 'P01', 'P35', squat);
  if (f < 568) fig = {...fig, walk: 0.25, stride: 0.45 * (1 - squat)};
  const base: FigureAtOpts = {at, view: 'right', pose: 'P01', face, faceState: yelp, t, seed: 36122};
  const d = dryAnchors(c, CREW3D.W5, {...base, fig});
  const hand = sebaHand(f);
  if (d && hand) {
    // the 3D forearm and hand cover his own: the painted arm stops at the elbow (upper arm only)
    const e = camPoint(c, hand.elbow);
    if (e) fig = {...fig, rArm: {to: e, via: mix2(d.rShoulder, e, 0.5), exact: true}};
  } else if (d && f >= 580) {
    const hh = d.chin - d.headTop;
    // the recoil: the stung hand up at the face, then into the clutch (f704-616)
    const up: ArmPx = {to: [d.rShoulder[0] + 0.35 * hh, d.rShoulder[1] - 0.25 * hh], via: [d.rShoulder[0] + 0.25 * hh, d.rShoulder[1] + 0.45 * hh]};
    const cl = clutchArms(c, d, at), k = lin(f, 604, 616);
    fig = {...fig, rArm: mixArm(up, cl.rArm, k), lArm: mixArm(fig.lArm as ArmPx | undefined, cl.lArm, k)};
  }
  const shaded = f >= 604 ? {...CREW3D.W5, outfit: {...CREW3D.W5.outfit, skirt: mixColor(CREW3D.W5.outfit.skirt ?? '#efe8d8', '#9c8a68', lin(f, 604, 626))}} : CREW3D.W5;
  const a = paintFigureAt(p, c, shaded, {...base, fig: {...fig, ...(sit > 0 ? {bend: 0.12 * sit} : {})}});
  if (a) { paintHeadBand(p, a, 0, 'right', SEBA_BAND, 36125); figRec(`${key}-W5`, a); }
  return a;
};

const distanceXZ = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[2] - b[2]);
const W6_FIRST_LEG = distanceXZ(W6_MARK, W6_VIA);
const W6_SECOND_LEG = distanceXZ(W6_VIA, W6_KNEEL);
const w6Walk = (f: number) => {
  const distance = lin(f, 591, 616) * (W6_FIRST_LEG + W6_SECOND_LEG);
  const at = distance < W6_FIRST_LEG
    ? mixV3(W6_MARK, W6_VIA, distance / W6_FIRST_LEG)
    : mixV3(W6_VIA, W6_KNEEL, (distance - W6_FIRST_LEG) / W6_SECOND_LEG);
  return {at, distance};
};

const paintW6 = (p: Painter, c: YCam, f: number, t: number, key: string) => {
  const {at, distance} = w6Walk(f);
  const k = easeInOut(lin(f, 616, 626));
  const returning = f >= 591, kneeling = f >= 616;
  const base: FigureAtOpts = {
    at, view: returning && !kneeling ? 'left' : 'right', pose: 'P01', face: returning ? 'worried' : 'neutral',
    t, seed: returning ? 36430 : 36115,
    fig: kneeling ? poseBlend(c, CREW3D.W6, at, 'right', 'P01', 'P34', k) : returning ? {run: distance / 1.6} : undefined,
  };
  if (f >= 620) {
    const seba = dryAnchors(c, CREW3D.W5, {at: SEBA_SIT, view: 'right', pose: 'P33', face: 'ouch', t, seed: 36410, fig: {bend: 0.12}});
    const w6 = dryAnchors(c, CREW3D.W6, base);
    if (seba && w6) {
      const hh = seba.chin - seba.headTop;
      const shoulder: Pt = [seba.rShoulder[0] - 0.12 * hh, seba.rShoulder[1] - 0.06 * hh];
      const arm = reachArm(w6.rShoulder, mix2(w6.rHand, shoulder, easeInOut(lin(f, 620, 624))), camUnit(c, at), 'right', 1);
      base.fig = {...base.fig, rArm: arm};
      MEASURE[key + '-W6-support'] = {gap: gap(arm.to, shoulder)};
    }
  }
  const a = paintFigureAt(p, c, CREW3D.W6, base);
  figRec(`${key}-W6`, a);
  return a;
};

export const paintB03SH03 = (p: Painter, L: number) => {
  const f = 520 + L, c = b03sh03Cam(f), t = Math.max(526, f) / 30, key = `B03-SH03-L${L}`;
  const sc = scorpionAt(f), hand = sebaHand(f);
  const w6At = w6Walk(f).at;
  MEASURE[key + '-W6-lens'] = {meters: Math.hypot(c.x - w6At[0], c.y - w6At[1], c.z - w6At[2])};
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 36401),
    standAt(p, c, key, 'W3', [-3.6, 0, 0.3], t, 36405),
    {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
    {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
    ...(f >= 581 ? [{at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }}] : []),
  ];
  if (sc) items.push({at: [sc.at[0], 0, sc.at[1]], draw: () => {
    const b = paintScorpion(p, c, {at: sc.at, heading: sc.heading, len: SCORP_LEN, walk: sc.walk, strike: sc.strike, tailLift: sc.tailLift, strikeTip: STRIKE_TIP_SC, seed: 36200, shadow: mixColor(DM.ground, DM.shadow, 0.35)});
    if (b) MEASURE[`${key}-scorpion`] = {x0: Math.round(b[0]), y0: Math.round(b[1]), x1: Math.round(b[2]), y1: Math.round(b[3]), w: Math.round(b[2] - b[0])};
  }});
  if (f >= 626) {
    // the LF-SC-END staging: Seba seated holding his RIGHT hand, W6 kneeling with his hand on Seba's shoulder
    SEBA_SHOULDER.pt = undefined;
    items.push(...sebaAndW6(p, c, key, t));
  } else {
    items.push({at: f < 604 ? SEBA_MARK : SEBA_SIT, draw: () => { paintSeba(p, c, f, t, key); }});
    items.push({at: w6At, draw: () => { paintW6(p, c, f, t, key); }});
  }
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], f < 604 ? SEBA_MARK : SEBA_SIT, w6At], {ground: () => paintSpotGround(p, c, 1 - lin(f, 580, 611))});
  paintSpotNear(p, c);
  if (hand) {
    // the upper arm (painted tube from the squat shoulder) and the 3D hand's contact shadow on the sand; the forearm and hand are the overlay
    paintTube(p, c, 36590, STING_SHOULDER, hand.elbow, 0.05, 0.042, CREW3D.W5.head.skin);
    handShadow(p, c, {...hand.hand, plane: 0, shadowAlpha: 0.3 * (1 - Math.min(1, hand.hand.wrist[1] / 0.4))}, 36860);
    const sk = macroSkeleton(hand.hand), mf = sk.fingers.middle, ix = sk.fingers.index;
    const target: V3 = [mf.joints[2][0] + mf.dorsal[1][0] * mf.radii[2], mf.joints[2][1] + mf.dorsal[1][1] * mf.radii[2], mf.joints[2][2] + mf.dorsal[1][2] * mf.radii[2]];
    const tg = camPoint(c, target), hp = [...Object.values(sk.fingers).flatMap((q) => q.joints), hand.hand.wrist].map((v) => camPoint(c, v)).filter((v): v is Pt => !!v);
    const hf = handFacing(c, hand.hand);
    MEASURE[`${key}-hand`] = {sting: tg ? tg.map(Math.round).join(',') : 'off', indexWidthPx: Math.round(2 * ix.radii[2] * camUnit(c, ix.joints[2])), y0: Math.round(Math.min(...hp.map((q) => q[1]))), y1: Math.round(Math.max(...hp.map((q) => q[1]))),
      x0: Math.round(Math.min(...hp.map((q) => q[0]))), x1: Math.round(Math.max(...hp.map((q) => q[0]))), shows: hf.shows, thumbOnScreen: hf.thumbOnScreen, wristY: Math.round(hand.hand.wrist[1] * 100) / 100};
  }
  if (sc && sc.strike > 0.99) {
    // the sting tip on screen at full strike (paintScorpion's own tip geometry is in `strikeTip` body lengths from the body centre)
    const fw: Pt = [Math.cos(sc.heading), Math.sin(sc.heading)], tip = camPoint(c, [sc.at[0] + fw[0] * STRIKE_TIP_SC[0] * SCORP_LEN, STRIKE_TIP_SC[1] * SCORP_LEN, sc.at[1] + fw[1] * STRIKE_TIP_SC[0] * SCORP_LEN]);
    if (tip) MEASURE[`${key}-stingTip`] = {x: Math.round(tip[0]), y: Math.round(tip[1])};
  }
  if (f < 580) insetFi(p, key, 3, 1);
  else insetFi(p, key, 5, lin(f, 581, 592));
};

export default defineEp35Plate('B03-SH03', {
  paper: DM.ground,
  paint: paintB03SH03,
  overlay: (L) => {
    const f = 520 + L, hand = sebaHand(f);
    if (!hand) return null;
    const c = b03sh03Cam(f), sc = scorpionAt(f);
    return createElement(Hand3DLayer, {cam: c, t: f / 30, arms: [{hand: hand.hand, elbow: hand.elbow}],
      over: sc ? (q: Painter) => { paintScorpion(q, c, {at: sc.at, heading: sc.heading, len: SCORP_LEN, walk: sc.walk, strike: sc.strike, tailLift: sc.tailLift, strikeTip: STRIKE_TIP_SC, seed: 36250, shadow: false, tailOnly: true}); } : undefined});
  },
  screen: (L) => createElement(Fragment, null, createElement(Chip, {text: 'แมงป่องต่อย', box: [611, 395, 1040, 455], L, on: 64})),
});
