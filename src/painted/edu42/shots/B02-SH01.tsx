import type {ReactNode} from 'react';
import {ell, washAt} from '../../kit/draw';
import {C, paintTwoShot} from '../looks';
import {cameraBetween, plate, smooth, span} from '../plate';
import {paintSparkle} from '../props';

// B02-SH01 (EDU-EP42-SCENE-R1, G240-342, 102 f): the movie he planned for a month (fantasy, VD42-07). FOOT-HIGH with a 10 deg orbit about
// Ohm's head, (0.45, 0.95, -0.02) -> (0.403, 0.95, -0.242), yaw -90 -> -100, pitch -30, f 1250, hy 700, ease-in-out. The LF-TENT card plan
// regraded pink-gold (bloom, lifted shadows, sparkles drifting); no wisp. Ohm `happy`, eyes half; Fah's eyes closed to L24, open L24-L27 into a
// dreamy `happy`, her card turning to three-quarter toward frame left (toward him) from L30. Letterbox bars (140 px) slide in L0-L7 in the
// Overlay (picture-stage layer; Editor may move them to the timeline).
const N = 102;
export const shot = {
  ...plate('B02-SH01', C.glow, (p, f) => {
    const c = cameraBetween([0.45, 0.95, -0.02, -90, 1250, 700, -30], [0.403, 0.95, -0.242, -100, 1250, 700, -30], smooth(span(f, 0, N - 1)), 0.12);
    const open = f >= 25;
    paintTwoShot(p, c, {
      t: f / 30 + 0.6, id: f === 0 ? 'B02-SH01 L0' : f === N - 1 ? 'B02-SH01 L101' : undefined,
      ohm: {face: 'happy', faceState: {eyes: 'half', mouth: 'smile', look: [1, 0.1]}},
      fah: {face: open ? 'happy' : 'neutral', faceState: {eyes: open ? 'half' : 'shut', mouth: 'smile', look: [-0.8, -0.1]}, ...(f >= 30 ? {fig: {quarter: 'left' as const}} : {})},
      wisp: {k: 0},
    });
    // fantasy grade: pink-gold bloom, lifted shadows, drifting sparkles
    washAt(p, 49100, '#ffc6c8', 40, [[-60, -60], [1140, -60], [1140, 1980], [-60, 1980]], 0.2, 0.1);
    washAt(p, 49101, '#fff0d8', 55, ell(560, 700, 620, 520, 24), 0.6, 0.3);
    for (let k = 0; k < 5; k++) paintSparkle(p, 49110 + k * 30, [140 + ((k * 211 + f * 2) % 800), 300 + ((k * 337 + f * 3) % 600)], 30, 2, f + k * 7, 0.8, '#fff6e0');
  }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const k = smooth(span(Math.round(tl * 30), 0, 7)), h = 140 * k;
    return <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h, background: '#0d0a0a'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h, background: '#0d0a0a'}} />
    </>;
  },
};
