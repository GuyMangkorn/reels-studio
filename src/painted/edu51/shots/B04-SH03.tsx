import {hardFill, inkLine} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {PhoneCardOn} from '../card51';
import {ClipCat} from '../clip-cat';
import {PROP} from '../jay';
import {camOf, easeIn, frameOf, keyed, lerp, orbitMix, shot51, smooth, span, waistUp, WAIST_COL, WAIST_ROW, WAIST_S, type Orbit} from '../shot51';
import {CURL, jayHandPx, paintChopstick, paintSofaCurlFrame, paintSofaFrame} from '../sofa51';
import {WET_UP} from './B02-SH04';

// B04-SH03 (Boss W5.2 G2, 28 Nov 2026; BOARD-R3; 83 f): pop-out layout, the card in CLIP-CAT `after` from local 0 (the owner doubled over, both
// hands flat on his stomach, the cat proud on his lap). Jay 0-18 seated, `ouch` (eyes shut), head sinking into raised shoulders by 5. 18-23 his
// seated card rolls toward +x about the hips (0 -> 35 deg, ease-in) with two motion lines; 20 the chopstick falls out of his hair onto the seat;
// 22 the phone drops from his RIGHT mitten and lands face-down at (-0.36, 0.46, -0.10) by 26; 24 the swap to `new: sofa-curl` (back to the lens,
// head into the pillow at its curl spot, mittens hidden between the knees), squash 0.92 -> 1.00 over 24-28, the seat-edge noodle appears; still
// from 28 with slow breathing (0.01 m every 60 f). Jay's hands never go to his stomach. The card keeps its anchor on the seated pose's RIGHT
// mitten solved through the moving camera, so it rides the push after the phone leaves (the owner still holds his stomach at the exit).
const ID = 'B04-SH03';
const A: Orbit = {pivot: [0.05, 0.85, -0.35], r: 2.10, yaw: -8, eye: 1.00, f: 1100, pitch: -4};
const B: Orbit = {...A, r: 1.95, yaw: -12};
export const orbitB0403 = (f: number) => orbitMix(A, B, smooth(span(f, 0, 83)));
// Round 6 W1 (Film, 29 Nov 2026; user: waist-up; the curl passed): the seated part 0-23 is waist-up (B04-SH01's lens and column), so his roll
// at 18-23 tips him out of the tight frame; at the existing swap to the curl (24) the picture returns to the board camera, unchanged from 24.
// The card rides the waist-up camera's RIGHT mitten to 23, then sits where the board camera puts it (unchanged from 24), clear of the curl.
// Round 10: the 16-24 glide is gone (it carried the owner's face through the raised K47 caption); the card moves on the 24 swap.
const orbitSeated = (f: number) => waistUp(orbitB0403(f), WAIST_S, WAIST_ROW, WAIST_COL);
const ARMS = WET_UP;
// Round 10 (user, 29 Nov 2026): the OWNER's line L12 (band-limited, in the card) visibly comes from him. Shot-local keys [frame, mouth open 0..1,
// half width] read off the per-frame RMS of EDU-EP51-SHORT-narration-v1 (L12 = composition 1216-1289): โอ๊ย 4-18, gap 19-26, ทำ 27-33, m closed
// 34-35, ไม 36-41, gap 42-51, จุก 52-55, gap 56-60 (a small 59), ท้อง 61-77, closed from 78. Jay's face and mouth are not driven.
const TALK: [number, number, number][] = [
  [3, 0, 21], [4, 0.5, 21], [5, 1, 21], [11, 1, 21], [13, 0.75, 26], [17, 0.55, 26], [18, 0.3, 26], [19, 0, 26],
  [26, 0, 27], [27, 0.75, 27], [31, 1, 27], [33, 0.85, 27], [34, 0, 27], [35, 0, 27], [36, 0.85, 27], [37, 1, 27], [39, 0.75, 27], [41, 0.45, 27], [42, 0, 27],
  [51, 0, 17], [52, 0.75, 17], [54, 0.85, 17], [55, 0.5, 17], [56, 0, 17], [58, 0, 22], [59, 0.35, 22], [60, 0, 22],
  [61, 0.8, 23], [63, 1, 23], [70, 0.95, 23], [71, 0.6, 23], [73, 1, 23], [75, 0.8, 23], [76, 0.45, 23], [77, 0.25, 23], [78, 0, 23],
];
const talkAt = (f: number) => ({open: keyed(f, TALK.map(([t, o]) => [t, o])), rx: keyed(f, TALK.map(([t, , w]) => [t, w]))});
const rollAt = (f: number) => 35 * easeIn(span(f, 18, 23));
const nodAt = (f: number) => keyed(f, [[0, 0], [5, 0.08], [18, 0.06]]);
/** Where the phone leaves the mitten: the rolled RIGHT mitten at local 22, solved through this frame's camera. */
const phoneFrom = (cam: YCam) => jayHandPx(cam, ARMS, 'r', {nod: [0, nodAt(22)]}, rollAt(22));

