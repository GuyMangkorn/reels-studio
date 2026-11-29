import {speechOpen} from '../../kit/lip-sync';
import type {Pt} from '../../kit/painter';
import {inkLine} from '../../kit/draw';
import {PhoneCardOn} from '../card51';
import {ClipBall} from '../clip-ball';
import {JAY_ENV} from '../jay-env';
import {JAY, kneeNoodleAt, lapPx, PROP, SEAT_ARMS} from '../jay';
import {legs3DAt} from '../lap3d';
import {JAY_HIP} from '../looks';
import {camPoint} from '../../kit/ycam';
import {camOf, frameOf, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {armTo, jayHandPx, mixArms, paintDrip, paintNoodle, paintSofaFrame, type Arms} from '../sofa51';

// B02-SH04 (Boss W5.2 G2, 28 Nov 2026; BOARD-R3; 202 f): one shot, two framings. 0-104 the deadpan two-up: card left (CLIP-BALL `after`, the
// wall player on the grass, stars orbiting 24 f per turn), Jay right, drenched, blank (`neutral`), eyes on the phone, one blink at 60; a drip
// leaves his chin at 36 (6 f); the noodle on the chopstick slides down 50-74, drops at 74 ("ทั้งชาม") and lands in his lap at 80. 104-112 the
// snap push onto Jay (ease-out cubic), the card sliding off screen left (-560 px with the push scale). 108 eyes to the lens, `disgusted` + talk
// (L05A envelope). 118-128 the LEFT mitten goes to the noodle on his left knee and pinches it; 128-146 lifts it to the chest (`noodleLift`)
// where it dangles; 157 a small flick. Hands deal with noodles, never his stomach.
const ID = 'B02-SH04', START = 440;
// Round 9: eyes raised as B01-SH01/B01-SH02 (two-up 1.02 -> 1.30 m, pitch -4 -> -10; Jay close 1.00 -> 1.25 m, -4 -> -12) so the 3D thighs show their top
const A0: Orbit = {pivot: [0.0, 0.95, -0.30], r: 1.80, yaw: -10, eye: 1.30, f: 1150, pitch: -10};
const A1: Orbit = {...A0, r: 1.70, yaw: -14};
const B0: Orbit = {pivot: [0.30, 0.85, -0.35], r: 1.62, yaw: -4, eye: 1.25, f: 1150, pitch: -12};
const B1: Orbit = {...B0, r: 1.60};
const cubicOut = (u: number) => 1 - (1 - Math.max(0, Math.min(1, u))) ** 3;
// Round 9 (Film, 29 Nov 2026; user: the 3D seated legs in the original framings): the board's two framings again (Round 6 waist-up removed) and
// the knee beats back on the 3D knees: the chopstick noodle lands in his lap at 80 (`lapPx`), the LEFT mitten pinches the noodle on his LEFT
// knee 118-128 (aimed at the knee's picture point, `armTo`), lifts it to the chest 128-146 (`noodleLift`), flick 157.
const cubicSnap = (f: number) => cubicOut(span(f, 104, 112));
export const orbitB0204 = (f: number): Orbit => f < 104 ? orbitMix(A0, A1, smooth(span(f, 0, 104)))
  : f < 112 ? orbitMix(A1, B0, cubicSnap(f)) : orbitMix(B0, B1, span(f, 112, 202));
/** Round 6 waist-up phone rest (0.12 m above `phoneThighWet`, LEFT arm down out of frame), kept for the passed shots B04-SH02 and B04-SH03. */
export const WET_UP: Arms = {r: {via: [-0.09, -0.17], to: [-0.10, -0.24]}, l: SEAT_ARMS.phoneThighWet.l};
/** The noodle on his LEFT knee: the knee top in world metres (lap3d, Jay at rest), picture point per camera. */
const kneeTopPx = (f: number): Pt | null => { const c = camOf(orbitB0204(f)), k = legs3DAt(JAY, JAY_HIP, {}, c).kneeL; return camPoint(c, [k[0], k[1] + 0.05, k[2]]); };
const WET: Arms = SEAT_ARMS.phoneThighWet;
const pickAt = (f: number): Arms => { const t = kneeTopPx(f); return t ? armTo(camOf(orbitB0204(f)), SEAT_ARMS.noodlePick, 'l', t) : SEAT_ARMS.noodlePick; };
export const armsB0204 = (f: number): Arms => f < 118 ? WET : f < 128 ? mixArms(WET, pickAt(f), smooth(span(f, 118, 128)))
  : mixArms(pickAt(128), SEAT_ARMS.noodleLift, smooth(span(f, 128, 146)));
const D = Math.PI / 180;

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const cam = camOf(orbitB0204(f));
  const talk = f >= 108, env = JAY_ENV.L05A, open = speechOpen(env.env, START + f - env.start);
  const toLens = smooth(span(f, 106, 110)), look: Pt = [lerp(-0.4, 0, toLens), lerp(0.5, 0, toLens)];
  const blink = f === 60 || f === 61 ? 'shut' : f === 59 || f === 62 ? 'half' : undefined;
  paintSofaFrame(p, cam, {
    face: talk ? 'disgusted' : 'neutral',
    faceState: talk ? {mouth: 'talk', open, look: [0, 0]} : {look, ...(blink ? {eyes: blink} : {})},
    arms: armsB0204(f),
    floorBowl: {},
    spill: {lap: true, chop: true, chopNoodle: f < 50, headNoodle: true, kneeNoodle: f < 128, lapNoodle: f >= 80},
    after: (q, a, u) => {
      // the chin drip (36-42): one drop onto the cardigan
      if (f >= 36 && f < 42) paintDrip(q, [a.head[0] + 0.012 * u, a.chin + 0.005 * u], 0.15 * u, span(f, 36, 42), u);
      // the chopstick noodle: slides down the stick 50-74, drops 74-80 past his cheek into his lap (Round 9: on the 3D lap again)
      const top: Pt = [a.head[0] + 0.05 * u, a.headTop + 0.03 * u];
      const strand = (dx: number, dy: number): Pt[] => [[top[0] + 0.045 * u + dx, top[1] - 0.15 * u + dy], [top[0] + 0.07 * u + dx, top[1] - 0.08 * u + dy],
        [top[0] + 0.06 * u + dx, top[1] - 0.02 * u + dy], [top[0] + 0.08 * u + dx, top[1] + 0.06 * u + dy]];
      if (f >= 50 && f < 74) { const s = smooth(span(f, 50, 74)); inkLine(q, 51781, strand(-0.03 * u * s, 0.10 * u * s), {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6}); }
      if (f >= 74 && f < 80) {
        const e = span(f, 74, 80), [cx, hipY] = lapPx(a, u); // Round 9: lands on the lap
        const x0 = top[0] + 0.035 * u, y0 = top[1] + 0.02 * u, x = lerp(x0, cx + 0.02 * u, e) + 0.06 * u * Math.sin(Math.PI * e), y = lerp(y0, hipY + 0.02 * u, e * e);
        paintNoodle(q, 51781, [[x - 0.02 * u, y - 0.06 * u * (1 - e)], [x + 0.015 * u, y - 0.03 * u], [x - 0.01 * u, y], [x + 0.02 * u, y + 0.04 * u * (1 - 0.5 * e)]], 3.4);
      }
      // the knee noodle in the LEFT mitten from the pinch (128): its lower end peels off the knee 128-140, then it hangs and swings
      if (f >= 128) {
        const kn = kneeNoodleAt(a, u), hold: Pt = [a.lHand[0], a.lHand[1] + 0.015 * u], knee: Pt = [kn.top[0], kn.top[1] + kn.len];
        const peel = smooth(span(f, 128, 140)), swing = (f >= 140 ? 5 * D * Math.sin((f - 140) * 0.45) * Math.exp(-(f - 140) / 14) : 0)
          + (f >= 157 ? 2 * D * Math.sin((f - 157) * 0.9) * Math.exp(-(f - 157) / 6) * 2 : 0);
        const hang: Pt = [hold[0] + Math.sin(swing) * kn.len, hold[1] + Math.cos(swing) * kn.len];
        const end: Pt = [lerp(knee[0], hang[0], peel), lerp(knee[1], hang[1], peel)];
        const pts: Pt[] = Array.from({length: 6}, (_, k): Pt => { const s = k / 5; return [lerp(hold[0], end[0], s) + Math.sin(s * Math.PI * 1.4) * 0.012 * u, lerp(hold[1], end[1], s)]; });
        paintNoodle(q, 51776, pts, 3.4);
      }
    },
  });
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl);
    if (f >= 112) return null;
    const o = orbitB0204(f), hand = jayHandPx(camOf(o), armsB0204(f)), k = A0.r / o.r, dx = -560 * k * cubicOut(span(f, 104, 112));
    return hand && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${dx}px)`}}>
      <PhoneCardOn hand={hand} k={k}><ClipBall state="after" starPhase={f / 24} /></PhoneCardOn>
    </div>;
  },
});
