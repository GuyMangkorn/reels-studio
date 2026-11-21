import {ANIMALS, drawAnimal, type AnimalDef, type AnimalPose} from '../kit/animals';
import {bodyFrame, type CastDef} from '../kit/cast';
import {ell, hardFill} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import type {Painter, Pt} from '../kit/painter';
import type {AnyPoseId} from '../kit/poses';
import {chairSpec} from '../kit/props';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintStudio} from './blockout';
import {paintSwivelChair} from './chair';
import {orbitCam, type LookDef} from './looks';
import {MEASURE} from './measure';

// EDU-EP34 W3 group 1 character and element stills (Film, 2026-11-21).
// BHUM (ภูมิ) `new: boy-teen-th + new: home-teen` (VD34-06; Q1 closed by the user 2026-11-21: home clothes, barefoot): a Thai boy about 14,
// 1.58 m on the kit's four-head canon (head 0.395 m = headScale 0.93), thin frame, tan skin, short black hair with a side-swept fringe (kit cut `crop`; W3 pick over `spiky`, which read as anime spikes, and `bowl`, which read 9 years old), round eyes;
// an oversized faded cobalt tee, black knee shorts, bare feet (kit `shorts` with a skin "sock" and skin "shoes": no sock or shoe is drawn).
// NEIGHBOUR cat `cat-gray-tabby + new: tail-stub` (VD34-05): kit drawing with the tail drawn to a 0.05 m stub through `tailTo`.

export const BHUM_SKIN = '#c98f62';
export const BHUM: CastDef = {
  height: 1.58, headScale: 0.93, armScale: 0.9, seed: 34300,
  head: {sideDetail: true, skin: BHUM_SKIN, hair: '#151311', cut: 'crop', look: {lash: false, eye: 'round', nose: 'button', brow: 'tapered', browDrop: 0.05, mouth: 'line', iris: '#2e2019'}},
  outfit: {shoulder: 0.36, shirt: '#4265ad', sleeve: '#4265ad', longSleeves: false, pants: '#232328', shoes: BHUM_SKIN, shorts: {sock: BHUM_SKIN}},
};

/** The neighbour's cat (kit grey tabby, `soft` drawing as the EP32 cat polish). */
export const STUB_CAT: AnimalDef = {...ANIMALS['cat-gray-tabby'], soft: true};
/** `new: tail-stub`: the kit tail pulled to a short pom just behind the rump (forward, up metres from the ground point, profile). */
export const stubTail = (state: 'sit' | 'stand' | 'lie'): [number, number] => (state === 'sit' ? [-0.13, 0.075] : state === 'lie' ? [-0.2, 0.07] : [-0.19, 0.24]);

export const paintStubCat = (p: Painter, c: YCam, at: V3, pose: AnimalPose, t: number, seed = 34500) => {
  const g = camPoint(c, at);
  if (!g) return null;
  const u = camUnit(c, at);
  const state = pose.state ?? 'stand';
  const anchors = {};
  const sh = ell(g[0], g[1], 0.17 * u, 0.035 * u, 16);
  hardFill(p, seed - 1, '#a59a88', sh);
  drawAnimal(p, seed, STUB_CAT, g, u, {...pose, tailTo: pose.view === 'front' ? undefined : stubTail(state)}, t, anchors);
  return {g, u, top: g[1] - (state === 'sit' ? 0.33 : 0.27) * u};
};

const figH = (id: string, name: string, a: {top: number; bottom: number; headTop: number; chin: number} | null) => {
  if (!a) return;
  MEASURE[id] = {...(MEASURE[id] ?? {}), [`${name} h px`]: Math.round(a.bottom - a.top), [`${name} heads`]: Math.round(((a.bottom - a.headTop) / (a.chin - a.headTop)) * 100) / 100};
};

/** TT01: ภูมิ in four views standing (front, right, back, left), then seated on the swivel chair: front (P31 feet down) and profile with
 *  the feet up (kit `P33` floor-sit lifted onto the seat: knees raised, bare feet off the floor; the brief's `new: feet-up-seated` stand-in). */