/** The phone in flight (22-26): a dark slab from the mitten to its seat spot, turning flat. */
const paintPhoneFalling = (p: Painter, c: YCam, from: Pt, e: number) => {
  const to = camPoint(c, CURL.phone), u = camUnit(c, CURL.phone);
  if (!to) return;
  const x = lerp(from[0], to[0], e), y = lerp(from[1] - 0.06 * u, to[1], easeIn(e)), w = 0.072 * u, h = lerp(0.15, 0.06, e) * u, ang = lerp(0, 1.2, e);
  const cs = Math.cos(ang), sn = Math.sin(ang), R = ([dx, dy]: Pt): Pt => [x + dx * cs - dy * sn, y + dx * sn + dy * cs];
  const pts = ([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]] as Pt[]).map(R);
  hardFill(p, 51745, PROP.phone, pts); inkLine(p, 51746, pts, {color: '#15171a', weight: 0.8});
};

export const shot = shot51(ID, '#e9dcc4', (p, f) => {
  const cam = camOf(f < 24 ? orbitSeated(f) : orbitB0403(f));
  // seat spot the chopstick lands on (under where the curl's hips will lie, so the curl covers it from 24)
  const chopLand = camPoint(cam, [0.02, 0.47, -0.12])!;
  if (f < 24) {
    const roll = rollAt(f);
    const {a, u} = paintSofaFrame(p, cam, {
      legs3d: false, // Round 9: the waist-up opening and tip-over kept as the R6 draft (user)
      face: 'ouch', faceState: {eyes: 'shut'},
      arms: ARMS,
      fig: {nod: [0, nodAt(f)]},
      floorBowl: {},
      phone: f < 22,
      roll,
      spill: {lap: true, chop: f < 20, chopNoodle: false, headNoodle: true, kneeNoodle: false, lapNoodle: true, belly: true},
    });
    if (!a) return;
    // motion lines (18-24): two short arcs trailing the head on the screen-left side
    if (f >= 18) for (let i = 0; i < 2; i++) {
      const r = (0.20 + 0.06 * i) * u, th0 = -Math.PI / 2 - 0.55 - i * 0.05;
      inkLine(p, 51890 + i, Array.from({length: 5}, (_, k): Pt => { const th = th0 + k * 0.09; return [a.head[0] - 0.13 * u - i * 0.04 * u + (Math.cos(th) - Math.cos(th0)) * r, a.head[1] + 0.02 * u + i * 0.06 * u + (Math.sin(th) - Math.sin(th0)) * r]; }),
        {color: '#3a2a1c', weight: 1.0, closed: false, curve: 0.5});
    }
    // the chopstick falls out of the hair (20-24) onto the seat, turning
    if (f >= 20) {
      const e = span(f, 20, 24), hair: Pt = [a.head[0] + 0.08 * u, a.headTop - 0.07 * u];
      paintChopstick(p, lerp(hair[0], chopLand[0], e), lerp(hair[1], chopLand[1], easeIn(e)), lerp(-1.25, -0.2, e), u, 51863);
    }
    if (f >= 22) { const from = phoneFrom(cam); if (from) paintPhoneFalling(p, cam, from, span(f, 22, 26)); }
    return;
  }
  const breath = f >= 28 ? 0.01 * (0.5 - 0.5 * Math.cos((2 * Math.PI * (f - 28)) / 60)) : 0;
  const handAt = phoneFrom(cam);
  paintSofaCurlFrame(p, cam, {
    squash: keyed(f, [[24, 0.92], [28, 1.0]]), rise: breath, phoneDown: f >= 26, seatNoodle: {},
    after: (q) => { if (f < 26 && handAt) paintPhoneFalling(q, cam, handAt, span(f, 22, 26)); },
  });
}, {
  Overlay: ({tl}) => {
    const f = frameOf(ID, tl), o = orbitB0403(f), h0 = jayHandPx(camOf(orbitSeated(f)), ARMS), h1 = jayHandPx(camOf(o), ARMS);
    const hand = f < 24 ? h0 : h1 ?? h0;
    return hand && <PhoneCardOn hand={hand} k={A.r / o.r}><ClipCat state="after" talk={talkAt(f)} /></PhoneCardOn>;
  },
});
