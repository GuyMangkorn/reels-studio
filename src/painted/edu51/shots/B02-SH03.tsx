import {speechOpen} from '../../kit/lip-sync';
import type {Painter} from '../../kit/painter';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {JAY_ENV} from '../jay-env';
import {JAY, lapPx, SEAT_ARMS} from '../jay';
import {legs3DAt} from '../lap3d';
import {BOWL_FLOOR, JAY_HIP} from '../looks';
import {camOf, easeIn, easeOut, keyed, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {heldBowlAt, mixArms, paintBowlR, paintChopstick, paintFloorBowl, paintSofaFrame, paintSpillFlight, paintSplosh} from '../sofa51';

// B02-SH03 (Boss W5.2 G1, 28 Nov 2026; BOARD-R3): the spill. 0-6 flinch: 0.04 m seat hop, head sinks into raised shoulders, the RIGHT mitten
// lifts the phone to about 0.95 m, the LEFT jerks up and out and the bowl leaves it at 2 (`SEAT_ARMS.flinch`). Bowl path (O space): lap at 2 ->
// apex upside down (+0.30, 0.80, -0.02) at 9 -> contents land across his lap at 13 (splosh) -> the bowl taps his right knee (+0.20, 0.52, +0.06)
// at 16 -> BOWL-FLOOR at 26 -> one 0.03 m bounce 26-32 -> spin-settle wobble 32-44, upright and empty. Chopsticks spin up 3-18: one lands upright
// in his hair at 20 (with a noodle), the other leaves frame screen left. The gag: "อู๊ย… เจ็บแทน" with `ouch` brows, eyes open on the phone and a
// talk mouth (6-60); 60-66 he looks down at his lap; 62-70 both mittens fly up (`SEAT_ARMS.handsUpFit`, the phone still in the RIGHT); `shock` +
// talk on "เฮ้ย ก๋วยเตี๋ยว!" (69-122), then `shock` held. Talk from the L04 envelope (jay-env.ts).
const ID = 'B02-SH03', START = 313;
const A: Orbit = {pivot: [0.25, 0.70, -0.20], r: 2.40, yaw: 18, eye: 0.95, f: 1050, pitch: -12};
const B: Orbit = {...A, r: 2.25, yaw: 24};
const D = Math.PI / 180;
const APEX: V3 = [0.30, 0.80, -0.02];
const mixV = (a: V3, b: V3, e: number): V3 => [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e)];

const armsAt = (f: number) => f < 62 ? mixArms(SEAT_ARMS.phoneBowl, SEAT_ARMS.flinch, easeOut(span(f, 0, 5))) : mixArms(SEAT_ARMS.flinch, SEAT_ARMS.handsUpFit, smooth(span(f, 62, 70)));
/** World bowl centre and spin from 9 on (before 9 it leaves the hand in picture space). */
const bowlWorld = (f: number): {at: V3; rot: number} => {
  const cam = camOf(orbitMix(A, B, smooth(span(f, 0, 127))));
  // Round 9: the bowl taps the top of the 3D RIGHT knee (lap3d `legs3DAt`, Jay at rest)
  const kr = legs3DAt(JAY, JAY_HIP, {}, cam).kneeR, KNEE: V3 = [kr[0], kr[1] + 0.07, kr[2]];
  if (f < 16) return {at: mixV(APEX, KNEE, easeIn(span(f, 9, 16))), rot: lerp(Math.PI, 1.6 * Math.PI, span(f, 9, 16))};
  if (f < 26) { const e = span(f, 16, 26), at = mixV(KNEE, BOWL_FLOOR, e); at[1] = lerp(KNEE[1], 0, easeIn(e)) + 0.10 * Math.sin(Math.PI * e) * (1 - e); return {at, rot: lerp(1.6 * Math.PI, 2 * Math.PI, e)}; }
  const bounce = f < 32 ? 0.03 * Math.sin((Math.PI * (f - 26)) / 6) : 0;
  const wob = f >= 32 && f < 44 ? 8 * D * Math.sin(((f - 32) * Math.PI) / 3) * (1 - span(f, 32, 44)) : 0;
  return {at: [BOWL_FLOOR[0], bounce, BOWL_FLOOR[2]], rot: wob};
};

