import {camPoint} from '../../kit/ycam';
import {mixYCam} from '../../kit/ycam';
import {lens} from '../cast63';
import {paintCrew, paintSirenCart, type CrewMember} from '../crew63';
import {crewAt} from '../motion63';
import {paintThigh, paintThighNear, paintThrob, THIGH_PAL} from '../set-thigh';
import {easeIO, keysAt, seg, type Pic63, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B04-SH04 [1070, 1191), 121 f (Boss H4, 5 Dec 2026; EDU-EP63-BOARD-R3 incl. K0 conflict pass K0-6, K0-7): inside the thigh,
// wider. The toy crew (`crew63.ts`, five kit people in `hard-hat-coverall` at scale 0.15) rolls in from screen left behind the orange siren
// cart (a cartoon toy, never an ambulance: no cross, no words, no blue light), the dome crossing the left frame edge at local 23 (K0-7:
// `crewAt` run CREW_LEAD frames ahead instead of re-keying motion63), the walkers reach the LF63-06 stations by local 60 and the two tapers
// blend from the carry up to the bundle (`CrewMember.reach`, 6 f). Tape patches at the pulls (38, 48). Puff on "บวม": hero bundle radius
// 0.20 -> 0.25 and warmer over 59-105, glow pulse every 36 f; throb ring and one hard hat wobble on "เจ็บ" (106-118).
// Camera CAM-THIGH-WIDE, two segments, one eased move (K0-6): (0.05, 0.10, 2.23) -> local 60 (0.10, 0.10, 2.15) = LF63-06 -> local 120
// (0.10, 0.10, 2.08); ease in at the start, ease out at the end, no stop at the knot. f 1400, hy 790.

const CAM_A = lens(0.05, 0.1, 2.23, 0, 0, 1400, 790), CAM_K = lens(0.1, 0.1, 2.15, 0, 0, 1400, 790), CAM_B = lens(0.1, 0.1, 2.08, 0, 0, 1400, 790);
/** One eased parameter over 0-120 (smoothstep: s(60) = 0.5 at full speed), split at the knot so local 60 is exactly the look-frame camera. */
export const camB0404 = (local: number) => { const s = easeIO(local / 120); return s < 0.5 ? mixYCam(CAM_A, CAM_K, s / 0.5) : mixYCam(CAM_K, CAM_B, (s - 0.5) / 0.5); };
/** Frames `crewAt` runs ahead of the shot clock so the cart dome enters at local 23 (K0 keys entered at about 28). */
export const CREW_LEAD = 4;
const crewK = (local: number) => crewAt(local + CREW_LEAD);
/** Frames since member `i` turned to reach (0 before), from the same pure schedule, for the carry -> reach blend. */
const reachAge = (local: number, i: number) => { let n = 0; while (n < 12 && crewK(local - n - 1).members.find((m) => m.i === i)?.act === 'reach') n++; return n; };
/** The hard hat that wobbles on "เจ็บ": taper 3 (station x 0.46), a damped sway 106 -> 118 (degrees). */
const wobbleAt = (local: number) => local < 106 || local > 118 ? 0 : 14 * Math.sin(((local - 106) / 4) * Math.PI) * (1 - (local - 106) / 12);
const r1 = (n: number) => Math.round(n);

export const shot: ShotFn63 = (local): Pic63 => {
  const c = camB0404(local), K = crewK(local);
  const heroR = keysAt(local, [[59, 0.2], [105, 0.25]]), puff = keysAt(local, [[59, 0], [105, 1]]);
  const glow = puff > 0 ? 0.75 + 0.25 * Math.cos(((local - 59) / 36) * Math.PI * 2) : 1, throb = seg(local, 106, 121, (t) => t);
  const members: CrewMember[] = K.members.map((m) => m.act === 'reach' ? {...m, reach: Math.min(1, reachAge(local, m.i) / 6)} : m)
    .map((m) => (m.i === 3 ? {...m, wobble: wobbleAt(local)} : m));
  return {paper: THIGH_PAL.paper, label: true, paint: (p) => {
    paintThigh(p, c, {heroR, puff, glow, frayN: 9, tape: (local >= 38 ? 1 : 0) + (local >= 48 ? 1 : 0)});
    paintThrob(p, c, heroR, throb);
    const cart = paintSirenCart(p, c, K.cartX, K.light, 66500, heroR), crew = paintCrew(p, c, members, heroR);
    paintThighNear(p, c);
    return {cartX: Math.round(K.cartX * 100) / 100, dome: cart?.dome.map(r1), domeLead: cart && r1(cart.dome[0] + 0.035 * cart.u), heroR: Math.round(heroR * 1000) / 1000,
      hero: camPoint(c, [0, 0, 0.01])?.map(r1), heroTop: camPoint(c, [0, heroR, 0.01])?.map(r1), cam: [c.x, c.y, c.z].map((v) => Math.round(v * 1000) / 1000),
      crew: crew.map((m) => ({i: m.i, h: m.a && r1(m.a.bottom - m.a.top), top: m.a && r1(m.a.top), head: m.a?.head.map(r1), reach: members.find((q) => q.i === m.i)?.reach,
        ratio: m.ratio && Math.round(m.ratio * 100) / 100, solved: m.solved && Math.round(m.solved * 100) / 100}))};
  }};
};
