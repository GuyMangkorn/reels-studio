import {paintRat} from '../rat';
import {cameraBetween, mix, plate, span} from '../plate';
import {dustPuff, paintStage, paintStageAir, stageTraffic, STAGE} from '../stage';
import type {V3} from '../../kit/space';

export const shot = plate('B01-SH02', STAGE.black, (p, f) => {
  const c = {...cameraBetween([-0.55, 0.22, 1.2, -1, 650, 760, -7], [-0.35, 0.22, 1, -5, 650, 760, -7], span(f, 0, 81)), near: 0.05};
  paintStage(p, c);
  stageTraffic.forEach((r) => {
    const at = r.at(f), ph = r.phase(f);
    const m = paintRat(p, c, {at, ph, tail: false, state: 'run', seed: 39300 + 140 * r.k, scale: r.scale, cull: true});
    if (m) dustPuff(p, c, 39100 + 4 * r.k, at, 1, 0.7 + 0.3 * Math.cos(ph * Math.PI * 2));
  });
  const x = f <= 50 ? mix(-2.4, -1.4, span(f, 33, 50))
    : f <= 57 ? mix(-1.4, -0.32, span(f, 50, 57))
    : f <= 65 ? mix(-0.32, -0.13, span(f, 57, 65))
    : mix(-0.13, 1.6, span(f, 65, 81));
  const at: V3 = [x, 0, 0.47];
  const air = 0.35 * Math.sin(Math.PI * span(f, 57, 65));
  paintRat(p, c, {at, air, ph: f / 9, state: air > 0.01 ? 'hop' : 'run', tail: false, seed: 53160, cull: true});
  paintStageAir(p, c);
});
