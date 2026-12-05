// EDU-EP67 W5.2 plate measures (Boss, 2026-12-05): runs each plate painter with a no-op brush at the given shot-local frames and prints what
// the painters recorded (leads, head rows, gap distances, the SEC-A dot/screw pass, the shelf sneaker x).
//   node --import tsx scripts/edu-series/ep67/short/measure-plates.ts B03-SH01:52,80,90 B02-SH04:0,14 ...
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu67/measure';
import {EP67_PLATES, type Edu67ShotId} from '../../../../src/painted/edu67/plate';
import '../../../../src/painted/shots/edu67';

for (const a of process.argv.slice(2)) {
  const [id, fs] = a.split(':') as [Edu67ShotId, string];
  for (const f of fs.split(',').map(Number)) {
    for (const k of Object.keys(MEASURE)) delete MEASURE[k];
    EP67_PLATES[id]!.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: f / 30, frame: f}), f);
    console.log(`${id} f${f}`, JSON.stringify(MEASURE[id] ?? {}));
  }
}
