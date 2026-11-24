import {C, PARTY_CENTRE, paintMouthInsert} from '../looks';
import {mix, plate, smooth, span} from '../plate';

// B04-SH02 (EDU-EP42-SCENE-R1, G792-909, 117 f): the night party on the tongue. Nine bacteria on the two-key dance (a key every 8 f, about
// the MUS-C bass), the maid dozing small at the left edge. Three pale puffs rise on "ปล่อยแก๊สออกมา" at L86, L94, L102 (G878, G886, G894):
// each swells over 6 f from a dancer's head and drifts up and fades over 24 f. Plane push 1.00 -> 1.06 about the party centre (600, 830);
// the sheet's 0 -> 2 deg tilt is not built (the plate camera has no roll; recorded in build-notes).
const PUFFS: [number, number, number][] = [[86, 620, 800], [94, 500, 740], [102, 745, 750]];
export const shot = plate('B04-SH02', C.mouthDark, (p, f) => {
  const puffs = PUFFS.map(([at, x, y]): [number, number, number, number] => {
    const u = span(f, at, at + 24), g = smooth(span(f, at, at + 6));
    return [x + 10 * u, y - 70 - 120 * u, 18 + 22 * g + 10 * u, f < at ? 0 : g * (1 - 0.6 * u)];
  });
  paintMouthInsert(p, {f, beat: f / 8, party: 1, puffs});
}, (f) => ({s: mix(1, 1.06, smooth(span(f, 0, 116))), fx: PARTY_CENTRE[0], fy: PARTY_CENTRE[1], dx: 0, dy: 0}));
