import {inspectorTalk} from '../talk';
import {INSPECTOR, castAt} from '../cast';
import {depthOf, unproject} from '../looks';
import {armPole, cameraBetween, mix, plate, smooth, span} from '../plate';
import {paintBundle} from '../props';
import {paintRat} from '../rat';
import {dustPuff, paintStage, paintStageAir, stageIris, stageTraffic, STAGE} from '../stage';
import type {V3} from '../../kit/space';

export const shot = plate('B01-SH03', STAGE.black, (p, f) => {
  if (f >= 64) {
    stageIris(p, [626, 620], 0);
    return;
  }
  const c = cameraBetween([0.2, 1.1, 3.6, 0, 1300, 560], [0.2, 1.15, 3.2, -2, 1300, 560], smooth(span(f, 0, 64)));
  paintStage(p, c);
  const clock = f < 25 ? 81 + f * 0.25 : f <= 29 ? 87.25 : mix(87.25, -70, span(f, 29, 49));
  if (f < 49) stageTraffic.forEach((r) => {
    const at = r.at(clock), ph = r.phase(clock);
    if (r.k === 20 && f >= 25) return;
    const m = paintRat(p, c, {at, ph, state: 'run', tail: false, seed: 39300 + r.k * 140, scale: r.scale, cull: true});
    if (m) dustPuff(p, c, 39100 + r.k * 4, at, 1, 0.7 + 0.3 * Math.cos(ph * Math.PI * 2));
  });
  const walk = span(f, 0, 23);
  const at: V3 = [mix(1.95, 0.3, walk), 0, 0];
  // R2-3 (W5.2 round 2): walking left in profile the bundle hand is in front of his chest, then crosses to his left shoulder as he turns.
  const turn = span(f, 19, 25);
  const clamp: V3 = [mix(at[0] - 0.20, at[0] + 0.22, turn), 1.20 + 0.08 * turn, 0.02];
  castAt(p, c, INSPECTOR, {at, t: f / 30, pose: f < 25 ? 'P01' : f < 44 ? 'P15' : 'P14', view: f < 23 ? 'left' : 'front', face: 'smug', hat: 'pith', seed: 3801, faceState: inspectorTalk('B01-SH03', f), // L02 a
    fig: {walk: 3 * walk, stride: 1 - smooth(span(f, 19, 23)), lArm: armPole(c, clamp, [0, -1, 0.3])}, extraHeld: (q, a) => {
      const knot = unproject(c, [a.lHand[0] + 8, a.lHand[1] - 8], depthOf(c, clamp));
      paintBundle(q, c, {knot, along: [0.26, -1, 0], across: [1, 0, 0], seed: 53180, len: 0.24});
    }});
  if (f >= 25) paintRat(p, c, {at: [mix(0.6, 0.95, span(f, 52, 64)), 0, 0.3], state: f < 30 ? 'stand' : f < 46 ? 'look' : f < 52 ? 'shrug' : 'trot', ph: f / 12, tail: false, seed: 42100});
  paintStageAir(p, c);
  if (f >= 54) stageIris(p, [626, 620], 1600 * (1 - smooth(span(f, 54, 64))));
});

