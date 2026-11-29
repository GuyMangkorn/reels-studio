import {speechOpen} from '../../kit/lip-sync';
import type {Pt} from '../../kit/painter';
import {JAY_ENV} from '../jay-env';
import {SEAT_ARMS} from '../jay';
import {camOf, easeOut, frameOf, keyed, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {paintDrip, paintSofaFrame, solveArm, type Arms} from '../sofa51';
import {PairToast} from '../toast';

// B03-SH02 (Boss W5.2 G2, 28 Nov 2026; BOARD-R3; 66 f): Jay chest-up, left of centre, still dripping, talking into the lens (L07 envelope):
// `shock` + angry brow mix 0.5 + talk (outraged disbelief). 0-8 his LEFT mitten rises from the thigh to beside his left temple
// (`SEAT_ARMS.templeTap`, solved from the shoulder: elbow down and out, wrist under the temple) and taps once at 10 (0.02 m toward the head).
// 30-36 the pairing toast pops up beside his head (0 -> 1.08 -> 1.0), spinner 36-44, check at 44; 46 his eyes go to the toast and hold.
// The toast carries no text, device or face, and nothing links it to his body or the phone.
const ID = 'B03-SH02', START = 769;
const A: Orbit = {pivot: [0.45, 1.05, -0.40], r: 1.85, yaw: 12, eye: 1.10, f: 1150, pitch: 0};
const B: Orbit = {...A, r: 1.70, yaw: 6};
// Round 9: the board's push again (Round 6 waist-up lens removed).
export const orbitB0302 = (f: number) => orbitMix(A, B, smooth(span(f, 0, 66)));
/** LEFT hand path 0-8 (metres from the left shoulder): off the thigh, up and out past the chest, to beside the temple (`templeTap.l.to`); the
 *  elbow is solved from the shoulder every frame (bones at length), then held at `templeTap`'s authored elbow from 8. Tap: 0.02 m in at 10. */
const PATH: [number, number][] = [[0, 0], [8, 1]];
export const armsB0302 = (f: number): Arms => {
  // Round 3 D6 (Film): the LEFT hand starts resting on his LEFT thigh below the shoulder (forearm down at his side), not across the chest and cushion
  const e = keyed(f, PATH), tap = keyed(f, [[7, 0], [10, -0.02], [13, 0]]), a: Pt = [0.07, -0.44], b = SEAT_ARMS.templeTap.l.to;
  const to: Pt = [lerp(a[0], b[0], e) + 0.10 * Math.sin(Math.PI * e) + tap, lerp(a[1], b[1], e)];
  return {r: SEAT_ARMS.templeTap.r, l: f >= 8 && tap === 0 ? SEAT_ARMS.templeTap.l : solveArm(to, 'l')};
};

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const cam = camOf(orbitB0302(f));
  const env = JAY_ENV.L07, open = speechOpen(env.env, START + f - env.start);
  const toToast = smooth(span(f, 46, 50)), look: Pt = [lerp(0, 0.8, toToast), lerp(0, -0.3, toToast)];
  paintSofaFrame(p, cam, {
    face: 'shock', faceState: {browTo: 'angry', browMix: 0.5, mouth: 'talk', open, look},
    arms: armsB0302(f),
    floorBowl: {},
    spill: {lap: true, chop: true, chopNoodle: false, headNoodle: true, kneeNoodle: false, lapNoodle: true},
    after: (q, a, u) => {
      // still dripping: two drops off the chin
      if (f >= 16 && f < 22) paintDrip(q, [a.head[0] + 0.012 * u, a.chin + 0.005 * u], 0.15 * u, span(f, 16, 22), u);
      if (f >= 52 && f < 58) paintDrip(q, [a.head[0] - 0.02 * u, a.chin + 0.004 * u], 0.15 * u, span(f, 52, 58), u, 51871);
    },
  });
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl);
    const pop = f < 30 ? 0 : keyed(f, [[30, 0], [34, 1.08], [36, 1.0]]);
    return <PairToast pop={f < 30 ? 0 : Math.max(0.02, pop)} spin={Math.max(0, (f - 30) / 16)} done={easeOut(span(f, 44, 47))} />;
  },
});
