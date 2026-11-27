import {hardFill} from '../../kit/draw';
import {ell} from '../../kit/draw';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {SpoonLayer} from '../hand47';
import {LF_SHOP_CAM, lfShop} from '../looks';
import {easeOut, frameOf, lerp, shot47, span} from '../shot47';
import {SPOON_SHOP} from '../spoon47';

// B01-SH01 (Boss W5.2, 26 Nov 2026; BOARD-R5): the hook. LF-SHOP (frame 0) pushed in z -0.69 -> -0.57 over f0-64, ease-out; powder trickles off
// the spoon edge f9-27; slow blink f39-42. The five-finger hand and spoon are the SP47-1 Three.js layer (Overlay) through the same camera.
const ID = 'B01-SH01';
const cam = (f: number): YCam => ({...LF_SHOP_CAM, z: lerp(-0.69, -0.57, easeOut(f / 64))});
export const shot = shot47(ID, '#3b2a1e', (p, f) => {
  const c = cam(f), blink = f >= 39 && f <= 42;
  lfShop(c, {faceState: blink ? {look: [0, 0], eyes: 'shut'} : {look: [0, 0]}}).paint(p);
  // trickle: grains leave the bowl's lower lip (screen right of the bowl centre) and fall, staggered
  const b = camPoint(c, [SPOON_SHOP.bowl[0] - 0.035, SPOON_SHOP.bowl[1] - 0.012, SPOON_SHOP.bowl[2]]), u = camUnit(c, SPOON_SHOP.bowl);
  if (b && f >= 9 && f <= 34) for (let i = 0; i < 9; i++) {
    const age = f - 9 - i * 2; if (age < 0 || f - 9 > 18 + i * 2 + 8) continue;
    const y = b[1] + 0.0025 * u * age * age * 0.35, x = b[0] + (i % 3 - 1) * 0.004 * u + age * 0.0008 * u;
    hardFill(p, 47100 + i * 7 + age, i % 2 ? '#7e532c' : '#9a6a3c', ell(x, y, 0.0035 * u, 0.0045 * u, 6));
  }
  void span;
}, {Overlay: ({tl}) => <SpoonLayer cam={cam(frameOf(ID, tl))} s={SPOON_SHOP} />});
