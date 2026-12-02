// EDU-EP56-LONG C01-S02-SH05 [1007, 1182), SET01-A, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH05.md). Boss G02
// (30 Nov 2026). On deck the bubble pops into being round Jo at f8 (scale 0 -> 1 over 8 frames), lifting him onto its floor disc (0.35 m);
// f10-18 Jo's palms come up flat on the front glass (P15, surprised), Tom beside gapes (P12); f140-150 Tom drops his hands and laughs. L009.
// Camera SET01-A dollied z -3.20 -> -3.60 to fit the bubble. Jo stands 0.5 m in front of the bubble centre so the glass is in reach (A1 note);
// the same mark as SH07. bubble.ts has no scale, so the growing sphere (f8-16) is drawn here: glass wash, rim and sparkle at radius r*s.
// The `เรื่องสมมุติ` pulse is the Hud56 overlay's (A7). Order: back, bubble back, Jo, bubble front, Tom (outside, nearer), rail, fore.
import {hardFill, inkLine, washAt} from '../../kit/draw';
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit, mixYCam} from '../../kit/ycam';
import {bubbleDisc, bubbleOf, logDisc, paintBubbleBack, paintBubbleFront} from '../bubble';
import {circlePts, figure56, jo, lens56, TOM} from '../cast56';
import {paintSparkle} from '../props-top';
import {BUBBLE_DECK, paintBoatBack, paintBoatFore, paintBoatRail, SET01, TOM_RAIL} from '../set-boat';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';

const N = 175;
const A0 = SET01.A, A1 = lens56(0.2, 1.45, -3.6, 180);
const SUN = {to: '#ffd08a', u: 0.06};
/** Jo's mark inside: 0.5 m toward the lens from the bubble centre (front glass within reach), on the floor disc (y 0.35). */
const JO_IN: [number, number, number] = [BUBBLE_DECK[0], 0.35, BUBBLE_DECK[2] - 0.5];
const LOOK = bubbleOf('Z0', {o: BUBBLE_DECK, lampOn: true, sheenFrom: 290, sheenTo: 330});

export const shot = (local: number): Pic56 => {
  const c = mixYCam(A0, A1, easeIO(local / (N - 1))), t = local / 30;
  const pop = seg(local, 8, 16, easeOut), whole = local >= 16, palms = seg(local, 10, 18), laughs = seg(local, 140, 150);
  return {paper: '#86aed3', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintBoatBack(p, c);
    const d = bubbleDisc(c, BUBBLE_DECK);
    if (whole) logDisc(log, paintBubbleBack(p, c, LOOK));
    else if (pop > 0) { // the sphere growing out of a point at its centre: glass tint and a bright rim
      const r = d.r * pop;
      washAt(p, 56110, '#eef8fb', 60, circlePts(d.x, d.y, r, r, 48), 0.05, 0.1);
    }
    // JO: on deck at f0, lifted onto the floor disc as the bubble forms; palms up flat on the front glass (P15) by f18
    const jat: [number, number, number] = [JO_IN[0], 0.35 * pop, JO_IN[2]], def = jo();
    const gj = camPoint(c, jat)!, uj = camUnit(c, jat);
    figure56(p, c, {def, at: jat, pose: 'P01', face: local < 9 ? 'neutral' : 'surprised', t, tint: SUN, shadow: pop < 1 ? '#3b3226' : undefined,
      fig: poseMix('P01', 'P15', palms, def, gj, uj)}, 57010, log, 'jo');
    if (whole) paintBubbleFront(p, c, LOOK);
    else if (pop > 0) {
      const r = d.r * pop;
      inkLine(p, 56210, circlePts(d.x, d.y, r, r, 64), {weight: 3 + 4 * (1 - pop), color: '#ffffff', curve: 0, still: true});
    }
    // palm prints on the glass once the hands land (f18 on): two soft pale ovals over the hands
    if (local >= 18) for (const [i, h] of ([L.jo && (L.jo as {rHand: number[]}).rHand, L.jo && (L.jo as {lHand: number[]}).lHand] as (number[] | undefined)[]).entries())
      if (h) washAt(p, 57070 + i, '#e8f8ff', 50 * seg(local, 18, 24), circlePts(h[0], h[1], 0.07 * uj, 0.09 * uj, 14), 0.1, 0.1);
    // sparkle burst round the sphere as it pops, fading by f40
    const sp = seg(local, 6, 12) * (1 - seg(local, 24, 40));
    if (sp > 0) { paintSparkle(p, [d.x, d.y], d.r * mix(0.3, 1.05, pop), t, 10, 59100); hardFill(p, 59190, '#fffbe0', circlePts(d.x, d.y, 4 * sp, 4 * sp, 8)); }
    // TOM beside, outside the glass: P01 -> P12 gape (f12-20) -> hands down, laughing (f140-150)
    const gt = camPoint(c, TOM_RAIL)!, ut = camUnit(c, TOM_RAIL), gape = seg(local, 12, 20) * (1 - laughs);
    const bob = Math.sin(t * 2 * Math.PI * 2.6) * laughs;
    figure56(p, c, {def: TOM, at: TOM_RAIL, pose: 'P01', face: laughs > 0.5 ? 'laugh' : local < 12 ? 'neutral' : 'shock', t, tint: SUN, shadow: '#3b3226',
      fig: {...poseMix('P01', 'P12', gape, TOM, gt, ut), nod: [0, 0.03 * bob], lean: -0.04 * laughs}}, 57400, log, 'tom');
    paintBoatRail(p, c);
    paintBoatFore(p);
    return {...L, pop: Math.round(pop * 100) / 100, disc: [Math.round(d.x), Math.round(d.y), Math.round(d.r)]};
  }};
};
