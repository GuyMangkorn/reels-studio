// EDU-EP56-LONG C06-S01-SH02 [13939, 14151), SET02-HH, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S01-SH02.md).
// Boss G12 (30 Nov 2026). HERO: from far above (SET02-HH, pitch -75), the tiny lit bubble sinking in endless black: no walls, no floor,
// only the Z6 dark, a few slow specks drifting up past the lens (the bubble sinks) and the lamp's warm pool round the glass. The camera
// rises y 14.0 -> 16.0 over the whole shot (inOutSine), so the bubble shrinks. No character drawn: from 14-16 m the lamp's glow fills
// the glass top (Jo would be about 20 px under it). L101.
import type {V3} from '../../kit/space';
import {LAMP, LAMP_REACH, logDisc, paintBubbleBack, paintBubbleFront, paintLampPool, SET02} from '../bubble';
import {paintHalo} from '../cast56';
import {paintParticles, paintWater} from '../column';
import {camPoint, camUnit} from '../../kit/ycam';
import {easeIO, mix, type Pic56} from '../shots56';
import {LOOK6, Z6} from './C06-S01-SH03';

const N = 212;
/** Specks between the camera and the bubble (world box round the view axis): they rise as the bubble sinks. */
const BOX: [V3, V3] = [[-6, -6, -6], [6, 12, 8]];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.HH, y: mix(14, 16, easeIO(local / (N - 1)))};
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, Z6);
    paintParticles(p, c, Z6, {n: 160, t, rise: 0.25, box: BOX, op: 70, lit: {at: LAMP, reach: 2.5, col: '#fff0d6'}});
    paintLampPool(p, c, [0, 0, 0], (LAMP_REACH.Z6 ?? 2.5) * 1.2, '#fff0d6', 110);
    logDisc(log, paintBubbleBack(p, c, LOOK6));
    paintBubbleFront(p, c, LOOK6);
    // the lamp seen down through the top glass: a small warm core
    const lp = camPoint(c, LAMP);
    if (lp) paintHalo(p, 56480, lp, camUnit(c, LAMP) * 0.35, '#fff0d6', 150, 4);
    return {...L, camY: Math.round(c.y * 100) / 100, lamp: lp?.map(Math.round)};
  }};
};
