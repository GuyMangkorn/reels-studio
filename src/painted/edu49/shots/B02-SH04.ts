import {paintFigureAt} from '../../kit/figure-at';
import {paintFogBank} from '../../kit/fog';
import {openEyesT} from '../../kit/mid-hands';
import {C, KONG} from '../cast49';
import {paintForestBack, paintHeroTree} from '../set-forest';
import {easeInOut, lerp, lin, orbit, shot49} from '../shot49';

// B02-SH04 (Boss W5.2 easy; BOARD-R2; 75 f): close on the red ribbon on the bark; Kong just behind the trunk, surprised, head cocked -8 deg,
// eyes on the ribbon. Departure: f 1750 and a 200 px picture shift (board f 1000 framed him full length; the board asks for a tight close-up).
// The surprise sharpens on "เมื่อสิบนาทีก่อน" (f38). Casting: man-spiky, P01, surprised.
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 74));
  return {...orbit([0, 0, 0], lerp(10, 16, u), lerp(1.6, 1.45, u), 1.38, 1750, 760), cx: 200};
};
export const KONG_AT: [number, number, number] = [-0.68, 0, -0.45];
export const shot = shot49('B02-SH04', C.skyTop, (p, f) => {
  const c = camAt(f), t = 17.97 + f / 30;
  paintForestBack(p, c, {t, boulder: false, bush: false});
  paintFogBank(p, {y: 900, height: 380, width: 1080, color: C.mistLight, density: 0.35, t, seed: 4100});
  paintFigureAt(p, c, KONG, {
    at: KONG_AT, view: 'front', pose: 'P01', face: f < 38 ? 'surprised' : 'shock',
    faceState: {look: [0.75, 0.35], ...(f < 38 ? {} : {mouth: 'o', open: 0.4})},
    t: openEyesT(KONG.seed), shadow: false, fig: {headCock: -8, quarter: 'right', quarterDeg: 22},
  });
  paintFogBank(p, {y: 1580, height: 320, width: 1080, color: C.mistLight, density: 0.3, t: t + 2, seed: 4120});
  paintHeroTree(p, c, 1400, {ribbonScale: 1.15, flutter: t});
});
