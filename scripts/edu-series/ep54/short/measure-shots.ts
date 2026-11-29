// Measures EDU-EP54-SHORT W5.2 shot anchors without a browser: each shot's paint runs on a painter that draws nothing and returns the
// kit figure anchors (head top, chin, head x, in 1080 x 1920 picture px; reflected figures in the mirror's flipped space are un-flipped).
//   npx tsx scripts/edu-series/ep54/short/measure-shots.ts "B03-SH02:0,38" ...   (default: the QA frames of render-shots.sh)
import {makePainter} from '../../../../src/painted/kit/painter';
import {hardShots} from '../../../../src/painted/edu54/shots/hard';
import {easyShots} from '../../../../src/painted/edu54/shots/easy';
import type {Shot54} from '../../../../src/painted/edu54/shots54';

const QA = 'B01-SH01:0,46 B01-SH02:0,14,24 B01-SH03:0,43,66 B01-SH04:0,81 B02-SH05:30,80,130 B03-SH02:0,38,50 B03-SH03:20,57 B03-SH04:0,52,71 B03-SH05:0,122,154 B03-SH06:0,28,37 B04-SH01:0,10,87 B04-SH04:0,42,120';
const spec = process.argv.slice(2).length ? process.argv.slice(2) : QA.split(' ');
const brush = new Proxy({}, {get: () => () => 0}) as never;
const r = (v: unknown): unknown => typeof v === 'number' ? Math.round(v) : Array.isArray(v) ? v.map(r) : v;
const pick = (a?: {headTop: number; chin: number; head: number[]; rHand: number[]; lHand: number[]} | null, fl = false) => a ? {top: r(a.headTop), chin: r(a.chin), headX: r(fl ? 1080 - a.head[0] : a.head[0])} : undefined;
for (const s of spec) {
  const [id, fs] = s.split(':') as [Shot54, string];
  const fn = hardShots[id] ?? easyShots[id];
  if (!fn) { console.log(id, 'missing'); continue; }
  for (const f of fs.split(',').map(Number)) {
    const p = makePainter(brush, {t: 0, frame: f});
    const out = fn(f).paint({...p, layer: () => p, wash: () => undefined, flat: () => undefined}) as unknown as Record<string, Record<string, never> | undefined> | undefined;
    const o: Record<string, unknown> = {};
    if (out) for (const k of ['tee', 'nun', 'refl', 'real'] as const) { const v = out[k]; if (v) o[k] = 'tee' in v || 'nun' in v ? {tee: pick(v.tee, k === 'refl'), nun: pick(v.nun, k === 'refl')} : pick(v as never); }
    console.log(`${id} f${f} ${JSON.stringify(o)}`);
  }
}
