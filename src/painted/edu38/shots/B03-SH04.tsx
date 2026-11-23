import {MANAGER, WORKER, castAt} from '../cast';
import {envelope, paintOffice, paperStack} from '../office';
import {armTo, cameraBetween, plate, slide, smooth, span} from '../plate';
import type {V3} from '../../kit/space';

// Fix round 4 (W53-r4, 23 Nov 2026): the shot is 67 f (local 0-66). Slap L15, slide L35-49, manager release L50-57 unchanged;
// worker reach L60-75 -> L51-61, envelope to her side L75-82 -> L59-66, camera key L82 -> L66 (exit state on the last frame).
export const shot = plate('B03-SH04', '#dfe6e8', (p, f) => {
  const c = f <= 39
    ? cameraBetween([-0.1, 1.35, 3.15, -2, 1080, 825], [-0.05, 1.35, 3, -1, 1080, 825], span(f, 0, 39))
    : cameraBetween([-0.05, 1.35, 3, -1, 1080, 825], [0, 1.35, 2.9, 0, 1080, 825], span(f, 39, 66));
  const worker: V3 = [-0.75, 0, 0.15], mgr: V3 = [0.65, 0, -0.25];
  const stack = slide([-0.43, 0.88, 0.17], [-0.35, 0.75, 0.12], span(f, 0, 15) ** 2);
  const receive: V3 = [0.12, 0.75, 0.05];
  const env = slide(slide([0.35, 0.75, 0.05], receive, smooth(span(f, 35, 49))), [-0.42, 0.86, 0.18], smooth(span(f, 59, 66)));
  const left = slide([stack[0] - 0.12, stack[1] + 0.26, stack[2] + 0.042], [-0.61, 0.97, 0.21], smooth(span(f, 15, 22)));
  const right = slide(slide([stack[0] - 0.09, stack[1] + 0.13, stack[2] + 0.11], [-0.54, 0.92, 0.25], smooth(span(f, 15, 22))),
    [env[0] - 0.04, env[1] + 0.05, env[2]], smooth(span(f, 51, 61)));
  paintOffice(p, c, {extra: [
    {at: mgr, draw: (q, cc) => castAt(q, cc, MANAGER, {at: mgr, view: 'left', pose: 'P31', face: 'happy', t: f / 30, seed: 3805,
      fig: {rArm: armTo(cc, slide([env[0] + 0.1, env[1] + 0.07, env[2]], [0.45, 0.88, 0.05], smooth(span(f, 50, 57))))}})},
    // After the lift-off (L22) the worker paints over the stack and envelope, so her near (right) arm reaches in front of the stack face and
    // lands on the envelope (AN12; it went behind the stack before). bias 0.175 m keeps the group between the worker and the desk on the whole
    // camera path (horizontal camDist: worker 2.94-2.85, desk 3.00-2.90, group 2.80-2.70).
    {at: [0, 0, 0.2], bias: f > 22 ? 0.175 : 0, draw: (q, cc) => { paperStack(q, cc, 48600, stack, 0.3, 0.34, 0.22); envelope(q, cc, 48700, env); }},
    {at: worker, draw: (q, cc) => castAt(q, cc, WORKER, {at: worker, view: 'right', pose: 'P26', face: 'happy', t: f / 30, seed: 3806,
      fig: {rArm: armTo(cc, right), lArm: armTo(cc, left), lean: 0.08 * Math.sin(Math.PI * span(f, 0, 22))}})},
  ]});
});