const tt01 = (): LookDef => {
  const top: YCam = {x: 0, y: 0.85, z: 4, yaw: 0, f: 2076, hy: 520};
  return {shot: 'TT01', cam: top, t: 1.0, paper: '#d9d2c4', label: 'TT01 ภูมิ · boy-teen-th + home-teen', paint: (p) => {
    paintStudio(p, top, 0, 1080, 0, 1000, 961);
    const views = ['front', 'right', 'back', 'left'] as const;
    views.forEach((v, i) => {
      const c: YCam = {...top, cx: -405 + i * 270};
      const a = paintFigureAt(p, c, BHUM, {at: [0, 0, 0], view: v, pose: 'P01', face: 'neutral', t: 1.0, seed: 34310 + i * 7});
      if (a) figH('TT01', v, a);
    });
    // seated row
    const sc: YCam = {x: 0, y: 0.6, z: 3, yaw: 0, f: 1900, hy: 1480};
    paintStudio(p, sc, 0, 1080, 1000, 1920, 1860);
    // front: chair facing the camera, P31
    {
      const c: YCam = {...sc, cx: -300};
      const seat = chairSpec(BHUM, 'front').seatV;
      paintSwivelChair(p, c, {at: [0, 0, 0], facing: [0, 1], seat, part: 'back'});
      const a = paintFigureAt(p, c, BHUM, {at: [0, 0, 0.04], view: 'front', pose: 'P31', face: 'smug', t: 1.0, seed: 34340, shadow: false});
      paintSwivelChair(p, c, {at: [0, 0, 0], facing: [0, 1], seat, part: 'front'});
      if (a) figH('TT01', 'seated front', a);
    }
    // profile, feet up: P33 (floor sit, knees up, arms round the shins) lifted so the hips sit on the seat
    {
      const c: YCam = {...sc, cx: 300};
      const seat = chairSpec(BHUM, 'right').seatV;
      const fs = bodyFrame(BHUM, {view: 'right', floorSit: 1});
      const lift = seat + 0.05 - fs.hipV;
      const hipFwd = fs.hipU;
      paintSwivelChair(p, c, {at: [-0.3, 0, 0], facing: [1, 0], seat, part: 'back'});
      const a = paintFigureAt(p, c, BHUM, {at: [-0.3 - hipFwd - 0.04, 0, 0], view: 'right', pose: 'P33' as AnyPoseId, face: 'surprised', t: 1.0, seed: 34350, shadow: false, fig: {lift, noShadow: true}});
      paintSwivelChair(p, c, {at: [-0.3, 0, 0], facing: [1, 0], seat, part: 'front'});
      if (a) figH('TT01', 'feet-up profile', a);
      MEASURE.TT01 = {...MEASURE.TT01, 'feet-up lift m': Math.round(lift * 100) / 100, 'seat m': Math.round(seat * 100) / 100};
    }
  }};
};

/** PR01: the swivel chair (`new: swivel-chair-office`) three-quarter at C1, the stub-tailed neighbour cat sitting beside it for scale (profile,
 *  stub toward the lens side), a plain studio floor. Chair seat at the kit seat height for ภูมิ (stylised, DF-20261116-painted-seated-card-low-in-cabin). */
const pr01 = (): LookDef => {
  const cam = orbitCam([0.22, 0.45, 0.05], -28, 1.9, 0.45, 2000, 1000);
  return {shot: 'PR01', cam, t: 1.2, paper: '#d9d2c4', label: 'PR01 swivel-chair-office + cat-gray-tabby tail-stub', paint: (p) => {
    p.flat('#d9d2c4', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
    const fl = [[-3, 0, -3], [3, 0, -3], [3, 0, 3], [-3, 0, 3]].map((v) => camPoint(cam, v as V3)).filter((q): q is Pt => !!q);
    if (fl.length >= 3) hardFill(p, 34601, '#c8bfae', fl);
    const seat = chairSpec(BHUM, 'front').seatV;
    paintSwivelChair(p, cam, {at: [0, 0, 0], facing: [Math.sin(-25 * Math.PI / 180), Math.cos(-25 * Math.PI / 180)], seat});
    const s = paintStubCat(p, cam, [0.62, 0, 0.25], {view: 'right', state: 'sit'}, 1.2);
    if (s) MEASURE.PR01 = {...MEASURE.PR01, 'stub cat sit h px': Math.round(s.g[1] - s.top)};
    MEASURE.PR01 = {...MEASURE.PR01, 'seat m': Math.round(seat * 100) / 100};
  }};
};

export const ELEMENT_LOOKS: Record<string, () => LookDef> = {TT01: tt01, PR01: pr01};
