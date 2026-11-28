import {paintFigureAt} from '../../kit/figure-at';
import {openEyesT} from '../../kit/mid-hands';
import type {V3} from '../../kit/space';
import {C, KONG} from '../cast49';
import {paintParkingLot} from '../set-parking';
import {FRIEND_HIP_SH03, FRIEND_SCALE} from './B05-SH03';
import {easeInOut, lerp, lin, orbit, shot49} from '../shot49';

// B05-SH04 (Boss W5.2 easy; BOARD-R2; 129 f): the deadpan tableau. Kong stands stunned beside `sedan-red`, arms hanging, head sagging; the
// forest bush line is absurdly close behind; Friend watches deadpan from the car. Slow pull-back from f0 into the 2.0 s hold (f68-129).
// Casting: man-spiky, P01, shock; man-parted (in the sedan), neutral.
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 118));
  return orbit([-0.2, 0, 0.6], lerp(-20, -26, u), lerp(3.6, 3.95, u), 1.35, 900, 760);
};
export const KONG_AT: V3 = [-1.28, 0, 1.45];
export const shot = shot49('B05-SH04', C.warmSky, (p, f) => {
  const c = camAt(f), t = 51.47 + f / 30;
  // the shoulders sag as the line lands ("ตรงกลับมาที่รถเลย", local 42-68)
  const sag = easeInOut(lin(f, 42, 66)), blink = f > 96 && f < 101;
  // R2 U-01 / D-08: Friend keeps B05-SH03's seat (leaned to the open window) and seated arms, so the posture matches across the cut
  paintParkingLot(p, c, {t, friend: {hip: FRIEND_HIP_SH03, seatedArms: true, scale: FRIEND_SCALE, fig: () => ({headCock: -5}), face: 'neutral', faceState: {look: [-0.7, 0.1], ...(blink ? {eyes: 'shut' as const} : {})}}});
  paintFigureAt(p, c, KONG, {
    at: KONG_AT, view: 'front', pose: 'P01', face: 'shock', faceState: {look: [0.5, 0.1], mouth: 'o', open: 0.35},
    t: openEyesT(KONG.seed), shadow: {color: '#2d3036', op: 90}, fig: {headCock: 3 + 5 * sag},
  });
});
