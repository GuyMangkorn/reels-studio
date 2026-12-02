// EDU-EP56-LONG C04-S01-SH05 [7399, 7763), SET02-C, Z4 lamp, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S01-SH05.md).
// Boss G07 (30 Nov 2026). Approved look LF56-04 followed: Jo at (-0.2, -0.85, 0.75) close behind the front glass, hugging himself (A1
// `hugShirt56`, kit P42 + `crying`, tears of joy), lamp on. The tee finishes its return to red over f0-34 (from SH04's 40 % to the full
// lamp red: "f34 red reads fully"); the hug tightens at f141 (`k` 0 -> 1 over f133-150), a small happy sob bob throughout. Push z 2.55 -> 2.45.
// L057 / L058.
import {LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintLampPool, SET02, bubbleOf} from '../bubble';
import {jo, teeOf} from '../cast56';
import {paintParticles, paintWater, ZONES} from '../column';
import {hugShirt56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 364, AT: [number, number, number] = [-0.2, -0.85, 0.75];
const LOOK = bubbleOf('Z4', {lampOn: true}), FRONT = bubbleOf('Z4', {lampOn: true, sheenFrom: 196, sheenTo: 232});

export const shot = (local: number): Pic56 => {
  const t = local / 30, z = ZONES.Z4, c = {...SET02.C, z: mix(2.55, 2.45, easeIO(local / (N - 1)))};
  const red = mix(0.4, 1, seg(local, 0, 34)), k = seg(local, 133, 150);
  const sob = 0.006 * Math.max(0, Math.sin(t * 7)) * (local < 132 ? 1 : 0.5);
  return {paper: z.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintWater(p, z); paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', 110);
    paintParticles(p, c, z, {n: 140, t, lit: {at: LAMP, reach: 3, col: '#fff0d6'}});
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pl = {c, def: jo(teeOf('black', 'lamp', red)), at: AT}, hug = hugShirt56(pl, {k});
    paintPosed56(p, pl, {...hug, fig: {...hug.fig, rise: (hug.fig.rise ?? 0) + sob}}, {face: 'crying', S: 56090, t, tint: {to: '#3a2414', u: 0.08}}, log);
    paintBubbleFront(p, c, FRONT);
    return {...L, red100: Math.round(red * 100), k100: Math.round(k * 100)};
  }};
};
