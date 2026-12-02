// EDU-EP56-LONG C05-S02-SH02 [11787, 11964), SET02-A, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S02-SH02.md).
// Boss G10 (30 Nov 2026). L087: Jo sits on the floor disc at J-SIT hugging his knees, tired, a slow breathing sag. Fix R1 F04: profile
// facing screen right (`floorHug56`). On "ไม่มีเน็ต" (f67) the near (RIGHT) hand leaves the shins and pats the empty hip pocket twice
// (down f67 and f77, cue -b; the wrist lifts 0.135 m off the pocket between), finds nothing and stays resting on it (the CL06 plant: the
// phone is gone). The clock dial spinning is the gauge's (Hud56, Editor). Snow drifts outside (A6 field `A`). Tiny cup. Push z 3.40 -> 3.25.
import {J_SIT, logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {floorHug56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, LOOK5A, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 177, PAT = 67;
const SNOW: Snow5 = {field: SNOW_FIELD.A, n: 160, S: 61200};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.25, easeIO(local / (N - 1)))};
  // f55-62 the hand comes off the shins to above the pocket, down at f67, up at f72, down at f77, then rests
  const reach = seg(local, PAT - 12, PAT - 5);
  const lift = local < PAT - 5 ? 1 : local < PAT ? 1 - seg(local, PAT - 5, PAT) : local < PAT + 10 ? Math.sin(((local - PAT) / 10) * Math.PI) : 0;
  const sag = 0.01 * Math.sin(t * 1.3);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5A);
    logDisc(log, b.disc);
    const pl = {c, def: JO5, at: J_SIT}, posed = floorHug56(pl, {rise: sag, pat: {reach, lift}});
    paintPosed56(p, pl, posed, {face: 'tired', S: 56040, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, [SNOW], LOOK5A);
    return {...L, cup: fr.cup, reach: Math.round(reach * 100) / 100, lift: Math.round(lift * 100) / 100};
  }};
};
