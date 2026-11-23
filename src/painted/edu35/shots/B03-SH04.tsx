import {createElement, Fragment} from 'react';
import type {FigPose} from '../../kit/cast';
import {clipPainter} from '../../kit/clip-circle';
import {ell, hardFill, inkLine, INK} from '../../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {liftFinger, type HandMacro} from '../../kit/hands';
import {handFacing} from '../../kit/hand-gestures';
import {drawMosquitoDot} from '../../kit/mosquito';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {wp as camPolyClip} from '../../kit/world';
import {basket, chisel, DM} from '../dm1';
import {biteAt, DROP, drawRestingMosquito, figRec, handShadow, insetFi, LF_SC_END_CAM, lineSet, malletOnGround, OFFICE, ringCam, ringHand, SEBA_SIT, sebaAndW6, standAt, W6_KNEEL, type Placement} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {Hand3DLayer} from '../hand3d-layer';
import {CREW3D, dryAnchors, paintHeadBand, SEBA_BAND} from '../village-cast';
import {paintSpotGround, paintSpotNear} from '../b03-set';
import {easeInOut, easeOut, lin, mixV3, poseBlend, unit2, walkOutAlong} from '../village35';

// SCENES-R1.7. The village end pose carries across the cut as the office ring opens.

const RING = {cx: 540, cy: 490, r: 320} as const;
export const ringR = (f: number) => (f < 641 ? 0 : f < 654 ? RING.r * easeOut(lin(f, 641, 654)) : f < 681 ? RING.r : RING.r * (1 - easeInOut(lin(f, 681, 688))));
const ringS = (f: number) => 1 + 0.05 * lin(f, 638, 690);

/** The office hand at f: the LF-RING skeleton with the index and middle fingertips lifting for the two scratches (f670, f675). */
export const officeHand = (f: number): HandMacro => {
  const scratch = Math.max(0, 1 - Math.abs(f - 670) / 2.5) + Math.max(0, 1 - Math.abs(f - 675) / 2.5);
  let h = ringHand();
  if (scratch > 0) { h = liftFinger(h, 'index', 0.9 * scratch); h = liftFinger(h, 'middle', 0.7 * scratch); }
  return h;
};

/** Seba and W6 walk-off: both rise f638–646, then the walk along OUT (W6 at Seba's near side, 0.2 m nearer the lens and a little ahead). */
const OUT = unit2(-1, 0.12), RATE = 1.68;
const W6_START: V3 = [SEBA_SIT[0] - 0.2, 0, SEBA_SIT[2] + 0.2];
export const walkers = (f: number) => {
  const rise = easeInOut(lin(f, 638, 646)), t = (f - 646) / 30;
  const ws = walkOutAlong(CREW3D.W5, SEBA_SIT, OUT, t, RATE, 5), w6 = walkOutAlong(CREW3D.W6, W6_START, OUT, t, RATE, 5);
  const w6at = f < 646 ? mixV3(W6_KNEEL, W6_START, rise) : w6.at;
  return {rise, seba: {at: f < 646 ? SEBA_SIT : ws.at, walk: f < 646 ? undefined : ws.walk, stride: ws.stride}, w6: {at: w6at, walk: f < 646 ? undefined : w6.walk, stride: w6.stride}};
};

/** Seba's clutch (RIGHT hand at the chest, LEFT gripping its wrist): the LF-SC-END formula of `sebaAndW6` (two-bone elbows kept low, bone
 *  0.26 m at his distance), mirrored when he faces left, so f638 → f639 does not pop. */
const clutch = (c: YCam, d: {rShoulder: Pt; lShoulder: Pt; chin: number; headTop: number}, at: V3, view: 'left' | 'right') => {
  const hh = d.chin - d.headTop, dir = view === 'right' ? 1 : -1, bn = 0.26 * camUnit(c, at);
  const elbow2 = (sh: Pt, to: Pt): Pt => {
    const dx = to[0] - sh[0], dy = to[1] - sh[1], dd = Math.min(Math.hypot(dx, dy), 1.98 * bn), a = dd / 2, h = Math.sqrt(Math.max(0, bn * bn - a * a));
    const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1), n1: Pt = [-uy, ux], n2: Pt = [uy, -ux], nn = n1[1] > n2[1] ? n1 : n2;
    return [sh[0] + ux * a + nn[0] * h, sh[1] + uy * a + nn[1] * h];
  };
  const rTo: Pt = [d.rShoulder[0] + dir * 0.48 * hh, d.rShoulder[1] + 0.02 * hh], lTo: Pt = [rTo[0] - dir * 0.08 * hh, rTo[1] + 0.3 * hh];
  return {rArm: {to: rTo, via: elbow2(d.rShoulder, rTo), exact: true}, lArm: {to: lTo, via: elbow2(d.lShoulder, lTo), exact: true}};
};

