// EDU-EP57 W3.1 measures (Boss, 2026-11-23): runs each LOOK_DEFS painter with a no-op brush and prints what the painters recorded
// (figure leads and head rows, slice, tray, crate px).
//   node --import tsx scripts/edu-series/ep57/short/measure-looks.ts [LF57-RING ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {LOOK_DEFS, MEASURE} from '../../../../src/painted/edu57/looks';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LOOK_DEFS);
for (const id of ids) {
  const d = LOOK_DEFS[id]();
  d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
  const keys = Object.keys(MEASURE).filter((k) => k === id || k.startsWith(`${id}-`));
  for (const k of keys) console.log(k, JSON.stringify(MEASURE[k]));
}
