import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {gap, reachArm} from '../action35';
import {paintSpotGround, paintSpotNear} from '../b03-set';
import {basket, chisel, DM} from '../dm1';
import {DROP, figRec, insetFi, lineSet, malletOnGround, standAt, SUP_AT, type Placement} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {CREW3D, dryAnchors, paintCollar, paintStaff, SUPERIOR3D} from '../village-cast';
import {DEG, easeInOut, lin, mix2, mixV3, unit2, walkOutAlong} from '../village35';

const W3: V3 = [-3.6, 0, 0.3];
const KEY = 'B04-SH01';
const ENTRY: V3 = [-7.6, 0, 0.75];
const OUT = unit2(-1, -0.24);
const EXIT_RATE = 1.5;

// The superior plants his staff with his left hand, calls W3 with his right, then leads him left.
// W3 bends over both feet, grips the rim with his right hand and stows the mallet, then steadies the shoulder basket with his left.
export default defineEp35Plate(KEY, {
  paper: DM.ground,
  paint: (p, L) => {
    const f = L + 690, t = f / 30, k = L / 79;
    const c: YCam = {x: -6.8 - 0.3 * k, y: 1.15, z: 3.6, yaw: (28 - 6 * k) * DEG, f: 1000, hy: 700};
    const walkingOut = f >= 741, view = walkingOut ? 'left' : 'right';
    const follows = f >= 744, w3View = follows ? 'left' : 'right';
    const leave = (f - 741) / 30;
    const supWalk = walkOutAlong(SUPERIOR3D, SUP_AT, OUT, leave, EXIT_RATE, 6);
    const w3Walk = walkOutAlong(CREW3D.W3, W3, OUT, (f - 744) / 30, EXIT_RATE, 6);
    const sup = walkingOut ? supWalk.at : mixV3(ENTRY, SUP_AT, lin(f, 702, 728));
    const w3 = w3Walk.at;
    const bend = easeInOut(lin(f, 728, 735)) * (1 - easeInOut(lin(f, 735, 741)));
    const supBase: FigureAtOpts = {at: sup, view, pose: 'P01', face: 'neutral', seed: 36700, t,
      fig: walkingOut ? {walk: supWalk.walk, stride: supWalk.stride} : f >= 702 && f < 728 ? {walk: (f - 702) / 13, stride: 0.9} : {}};
    const w3Base: FigureAtOpts = {at: w3, view: w3View, pose: 'P01', face: 'neutral', seed: 36620, t,
      fig: follows ? {walk: w3Walk.walk, stride: w3Walk.stride} : {bend: (0.35 + 0.23 * bend) * (bend > 0 ? 1 : 0), squat: 0.7 * easeInOut(lin(f, 728, 731)) * (1 - easeInOut(lin(f, 735, 741)))}};
    const wd = dryAnchors(c, CREW3D.W3, w3Base);
    const items: Placement[] = [
      standAt(p, c, KEY, 'W1', [-5, 0, 0.3], t, 36401),
      {at: [-4.3, 0, 0.3], draw: () => basket(p, c, 35870, [-4.3, 0, 0.3])},
      {at: [-2.9, 0, 0.32], draw: () => chisel(p, c, 35874, [-2.9, 0, 0.32])},
      {at: DROP, draw: () => { chisel(p, c, 36450, DROP); malletOnGround(p, c, 36452, [DROP[0] + 0.12, 0, DROP[2] - 0.12]); }},
    ];
    const back = easeInOut(lin(f, 690, 728)), w6: V3 = mixV3([-2.43, 0, 0.3], [-1.5, 0, 0.3], back);
    items.push(standAt(p, c, KEY, 'W6', w6, t, 36605, {view: 'right', fig: f < 728 ? {walk: L / 16, stride: 0.45} : {}}));
    if (wd) items.push({at: w3, draw: () => {
      const u = camUnit(c, w3), pick = easeInOut(lin(f, 735, 741));
      const groundBasket: V3 = [W3[0] + 0.16, 0, W3[2] + 0.16];
      const groundMallet: V3 = [W3[0] - 0.18, 0, W3[2] - 0.13];
      if (f < 730) {
        basket(p, c, 36640, groundBasket);
        malletOnGround(p, c, 36630, groundMallet);
        figRec(KEY + '-W3', paintFigureAt(p, c, CREW3D.W3, w3Base));
        return;
      }
      const direction = follows ? -1 : 1;
      const rim = camPoint(c, [groundBasket[0], 0.26, groundBasket[2]]);
      if (!rim) return;
      const shoulder: Pt = [wd.rShoulder[0] + direction * 0.1 * u, wd.rShoulder[1] + 0.04 * u];
      const target = mix2(rim, shoulder, pick);
      const right = reachArm(wd.rShoulder, target, u, 'right', direction);
      const steady: Pt = [right.to[0] - direction * 0.11 * u, right.to[1] + 0.025 * u];
      const left = reachArm(wd.lShoulder, mix2(wd.lHand, steady, easeInOut(lin(f, 737, 739))), u, 'left', direction);
      let redraw: ((q: typeof p) => void) | undefined;
      const a = paintFigureAt(p, c, CREW3D.W3, {...w3Base, fig: {...w3Base.fig,
        rArm: {...right, onFlatFist: (draw) => { redraw = draw; }}, lArm: left}});
      if (!a) return;
      const [x, y] = a.rHand;
      const rimY = y, halfW = 0.16 * u, h = 0.23 * u;
      const pts: Pt[] = [[x - halfW, rimY], [x + halfW, rimY], [x + halfW * 0.8, rimY + h], [x - halfW * 0.8, rimY + h]];
      hardFill(p, 36640, '#c49a5a', pts);
      hardFill(p, 36641, '#d0ad77', ell(x, rimY, halfW, 0.035 * u, 16));
      inkLine(p, 36648, [[x - 0.08 * u, rimY], [x + 0.08 * u, rimY - 0.008 * u]], {color: DM.woodDark, weight: 1.2, still: true});
      for (let row = 1; row <= 3; row++) inkLine(p, 36642 + row, [[x - halfW * 0.86, rimY + row * h / 4], [x + halfW * 0.86, rimY + row * h / 4]], {color: '#8a6a3a', weight: 0.45, still: true});
      redraw?.(p);
      figRec(KEY + '-W3', a);
      MEASURE[KEY + '-tools'] = {basketGrip: gap(a.rHand, [x, rimY]), rimOffset: gap(a.rHand, target), steadyGap: f >= 739 ? gap(a.lHand, steady) : -1, malletStowed: 1, bend, view: w3View};
    }});
    if (f >= 702) items.push({at: sup, draw: () => {
      const a = dryAnchors(c, SUPERIOR3D, supBase);
      const butt = camPoint(c, [sup[0] + 0.26, 0, sup[2] - 0.1]);
      if (!a || !butt) return;
      const u = camUnit(c, sup);
      const staffLift = f < 728 ? 0.08 * u : 0.045 * u * (walkingOut ? Math.abs(Math.sin(supWalk.walk * Math.PI)) : 0);
      const right = a.rShoulder, left = a.lShoulder;
      const staff = reachArm(left, [butt[0], left[1] + 0.42 * u], u, 'left', 1);
      const beckon = Math.sin(Math.PI * lin(f, 728, 737)) ** 2;
      const hand = [right[0] + (0.02 + 0.31 * beckon) * u, right[1] + (0.46 - 0.34 * beckon) * u] as Pt;
      const free = reachArm(right, hand, u, 'right', 1, 'palm');
      paintStaff(p, staff.to, butt[1] - staffLift, u, 36710, 0.62);
      const actor = paintFigureAt(p, c, SUPERIOR3D, {...supBase, fig: {...supBase.fig, lArm: staff,
        rArm: {...free, ...(beckon > 0.05 ? {open: mittenThumbSide('right', 'palm')} : {})}}});
      if (!actor) return;
      paintCollar(p, actor, u, view, 36720);
      figRec(KEY + '-SUPERIOR', actor);
      MEASURE[KEY + '-staff'] = {lift: Math.round(staffLift), butt: Math.round(butt[1] - staffLift),
        tiltPx: 0};
    }});
    const w3Center = camPoint(c, w3);
    const supCenter = camPoint(c, sup);
    MEASURE[KEY + '-exit'] = {w3X: Math.round(w3Center?.[0] ?? -999), superiorX: Math.round(supCenter?.[0] ?? -999)};
    lineSet(p, c, t, KEY, items, [[-5, 0, 0.3], w3, sup, w6], {ground: () => paintSpotGround(p, c, 0)});
    paintSpotNear(p, c);
    if (f >= 735) insetFi(p, KEY, 6, lin(f, 735, 745));
  },
  screen: (L) => <Chip text="ทำงานให้เจ้านาย" box={[680, 395, 1040, 455]} L={L} on={46} />,
});