const officeInside = (q: Painter, f: number) => {
  const c = ringCam(ringS(f));
  const fl = (s: number, col: string, pts: V3[]) => { const k = camPolyClip(c, pts); if (k.length >= 3) hardFill(q, s, col, k); };
  fl(37499, '#5b6270', [[-80, -40, 9], [80, -40, 9], [80, -40, 60], [-80, -40, 60]]);
  fl(37500, OFFICE.desk, [[-80, 0, -60], [80, 0, -60], [80, 0, 9], [-80, 0, 9]]);
  fl(37501, OFFICE.deskShade, [[-80, 0, 5], [80, 0, 5], [80, 0, 9], [-80, 0, 9]]);
  fl(37502, OFFICE.deskEdge, [[-80, 0, 9], [80, 0, 9], [80, -3, 9], [-80, -3, 9]]);
  fl(37503, mixColor(OFFICE.paper, OFFICE.desk, 0.15), [[12, 0.05, -2], [30, 0.05, -6], [33, 0.05, 8], [15, 0.05, 9]]);
  fl(37510, OFFICE.keyLine, [[-40, 0, -6], [4, 0, -12], [4, 2, -12], [-40, 2, -6]]);
  fl(37511, OFFICE.key, [[-42, 2, -22], [2, 2, -28], [4, 2, -12], [-40, 2, -6]]);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 11; k++) {
    const x0 = -39 + k * 3.8 + (r % 2) * 0.9, z0 = -20 + r * 4.4 - k * 0.52;
    fl(37520 + r * 20 + k, OFFICE.keyTop, [[x0, 2.6, z0], [x0 + 3.1, 2.6, z0 - 0.42], [x0 + 3.1, 2.6, z0 + 3.4], [x0, 2.6, z0 + 3.82]]);
  }
  const mug = camPoint(c, [26, 9, -14]), mu = camUnit(c, [26, 9, -14]);
  if (mug) { hardFill(q, 37600, OFFICE.mug, ell(mug[0], mug[1] + 2.5 * mu, 4.2 * mu, 6.5 * mu, 20)); hardFill(q, 37601, mixColor(OFFICE.mug, '#ffffff', 0.25), ell(mug[0], mug[1], 4.2 * mu, 1.6 * mu, 20)); }
  handShadow(q, c, {...officeHand(f), plane: 0, shadowAlpha: 0.3}, 37730);
};

/** Flying mosquito (f659–663): from the ring's upper right to the bite point, a small dark dot (kit `drawMosquitoDot`, no trail). */
const flyAt = (f: number, bite: Pt): Pt | null => {
  if (f < 659 || f >= 663) return null;
  const u = easeInOut(lin(f, 659, 663)), s: Pt = [RING.cx + 230, RING.cy - 210];
  return [s[0] + (bite[0] - s[0]) * u + 14 * Math.sin(u * 9), s[1] + (bite[1] - s[1]) * u - 26 * Math.sin(u * Math.PI)];
};

