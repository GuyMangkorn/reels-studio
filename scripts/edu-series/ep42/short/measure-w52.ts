// EDU-EP42 W5.2 plate measures (Boss, 2026-11-23): paints the named EDU42 plates headless at the given shot-local frames with a no-op brush and
// prints what the painters recorded (sitting head px, head rows).
//   npx tsx scripts/edu-series/ep42/short/measure-w52.ts [B05-SH01:0,71 ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu42/measure';
import {edu42Shots} from '../../../../src/painted/shots/edu42';

const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const args = process.argv.slice(2).length ? process.argv.slice(2) : ['B05-SH01:0,71'];
for (const a of args) {
  const [id, fs] = a.split(':'), shot = edu42Shots.find((s) => s.id === `EDU42-${id}`);
  if (!shot) throw new Error(`no plate EDU42-${id}`);
  for (const f of (fs ?? '0').split(',').map(Number)) shot.paint(makePainter(NOOP, {t: f / 30, frame: f}), {tl: f / 30, width: 1080, height: 1920});
}
for (const [k, v] of Object.entries(MEASURE)) if (!k.startsWith('LF-')) console.log(k, JSON.stringify(v));
