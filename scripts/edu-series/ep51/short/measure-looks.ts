// EDU-EP51 W3.1 look geometry (Film): every painted figure's anchors per look (head centre, head top, chin, hands, feet, visible top/bottom) and the
// seated lead (head top to the seat contact = the card's hip line) in px, through a no-op painter (no pixels).
//   node --import tsx scripts/edu-series/ep51/short/measure-looks.ts [IDs]
import {LOOK_DEFS, MEASURE} from '../../../../src/painted/edu51/looks';
import type {Painter} from '../../../../src/painted/kit/painter';

const stub: any = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : stub), apply: () => stub});
const only = process.argv.slice(2);
const r = (v: number) => v.toFixed(0);
for (const [id, mk] of Object.entries(LOOK_DEFS)) {
  if (only.length && !only.includes(id)) continue;
  const L = mk();
  if (!L.paint) continue;
  L.paint(stub as Painter);
  for (const {who, a, u} of MEASURE) {
    const hipY = a.feet[1] - 0.38 * u;
    console.log(`${id} ${who}: head (${r(a.head[0])}, ${r(a.head[1])}) top ${r(a.headTop)} chin ${r(a.chin)} · rHand (${r(a.rHand[0])}, ${r(a.rHand[1])}) lHand (${r(a.lHand[0])}, ${r(a.lHand[1])}) · feet (${r(a.feet[0])}, ${r(a.feet[1])}) · visible y ${r(a.top)}..${r(a.bottom)} · seated lead ${r(hipY - a.headTop)} px · u ${r(u)}`);
  }
}
