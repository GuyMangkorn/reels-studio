import type {Pt} from '../../kit/painter';
import {paintPhoneHeld, paintSpillOn, SEAT_ARMS, type ArmM} from '../jay';
import {lineupFrame, type LineupFig} from '../looks';
import {camOf, easeOut, keyed, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {mixArms} from '../sofa51';

// B03-SH03 (Boss W5.2 G3, 28 Nov 2026; BOARD-R3): SET-LINEUP, four viewers each watching a phone, evenly lit (no spot, no shade). 25 ("หนึ่งในสี่"):
// V1-V3 grimace 27-33 (neutral -> `worried`, shoulders up 0.02 m, eyes on the phone); V4 JAY jolts: hop 0.08 m (25-29 up, hold 29-31, 31-37 down),
// knees snap (`kneesIn` 0 -> 1 over 25-28, held), head sinks (`nod` [0, 0.14] over 25-29, held), `ouch` + shout to 44 then `ouch` + clench
// (deadpan hold), RIGHT mitten pulls the phone to his chest and LEFT grips the armrest's front (`phoneThigh` -> `jolt` over 25-28), jolt marks
// 25-40. 85-89: the spot ramps on over Jay's chair and V1-V3's shade fades in with it; 90-111 hold. Jay in the spill state (lap stain and noodles,
// chopstick in the hair without its noodle). Camera: orbit pivot (+0.22, 0.75, -0.25), yaw -15, r 3.60 -> 3.45, eye 1.00, pitch -3, f 1000.
// Local 89+: LF-LINEUP framing and light; Jay is back on the seat by then (the board's hop lands at 37), so his hop height differs from the locked
// frame (recorded in build notes).
const ID = 'B03-SH03';
export const B0303_A: Orbit = {pivot: [0.22, 0.75, -0.25], r: 3.60, yaw: -15, eye: 1.0, f: 1000, pitch: -3};
export const B0303_B: Orbit = {...B0303_A, r: 3.45};
const EYES_ON_PHONE: Pt = [0.05, 0.6];
/** Jay's spill state in the line-up (state track: chopstick in the hair, its noodle dropped in B02-SH04; knee noodle gone). */
export const jaySpill = {lap: true, chop: true, chopNoodle: false, headNoodle: true};

/** Arm targets during the hop: both elbows and the RIGHT hand (phone at the chest) ride up with the shoulders; the LEFT hand slides LGRIP of the
 *  hop up the armrest's front while gripping it, its elbow opening out (targets are offsets from the un-lifted seated shoulder). The locked LF-LINEUP keeps neither (arms 1.10 / 1.19 x bone at the hop top). */
const LGRIP = 0.5;
const ride = (a: {r: ArmM; l: ArmM}, lift: number): {r: ArmM; l: ArmM} => ({
  r: {via: [a.r.via[0], a.r.via[1] + lift], to: [a.r.to[0], a.r.to[1] + lift]}, l: {via: [a.l.via[0] + lift * 0.4, a.l.via[1] + lift], to: [a.l.to[0], a.l.to[1] + lift * LGRIP]},
});
export const jayAt = (f: number): LineupFig => {
  // Round 3 D7 (Film): a bigger jolt than the three: hop 0.12 m (was 0.08), shoulders up 0.05 m, knees clamp on the visible lap (D1 legs)
  const jolt = f >= 25, lift = keyed(f, [[25, 0], [29, 0.12], [31, 0.12], [37, 0]]);
  return {
    face: jolt ? 'ouch' : 'neutral', faceState: jolt ? {mouth: f < 44 ? 'shout' : 'clench'} : {look: EYES_ON_PHONE},
    arms: ride(mixArms(SEAT_ARMS.phoneThigh, SEAT_ARMS.jolt, easeOut(span(f, 25, 28))), lift),
    fig: {lift, kneesIn: span(f, 25, 28), rise: keyed(f, [[25, 0], [28, 0.05]]), nod: [0, keyed(f, [[25, 0], [29, 0.14]])]},
    held: (q, a, u) => { paintSpillOn(q, a, u, jaySpill); paintPhoneHeld(q, a.rHand, u); },
  };
};
export const viewerAt = (f: number): LineupFig => ({
  face: f >= 27 ? 'worried' : 'neutral', faceState: {look: EYES_ON_PHONE},
  fig: {rise: keyed(f, [[27, 0], [30, 0.02], [36, 0.012]])},
});

export const shot = shot51(ID, '#e4d2b2', (p, f) => {
  const v = viewerAt(f), spot = smooth(span(f, 85, 89));
  lineupFrame(p, camOf(orbitMix(B0303_A, B0303_B, smooth(span(f, 0, 111)))), {spot, marks: f >= 25 && f <= 40, v: [v, v, {...v, lap: {skirt: 0.6}}], jay: jayAt(f), lap: true});
});
