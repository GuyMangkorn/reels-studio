// EDU-EP56-LONG C01-S02-SH07 [1305, 1434), SET01-A, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S02-SH07.md). Boss G02
// (30 Nov 2026). Tom, profile facing screen right, ties the cup's string at the band eyelet OUTSIDE the bubble (A1 `tieKnot56`, knot pull peaks
// at f7); Jo inside, one RIGHT palm flat on the glass beside his head, useless (A1 `palmGlass56`); the cup hangs on its string at the eyelet
// from f0 (A2 `DECK_CUP`). Camera SET01-A trucked x 0.20 -> -0.10 and pushed z -3.20 -> -2.60 toward the cup over the shot. L011.
// Eyelet: the real one, A2 `DECK_EYELET` (0.85 m above the deck on the band, VD56-15), not the brief's 1.20 m: Tom stands 0.35 m off it
// and leans in (reach checked by `tieKnot56`, ratio logged). Order: back, bubble back, Jo, bubble front, Jo's palm print, Tom, cup, rail, fore.
import {mixYCam} from '../../kit/ycam';
import {BUBBLE_R, bubbleOf, logDisc, paintBubbleBack, paintBubbleFront} from '../bubble';
import {jo, lens56, TOM} from '../cast56';
import {paintPosed56, palmGlass56, tieKnot56} from '../poses56';
import {paintCupAt} from '../props-top';
import {BUBBLE_DECK, DECK_CUP, DECK_EYELET, paintBoatBack, paintBoatFore, paintBoatRail, SET01} from '../set-boat';
import {clamp01, easeIO, type Pic56} from '../shots56';
import type {V3} from '../../kit/space';

const N = 129;
/** The push to the cup: truck x 0.20 -> -0.10 as the sheet, but z -3.20 -> -1.20 and the eye 1.45 -> 0.90, so the cup (y 0.66, z 0.16) ends
 *  about 86 px tall at y 770, above the caption band. The sheet's z -2.60 at eye 1.45 left it 42 px tall at y 912, inside the band (Film record). */
const A0 = SET01.A, A1 = lens56(-0.1, 0.9, -1.2, 180);
/** Fix R1 F08: the push stops short of A1 so both whole heads stay 20 px or more inside the frame on every frame. */
const PUSH_END = 0.55;
const SUN = {to: '#ffd08a', u: 0.06};
const JO_IN: V3 = [BUBBLE_DECK[0], 0.35, BUBBLE_DECK[2] - 0.5];
/** Tom's feet: 0.35 m from the eyelet, screen left of it (+x), on the inboard side of the rail. */
const TOM_TIE: V3 = [DECK_EYELET[0] + 0.33, 0, DECK_EYELET[2] + 0.06];
const LOOK = bubbleOf('Z0', {o: BUBBLE_DECK, lampOn: true, sheenFrom: 290, sheenTo: 330});

export const shot = (local: number): Pic56 => {
  // one move over the shot, weighted late so the push lands on "จำแก้วใบนี้ไว้นะ" (f94 about 0.76 of the way)
  const c = mixYCam(A0, A1, PUSH_END * easeIO(local / (N - 1)) ** 1.6), t = local / 30;
  return {paper: '#86aed3', paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintBoatBack(p, c);
    logDisc(log, paintBubbleBack(p, c, LOOK));
    const pj = {c, def: jo(), at: JO_IN}, palm = palmGlass56(pj, {bubble: {o: BUBBLE_DECK, R: BUBBLE_R}, k: 1});
    paintPosed56(p, pj, palm, {face: 'neutral', S: 57010, t, tint: SUN}, log, 'jo');
    paintBubbleFront(p, c, LOOK);
    palm.over?.(p);
    const pt = {c, def: TOM, at: TOM_TIE}, tie = tieKnot56(pt, {knot: DECK_EYELET, view: 'right', k: clamp01(local / 14)});
    paintPosed56(p, pt, tie, {face: 'happy', S: 57400, t, tint: SUN, shadow: '#3b3226'}, log, 'tom');
    const cup = paintCupAt(p, c, DECK_CUP, {from: DECK_EYELET});
    paintBoatRail(p, c);
    paintBoatFore(p);
    return {...L, cupTop: cup?.top.map(Math.round), cupBot: cup?.bot.map(Math.round)};
  }};
};
