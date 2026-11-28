// EDU-EP48 W3.1 measures (Boss, 2026-11-27): runs each LOOK_DEFS painter with a no-op brush and prints what the painters recorded (figure
// leads and head rows, cap px, the 3D hands' facing through the shot camera for the thumb check).
//   node --import tsx scripts/edu-series/ep48/short/measure-looks.ts [LF-HALL ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {LOOK_DEFS, MEASURE} from '../../../../src/painted/edu48/looks';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LOOK_DEFS);
for (const id of ids) {
  const d = LOOK_DEFS[id]();
  d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
  console.log(id, JSON.stringify(MEASURE[id] ?? {}));
}
