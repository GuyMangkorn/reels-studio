import {C, lfCamp, ycam} from '../looks';
import {mix, plate, smooth, span} from '../plate';

// B02-SH02 (EDU-EP42-SCENE-R1, G342-456, 114 f): the strongest minute of the morning. CAMP (DV3), (0.35, 0.50, 3.30) -> (0.35, 0.50, 3.00),
// yaw 0, f 950, hy 880, ease-in-out: LF-CAMP v9 at L0, the tent growing, the mist banks on the ambient clock. No people, no wisp.
const N = 114;
export const shot = plate('B02-SH02', C.mist, (p, f) => {
  const z = mix(3.3, 3.0, smooth(span(f, 0, N - 1)));
  lfCamp(ycam(0.35, 0.5, z, 0, 950, 880), f / 30, f === 0 ? 'B02-SH02 L0' : f === N - 1 ? 'B02-SH02 L113' : 'B02-SH02').paint(p);
});