export const paintB03SH04 = (p: Painter, L: number) => {
  const f = 638 + L, c = LF_SC_END_CAM, t = (L === 0 ? f - 1 : f) / 30, key = `B03-SH04-L${L}`;
  const w = walkers(f);
  const sebaFig = (): Partial<FigPose> => (w.seba.walk === undefined ? poseBlend(c, CREW3D.W5, w.seba.at, 'right', 'P33', 'P01', w.rise) : {walk: w.seba.walk, stride: w.seba.stride});
  const sebaView: 'left' | 'right' = f < 646 ? 'right' : 'left';
  let sebaShoulder: Pt | undefined;
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 36401),
    standAt(p, c, key, 'W3', [-3.6, 0, 0.3], t, 36405),
    {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
    {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
    {at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }},
    {at: w.seba.at, draw: () => {
      const base: FigureAtOpts = {at: w.seba.at, view: sebaView, pose: 'P01', face: 'ouch', t, seed: 36410, fig: sebaFig()};
      const d = dryAnchors(c, CREW3D.W5, base);
      if (!d) return;
      const a = paintFigureAt(p, c, {...CREW3D.W5, outfit: {...CREW3D.W5.outfit, skirt: '#9c8a68'}}, {...base, fig: {...base.fig, ...clutch(c, d, w.seba.at, sebaView), ...(f < 646 ? {bend: 0.12 * (1 - w.rise)} : {})}});
      if (a) { paintHeadBand(p, a, 0, sebaView, SEBA_BAND, 36415); figRec(`${key}-W5`, a); sebaShoulder = sebaView === 'left' ? a.lShoulder : a.rShoulder; }
    }},
    {at: w.w6.at, draw: () => {
      const view: 'left' | 'right' = f < 646 ? 'right' : 'left';
      const fig: Partial<FigPose> = w.w6.walk === undefined ? poseBlend(c, CREW3D.W6, w.w6.at, 'right', 'P34', 'P01', w.rise) : {walk: w.w6.walk, stride: w.w6.stride};
      const base: FigureAtOpts = {at: w.w6.at, view, pose: 'P01', face: 'worried', t, seed: 36430, fig};
      const d = dryAnchors(c, CREW3D.W6, base);
      // W6's near arm (profile left: his LEFT) round Seba's shoulder once they walk
      const hh6 = d ? d.chin - d.headTop : 0;
      const arm = !d || !sebaShoulder ? {} : view === 'left'
        ? {lArm: {to: sebaShoulder, via: [(d.lShoulder[0] + sebaShoulder[0]) / 2, (d.lShoulder[1] + sebaShoulder[1]) / 2 + 0.25 * hh6] as Pt, exact: true}}
        : {rArm: {to: [sebaShoulder[0] - 0.12 * hh6, sebaShoulder[1] - 0.06 * hh6] as Pt, via: [(d.rShoulder[0] + sebaShoulder[0]) / 2 - 0.02 * hh6, (d.rShoulder[1] + sebaShoulder[1]) / 2 + 0.28 * hh6] as Pt, exact: true}, nod: [0.06 * (1 - w.rise), 0.1 * (1 - w.rise)] as Pt};
      const a = paintFigureAt(p, c, {...CREW3D.W6, outfit: {...CREW3D.W6.outfit, skirt: '#cdbf9f'}}, {...base, fig: {...fig, ...arm}});
      figRec(`${key}-W6`, a);
    }},
  ];
  if (f < 639) items.splice(5, 2, ...sebaAndW6(p, c, key, t));
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], w.seba.at, w.w6.at], {ground: () => paintSpotGround(p, c, 0)});
  paintSpotNear(p, c);
  // the Fi inset fades out under the ring (G3A-5), f638–641
  const ia = 1 - lin(f, 638, 641);
  if (ia > 0) insetFi(ia < 1 ? p.layer(ia, 0) : p, key, 5, 1);
  // the ring
  const r = ringR(f);
  if (r > 1) {
    const outerR = r + (f < 681 ? 10 : 10 * r / RING.r);
    const rim = ell(RING.cx, RING.cy, outerR, outerR, 72);
    hardFill(p, 37900, '#c9a14a', rim);
    hardFill(p, 37901, OFFICE.desk, ell(RING.cx, RING.cy, r, r, 72));
    officeInside(clipPainter(p, RING.cx, RING.cy, r), f);
    inkLine(p, 37902, rim, {color: mixColor('#c9a14a', INK, 0.5), weight: 0.6, closed: true, still: true});
    const rc = ringCam(ringS(f)), bite = camPoint(rc, biteAt(ringHand())), hf = handFacing(rc, officeHand(f));
    MEASURE[`${key}-ring`] = {d: Math.round(2 * r), bite: bite ? bite.map(Math.round).join(',') : 'off', pxPerCm: Math.round(camUnit(rc, biteAt(ringHand())) * 10) / 10, shows: hf.shows, thumbOnScreen: hf.thumbOnScreen};
  }
  MEASURE[`${key}-walkers`] = {sebaX: Math.round((camPoint(c, w.seba.at) ?? [NaN])[0]), w6X: Math.round((camPoint(c, w.w6.at) ?? [NaN])[0])};
};

export default defineEp35Plate('B03-SH04', {
  paper: DM.ground,
  paint: paintB03SH04,
  overlay: (L) => {
    const f = 638 + L, r = ringR(f);
    if (r <= 1) return null;
    const c = ringCam(ringS(f)), h = officeHand(f), b3 = biteAt(ringHand());
    return createElement(Hand3DLayer, {cam: c, t: f / 30, ink: 0.16, clip: {cx: RING.cx, cy: RING.cy, r},
      arms: [{hand: h, elbow: h.elbow!, shoulder: h.sleeve!.to, sleeve: OFFICE.shirt, cuff: h.sleeve!.cuff}],
      over: (q: Painter) => {
        const bite = camPoint(c, b3), bu = camUnit(c, b3);
        if (!bite) return;
        const fly = flyAt(f, bite);
        if (fly) drawMosquitoDot(q, 37725, fly, 10, [1, -0.4], 0);
        if (f >= 663 && f < 677) drawRestingMosquito(q, 37700, bite, bu);
        if (f >= 677) { hardFill(q, 37720, '#f3c9b4', ell(bite[0], bite[1], 0.55 * bu, 0.4 * bu, 14)); hardFill(q, 37721, '#e0707a', ell(bite[0], bite[1], 0.24 * bu, 0.19 * bu, 12)); }
      }});
  },
  screen: (L) => {
    const f = 638 + L, a = 1 - lin(f, 638, 641);
    return a > 0 ? createElement(Fragment, null, createElement(Chip, {text: 'แมงป่องต่อย', box: [720, 395, 1040, 455], L: 999, on: 0, opacity: a})) : null;
  },
});
