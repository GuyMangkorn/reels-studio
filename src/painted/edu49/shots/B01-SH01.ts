import {paintFigureAt} from '../../kit/figure-at';
import {paintFogBank} from '../../kit/fog';
import {C, KONG} from '../cast49';
import {paintFootprints, paintForestBack, paintForestFront, paintHeroTree} from '../set-forest';
import {easeOut, lerp, lin, orbit, shot49} from '../shot49';

// B01-SH01 (Boss W5.2 easy; BOARD-R2; 85 f): ER15 hook. Frame 0 already holds the crooked tree, red ribbon, footprint loop and the lone
// hiker silhouette in the mist; the push-in and 8 deg arc move from f0 (ease-out, so the first second moves most). No story label.
export const camAt = (f: number) => {
  const u = easeOut(lin(f, 0, 84));
  return orbit([0, 0, 0], lerp(14, 22, u), lerp(3.6, 3.1, u), 0.95, 900, 960);
};
export const shot = shot49('B01-SH01', C.skyTop, (p, f) => {
  const c = camAt(f), t = f / 30;
  paintForestBack(p, c, {t, boulder: false, bush: false});
  paintFootprints(p, c);
  // lone hiker, back view, sunk into the mist
  paintFigureAt(p, c, KONG, {at: [0.55, 0, -2.5], view: 'back', pose: 'P01', face: 'neutral', t: 0.5, tint: {to: C.mistLight, u: 0.66}, shadow: {color: '#1a2329', op: 45}});
  paintFogBank(p, {y: 940, height: 240, width: 1080, color: C.mistLight, density: 0.42, t, seed: 1350});
  paintHeroTree(p, c, 1400, {ribbonScale: 2, flutter: t});
  paintForestFront(p, c, {t});
});
