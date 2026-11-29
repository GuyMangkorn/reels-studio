import {ClipBall} from '../clip-ball';
import {PhoneCardOn, RewindMarks} from '../card51';
import {SEAT_ARMS} from '../jay';
import {MOTIONS} from '../../kit/motions';
import {camOf, easeIn, frameOf, keyed, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {jayHandPx, mixArms, paintSlurp, paintSofaFrame} from '../sofa51';
import {B01_A} from './B01-SH01';

// B02-SH01 (Boss W5.2 G1, 28 Nov 2026; BOARD-R3): opens on the B01-SH01 end framing with the card up. 0-12 rewind: in the card the ball flies
// back to the kicker's boot (◀◀ glyph, scan lines); Jay's wince unwinds (`ouch` -> `neutral` at 6 -> `happy` at 10); steam sinks back into the
// bowl. 12-20 the card shrinks into his phone (ease-in). 12-38 the camera pulls back and up to the cosy wide; 38-73 near-still drift.
// 44-60 Jay dips his head 0.06 m toward the bowl, which the LEFT mitten lifts 0.04 m (`SEAT_ARMS.dipBowl`), and a noodle strand grows from
// the bowl to his mouth; `eat-chew` mouth (kit motion, face only) from 50. No hand at the mouth.
const ID = 'B02-SH01';
const A: Orbit = {...B01_A, r: 1.70, yaw: -10};
const B: Orbit = {...A, r: 1.95};
const C: Orbit = {pivot: [0.10, 0.80, -0.40], r: 3.40, yaw: -22, eye: 1.20, f: 1000, pitch: -8};
// Round 9 (Film, 29 Nov 2026): the board's framing again (Round 6 waist-up removed); A/B carry B01-SH01's Round 9 eye 1.30 m / pitch -10 deg,
// which ease into the wide's 1.20 m / -8 deg over the pull-back 12-38.
const orbitAt = (f: number): Orbit => f < 12 ? orbitMix(A, B, smooth(span(f, 0, 12))) : f < 38 ? orbitMix(B, C, smooth(span(f, 12, 38))) : {...C, r: lerp(3.40, 3.45, smooth(span(f, 38, 73)))};
// Round 3 D5 (Film): he is seen eating: 44-52 the LEFT mitten lifts the bowl to his chest (0.16 m, was 0.04), the chopsticks stand up out of it
// to his lip with three thick noodles, mouth `o` (slurp) 50-60, then `eat-chew`
const LIFT_BOWL = {r: SEAT_ARMS.dipBowl.r, l: {via: [0.15, -0.21] as [number, number], to: [-0.05, -0.20] as [number, number]}};
const armsAt = (f: number) => mixArms(SEAT_ARMS.phoneBowl, LIFT_BOWL, keyed(f, [[44, 0], [52, 1]]));

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const chew = f >= 60 ? MOTIONS['eat-chew']((f - 60) / 30, {view: 'front', k: 1, seed: 51}) : null, dip = keyed(f, [[44, 0], [52, 0.14]]);
  const face = f < 6 ? 'ouch' as const : f < 10 ? 'neutral' as const : 'happy' as const;
  // steam clock: runs backward 0-12 (sinks into the bowl), then forward from the same phase
  const st = 2 + (f < 12 ? -f / 30 : (f - 24) / 30);
  paintSofaFrame(p, camOf(orbitAt(f)), {
    face, faceState: f < 6 ? {mouth: 'clench'} : f >= 50 && f < 60 ? {mouth: 'o', look: [-0.3, 0.5]} : chew ? {mouth: 'talk', open: chew.talk ?? 0, look: [-0.3, 0.5]} : {look: [-0.3, 0.5]},
    arms: armsAt(f),
    fig: {nod: [0, dip + (chew?.body?.nod?.[1] ?? 0)]},
    bowl: {steam: {t: st, frame: f}},
    after: (q, a, u) => paintSlurp(q, a, u, {k: smooth(span(f, 44, 52)), s0: f >= 56 ? smooth(span(f, 56, 66)) * 0.6 : 0}),
  });
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl);
    if (f >= 20) return null;
    const o = orbitAt(f), hand = jayHandPx(camOf(o), armsAt(f));
    return hand && <PhoneCardOn hand={hand} k={B01_A.r / o.r} pop={1 - easeIn(span(f, 12, 20))}>
      <ClipBall state="freeze" ballBack={span(f, 0, 12)} /><RewindMarks on={f < 12} />
    </PhoneCardOn>;
  },
});
