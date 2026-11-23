// EDU-EP38-SHORT fix round 3 (Boss, 23 Nov 2026): INSPECTOR face numbers per frame from the actual painters. For each frame: the kit nose
// base, the kit mouth (top-bottom of the drawn shape, jaw drop included), the kit chin, and the waxed bar as painted now (`faceFrame` with the
// kit head pose) and as painted before fix round 3 (`old`: no head cock, no pitch). Picture y in px; `ok` = nose base <= bar top and bar
// bottom <= mouth top + 0.06 K (a moustache may overhang the upper lip of an open mouth) on the painted bar. Also prints an ffmpeg crop box.
// Run from the checkout root: node --import tsx scripts/edu-series/ep38/short/measure-face.ts B05-SH02:20,40,180 B03-SH02:10 ...
// A range a-b/step (B05-SH02:0-189/2) sweeps frames; --fails prints only failing frames plus one summary line per shot.
import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import type {MeasuredPainter, PlateMeasurement} from '../../../../src/painted/edu38/measure';
import {faceFrame} from '../../../../src/painted/edu38/props';
import {edu38Shots} from '../../../../src/painted/shots/edu38';

const JAW_DROP = 0.24, CHIN = 1.22;
/** Kit jaw opening (head.ts jawOf; sideDetail talk x0.05). */
const jawOf = (m: string, o: number | undefined, side: boolean) =>
  m === 'talk' ? Math.min(1, o ?? 0) * (side ? 0.05 : 0) : m === 'shout' ? Math.min(1, o ?? 1) : m === 'o' ? 0.4 * Math.min(1, o ?? 1)
  : m === 'gasp' ? 0.6 * Math.min(1, o ?? 1) : m === 'smile' ? (o === undefined || o >= 0.3 ? 0.2 : 0) : 0;
/** Kit mouth shape extents in head units [top, bottom] before the jaw (head.ts paintHeadFront / paintHeadSide with sideDetail). */
const mouthOf = (m: string, o: number | undefined, side: boolean): [number, number] => {
  const op = o ?? 1;
  if (side) {
    if (m === 'o' || m === 'gasp' || (m === 'talk' && (o ?? 0) >= 0.08)) { const h = m === 'talk' ? 0.02 + 0.03 * (o ?? 0) : 0.06; return [0.62 - h, 0.62 + h]; }
    if (m === 'shout') return [0.56, 0.72];
    if (m === 'smile') return [0.54, 0.7];
    if (m === 'smirk') return [0.6, 0.627];
    if (m === 'wavy') return [0.59, 0.63];
    return [0.625, 0.645];
  }
  if (m === 'talk' && (o ?? 0) >= 0.08) return [0.62 - (0.02 + 0.08 * op), 0.62 + 0.02 + 0.08 * op];
  if (m === 'o') return [0.5, 0.76];
  if (m === 'gasp') return [0.55, 0.69];
  if (m === 'shout') return [0.7 - (0.08 + 0.12 * op), 0.7 + 0.08 + 0.12 * op];
  if (m === 'smile') return o !== undefined && o < 0.3 ? [0.555, 0.645] : [0.54, 0.74];
  if (m === 'smirk') return [0.6, 0.64]; // the lip line; the raised corner flick (0.49) tucks under the bar end
  if (m === 'wavy') return [0.59, 0.635];
  return [0.59, 0.61];
};
const FAILS = process.argv.includes('--fails');
const brush = new Proxy({}, {get: () => () => undefined}) as Brush;
const n = Math.round;
for (const arg of process.argv.slice(2).filter((x) => x !== '--fails')) {
  const [id, list] = arg.split(':');
  const shot = edu38Shots.find((s) => s.serves[0] === id);
  if (!shot) throw new Error(`no shot ${id}`);
  const frames = list.split(',').flatMap((x) => {
    const m = /^(\d+)-(\d+)(?:\/(\d+))?$/.exec(x);
    return m ? Array.from({length: Math.floor((+m[2] - +m[1]) / +(m[3] ?? 1)) + 1}, (_, i) => +m[1] + i * +(m[3] ?? 1)) : [Number(x)];
  });
  let seen = 0, fails = 0, oldFails = 0;
  for (const f of frames) {
    const p: MeasuredPainter = makePainter(brush, {t: f / 30, frame: f});
    const ms: PlateMeasurement[] = [];
    p.observe = (m) => ms.push(m);
    shot.paint(p, {tl: f / 30, width: 1080, height: 1920});
    const fm = ms.find((m) => m.kind === 'face');
    if (fm?.kind !== 'face') { console.log(`${id} f${f}: inspector not drawn`); continue; }
    const {anchors: a, view, pose, mouth, open} = fm;
    const side = view === 'left' || view === 'right';
    const now = faceFrame(a, view as 'front', pose), old = faceFrame(a, view as 'front');
    const K = now.K, jaw = jawOf(mouth, open, side) * (side || mouth !== 'talk' ? 1 : 0);
    const nx = side ? 0.97 : 0, bx = side ? 0.87 : 0, mx = side ? 0.785 : 0;
    const y = (fr: typeof now, u: number, v: number) => fr.P([u, v])[1];
    const [m0, m1] = mouthOf(mouth, open, side), dropB = side ? JAW_DROP * jaw : 0;
    const nose = y(now, nx, side ? 0.42 : 0.4), mt = y(now, mx, m0), mb = y(now, mx, m1 + dropB), chin = y(now, 0, CHIN + (side ? JAW_DROP * jaw : 0));
    const bar = [y(now, bx, side ? 0.44 : 0.43), y(now, bx, side ? 0.56 : 0.57)], barOld = [y(old, bx, side ? 0.44 : 0.43), y(old, bx, side ? 0.56 : 0.57)];
    const ok = (b: number[]) => nose <= b[0] + 0.5 && b[1] <= mt + 0.06 * K ? 'ok' : 'FAIL';
    const box = Math.max(48, n(K * 3.6)), x0 = n(a.head[0] - box / 2), y0 = n(a.head[1] - box * 0.4);
    seen++; if (ok(bar) !== 'ok') fails++; if (ok(barOld) !== 'ok') oldFails++;
    if (FAILS && ok(bar) === 'ok') continue;
    console.log(`${id} f${f} ${view} ${mouth}${open !== undefined ? ` ${open.toFixed(2)}` : ''} cock ${(pose.cock ?? 0).toFixed(1)} pitch ${((pose.pitch ?? 0) * 57.3).toFixed(1)} K ${K.toFixed(1)}`
      + ` | nose ${n(nose)} bar ${n(bar[0])}-${n(bar[1])} ${ok(bar)} | old bar ${n(barOld[0])}-${n(barOld[1])} ${ok(barOld)} | mouth ${n(mt)}-${n(mb)} | chin ${n(chin)}`
      + ` | crop ${box}:${box}:${x0}:${y0}`);
  }
  if (FAILS) console.log(`${id}: ${seen} frames with the inspector face, ${fails} fail now, ${oldFails} failed before`);
}
