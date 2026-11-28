import {paintFigureAt} from '../../kit/figure-at';
import {openEyesT} from '../../kit/mid-hands';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {BOULDER, FERN, paintForestBack, paintForestFront, paintHeroTree} from '../set-forest';
import {alongRight, easeInOut, easeOut, lerp, lin, orbit, shot49, walkPhase} from '../shot49';

// B02-SH03 (Boss W5.2 hard; BOARD-R2; 127 f): the rule of three as three cut-ins inside the shot, one per marimba tick: (A) f0-39 Kong
// marches past the mossy boulder (tick f15), (B) f40-79 past the fern bush (tick f55), (C) f80-126 front-3/4 wide: he brakes at the crooked
// tree and stops, looking at the red ribbon (tick f95). Lighter mist (mist 0.75). Casting: man-spiky, walk-in-from-left -> P01, neutral -> surprised.
const SPEED = 1.35; // m/s, a brisk march
const beat = (f: number) => (f < 40 ? 0 : f < 80 ? 1 : 2);
/** Beat A/B: a march across a landmark, which he passes at local frame `pass`. */
const across = (mark: V3, az: number, f: number, pass: number) => {
  const at: V3 = [mark[0] + 0.15, 0, mark[2] + 0.75];
  const c = orbit(at, az, 3.4, 1.35, 1000, 760);
  return {c, at: alongRight(c, at, ((f - pass) / 30) * SPEED), d: (f / 30) * SPEED};
};
export const STOP: V3 = [-0.8, 0, 0.05];
export const camAt = (f: number) => {
  if (beat(f) === 0) return across(BOULDER, -20, f, 15).c;
  if (beat(f) === 1) return across(FERN, -24, f - 40, 15).c;
  const u = easeInOut(lin(f, 80, 126));
  return orbit([0, 0, 0.55], lerp(-26, -30, u), lerp(3.8, 3.4, u), 1.35, 1000, 760);
};
export const shot = shot49('B02-SH03', C.skyTop, (p, f) => {
  const c = camAt(f), t = 13.73 + f / 30, b = beat(f);
  paintForestBack(p, c, {t, mist: 0.75});
  if (b < 2) {
    const m = b === 0 ? across(BOULDER, -20, f, 15) : across(FERN, -24, f - 40, 15);
    // beats A and B keep the ribbon tree out of frame: it is the third beat
    paintFigureAt(p, c, KONG, {
      at: m.at, view: 'right', pose: 'P01', face: 'neutral', faceState: {look: [0, 0]}, t: openEyesT(KONG.seed),
      shadow: {color: '#1a2228', op: 80}, fig: {walk: walkPhase(m.d + b * 3, KONG.height), stride: 1.1},
    });
  } else {
    // he enters from the left 2.2 m out and brakes to the stop mark by f104, then stands and stares at the ribbon
    const left = 2.2 * (1 - easeOut(lin(f, 80, 104))), walking = f < 105;
    const at = alongRight(camAt(126), STOP, -left);
    paintHeroTree(p, c, 1400, {flutter: t, ribbonScale: 1.2});
    paintFigureAt(p, c, KONG, walking ? {
      at, view: 'right', pose: 'P01', face: 'neutral', faceState: {look: [0, 0]}, t: openEyesT(KONG.seed),
      shadow: {color: '#1a2228', op: 80}, fig: {walk: walkPhase(2.2 - left, KONG.height), stride: lerp(1.1, 0.3, lin(f, 96, 104))},
    } : {
      at, view: 'front', pose: 'P01', face: 'surprised', faceState: {look: [0.8, 0.25]}, t: openEyesT(KONG.seed),
      shadow: {color: '#1a2228', op: 80}, fig: {quarter: 'right', quarterDeg: 60, headCock: lerp(0, -6, easeOut(lin(f, 106, 116)))},
    });
  }
  paintForestFront(p, c, {t, mist: 0.75});
});
