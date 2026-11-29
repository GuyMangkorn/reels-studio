import {cardBox} from '../card51';
import {ClipCatLeap} from '../clip-cat';
import {PhoneCard} from '../phone-ui';
import {camOf, easeOut, frameOf, lerp, orbitMix, shot51, smooth, span, waistUp, WAIST_COL, WAIST_ROW, WAIST_S, type Orbit} from '../shot51';
import {jayHandPx, paintSofaFrame} from '../sofa51';
import {WET_UP} from './B02-SH04';

// B04-SH02 (Boss W5.2 G3, 28 Nov 2026; BOARD-R3): "แมวอ้วนโดด… ลงเป้าเจ้าของเป๊ะ". 0-10 the PHONE-UI card grows from its B04-SH01 box on Jay's
// RIGHT mitten to full (x 90-990, y 150-1750, tilt -3 -> 0, ease-out); the CLIP-CAT leap plays inside it (`clip-cat.tsx` `ClipCatLeap`: wiggle
// 12-42, take-off 44, apex 53, landing and starburst 63, owner's hands up); card shake +-6 px 63-67. Behind the card the room camera continues
// B04-SH01's line: orbit pivot (0.00, 0.95, -0.30), yaw -11, r 1.75 -> 1.65, eye 1.02, pitch -4, f 1150; Jay smug in the spill state (no
// chopstick noodle), `phoneThighWet`. B04-SH01 (G4) owns the card's start box: its push ratio is r 1.90 / r_now (board), continued here.
const ID = 'B04-SH02';
const A: Orbit = {pivot: [0.0, 0.95, -0.30], r: 1.75, yaw: -11, eye: 1.02, f: 1150, pitch: -4};
const B: Orbit = {...A, r: 1.65};
const R0_B0401 = 1.90;
const BIG = {x0: 90, y0: 150, w: 900, h: 1600};
const SHAKE: Record<number, [number, number]> = {63: [6, -4], 64: [-6, 3], 65: [4, -2], 66: [-3, 1], 67: [1, 0]};
// Round 6 W1 (Film, 29 Nov 2026; user: waist-up): continues B04-SH01's waist-up lens and column behind the card.
const orbitAt = (f: number) => waistUp(orbitMix(A, B, smooth(span(f, 0, 79))), WAIST_S, WAIST_ROW, WAIST_COL);
const ARMS = WET_UP;

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  paintSofaFrame(p, camOf(orbitAt(f)), {face: 'smug', faceState: {look: [-0.35, 0.5]}, arms: ARMS, spill: {lap: true, chop: true, chopNoodle: false, headNoodle: true, belly: true}, legs3d: false /* Round 9: kept as the R6 draft (user) */});
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl), o = orbitAt(f), hand = jayHandPx(camOf(o), ARMS);
    if (!hand) return null;
    const s = cardBox(hand, R0_B0401 / o.r), g = easeOut(span(f, 0, 10)), [dx, dy] = SHAKE[f] ?? [0, 0];
    const box = {x0: lerp(s.x0, BIG.x0, g) + dx, y0: lerp(s.y0, BIG.y0, g) + dy, w: lerp(s.w, BIG.w, g), h: lerp(s.h, BIG.h, g)};
    return <PhoneCard box={box} tilt={lerp(-3, 0, g)}><ClipCatLeap f={f} /></PhoneCard>;
  },
});
