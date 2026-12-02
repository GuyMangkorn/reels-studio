// EDU-EP56-LONG C06-S04-SH04 [16820, 16884), SET04-B, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S04-SH04.md).
// Boss G13 (30 Nov 2026). L120 "งั้น… ผมคนแรกที่เซลฟี่ตรงนี้ก็ได้": Jo pivots from facing screen right (front three-quarter, 55 deg) to
// nearly front (15 deg) over f0-12 while his RIGHT arm comes up into the P29 thumbs-up (`poseMix` P01 -> P29, f2-14); smug from f6.
// Push z 3.40 -> 3.30. Hand line: JO RIGHT hand, thumbs-up mitten at shoulder height outside the body (screen left), the fist shows its
// curled fingers, the thumb (painted here: the kit P29 mitten has none) up on the midline side (screen right); LEFT arm hangs (P29 sheet).
import {hardFill, inkLine} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {figure56} from '../cast56';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, joAt, JO6, r2, Z6} from './C06-S03-SH01';
import {floorB, SHEEN_B} from './C06-S03-SH03';

const N = 64;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.3, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const turn = seg(local, 0, 12), arm = seg(local, 2, 14), at = joAt(o, -0.35, 0.15);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    const g = camPoint(c, at), u = camUnit(c, at);
    const m = g && arm < 1 ? poseMix('P01', 'P29', arm, JO6, g, u, 'front') : {};
    const a = figure56(p, c, {def: JO6, at, pose: 'P29', face: local < 6 ? 'happy' : 'smug', t, shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08},
      fig: {...m, quarter: 'right', quarterDeg: mix(55, 15, turn)}}, 57900, log);
    if (a && g && arm > 0.6) { // the kit P29 fist is a plain mitten: paint the raised thumb on its top, toward the body midline (screen right)
      const [hx, hy] = a.rHand, w = 0.024 * u, h = 0.05 * u * Math.min(1, (arm - 0.6) / 0.3), x0 = hx + 0.012 * u, y0 = hy - 0.03 * u;
      const nub: Pt[] = [[x0 - w / 2, y0], [x0 - w / 2, y0 - h + w / 2], [x0 - w / 4, y0 - h], [x0 + w / 4, y0 - h], [x0 + w / 2, y0 - h + w / 2], [x0 + w / 2, y0]];
      hardFill(p, 57990, JO6.head.skin, nub); inkLine(p, 57991, nub, {closed: false, weight: 1.6, color: '#4a2a1a', curve: 0.3, still: true});
      log({thumb: [Math.round(x0), Math.round(y0 - h)]});
    }
    floorFront(p, c, o, SHEEN_B);
    return {...L, camZ: r2(c.z), turn: r2(turn), arm: r2(arm)};
  }};
};
