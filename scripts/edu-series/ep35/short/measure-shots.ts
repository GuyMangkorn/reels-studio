// EDU-EP35 W5.2 shot measures (Boss, 2026-11-22): runs a built plate's painter at shot-local frames with a no-op brush and prints what it
// recorded in MEASURE (figure boxes, chins, pen tips, match offsets) for the acceptance lines of the scene sheet.
//   node --import tsx scripts/edu-series/ep35/short/measure-shots.ts <SHOT-ID> <L,L,...> [key-prefix]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu35/measure';
import {EP35_PLATES} from '../../../../src/painted/edu35/plate';
import '../../../../src/painted/shots/edu35';
import type {Edu35ShotId} from '../../../../src/painted/edu35/timing';

const [id, frames = '0', prefix = ''] = process.argv.slice(2) as [Edu35ShotId, string?, string?];
const plate = EP35_PLATES[id];
if (!plate) throw new Error(`no plate ${id}`);
for (const L of frames.split(',').map(Number)) {
  for (const k of Object.keys(MEASURE)) delete MEASURE[k];
  plate.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: L / 30, frame: L}), L);
  for (const [k, v] of Object.entries(MEASURE)) if (!prefix || k.startsWith(prefix)) console.log(`L${L}`, k, JSON.stringify(v));
}
