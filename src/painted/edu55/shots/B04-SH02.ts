import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {handFacing, mittenThumbSide} from '../../kit/hand-gestures';
import {frameOf as propFrame} from '../../kit/hand-props';
import {LANDMARKS, elbowIK, specHand} from '../../kit/hand-place';
import type {Hand3DArm, Prop3D} from '../../kit/hand3d';
import {macroSkeleton} from '../../kit/hands';
import type {Painter, Pt} from '../../kit/painter';
import {add3, scale3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {BANK, BANK_TONE, bankLanyard, lens} from '../cast55';
import {peeBounce} from '../pee-dance';
import {BANK_DOOR, PORCH_PAL_GLINT} from '../set-porch';
import {bump, camLine, easeIO, headT, mixV, seg, talkOpen, type Pic55, type Vec55} from '../shots55';
import {fistKeyVec, paintFigureRing, paintLookOut} from '../street55';

// EDU-EP55-SHORT B04-SH02 (Boss W5.2 P2, 30 Nov 2026; EDU-EP55-BOARD-R3): BANK "ใครส่งรูปบ้านมา บล็อกหมด!", [1022, 1082), 60 f. CAM-DOOR thigh-up
// from inside the door (leaf not painted, `paintLookOut`, no frame: F04), ease in-out local 0..59. Bank at BANK-DOOR facing -z.
// The phone hand is five-finger `Hands3D` (camera about 1.2 m). LEFT: phone out of the trouser pocket (0.06, 0.85, 0.40) up to (0.08, 1.22, 0.16)
// over local 3..14, held as the kit `phone-look` (relaxed hand, phone across the palm, screen to his face; the lens sees its back with a
// glow), thumb jab at local 41 (hand dips 0.01 m), flip to the lens local 41..45 (the hand turns 180 deg about the vertical), held to 53,
// back 53..57: the red block icon (vector, no words) on the screen while it faces the lens. RIGHT: mitten fist on the key in the lock
// (`fistKeyVec` blade and the key ring, as B02-SH01 / B03-SH04; fix pass 1 F12). The LEFT hand is a mitten until the phone is out. Elbows two-bone on the cast's
// bones. Angry shout flap on L12 (local 3..54); eyes on the phone, to the lens during the flip. Head seed S (rig head, seed + 1: no blink in this shot).
// Fix 2 (viewer check draft r1: "holding up a small black object like a stop hand; no screen"): the LEFT hand thrusts the phone at the lens
// (arm nearly straight, 1.52 m, screen right of his face, above the caption band) with the SCREEN TO THE LENS from local 12, while the camera
// pushes in (CAM0 -> CAM1, local 6..36). The phone is the kit mesh at 1.45x (`PHONE_SCALE`); the screen is drawn over it as a chat: header,
// a text bubble, the door photo bubble (the B04-SH01 red door), a thumb-tap ripple on the photo at local 38..41 (the hand dips 0.012 m),
// then a big red block icon over the dimmed chat from local 42. The flip is gone. Eyes on the phone, then on the lens on "บล็อกหมด".
export const FRAMES = 60;
const G0 = 1022, S = 57200;
const BOUNCE = peeBounce();
const CAM0 = lens(0.16, 1.42, -0.85, 180, -2, 900, 880), CAM1 = lens(0.10, 1.44, -0.40, 179, -2, 900, 880);
export const camAt = (local: number): YCam => mixCam(local);
const mixCam = (local: number): YCam => { const u = easeIO(seg(local, 6, 36)); return camLine(CAM0, CAM1, u * (FRAMES - 1), 0, FRAMES - 1, (t) => t); };
const POCKET: V3 = [0.06, 0.85, 0.40], HOLD: V3 = [0.0, 1.555, -0.04];
const TIP: V3 = [0.48, 1.085, 0.05], FIST: V3 = [0.384, 1.054, 0.077];
export const PHONE_SCALE = 1.45;
/** Tap on the door photo (local 38..41), then the block icon from local 42. */
const TAP = 39, BLOCK = 42;

export const handsAt = (local: number) => {
  const lift = seg(local, 3, 12), jab = 0.012 * bump(local, TAP, 2);
  const at = add3(mixV(POCKET, HOLD, easeIO(lift)), [0, -jab, jab * 0.5]);
  // fingers up, the back of the hand toward him: the palm and the phone's screen face the lens
  const fwd = mixV([0, -1, -0.15], [0.05, 1, 0.1], lift), back = mixV([1, 0, 0], [0, 0, 1], lift);
  const l = specHand({gesture: 'relaxed', side: 'left', forward: fwd, back, base: 57240, tone: BANK_TONE, put: {landmark: LANDMARKS.palm, at}});
  const sk = macroSkeleton(l);
  const f0 = propFrame(sk.at(-0.4, -3.6, -2.5), sk.forward, scale3(sk.normal, -1));
  const phone = {o: f0.o, x: scale3(f0.x, PHONE_SCALE), y: scale3(f0.y, PHONE_SCALE), z: scale3(f0.z, PHONE_SCALE)};
  return {l, phone, lift};
};

export const shot = (local: number): Pic55 => {
  const c = camAt(local), b = BOUNCE((G0 + local) / 30, {} as never).body!, at = BANK_DOOR, {l, phone, lift} = handsAt(local);
  const [ub, lb] = armBones(BANK), lS: V3 = [at[0] - 0.18, 1.4, at[2]], rS: V3 = [at[0] + 0.18, 1.4, at[2]];
  const lE = elbowIK(lS, l.wrist, [-0.6, -1, 0.2], ub, lb), rE = elbowIK(rS, FIST, [0.12, -1, 0.6], ub, lb);
  const out = local >= 3;
  const arms: Hand3DArm[] = out ? [{hand: l, elbow: lE, handOnly: true, sleeve: '#f2f0ea'}] : [];
  const props: Prop3D[] = out ? [{id: 'phone', frame: phone}] : [];
  const rTo = camPoint(c, FIST, 0.05), rVia = camPoint(c, rE, 0.05), lTo = camPoint(c, l.wrist, 0.05), lVia = camPoint(c, lE, 0.05);
  const toCam: V3 = [c.x - phone.o[0], c.y - phone.o[1], c.z - phone.o[2]];
  const nz = Math.hypot(...phone.z) || 1, facing = (phone.z[0] * toCam[0] + phone.z[1] * toCam[1] + phone.z[2] * toCam[2]) / nz;
  const vec: Vec55[] = fistKeyVec(c, FIST, TIP, 1.2);
  let screenBox: number[] | undefined;
  if (out && facing > 0 && lift > 0.85) {
    // screen-local metres on the unscaled phone (x across, y up the phone), lifted just off the glass
    const ux = phone.x, uy = phone.y, uz = scale3(phone.z, 1 / nz);
    const P = (x: number, y: number) => camPoint(c, add3(add3(phone.o, add3(scale3(ux, x), scale3(uy, y))), scale3(uz, 0.0062 * PHONE_SCALE)), 0.05);
    const quad = (x0: number, y0: number, x1: number, y1: number) => [P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)].filter(Boolean) as Pt[];
    const ring = (cx: number, cy: number, r: number) => Array.from({length: 28}, (_, i) => P(cx + r * Math.cos((i / 28) * Math.PI * 2), cy + r * Math.sin((i / 28) * Math.PI * 2))).filter(Boolean) as Pt[];
    const screen = quad(-0.031, -0.064, 0.031, 0.068);
    const xs = screen.map((q) => q[0]), ys = screen.map((q) => q[1]);
    screenBox = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)].map(Math.round);
    vec.push({pts: screen, fill: '#eef1ec'});
    vec.push({pts: quad(-0.031, 0.052, 0.031, 0.068), fill: '#3c8d5a'}, {pts: ring(-0.022, 0.06, 0.005), fill: '#f4f6f2'});
    // a short grey text bubble, then the photo bubble with the red front door and its pot
    vec.push({pts: quad(-0.027, 0.036, 0.012, 0.047), fill: '#ffffff', stroke: '#b9c0b8', w: 2});
    vec.push({pts: quad(-0.027, -0.03, 0.02, 0.03), fill: '#ffffff', stroke: '#b9c0b8', w: 2}, {pts: quad(-0.024, -0.026, 0.017, 0.026), fill: '#e8dcc4'});
    vec.push({pts: quad(-0.013, -0.024, 0.006, 0.018), fill: '#f4efe4'}, {pts: quad(-0.011, -0.024, 0.004, 0.015), fill: '#c8352f', stroke: '#6e1b18', w: 2});
    vec.push({pts: ring(0.002, -0.006, 0.0014), fill: '#f2c230'}, {pts: ring(0.012, -0.02, 0.004), fill: '#4f8a3a'}, {pts: quad(0.009, -0.026, 0.015, -0.02), fill: '#b5653e'});
    // the thumb-tap ripple on the photo
    if (local >= TAP - 1 && local < BLOCK + 2) {
      const k = (local - (TAP - 1)) / 5;
      vec.push({pts: ring(-0.004, 0.0, 0.006 + 0.012 * k), stroke: '#2f7fd6', w: 5, closed: true}, {pts: ring(-0.004, 0.0, 0.005), fill: '#2f7fd6'});
    }
    // the block: chat dimmed, a big red circle-slash over it
    if (local >= BLOCK) {
      const pop = Math.min(1, 0.6 + 0.4 * seg(local, BLOCK, BLOCK + 3));
      vec.push({pts: screen, fill: '#20232acc'});
      const R = 0.024 * pop, s0 = P(-R * 0.7, R * 0.7), s1 = P(R * 0.7, -R * 0.7);
      vec.push({pts: ring(0, 0.002, R), stroke: '#e3262d', w: 22, closed: true});
      if (s0 && s1) vec.push({pts: [s0, s1], stroke: '#e3262d', w: 22, closed: false});
    }
  }
  const open = talkOpen(local, [[3, 54]], 0.8, 0.3);
  const hl = handFacing(c, l);
  const len = (a: V3, q: V3) => Math.hypot(a[0] - q[0], a[1] - q[1], a[2] - q[2]);
  return {
    paper: PORCH_PAL_GLINT.sky, label: true,
    hands3d: {cam: c, arms, props, ink: 0.0012},
    vec,
    log: {thumbL: hl, fist: rTo, phone: camPoint(c, phone.o, 0.05), screenBox, screenToLens: +facing.toFixed(3), lift: +lift.toFixed(2),
      armRatio: [len(lS, lE) / ub, len(lE, l.wrist) / lb, len(rS, rE) / ub, len(rE, FIST) / lb].map((x) => +x.toFixed(3))},
    paint: (p: Painter) => {
      paintLookOut(p, {cam: c, pal: PORCH_PAL_GLINT, portal: false});
      const a = paintFigureAt(p, c, BANK, {at, view: 'front', pose: 'P01', face: 'angry',
        faceState: {sweat: true, look: local >= BLOCK ? [0, 0] : [0.6, -0.05], ...(open !== undefined ? {mouth: 'shout', open} : {})},
        t: headT(G0 + local), seed: S, pitchCue: false, shadow: {op: 70},
        fig: {...b, ...(rTo ? {rArm: {to: rTo, ...(rVia ? {via: rVia} : {}), exact: true, fist: mittenThumbSide('right', 'back')}} : {}),
          ...(lTo ? {lArm: {to: lTo, ...(lVia ? {via: lVia} : {}), exact: true, ...(out ? {noHand: true} : {open: mittenThumbSide('left', 'back')})}} : {})},
        held: (q, an, uu) => bankLanyard(q, an, uu)});
      paintFigureRing(p, c, add3(FIST, [0.004, -0.03, 0.006]), local, S + 600);
      return {bank: a};
    },
  };
};
