// EDU-EP51 W5.2 G1 plate geometry (Boss): runs each shot's paint through a no-op painter at the given shot-local frames and prints Jay's head,
// top, chin, seated lead (hip - top), hands, arm ratios (max of upper/fore over the 0.26 m bone at the card's lens unit) and the card box.
//   node --import tsx scripts/edu-series/ep51/short/measure-g1.ts [SHOT:f,f,...]
import {BONE} from '../../../../src/painted/kit/cast';
import type {Painter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu51/looks';
import {edu51Shots} from '../../../../src/painted/shots/edu51';
import {CARD, } from '../../../../src/painted/edu51/phone-ui';

const stub: any = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : stub), apply: () => stub});
const DEF: Record<string, number[]> = {'B01-SH01': [0, 27, 45, 54], 'B01-SH02': [0, 10, 12, 14, 16, 20, 56], 'B02-SH01': [0, 6, 12, 38, 52, 72], 'B02-SH03': [0, 2, 6, 13, 26, 62, 70, 126]};
const args = process.argv.slice(2);
const want: Record<string, number[]> = args.length ? Object.fromEntries(args.map((a) => { const [s, fs] = a.split(':'); return [s, fs.split(',').map(Number)]; })) : DEF;
const r = (v: number) => v.toFixed(0), d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
for (const [id, frames] of Object.entries(want)) {
  const shot = edu51Shots.find((s) => s.serves[0] === id);
  if (!shot) { console.log(id, 'no plate'); continue; }
  for (const f of frames) {
    shot.paint(stub as Painter, {tl: f / 30, width: 1080, height: 1920});
    const m = MEASURE.find((x) => x.who === 'JAY');
    if (!m) { console.log(id, f, 'no Jay'); continue; }
    const {a, u} = m, hip = a.feet[1] - 0.38 * u, L = BONE * u;
    const arm = (sh: number[], up: number[], h: number[]) => { const e = [2 * up[0] - sh[0], 2 * up[1] - sh[1]]; return Math.max(d(sh, e), d(e, h)) / L; };
    let card = '';
    if (shot.Overlay) {
      const el: any = shot.Overlay({tl: f / 30, width: 1080, height: 1920, camera: shot.camera(f / 30), opacity: 1} as any);
      const box = el?.props?.hand ? (require('../../../../src/painted/edu51/card51') as typeof import('../../../../src/painted/edu51/card51')).cardBox(el.props.hand, el.props.k, el.props.pop ?? 1) : null;
      card = box ? ` card x ${r(box.x0)}..${r(box.x0 + box.w)} y ${r(box.y0)}..${r(box.y0 + box.h)} (k ${(box.w / CARD.w).toFixed(3)}) cardHand (${r(el.props.hand[0])}, ${r(el.props.hand[1])})` : ' card none';
    }
    console.log(`${id} f${f}: head (${r(a.head[0])}, ${r(a.head[1])}) top ${r(a.headTop)} chin ${r(a.chin)} lead ${r(hip - a.headTop)} rH (${r(a.rHand[0])}, ${r(a.rHand[1])}) lH (${r(a.lHand[0])}, ${r(a.lHand[1])}) feet y ${r(a.feet[1])} armR ${arm(a.rShoulder, a.rUpper, a.rHand).toFixed(2)} armL ${arm(a.lShoulder, a.lUpper, a.lHand).toFixed(2)}${card}`);
  }
}
