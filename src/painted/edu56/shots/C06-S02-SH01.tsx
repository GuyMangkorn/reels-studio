// EDU-EP56-LONG C06-S02-SH01 [14854, 14990), SET02-C, Z6 lamp, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH01.md).
// Boss G12 (30 Nov 2026). L107: close outside the glass, the lamp-lit dome; from f24 pale amphipods (A6 `paintAmphipodsOnGlass`) land on the
// outside of the glass one by one and skitter in short hops (cue -a from f71, when the patter is full). Lens per the A6 option
// `AMPH-C1-CLOSE` (brief: G10-G13 carry-over): SET02-C moved to z 1.6 -> 1.5 (0.3-0.4 m from the glass) so the 4-5 cm animals read about
// 110 px; push 0.10 m, inOutSine (the sheet's 2.55 -> 2.40 is 0.15 m: same direction, shorter). No Jo: the glass fills the frame.
import {SET02} from '../bubble';
import {GLASS_BOX_C, paintAmphipodsOnGlass} from '../creatures-c0506';
import {easeIO, mix, type Pic56} from '../shots56';
import {LOOK6, z6Back, z6Front, Z6} from './C06-S01-SH03';

const N = 136, REF = {...SET02.C, z: 1.6};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.C, z: mix(1.6, 1.5, easeIO(local / (N - 1)))};
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    log({disc: z6Back(p, c, t, LOOK6)});
    z6Front(p, c, LOOK6, false);
    const g = paintAmphipodsOnGlass(p, c, t, {land: [0.8, 3.0], ref: REF, box: GLASS_BOX_C});
    return {...L, ...g, camZ: Math.round(c.z * 100) / 100};
  }};
};
