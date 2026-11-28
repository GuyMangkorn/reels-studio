import {paintFigureAt} from '../../kit/figure-at';
import {paintFogBank49} from '../fog49';
import {openEyesT} from '../../kit/mid-hands';
import {syllableOpen} from '../../kit/activity-mouths';
import {rectPts} from '../../kit/draw';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {C, KONG} from '../cast49';
import {paintForestBack, paintHeroTree} from '../set-forest';
import {easeInOut, easeOut, lerp, lin, motionFig, orbit, rightOf, shot49} from '../shot49';

// B03-SH02 (Boss W5.2 hard; BOARD-R2; 60 f): the shifted angle (C179 risk fix): a higher reverse from behind the crooked tree, the trunk and
// the red ribbon big in the near foreground, Kong beyond in dense mist. He skids in (f0-12, heavy footstep f1), then gasp-recoils (kit
// `gasp-recoil` from f10: shock -> scared, arms up to P15, weight back) while he says "เห้ย… ต้นเดิมอีกแล้วเหรอ" (talk mouth f5-55).
// Fix R1 F-07 (C): f 1400 with an 80 px picture shift left (lead >= 640 px on every frame, test `tests/edu49-plates.test.ts`; ribbon and
// trunk in frame); a real skid: the root travels 0.5 m over f0-12 with the knees bent (`crouch`) and the torso leaning back against the slide,
// then the gasp-recoil (hands up, P15) from f10; the talk mouth opens wider (min 0.45).
// Casting: man-spiky, new: skid stop (front quarter, knees bent, weight back), then gasp-recoil, scared.
export const KONG_AT: V3 = [-0.55, 0, 1.65];
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 59));
  return {...orbit([-0.05, 0, 0.73], lerp(144, 154, u), lerp(2.5, 2.2, u), 1.65, 1400, 900, -10), cx: -80};
};
/** Skid: 0.5 m across the picture (along the opening camera's screen right, toward the tree), easing out to a stop at f12. */
export const SKID = 0.5;
export const skidAt = (f: number) => SKID * (1 - easeOut(lin(f, 0, 12)));
const SKID_DIR = rightOf(camAt(0));
export const kongAt = (f: number): V3 => { const s = skidAt(f); return [KONG_AT[0] - SKID_DIR[0] * s, 0, KONG_AT[2] - SKID_DIR[1] * s]; };
export const shot = shot49('B03-SH02', C.skyTop, (p, f) => {
  const c = camAt(f), t = 23.4 + f / 30, mt = Math.max(0, (f - 10) / 30);
  paintForestBack(p, c, {t, mist: 1.5, boulder: false, bush: false});
  const at = kongAt(f);
  const fig = motionFig(c, KONG, at, 'gasp-recoil', mt, {view: 'front', pose: 'P01', expression: 'scared'});
  // skid body: knees bent and the torso back against the slide while he decelerates (f0-12), easing up by f18
  const brace = 1 - easeInOut(lin(f, 10, 18)), a = camPoint(c, kongAt(0)), b = camPoint(c, KONG_AT);
  const slideDir = a && b ? Math.sign(b[0] - a[0]) || 1 : 1;
  const skid = {crouch: Math.max(fig.crouch ?? 0, 0.5 * brace), lean: (fig.lean ?? 0) - slideDir * 0.2 * brace};
  const talking = f >= 5 && f <= 55;
  const face = {...(fig.face ?? {}), look: [-0.55, 0.15] as [number, number], ...(talking ? {mouth: 'talk' as const, open: 0.45 + 0.55 * syllableOpen(t, KONG.seed)} : {})};
  paintFigureAt(p, c, KONG, {at, view: 'front', pose: 'P01', t: openEyesT(KONG.seed), shadow: {color: '#151c21', op: 80}, fig: {...fig, ...skid, face, quarter: 'left', quarterDeg: 25} as never});
  paintFogBank49(p, {y: 1100, height: 380, width: 1080, color: C.mistLight, density: 0.5, t: t + 2, seed: 6200});
  p.wash('#0e161c', 60, rectPts(-40, -40, 1120, 1960), 0.1, 0.2);
  paintHeroTree(p, c, 1400, {flutter: t, ribbonScale: 1});
});
