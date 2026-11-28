// EDU-EP41 W3.1 measures (Boss, 2026-11-27): runs each LOOK_DEFS painter with a no-op brush and prints what the painters recorded (figure
// leads and head rows, cup and lips rows, sticker and YAI positions), then the SP41-1 thumb check through the LF-STOP camera.
//   node --import tsx scripts/edu-series/ep41/short/measure-looks.ts [LF-STOP ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {cupFacing} from '../../../../src/painted/edu41/cup41';
import {CUP_STOP, LF_STOP_CAM, LOOK_DEFS, MEASURE} from '../../../../src/painted/edu41/looks';
import {BONE} from '../../../../src/painted/kit/cast';
import {PAO} from '../../../../src/painted/edu41/set';

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LOOK_DEFS);
for (const id of ids) {
  const d = LOOK_DEFS[id]();
  d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
  if (MEASURE[id]) console.log(id, JSON.stringify(MEASURE[id]));
}
const s = CUP_STOP, dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
console.log('SP41-1 hand', JSON.stringify(cupFacing(LF_STOP_CAM, s)), 'wrist', s.wrist.map((v) => v.toFixed(3)).join(','), 'elbow', s.elbow.map((v) => v.toFixed(3)).join(','),
  'forearm m', dist(s.wrist, s.elbow).toFixed(3), 'bone m', (BONE * (PAO.armScale ?? 1) * PAO.height / 1.7).toFixed(3), '/', (BONE * (PAO.armScale ?? 1)).toFixed(3));
