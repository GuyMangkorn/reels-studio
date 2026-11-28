import {paintFigureAt} from '../../kit/figure-at';
import {paintFogBank} from '../../kit/fog';
import {openEyesT} from '../../kit/mid-hands';
import {hardFill, rectPts} from '../../kit/draw';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {paintForestBack, paintForestFront, paintHeroTree} from '../set-forest';
import {lerp, lin, orbit, runPhase, shot49} from '../shot49';

// B03-SH01 (Boss W5.2 hard; BOARD-R2; 88 f): side-profile tracking, mist thicker and darker than B02. Kong hurries right away from the tree
// he calls a twin: a brisk jog-march (kit run cycle at 2.1 m/s, arms pumping bent, `runPump`), the camera trucking x -1.2 -> +1.2 slower than
// him so he crosses the frame. Casting: man-spiky, run-left-to-right (brisk march), worried.
const Z = 1.9, SPEED = 2.1;
export const camAt = (f: number) => ({...orbit([lerp(-1.2, 1.2, lin(f, 0, 87)), 0, Z], 0, 2.8, 1.32, 1050, 740)});
export const kongAt = (f: number): V3 => [-1.75 + (f / 30) * SPEED * 0.62, 0, Z];
export const shot = shot49('B03-SH01', C.skyTop, (p, f) => {
  const c = camAt(f), t = 20.47 + f / 30;
  paintForestBack(p, c, {t, mist: 1.45});
  paintHeroTree(p, c, 1400, {flutter: t});
  paintFogBank(p, {y: 820, height: 420, width: 1080, color: C.mistLight, density: 0.5, t: t + 1, seed: 6100});
  paintFigureAt(p, c, KONG, {
    at: kongAt(f), view: 'right', pose: 'P01', face: 'worried', faceState: {look: [0, 0], brow: 'angry'}, t: openEyesT(KONG.seed),
    shadow: {color: '#151c21', op: 85}, fig: {run: runPhase((f / 30) * SPEED * 0.62, KONG.height), lean: 0.1},
  });
  paintFogBank(p, {y: 1250, height: 320, width: 1080, color: C.mistLight, density: 0.42, t: t + 4, seed: 6140});
  // darker than B02: a cool shade over the whole plate
  p.wash('#0e161c', 70, rectPts(-40, -40, 1120, 1960), 0.1, 0.2);
  void hardFill;
  paintForestFront(p, c, {t, mist: 1.3});
});
