import type {Brush} from '../../../../src/painted/BrushCanvas';
import {makePainter} from '../../../../src/painted/kit/painter';
import {edu47Shots} from '../../../../src/painted/shots/edu47';
import {MEASURE} from '../../../../src/painted/edu47/measure';
import {N47} from '../../../../src/painted/edu47/shot47';
const want = process.argv.slice(2);
for (const s of edu47Shots) {
  const id = s.serves[0]; if (want.length && !want.includes(id)) continue;
  for (let f = 0; f < (N47[id] ?? 1); f++) s.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: f / 30, frame: f}), {tl: f / 30, fps: 30, width: 1080, height: 1920} as never);
  const m = MEASURE[id] ?? {}, arms = Object.entries(m).filter(([k]) => /arm/.test(k)).map(([, v]) => +v), heads = Object.entries(m).filter(([k]) => /head point y/.test(k)).map(([, v]) => +v);
  const keep = Object.entries(m).filter(([k]) => !/^f\d+ /.test(k)).map(([k, v]) => k + '=' + v).join('; ');
  if (process.env.OVER) console.log(id, 'over 1.05:', Object.entries(m).filter(([k, v]) => /arm/.test(k) && +v > 1.05).map(([k, v]) => k + '=' + v).join(' '));
  console.log(id, arms.length ? 'arm max/bone ' + Math.max(...arms).toFixed(2) + ' (n ' + arms.length + ')' : 'no arm rec', heads.length ? 'doctor head point y min ' + Math.min(...heads) : '', '|', keep.slice(0, 300));
}
