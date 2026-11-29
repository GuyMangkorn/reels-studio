import {speechOpen} from '../../kit/lip-sync';
import type {Pt} from '../../kit/painter';
import {PhoneCardOn} from '../card51';
import {ClipBall} from '../clip-ball';
import {ClipCat} from '../clip-cat';
import {QuickPanel} from '../clip-feed';
import {JAY_ENV} from '../jay-env';
import {camOf, easeIn, easeOut, frameOf, keyed, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {jayHandPx, paintSofaFrame} from '../sofa51';
import {SEAT_ARMS} from '../jay';

// B04-SH01 (boss-apply W5.2 G4, 28 Nov 2026; BOARD-R3; 115 f): "งั้นปิดบลูทูธ… ดูคลิปแมว ปลอดภัยกว่า". Card up from 0. 3-9 the quick panel slides
// down; 19 the RIGHT thumb side taps (phone dips 1 deg), ripple 19-25, the pairing tile turns grey at 21; 38-44 the panel slides up; 46-50
// CLIP-CAT `perch` fades in. Jay `smug` + talk (L10 envelope); 78-92 he settles back (kit `lean` 4 deg toward the pillow side, head sinks a
// little). Spill state without the chopstick noodle or knee noodle, no bowl (board: out of frame; B04-SH02 paints none either). Card k = 1.90 / r_now (B04-SH02 continues it).
const ID = 'B04-SH01', START = 1017;
// Round 9: eye 1.02 -> 1.30 m, pitch -4 -> -10 deg as B01-SH01 (the 3D thighs show their top)
const A: Orbit = {pivot: [0.0, 0.95, -0.30], r: 1.90, yaw: -16, eye: 1.30, f: 1150, pitch: -10};
const B: Orbit = {...A, r: 1.75, yaw: -11};
// Round 9: the board's framing again (Round 6 waist-up removed); phone low in the RIGHT mitten, LEFT mitten on the thigh.
export const orbitB0401 = (f: number) => orbitMix(A, B, smooth(span(f, 0, 115)));
const ARMS = SEAT_ARMS.phoneThighWet;
const leanAt = (f: number) => (4 * Math.PI / 180) * keyed(f, [[78, 0], [92, 1]]);
const figAt = (f: number) => ({lean: leanAt(f), nod: [0, keyed(f, [[78, 0], [92, 0.03]])] as [number, number]});
const tiltAt = (f: number) => { const t = f - 19; return t >= 0 && t < 5 ? -(Math.PI / 180) * Math.sin((Math.PI * t) / 5) : 0; };

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const env = JAY_ENV.L10, open = speechOpen(env.env, START + f - env.start), look: Pt = [-0.4, 0.5];
  paintSofaFrame(p, camOf(orbitB0401(f)), {
    face: 'smug', faceState: f >= 5 && f < 110 ? {mouth: 'talk', open, look} : {look},
    arms: ARMS, fig: figAt(f), phoneTilt: tiltAt(f),
    spill: {lap: true, chop: true, chopNoodle: false, headNoodle: true, kneeNoodle: false, lapNoodle: true},
  });
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl), o = orbitB0401(f), hand = jayHandPx(camOf(o), ARMS, 'r', figAt(f));
    const down = f < 38 ? easeOut(span(f, 3, 9)) : 1 - easeIn(span(f, 38, 44)), cat = span(f, 46, 50);
    return hand && <PhoneCardOn hand={hand} k={A.r / o.r}>
      {cat < 1 && <ClipBall state="after" starPhase={f / 24} />}
      {cat > 0 && <g opacity={cat}><ClipCat state="perch" /></g>}
      <QuickPanel down={down} on={f < 21} ripple={span(f, 19, 25)} />
    </PhoneCardOn>;
  },
});
