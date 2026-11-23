// EDU-EP38-SCENE-R1: measure the actual animated painters independently of the Film projection inputs.
// Run from the checkout root: node --import tsx scripts/edu-series/ep38/short/measure-hard.ts
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import type {MeasuredPainter, PlateMeasurement} from '../../../../src/painted/edu38/measure';
import {edu38Shots} from '../../../../src/painted/shots/edu38';

const leads = {
  'B01-SH01': {seed: 38100, frames: [0, 4, 28, 30, 42, 44]},
  'B01-SH02': {seed: 53160, frames: [41, 45, 55, 57, 60, 64, 72, 81]},
  'B01-SH03': {seed: 3801, frames: [0, 4, 10, 23, 25, 44, 54, 62, 64]},
  'B01-SH04': {seed: 3801, frames: [8, 30, 58, 64, 70, 92, 98, 111]},
  'B02-SH01': {seed: 3801, frames: [0, 23, 33, 46, 92]},
  'B02-SH02': {seed: 3801, frames: [0, 24, 48, 65, 105, 140]},
  'B02-SH03': {seed: 3802, frames: [0, 10, 14, 22, 50, 52, 79]},
  'B03-SH01': {seed: 3803, frames: [0, 42, 52, 54, 64, 66, 76, 82, 92]},
  'B03-SH02': {seed: 3802, frames: [0, 8, 16, 31, 64, 94, 100, 127, 140, 152]},
  'B03-SH03': {seed: 3802, frames: [0, 36, 55, 98, 108, 112, 122, 146]},
  'B03-SH04': {seed: 3806, frames: [0, 15, 39, 49, 75, 82]},
  'B03-SH05': {seed: 3820, frames: [0, 8, 9, 12, 18, 36]},
  'B04-SH01': {seed: 39900, frames: [0, 32, 45, 53, 59, 75, 92, 114, 130]},
  'B04-SH02': {seed: 3807, frames: [0, 20, 40, 71, 85, 98, 123]},
  'B05-SH01': {seed: 3808, frames: [0, 56, 57, 74, 89, 104, 134]},
  'B05-SH02': {seed: 3802, frames: [0, 25, 34, 44, 83, 96, 104, 150, 175, 189]},
  'B06-SH01': {seed: 3802, frames: [0, 91, 104, 132, 163, 175, 193, 205, 217, 244]},
};

const brush = new Proxy({}, {get: () => () => undefined}) as Brush;
const n = Math.round;
const viewed = (x0: number, x1: number, edge: number) => n(Math.max(0, Math.min(edge, x1) - Math.max(0, x0)));
for (const shot of edu38Shots) {
  const id = shot.serves[0] as keyof typeof leads;
  const leadSpec = leads[id];
  if (!leadSpec) continue;
  const {seed, frames} = leadSpec;
  for (const f of frames) {
    const p: MeasuredPainter = makePainter(brush, {t: f / 30, frame: f});
    const measurements: PlateMeasurement[] = [];
    p.observe = (m) => measurements.push(m);
    shot.paint(p, {tl: f / 30, width: 1080, height: 1920});
    const rats = measurements.flatMap((m) => m.kind === 'rat' ? [m.anchors] : []);
    const visibleRats = rats.filter(({box: [x0, y0, x1, y1]}) => x0 < 1080 && x1 > 0 && y0 < 1920 && y1 > 0);
    const lead = measurements.find((m) => m.seed === seed);
    let result = 'lead outside renderer cull';
    if (lead?.kind === 'bundle') {
      const {x0, x1, y0, y1} = lead.anchors;
      result = `bundle width ${n(x1 - x0)} px / visible ${viewed(x0, x1, 1080)} px, y ${n(y0)}–${n(y1)}`;
    } else if (lead?.kind === 'rat') {
      const {lengthPx, box: [x0, y0, x1, y1], nose} = lead.anchors;
      result = `rat body ${lengthPx} px / visible ${viewed(x0, x1, 1080)} px, y ${n(y0)}–${n(y1)}, nose [${nose.map(n)}]`;
    } else if (lead?.kind === 'figure') {
      const {head, top, bottom, chin} = lead.anchors;
      result = `figure ${n(bottom - top)} px / vertical in-frame ${viewed(top, bottom, 1920)} px, x ${n(head[0])}, top ${n(top)}, chin ${n(chin)}`;
    }
    const group = visibleRats.length ? ` | rats drawn ${rats.length}, visible ${visibleRats.length}, width ${viewed(Math.min(...visibleRats.map((r) => r.box[0])), Math.max(...visibleRats.map((r) => r.box[2])), 1080)} px` : '';
    const fenceRat = id === 'B05-SH02' ? measurements.find((m) => m.kind === 'rat' && m.seed === 66000) : undefined;
    const fenceNose = fenceRat?.kind === 'rat' ? ` | fence rat nose [${fenceRat.anchors.nose.map(n)}]` : '';
    console.log(`${id} f${f}: ${result}${group}${fenceNose}`);
  }
}
