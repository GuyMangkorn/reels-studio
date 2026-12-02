// EDU-EP56-LONG C01-S02-SH01 [438, 540), SET01-A, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH01.md). Boss G02
// (30 Nov 2026). Outboard two-shot: Jo clutching the rail, sad, not moving; Tom behind him, laughing with a shrug that grows at f63; L005.
// Camera SET01-A trucked x 0.20 -> 0.50 over the shot. Draw order SET01-A (boss-a2.md): back, Tom, Jo, rail, Jo's fists over the rail, fore.
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit, mixYCam} from '../../kit/ycam';
import {figure56, jo, lens56, TOM} from '../cast56';
import {openReach56, paintPosed56} from '../poses56';
import {JO_RAIL, paintBoatBack, paintBoatFore, paintBoatRail, SET01, TOM_RAIL} from '../set-boat';
import {easeIO, seg, type Pic56} from '../shots56';

const N = 102;
const A0 = SET01.A, A1 = lens56(0.5, A0.y, -3.2, 180);
/** Low late sun on both figures (LF56-01 tint). */
const SUN = {to: '#ffd08a', u: 0.06};

export const shot = (local: number): Pic56 => {
  const c = mixYCam(A0, A1, easeIO(local / (N - 1))), t = local / 30;
  return {paper: '#86aed3', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintBoatBack(p, c);
    // TOM behind Jo: P06 shrug, laughing; the shrug grows at f63 and he laughs on to the end (bob of the head)
    const g = camPoint(c, TOM_RAIL)!, u = camUnit(c, TOM_RAIL), def = TOM;
    const big = seg(local, 56, 70), shrug = 0.7 + 0.3 * big;
    const laugh = Math.sin(t * 2 * Math.PI * 2.6) * (0.5 + 0.5 * seg(local, 80, 96));
    figure56(p, c, {def, at: TOM_RAIL, pose: 'P01', face: 'laugh', t, tint: SUN, shadow: '#3b3226',
      fig: {...poseMix('P01', 'P06', shrug, def, g, u), rise: 0.025 * big, nod: [0, 0.03 * laugh], lean: -0.03 * big}}, 57400, log, 'tom');
    // JO at the rail: both fists on the rail top, sad, still (openReach56 k 0 = the f0 grip)
    const railY = camPoint(c, [JO_RAIL[0], 1.0, 0])![1];
    const pl = {c, def: jo(), at: JO_RAIL}, posed = openReach56(pl, {k: 0, railY});
    paintPosed56(p, pl, posed, {face: 'sad', S: 57010, t, tint: SUN, shadow: '#3b3226'}, log, 'jo');
    paintBoatRail(p, c);
    posed.over?.(p);
    paintBoatFore(p);
    return {...L, railY: Math.round(railY), camX: Math.round(c.x * 100) / 100};
  }};
};
