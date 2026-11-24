// EDU-EP44 W5.2 plate measures (Boss, 2026-11-24): paints each plate at the given shot-local frames with a no-op brush and prints what the
// painters recorded (figure lead and head rows, visible lead to the table cut, tray and stack px).
//   node --import tsx scripts/edu-series/ep44/short/measure-plates.ts B01-SH03:0,69 B04-SH02:0,20 ...
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu44/measure';
import {EP44_PLATES, type Edu44ShotId} from '../../../../src/painted/edu44/plate';
import '../../../../src/painted/shots/edu44';

for (const arg of process.argv.slice(2)) {
  const [id, fr] = arg.split(':'), plate = EP44_PLATES[id as Edu44ShotId];
  if (!plate) { console.log(id, 'no plate'); continue; }
  for (const f of (fr ?? '0').split(',').map(Number)) {
    for (const k of Object.keys(MEASURE)) delete MEASURE[k];
    plate.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: f / 30, frame: f}), f);
    const m = MEASURE[id] ?? {};
    console.log(`${id} f${f}`, JSON.stringify(Object.fromEntries(Object.entries(m).filter(([k]) => /lead|head top|chin|cut y|stack|x$/.test(k)))));
  }
}
