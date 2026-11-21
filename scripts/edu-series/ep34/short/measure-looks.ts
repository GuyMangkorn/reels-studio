// EDU-EP34 W3 group 1 measures (Film, 2026-11-21): runs each LOOK_DEFS painter with a no-op brush and prints what the painters recorded
// (cat bounding-box longest side and its top/bottom rows, head row; figure heights and head counts; stub cat height).
//   node --import tsx scripts/edu-series/ep34/short/measure-looks.ts [CK01-K0 ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {LOOK_DEFS, MEASURE} from '../../../../src/painted/edu34/looks';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LOOK_DEFS);
for (const id of ids) {
  const d = LOOK_DEFS[id]();
  d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
  const keys = Object.keys(MEASURE).filter((k) => k === id || k.startsWith(`${id}-`));
  for (const k of keys) console.log(k, JSON.stringify(MEASURE[k]));
}
