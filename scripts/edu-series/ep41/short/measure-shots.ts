// EDU-EP41 W5.2 plate measures (Boss, 2026-11-27): paints each registered EP41 plate with a no-op brush at the given shot-local frames and
// prints what the painters recorded (leads, head rows, cup lid, arm / bone ratios, bus boxes), keyed by shot ID and frame.
//   node --import tsx scripts/edu-series/ep41/short/measure-shots.ts [B01-SH03:0,60,116 ...]
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu41/looks';
import {N41} from '../../../../src/painted/edu41/shot41';
import {edu41Shots} from '../../../../src/painted/shots/edu41';

const args = process.argv.slice(2);
const want = args.length ? args : edu41Shots.map((s) => s.serves[0]);
for (const a of want) {
  const [id, fl] = a.split(':'), shot = edu41Shots.find((s) => s.serves[0] === id);
  if (!shot) { console.log(id, 'not registered'); continue; }
  const n = N41[id], frames = fl ? fl.split(',').map(Number) : [0, Math.floor(n / 2), n - 1];
  for (const f of frames) {
    delete MEASURE[id];
    shot.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: f / 30, frame: f}), {tl: f / 30, fps: 30, width: 1080, height: 1920} as never);
    console.log(`${id} f${f}`, JSON.stringify(MEASURE[id] ?? {}));
  }
}
