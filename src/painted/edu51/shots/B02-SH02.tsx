import {AbsoluteFill} from 'remotion';
import {inkLine} from '../../kit/draw';
import {speechOpen} from '../../kit/lip-sync';
import type {Pt} from '../../kit/painter';
import {cardBox, PhoneCardOn} from '../card51';
import {ClipBallLive} from '../clip-ball';
import {ClipCook, ClipView, Flick} from '../clip-feed';
import {JAY_ENV} from '../jay-env';
import {PROP} from '../jay';
import {camOf, easeOut, frameOf, lerp, orbitMix, shot51, smooth, span, type Orbit} from '../shot51';
import {jayHandPx, paintSlurp, paintSofaFrame} from '../sofa51';
import {ARMS_B01, B01_A} from './B01-SH01';

// B02-SH02 (boss-apply W5.2 G4, 28 Nov 2026; BOARD-R3; 128 f): "ซู้ด… ชีวิตดี", then the silent hit. 0-8 the card pops out of his phone; 0-60 the
// camera pushes from the wide to the frame-0 composition (B01_A) and holds. Jay: 5-30 the strand slides up into his mouth (`happy`, mouth `o`),
// 41-60 `relieved`, 72-108 `happy` + talk (L02A envelope), 116 eyes wide, mouth unchanged. Card: cooking clip, flick at 40 and 64 (phone tips
// 3 deg), CLIP-BALL live run-up, kick 96, contact 110. 110-114 card shake +-6 px and a punch-in 1.00 -> 1.04 about the card centre, then still.
const ID = 'B02-SH02', START = 185;
const A: Orbit = {pivot: [0.0, 0.95, -0.30], r: 3.0, yaw: -20, eye: 1.10, f: 1000, pitch: -8};
// Round 9 (Film, 29 Nov 2026): the board's push from the wide to B01-SH01's frame 0 (Round 9 eye/pitch), bowl and phone on the lap.
const orbitAt = (f: number) => orbitMix(A, B01_A, smooth(span(f, 0, 60)));
const ARMS = ARMS_B01;
const SHAKE: Record<number, [number, number]> = {110: [6, -4], 111: [-6, 3], 112: [4, -2], 113: [-3, 1], 114: [1, 0]};
const tiltAt = (f: number) => { const t = f >= 64 ? f - 64 : f - 40; return t >= 0 && t < 6 ? (3 * Math.PI / 180) * Math.sin((Math.PI * t) / 6) : 0; };
const kAt = (o: Orbit) => B01_A.r / o.r;
/** Punch-in centre: the card's centre in the held composition. */
const centre = (): Pt => { const b = cardBox(jayHandPx(camOf(orbitAt(60)), ARMS)!, 1); return [b.x0 + b.w / 2, b.y0 + b.h / 2]; };
const punch = (f: number) => 1 + 0.04 * easeOut(span(f, 110, 114));

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const env = JAY_ENV.L02A, open = speechOpen(env.env, START + f - env.start), look: Pt = [-0.4, 0.5];
  // Round 3 D5 (Film): 116+ startled (`shock`, eyes wide, small `o`), not the delighted `happy`
  const face = f >= 116 ? 'shock' as const : f >= 41 && f < 72 ? 'relieved' as const : 'happy' as const;
  const faceState = f >= 5 && f < 30 ? {mouth: 'o' as const, look} : f >= 41 && f < 72 ? {eyes: 'half' as const} : f >= 72 && f < 108 ? {mouth: 'talk' as const, open, look}
    : f >= 116 ? {eyes: 'wide' as const, mouth: 'o' as const, look} : {look};
  paintSofaFrame(p, camOf(orbitAt(f)), {
    face, faceState, arms: ARMS, phoneTilt: tiltAt(f),
    bowl: {steam: {t: f / 30, frame: f}},
    // the strand from the bowl to his mouth (as B02-SH01 ends) sucked up: its lower end rises 5-30
    after: (q, a, u) => {
      // Round 3 D5 (Film): the thick slurp strands and chopsticks (sofa51 `paintSlurp`), the lower ends sucked up 5-30
      paintSlurp(q, a, u, {s0: smooth(span(f, 5, 30)), chop: f < 30});
    },
  });
}, {
  camera: (tl) => { const f = frameOf(ID, tl), [fx, fy] = centre(); return {s: punch(f), fx, fy, dx: 0, dy: 0}; },
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl), o = orbitAt(f), hand = jayHandPx(camOf(o), ARMS);
    if (!hand) return null;
    const [fx, fy] = centre(), [dx, dy] = SHAKE[f] ?? [0, 0];
    const clip = f < 64 ? <Flick e={span(f, 40, 46)} from={<ClipCook />} to={<ClipView />} /> : <Flick e={span(f, 64, 70)} from={<ClipView />} to={<ClipBallLive f={f} />} />;
    return <AbsoluteFill style={{transform: `scale(${punch(f)})`, transformOrigin: `${fx}px ${fy}px`}}>
      <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px)`}}>
        <PhoneCardOn hand={hand} k={kAt(o)} pop={easeOut(span(f, 0, 8))}>{clip}</PhoneCardOn>
      </AbsoluteFill>
    </AbsoluteFill>;
  },
});
