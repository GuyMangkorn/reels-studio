// EDU-EP47 W3.1 measures (Boss, 2026-11-26): runs each LOOK_DEFS painter with a no-op brush and prints what the painters recorded
// (figure leads and head rows, spoon, mortar reveal, tar px; the SP47-1 hand facing).
//   node --import tsx scripts/edu-series/ep47/short/measure-looks.ts [LF-SHOP ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {LF_SHOP_CAM, LOOK_DEFS, MEASURE} from '../../../../src/painted/edu47/looks-b';
import {SPOON_SHOP, spoonFacing} from '../../../../src/painted/edu47/spoon47';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LOOK_DEFS);
for (const id of ids) {
  const d = LOOK_DEFS[id]();
  d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
  const keys = Object.keys(MEASURE).filter((k) => k === id || k.startsWith(`${id}-`));
  for (const k of keys) console.log(k, JSON.stringify(MEASURE[k]));
}
// SP47-1 thumb check through the shot camera (hand-drawing section 7): shows back, thumb side on screen.
console.log('SP47-1 hand', JSON.stringify(spoonFacing(LF_SHOP_CAM, SPOON_SHOP)), 'wrist', SPOON_SHOP.wrist.map((v) => v.toFixed(3)).join(','));
