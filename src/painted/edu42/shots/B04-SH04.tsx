import {C, paintMouthInsert} from '../looks';
import {mix, plate, smooth, span} from '../plate';

// B04-SH04 (EDU-EP42-SCENE-R1, G1002-1112, 110 f): "Fah is right", the egg mark. The party again with the maid out of frame; four pale puffs
// rise in turn (each swells over 6 f, drifts up and fades over 40 f, then the next); on "ไข่เน่า" (L80) the second puff (index 1) shows the
// tiny cracked-egg mark (`new: egg-mark-puff`) until the cut; the other three plain. No gas name, no green. Plane push 1.00 -> 1.05 about (600, 520).
const PUFFS: [number, number, number][] = [[-40, 520, 760], [-28, 640, 720], [-14, 760, 770], [-2, 440, 740]]; // pre-rolled: all four up at L0
export const shot = plate('B04-SH04', C.mouthDark, (p, f) => {
  const puffs = PUFFS.map(([at, x, y]): [number, number, number, number] => {
    // slow rise to a hover band about y 470-560 so all four stay in frame through L80-L109
    const u = smooth(span(f, at, at + 60)), g = smooth(span(f, at, at + 6));
    return [x + 8 * u, y - 60 - 70 * u, 26 + 30 * g + 8 * u, f < at ? 0 : g * (1 - 0.25 * u)];
  });
  paintMouthInsert(p, {f: f + 900, beat: (f + 3) / 8, party: 1, maid: false, puffs, egg: [1, smooth(span(f, 80, 83))]});
}, (f) => ({s: mix(1, 1.05, smooth(span(f, 0, 109))), fx: 600, fy: 520, dx: 0, dy: 0}));