const paint = (p: Painter, f: number) => {
  const cam = camOf(orbitMix(A, B, smooth(span(f, 0, 127))));
  const env = JAY_ENV.L04, open = speechOpen(env.env, START + f - env.start);
  const down = keyed(f, [[60, 0], [66, 1]]), shock = f >= 64;
  const nod = keyed(f, [[0, 0], [4, 0.10], [30, 0.04]]) + 0.10 * down;
  const lookAt: Pt = [lerp(-0.45, 0, down), lerp(0.1, 0.8, down)];
  let start: Pt = [0, 0]; // the bowl's picture point when it leaves the hand
  paintSofaFrame(p, cam, {
    face: shock ? 'shock' : 'ouch', faceState: {eyes: shock ? 'wide' : 'dot', mouth: shock ? (f >= 122 ? 'shout' : 'talk') : open > 0.08 ? 'talk' : 'wavy', ...(shock ? {} : {brow: 'worry' as const}), open: f >= 122 ? 0.6 : open, look: lookAt},
    arms: armsAt(f),
    fig: {lift: keyed(f, [[0, 0], [3, 0.04], [7, 0]]), nod: [0, nod]},
    bowl: f < 2 ? {steam: false} : undefined,
    spill: f >= 13 ? {lap: true, chop: f >= 20, chopNoodle: true, headNoodle: f >= 20} : undefined,
    after: (q, a, u) => {
      start = heldBowlAt(a.lHand, u);
      const lap: Pt = lapPx(a, u); // Round 3 D3: lands on the painted lap
      // the bowl: 2-9 from the hand up to the apex, turning over (picture space toward the projected apex), then the world path
      if (f >= 2) {
        if (f < 9) {
          const ap = camPoint(cam, APEX)!, e = easeOut(span(f, 2, 9));
          paintBowlR(q, lerp(start[0], ap[0], e), lerp(start[1], ap[1], e), 0.09 * u, 0.032 * u, 0.075 * u, 51700, {full: f < 4, rot: Math.PI * e, chop: false});
        } else { const b = bowlWorld(f); paintFloorBowl(q, cam, [b.at[0], b.at[1] - 0.08 * (b.at[1] > 0.05 ? 1 : 0), b.at[2]], {rot: b.rot, shadow: b.at[1] < 0.2}); }
      }
      // contents in flight 3-13, splosh 13-17
      paintSpillFlight(q, [start[0], start[1] - 0.03 * u], lap, span(f, 3, 13), u);
      paintSplosh(q, lap, span(f, 13, 17), u);
      // chopsticks 3-20: one arcs over his head and drops upright into the hair (the spill chopstick takes over at 20); one flies off screen left
      if (f >= 3 && f < 20) {
        const e = span(f, 3, 20), hair: Pt = [a.head[0] + 0.08 * u, a.headTop - 0.07 * u];
        const x = lerp(start[0], hair[0], e), y = lerp(start[1], hair[1], e) - 0.45 * u * Math.sin(Math.PI * e);
        paintChopstick(q, x, y, lerp(0.3, -1.25 + 4 * Math.PI, easeOut(e)), u, 51860);
      }
      if (f >= 3 && f < 16) {
        const e = span(f, 3, 15);
        paintChopstick(q, lerp(start[0], -120, e), lerp(start[1], start[1] - 0.5 * u, e) - 0.25 * u * Math.sin(Math.PI * e), 0.4 - 6 * e, u, 51862);
      }
    },
  });
};
export const shot = shot51(ID, '#e9dcc4', (p, f) => paint(p, f));
