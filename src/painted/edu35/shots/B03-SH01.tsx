import {createElement, Fragment} from 'react';
import {reachArm} from '../action35';
import {camPoint, camUnit} from '../../kit/ycam';
import {H} from '../../kit/cast';
import {hardFill, inkLine, openHandParts} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {HEAD_SPAN} from '../../kit/head';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {ramp, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import type {YCam} from '../../kit/ycam';
import {basket, chisel, DM, longShadow} from '../dm1';
import {figRec, insetFi, lineSet, standAt, type Placement} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {CREW3D, dryAnchors, LINEN, paintHeadBand} from '../village-cast';
import {camKeys, DEG, lin, poseBlend, unit2, walkOutAlong} from '../village35';

// SCENES-R1.6. W2 clutches his stomach and leaves. W4 sets down the chisel, holds his left hand near the band, and turns to leave.

const cam = (f: number): YCam => camKeys([
  [393, {x: -6.4, y: 1.15, z: 3.2, yaw: 40.0 * DEG, f: 1000, hy: 650}],
  [410, {x: -6.2, y: 1.15, z: 3.27, yaw: 40.7 * DEG, f: 1000, hy: 650}],
  [446, {x: -6.05, y: 1.15, z: 3.32, yaw: 41.3 * DEG, f: 1000, hy: 650}],
], f);

const W2_AT: V3 = [-4.3, 0, 0.3], W4_AT: V3 = [-2.9, 0, 0.3];
const CHISEL_AT: V3 = [-2.9, 0, 0.32];
// Vertex 14 of the basket cylinder's top ring and the centre of the wooden chisel handle.
const RIM: V3 = [W2_AT[0] + 0.23 * Math.cos(14 / 16 * 6.283), 0.26, W2_AT[2] + 0.23 * Math.sin(14 / 16 * 6.283)];
const HANDLE: V3 = [CHISEL_AT[0] - 0.17, 0.01, CHISEL_AT[2] + 0.015];

const blendPoint = (from: Pt, to: Pt, u: number): Pt => [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
const distance = (a: Pt, b: Pt) => Number(Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(2));
const paintPlacedChisel = (p: Painter, c: YCam, floor: Pt, grip: Pt, angle: number) => {
  const b = p.brush;
  b.push();
  b.translate(grip[0], grip[1]); b.rotate(angle); b.translate(-floor[0], -floor[1]);
  chisel(p, c, 35874, CHISEL_AT);
  b.pop();
};
/** Walk-off direction (world x, z): toward screen left and a little toward the lens, in front of the line (W1, W3 stay at z 0.3). */
const OUT_DIR = unit2(-0.78, 0.62);
/** The kit walk played 1.5 x so W2 clears frame left by about f431 (27 f after his turn; the sheet's out-by frame). */
const RATE = 1.5;
const W4_DIR = unit2(-0.94, -0.34), W4_RATE = 1;
const W4_DIP = 0.03 * HEAD_SPAN / (H * (CREW3D.W4.headScale ?? 1));

export const w2State = (f: number) => {
  if (f < 404) return {at: W2_AT, view: 'right' as const, bendU: lin(f, 393, 400)};
  if (f === 404) return {at: W2_AT, view: 'front' as const, bendU: 1};
  const w = walkOutAlong(CREW3D.W2, W2_AT, OUT_DIR, (f - 404) / 30, RATE);
  return {at: w.at, view: 'left' as const, bendU: 1, walk: w.walk, stride: w.stride};
};
export const w4State = (f: number) => {
  if (f < 412) return {at: W4_AT, view: 'right' as const, bend: 0.42 * (lin(f, 406, 409) - lin(f, 409, 412))};
  if (f < 424) return {at: W4_AT, view: 'front' as const, bend: 0};
  const w = walkOutAlong(CREW3D.W4, W4_AT, W4_DIR, (f - 424) / 30, W4_RATE);
  return {at: w.at, view: 'left' as const, bend: 0, walk: w.walk, stride: w.stride};
};

export const paintB03SH01 = (p: Painter, L: number) => {
  const f = 393 + L, c = cam(f), t = f / 30, key = `B03-SH01-L${L}`;
  const s2 = w2State(f), s4 = w4State(f);
  const floorHandle = camPoint(c, HANDLE);
  const items: Placement[] = [
    standAt(p, c, key, 'W1', [-5.0, 0, 0.3], t, 35830),
    standAt(p, c, key, 'W3', [-3.6, 0, 0.3], t, 35837),
    standAt(p, c, key, 'W5', [-2.2, 0, 0.3], t, 35844),
    standAt(p, c, key, 'W6', [-1.5, 0, 0.3], t, 35851),
    ...(L >= 16 ? [{at: CHISEL_AT, draw: () => chisel(p, c, 35874, CHISEL_AT)}] : []),
    // W2 braces his belly, lowers onto both feet for the rim and turns as he lets go.
    {at: s2.at, draw: () => {
      const arms = poseBlend(c, CREW3D.W2, s2.at, s2.view, 'P01', 'P42', s2.bendU);
      const base: FigureAtOpts = {at: s2.at, view: s2.view, pose: 'P01', face: 'worried', t, seed: 35858,
        fig: {...arms, bend: 0.28 * s2.bendU, ...(s2.walk !== undefined ? {walk: s2.walk, stride: s2.stride} : {})}};
      const set = ramp(L, 5, 9) * (1 - ramp(L, 11, 16));
      const rim = camPoint(c, RIM);
      const d = set > 0 && rim ? dryAnchors(c, CREW3D.W2, base) : null;
      if (d && rim) {
        const u = camUnit(c, s2.at);
        const crouch = 0.68 * ramp(L, 5, 8) * (1 - 0.11 * ramp(L, 8, 11)) * (1 - ramp(L, 11, 16));
        const fig = {...base.fig, crouch};
        const down = dryAnchors(c, CREW3D.W2, {...base, fig});
        if (down) {
          const belly = (hand: Pt): Pt => [hand[0], hand[1] + 0.4 * u * set];
          const target = blendPoint(belly(d.rHand), rim, set);
          const right = reachArm(down.rShoulder, target, u, 'right', target[0] > down.rShoulder[0] ? 1 : -1);
          const [sx, sy] = down.lShoulder;
          const facing = s2.view === 'right' ? 1 : -1;
          const left = {
            to: blendPoint(d.lHand, [sx + facing * 0.13 * u, sy + 0.28 * u], set),
            via: [sx - facing * 0.06 * u, sy + 0.24 * u] as Pt,
            exact: true, flatFist: true, fist: mittenThumbSide('left', 'back'),
          };
          base.fig = {...fig, rArm: right, lArm: left};
          MEASURE[`${key}-basket`] = {hand: 'right', rim: rim.map(Math.round).join(','), gap: distance(right.to, rim)};
        }
      }
      const a = paintFigureAt(p, c, CREW3D.W2, base);
      figRec(`${key}-W2`, a);
    }},
    // At the shared ground mark, the basket's opaque body covers W2's shins.
    {at: W2_AT, draw: () => basket(p, c, 35870, W2_AT)},
    // W4: the chisel down, the turn, the walk-off with the LEFT hand at the linen band over his eye
    {at: s4.at, draw: () => {
      const base: FigureAtOpts = {at: s4.at, view: s4.view, pose: 'P01', face: f >= 404 ? 'tired' : 'neutral', t, seed: 35880, fig: {bend: s4.bend, nod: [0, W4_DIP * (lin(f, 424, 426) - lin(f, 426, 428))], ...(s4.walk !== undefined ? {walk: s4.walk, stride: s4.stride} : {})}};
      let fig = base.fig;
      if (L <= 18) fig = {...fig, crouch: 0.89 * ramp(L, 9, 13) * (1 - ramp(L, 13, 19))};
      let chiselGrip: Pt | undefined;
      let openArm: ReturnType<typeof reachArm> | undefined;
      let paintGrip: ((q: Painter) => void) | undefined;
      if (L < 17 && floorHandle) {
        const d = dryAnchors(c, CREW3D.W4, {...base, fig});
        if (d) {
          const u = camUnit(c, s4.at);
          const release: Pt = [floorHandle[0], floorHandle[1] - 30];
          const lower = ramp(L, 8, 13);
          const carry: Pt = [d.rShoulder[0] + 0.11 * u, d.rShoulder[1] + 0.44 * u];
          const target = L <= 13 ? blendPoint(carry, release, lower) : blendPoint(release, carry, ramp(L, 13, 17));
          const arm = reachArm(d.rShoulder, target, u, 'right', 1);
          if (L <= 13) {
            fig = {...fig, rArm: {...arm, onFlatFist: (draw) => { paintGrip = draw; }}};
            chiselGrip = arm.to;
          } else {
            fig = {...fig, rArm: {...arm, noHand: true}};
            openArm = arm;
            if (L < 16) chiselGrip = blendPoint(release, floorHandle, ((L - 13) / 3) ** 2);
          }
          MEASURE[`${key}-chisel`] = {held: Number(L <= 13), gap: L <= 13 && chiselGrip ? distance(arm.to, chiselGrip) : -1,
            aboveGround: chiselGrip ? Number((floorHandle[1] - chiselGrip[1]).toFixed(2)) : 0,
            upperBone: distance(d.rShoulder, arm.via!), foreBone: distance(arm.via!, arm.to)};
        }
      }
      if (f >= 410 && f < 424) {
        const d = dryAnchors(c, CREW3D.W4, {...base, fig});
        if (d) {
          const hh = d.chin - d.headTop;
          fig = {...fig, lArm: {...reachArm(d.lShoulder, [d.head[0] + 0.35 * hh, d.head[1] + 0.3 * hh], camUnit(c, s4.at), 'left', 1), flatFist: false}};
        }
      }
      const a = paintFigureAt(p, c, CREW3D.W4, {...base, fig, held: (q, _, u) => {
        if (floorHandle && chiselGrip) paintPlacedChisel(q, c, floorHandle, chiselGrip, -0.32 * (1 - ramp(L, 12, 16)));
        paintGrip?.(q);
        if (openArm?.via) {
          const [x, y] = openArm.to, [ex, ey] = openArm.via;
          const hand = openHandParts(openArm.to, Math.atan2(y - ey, x - ex), u, mittenThumbSide('right', 'palm'));
          hardFill(q, 35885, CREW3D.W4.head.skin, hand.palm);
          inkLine(q, 35886, hand.palm, {color: '#725039', weight: 0.65});
          [...hand.creases, hand.thumbCrease].forEach((pts, i) => inkLine(q, 35887 + i, pts, {color: '#896047', weight: 0.5, closed: false}));
        }
      }});
      if (a) paintHeadBand(p, a, 0, s4.view, LINEN, 35890, {eye: true});
      figRec(`${key}-W4`, a);
    }},
  ];
  lineSet(p, c, t, key, items, [[-5.0, 0, 0.3], [-3.6, 0, 0.3], [-2.2, 0, 0.3], [-1.5, 0, 0.3]], {ground: () => {
    longShadow(p, c, 35824, s2.at, 1.7, 0.2, 50);
    longShadow(p, c, 35826, s4.at, 1.66, 0.2, 50);
  }});
  // Fi inset: row 2's red reason f393–401 (ป่วย), row 3's f410–421 (ตาเจ็บ); B03-SH03 starts at rows 3 complete (LF-SC)
  if (f < 410) insetFi(p, key, 2, lin(f, 393, 401));
  else insetFi(p, key, 3, lin(f, 410, 421));
  const chins = Object.entries(MEASURE).filter(([k]) => k.startsWith(key) && typeof MEASURE[k].chin === 'number').map(([k, v]) => `${k.slice(key.length + 1)}:${v.chin}`);
  MEASURE[`${key}-chins`] = {chins: chins.join(' ')};
};

export default defineEp35Plate('B03-SH01', {
  paper: DM.ground,
  paint: paintB03SH01,
  screen: (L) => {
    const f = 393 + L;
    return createElement(Fragment, null,
      f < 410 ? createElement(Chip, {text: 'ป่วย', box: [740, 395, 1040, 455], L: f, on: 395}) : createElement(Chip, {text: 'ตาเจ็บ', box: [740, 395, 1040, 455], L: f, on: 410}));
  },
});
