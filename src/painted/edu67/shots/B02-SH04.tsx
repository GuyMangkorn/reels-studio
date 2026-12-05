import type {Painter} from '../../kit/painter';
import {hardFill} from '../../kit/draw';
import {mixColor} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {wp} from '../../kit/world';
import {rec} from '../measure';
import {paintShoe, shoeBend, type Shoe} from '../macro';
import {camAt, defineEp67Plate, easeIn, PLATE_SET, rideState, sAt, span, type CamMark} from '../plate';
import {C, FOOT_BACK, nlY, paintEscSet, rider} from '../set';

// B02-SH04 [487, 510) BANK "เฮ้ย!": CAM-CREEP rides from s_ref 7.60 + push 0.03 m. The mint clog's lower outer edge is gripped by the steel
// panel below the bristles: the rubber smudges along the panel and its edge creeps from 6 mm to 3 mm above the gap line (f 0 -> 14) while the
// bristles bend over it; yank f 15 -> 21 (0.22 m to the left, ease-in); f 21-22 the empty panel with a faint smudge. Nothing enters the gap.
const ID = 'B02-SH04';
const M: CamMark = [0.45, 3.81, -8.02, 165, -15, 1100, 760];
export const paint = (p: Painter, L: number) => {
  const s = sAt(7.6, L), c = camAt(M, M, 0, {push: 0.03 * (L / 22), ride: L / 60, near: 0.05}), r = rider(s, 0.44);
  const yank = 0.22 * easeIn(L, 15, 21), creep = span(L, 0, 14);
  const clog: Shoe = {kind: 'clog', heel: [0.4465 - yank, r[1] + 0.03 * easeIn(L, 15, 21), r[2] + FOOT_BACK], yaw: -0.04, squash: 1};
  const edge = 0.006 - 0.003 * creep, zc = r[2] - 0.02, len = 0.03 + 0.09 * creep, ty = nlY(r[2] + 0.1) - (nlY(r[2] + 0.1) - r[1]); // tread height
  const panel = (y0: number, y1: number, z0: number, z1: number): V3[] => [[0.5035, ty + y0, z0], [0.5035, ty + y0, z1], [0.5035, ty + y1, z1], [0.5035, ty + y1, z0]];
  paintEscSet(p, c, {...rideState(s), cleat: 0.012, rightOnly: true, sMin: s - 0.8, sMax: s + 1.6, brushFine: 0.006, bend: L < 18 ? shoeBend(clog) : undefined, ...PLATE_SET, serrate: false,
    items: [{at: [0.45, r[1], r[2]], draw: (q) => {
      // smudge streak on the panel trailing down-slope from the contact, then the gripped rubber lip
      const sm = wp(c, panel(edge + 0.002, edge + 0.014, zc + len, zc));
      if (sm.length >= 3) hardFill(q, 67870, mixColor(C.steel, '#4c6a62', L < 21 ? 0.55 : 0.3), sm);
      if (L < 15) {
        const lip = wp(c, panel(edge, edge + 0.02, zc - 0.03, zc + 0.03));
        if (lip.length >= 3) hardFill(q, 67871, '#7cc8b0', lip);
        paintShoe(q, c, clog, {seed: 67400, cuff: true});
        const g = camPoint(c, [0.5035, ty, zc]), e = camPoint(c, [0.5035, ty + edge, zc]);
        if (g && e) rec(ID, {[`f${L} edge above gap px`]: Math.round(Math.hypot(g[0] - e[0], g[1] - e[1])), [`f${L} gap y, edge y`]: `${Math.round(g[1])},${Math.round(e[1])}`, [`f${L} edge above gap mm`]: Math.round(edge * 1000 * 10) / 10});
      } else if (L < 21) paintShoe(q, c, clog, {seed: 67400, cuff: true});
    }}]});
  // darker, tighter frame: a cool shade over the edges
  void C;
};
export default defineEp67Plate(ID, {paper: '#7c8288', paint});
