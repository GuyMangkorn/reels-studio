// EDU-EP48 W5.2 measures (Boss, 2026-11-28): runs a registered plate's painter with a no-op brush at the given local frames and prints what
// it recorded. node --import tsx scripts/edu-series/ep48/short/measure-shots.ts B01-SH01:0,8,31 B04-SH02:24
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu48/measure';
import {edu48Shots} from '../../../../src/painted/shots/edu48';

for (const arg of process.argv.slice(2)) {
  const [id, frames] = arg.split(':'), shot = edu48Shots.find((s) => s.serves[0] === id)!;
  for (const f of frames.split(',').map(Number)) {
    for (const k of Object.keys(MEASURE)) delete MEASURE[k];
    shot.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: f / 30, frame: f}), {tl: f / 30, width: 1080, height: 1920});
    console.log(id, f, JSON.stringify(Object.values(MEASURE)[0] ?? {}));
  }
}
