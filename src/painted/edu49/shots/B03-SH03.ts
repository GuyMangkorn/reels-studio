import {paintFigureAt} from '../../kit/figure-at';
import {paintFogBank49} from '../fog49';
import {openEyesT} from '../../kit/mid-hands';
import {rectPts} from '../../kit/draw';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {paintForestBack, paintForestFront} from '../set-forest';
import {easeInOut, lerp, lin, motionFig, orbit, shot49} from '../shot49';

// B03-SH03 (Boss W5.2 hard; BOARD-R2; 80 f): push-in on Kong, terrified, arms pulled in tight (P12 tense, held), the kit `look-around`
// (eyes then head: left, front, right) from f6, cold mist swirling round his shoulders. Casting: man-spiky, look-around, terrified (P12).
export const KONG_AT: V3 = [-1.6, 0, 1.8];
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 79));
  return orbit(KONG_AT, lerp(156, 164, u), lerp(1.7, 1.45, u), 1.42, 1000, 640);
};
export const shot = shot49('B03-SH03', C.skyTop, (p, f) => {
  const c = camAt(f), t = 25.4 + f / 30, mt = Math.max(0, (f - 6) / 30);
  paintForestBack(p, c, {t, mist: 1.6, boulder: false, bush: false});
  paintFogBank49(p, {y: 700, height: 420, width: 1080, color: C.mistLight, density: 0.55, t: t * 1.6, seed: 6300});
  const fig = motionFig(c, KONG, KONG_AT, 'look-around', mt, {view: 'front', pose: 'P12', expression: 'terrified'});
  const shiver = Math.sin(f * 1.9) * 0.6;
  paintFigureAt(p, c, KONG, {at: KONG_AT, view: 'front', pose: 'P12', t: openEyesT(KONG.seed), shadow: false, fig: {...fig, headCock: shiver} as never});
  // the swirl: two banks drifting opposite ways across the shoulders and chest
  paintFogBank49(p, {y: 980, height: 260, width: 1080, color: C.mistPale, density: 0.32, t: t * 2.2, seed: 6320});
  paintFogBank49(p, {y: 1400, height: 360, width: 1080, color: C.mistLight, density: 0.45, t: -t * 1.8, seed: 6340});
  p.wash('#0e161c', 70, rectPts(-40, -40, 1120, 1960), 0.1, 0.2);
  paintForestFront(p, c, {t, mist: 1.4});
});
