import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import type {FigPose} from '../kit/cast';
import {hardFill, inkLine, openHandParts, washAt} from '../kit/draw';
import {mittenThumbSide} from '../kit/hand-gestures';
import {makePainter, type Painter, type Pt} from '../kit/painter';
import {Grain} from '../kit/screen';
import type {V3} from '../kit/space';
import {camPoint, camUnit} from '../kit/ycam';
import {bubbleOf, CRIT_X, GLASS_X, J_SIT, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCaustics, paintCup, paintLampPool, SET02} from './bubble';
import {CAPTION_BAND56, circlePts, figure56, H56, jo, JO_TEE, paintHalo, shoulder56, W56} from './cast56';
import {paintParticles, paintGlow, paintShafts, paintWater, ZONES} from './column';
import {paintCritter, paintFish, paintLanternfish} from './creatures-c0203';
import {FLOOR_BUBBLE, paintBag, paintFloor, paintSilt, SET04_B} from './set-floor';
import {paintBoatBack, paintBoatFore, paintBoatRail, SET01_C} from './set-boat';
import {paintSection} from './set-section';
import {paintSlope, paintSlopeFore, SET03_A, SLOPE_BUBBLE} from './set-slope';

// EDU-EP56-LONG spike SP56-1 framing stills and W3.1 look frames LF56-01..07 (Film, 30 Nov 2026; EDU-EP56-BRIEF-R1 "Spike plan SP56",
// "Look frames needed"; EDU-EP56-BOARD-R1 shots). 1920 x 1080, one BrushCanvas per still, light Grain. Overlays as the brief proposes
// them (Boss builds the real ones, B56-09): channel mark top-left, the `เรื่องสมมุติ` pill under it (VD56-12), a depth-gauge mock top-right
// (VD56-11), the caption in the edu outline style at 64 px (44 px landscape base x 1.4545; SP56-3 picks the size) with its bottom edge
// at y 1010. Props: {"caption": false} drops caption and chrome; {"guides": true} adds the proposed caption band (x 240-1680, y 860-1010),
// the gauge box and the label box as dashed lines. Measured anchors are logged as `LOOK56 <id> {...}` (stills log).

export const CAPTION_BOTTOM = 1010, CAPTION_SCALE = 64 / 44;
export const STORY_LABEL = 'เรื่องสมมุติ';
export const BAND = CAPTION_BAND56;
export const GAUGE = {x0: 1652, x1: 1872, y0: 48, y1: 360} as const;
export const LABEL_BOX = {x: 48, y: 112} as const;

type Look = {paper: string; caption?: string; depth: number; spike?: boolean; paint: (p: Painter, log: (o: object) => void) => void};

const r = (n: number) => Math.round(n);
// A0 (W5.2): the figure, shoulder, bubble-look, disc-log and caustics helpers moved to cast56.ts / bubble.ts (same code, shared with the shots)
const figure = figure56, shoulder = shoulder56, caustics = paintCaustics;

// setups (EDU-EP56-BRIEF-R1 "SET02 COLUMN" camera setups; shot-start positions)
const CAM_A = SET02.A, CAM_B = SET02.B, CAM_C = SET02.C;
const CAM_BOAT_C = SET01_C; // SET01-C at the board's dolly end (z -1.35), eye lowered 1.55 -> 1.35 so the rail shows (set-boat.ts)
// SET03-A moved in to (0.3, 1.9, 7.2) so the market reads (set-slope.ts); SET04-B at its push end z 3.10 (set-floor.ts)
const CAM_SLOPE_A = SET03_A, CAM_FLOOR_B = SET04_B;
// LF56-03 R1: side-on at the glass; the bubble's right wall is the contact line (SET02-G, bubble.ts)
const CAM_GLASS = SET02.G;
const plus = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

const LOOK_DEFS: Record<string, Look> = {
  // ---- SP56-1 framing stills (blockout grade) ----
  'SP-A-Z1': {paper: ZONES.Z1.top, depth: 20, spike: true, caption: 'ก็ไม่เห็นน่ากลัวตรงไหนเลย', paint: (p, log) => {
    const z = ZONES.Z1, c = CAM_A;
    paintWater(p, z); paintShafts(p, 1); paintParticles(p, c, z, {n: 140, t: 0});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z1')));
    figure(p, c, {def: jo(), at: J_STAND, pose: 'P01', face: 'neutral', shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.1}}, 56010, log);
    paintBubbleFront(p, c, bubbleOf('Z1')); log({cup: paintCup(p, c)});
  }},
  'SP-A-Z4': {paper: ZONES.Z4.bottom, depth: 1000, spike: true, caption: 'เสื้อผม! เสื้อผมฟื้นแล้ว!', paint: (p, log) => {
    const z = ZONES.Z4, c = CAM_A;
    paintWater(p, z); paintLampPool(p, c); paintParticles(p, c, z, {n: 160, t: 0, lit: {at: [0, 1.1, 0], reach: 3, col: '#fff0d6'}});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z4', {lampOn: true})));
    figure(p, c, {def: jo(), at: J_SIT, pose: 'P33', face: 'neutral', shadow: '#3a2a1c', tint: {to: '#3a2414', u: 0.1}}, 56020, log);
    paintBubbleFront(p, c, bubbleOf('Z4', {lampOn: true})); log({cup: paintCup(p, c, [0, 0, 0], 0.5)});
  }},
  'SP-B-Z3': {paper: ZONES.Z3.bottom, depth: 500, spike: true, caption: 'แสงพวกนี้ ไม่ใช่มือถือ… มันคือสัตว์', paint: (p, log) => {
    const z = ZONES.Z3, c = CAM_B;
    paintWater(p, z); paintParticles(p, c, z, {n: 120, t: 0, box: [[-8, -5, -14], [10, 5, 4]]});
    for (let i = 0; i < 26; i++) { const v: V3 = [-6 + ((i * 37) % 17), -3.5 + ((i * 13) % 8), -10 + ((i * 7) % 12)], q = camPoint(c, v); if (q) paintGlow(p, q, Math.max(2, camUnit(c, v) * 0.012), i % 3 ? '#6ff3ff' : '#8dff9a', 56900 + i * 15); }
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z3')));
    figure(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P01', face: 'surprised', tint: {to: '#0b1024', u: 0.45}}, 56030, log);
    paintBubbleFront(p, c, bubbleOf('Z3')); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6);
    log({creature: paintLanternfish(p, c, [3.7, 0.3, 5.4], 0.15, -1)?.map(r)});
  }},
  // ---- look frames ----
  // LF56-01 SET01 boat, Z0: C01-S01-SH03 (L002), Jo close at the rail, RIGHT hand open toward the lens, screaming.
  'LF56-01': {paper: '#86aed3', depth: 0, caption: 'ไม่นะ! ยังไม่ได้โพสต์!', paint: (p, log) => {
    const c = CAM_BOAT_C, at: V3 = [-0.6, 0, 0.35], def = jo(), u = camUnit(c, at);
    paintBoatBack(p, c);
    // R1 fix: the `toCamera` cone read as a stump. The reach is now an open palm thrown out beside his face, whole chain in the clear
    // (elbow out and low, forearm up), fingers up, thumb toward the midline; the left hand grips the rail.
    const sr = shoulder(c, def, at, 'r'), sl = shoulder(c, def, at, 'l');
    const railY = camPoint(c, [-0.6, 1.0, 0])![1];
    let grip: ((q: Painter) => void) | undefined;
    const a = figure(p, c, {def, at, pose: 'P01', face: 'terrified', tint: {to: '#ffd08a', u: 0.06}, fig: {
      rArm: {to: [sr[0] - 0.4 * u, sr[1] - 0.07 * u], via: [sr[0] - 0.22 * u, sr[1] + 0.13 * u], noHand: true, exact: true},
      lArm: {to: [sl[0] + 0.17 * u, railY], via: [sl[0] + 0.17 * u, sl[1] + 0.22 * u], fist: 1, flatFist: true, exact: true, onFlatFist: (f) => { grip = f; }},
    }}, 57010, log);
    const hw: Pt = [sr[0] - 0.4 * u, sr[1] - 0.07 * u], dir = Math.atan2(hw[1] - (sr[1] + 0.13 * u), hw[0] - (sr[0] - 0.22 * u));
    const hand = openHandParts(hw, dir, u * 1.3, mittenThumbSide('right', 'palm'));
    hardFill(p, 57020, def.head.skin, hand.palm); inkLine(p, 57021, hand.palm, {weight: 2.5, color: '#4a2a1a', curve: 0.1, still: true});
    [...hand.creases, hand.thumbCrease].forEach((q, i) => inkLine(p, 57022 + i, q, {closed: false, weight: 2, color: '#4a2a1a', curve: 0.2, still: true}));
    paintBoatRail(p, c); grip?.(p);
    paintBoatFore(p);
    log({shoulders: a ? [sr.map(r), sl.map(r)] : null, railY: r(railY)});
  }},
  // LF56-02 SET02 Z1 sunlit: C02-S01-SH03 (L021), Jo lounging, hands behind his head, caustics on him and the floor.
  'LF56-02': {paper: ZONES.Z1.top, depth: 10, caption: 'ก็ไม่เห็นน่ากลัวตรงไหนเลย', paint: (p, log) => {
    const z = ZONES.Z1, c = CAM_A;
    paintWater(p, z); paintShafts(p, 1);
    for (const [i, [v, col, d]] of ([[[2.6, 0.8, -3], '#f29a2e', 1], [[3.4, 0.2, -4.5], '#f2d33a', -1], [[-3.6, -0.6, -3.5], '#5fc46a', 1], [[3.0, -0.9, -2.2], '#f29a2e', 1]] as [V3, string, number][]).entries()) paintFish(p, c, v, 0.2, col, d, 56700 + i * 10);
    paintParticles(p, c, z, {n: 140, t: 0});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z1'))); caustics(p, c, 56050);
    const a = figure(p, c, {def: jo(), at: J_STAND, pose: 'P23', face: 'smug', shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.08}}, 56040, log);
    if (a) for (let i = 0; i < 4; i++) washAt(p, 56060 + i, '#f4ffff', 60, circlePts(a.head[0] - 40 + i * 30, a.top + (a.bottom - a.top) * (0.3 + i * 0.08), 26, 8, 10), 0.1, 0.1);
    paintBubbleFront(p, c, bubbleOf('Z1')); log({cup: paintCup(p, c, [0, 0, 0], 1)});
  }},
  // LF56-03 SET02 Z3 twilight: C03-S01-SH04 (L039). R1 fix: seen from the side, so face and palms visibly meet the glass wall (the right
  // edge of the sphere) with the glow animal just outside it. No face-squash rig needed; B56-04 adds the flattened cheek later.
  'LF56-03': {paper: ZONES.Z3.bottom, depth: 400, caption: 'โจ้เอาหน้าแนบฟองแก้ว ดีใจสุดขีด…', paint: (p, log) => {
    const z = ZONES.Z3, c = CAM_GLASS, def = jo(JO_TEE.black);
    paintWater(p, z);
    for (let i = 0; i < 30; i++) { const v: V3 = [-5 + ((i * 37) % 11), -3 + ((i * 13) % 7), -9 + ((i * 7) % 8)], q = camPoint(c, v); if (q) paintGlow(p, q, Math.max(2, camUnit(c, v) * 0.012), i % 3 ? '#6ff3ff' : '#8dff9a', 56900 + i * 15); }
    paintParticles(p, c, z, {n: 90, t: 0});
    const d = paintBubbleBack(p, c, bubbleOf('Z3', {glassOp: 80, noFrontBand: true}));
    logDisc(log, d);
    const wall = (y: number) => d.x + Math.sqrt(Math.max(0, d.r * d.r - (y - d.y) ** 2));
    // a lighter patch of water behind his back so the dark shirt keeps its outline
    paintHalo(p, 56060, [d.x + d.r * 0.25, d.y + 60], d.r * 0.62, '#3f5c9a', 90, 5);
    const at: V3 = [GLASS_X, -0.85, 0], fig: Partial<FigPose> = {lean: 0.2};
    const sr = shoulder(c, def, at, 'r', 'right', fig), u = camUnit(c, at);
    const palm = (dy: number): Pt => { const y = sr[1] + dy * u; return [wall(y) - 0.045 * u, y]; };
    const near = palm(0.1), far = palm(-0.08);
    const a = figure(p, c, {def, at, view: 'right', pose: 'P01', face: 'happy', tint: {to: '#0b1024', u: 0.16}, fig: {...fig,
      rArm: {to: near, via: [(sr[0] + near[0]) / 2 - 0.05 * u, sr[1] + 0.2 * u], noHand: true, exact: true},
      lArm: {to: far, via: [(sr[0] + far[0]) / 2, sr[1] + 0.12 * u], noHand: true, exact: true},
    }}, 56070, log);
    const crit = paintCritter(p, c, [CRIT_X, 0.72, 0], 0.3);
    log({critter: crit?.map(r), wallAtShoulder: r(wall(sr[1])), shoulder: sr.map(r)});
    paintBubbleFront(p, c, bubbleOf('Z3', {noFrontBand: true, sheenFrom: 196, sheenTo: 232}));
    if (a) { // the creature's light on his face, then the glass wall itself drawn bright where he touches it, with breath fog and palm prints
      const fh = a.chin - a.headTop;
      const edge: Pt[] = Array.from({length: 24}, (_, i): Pt => { const y = a.headTop - 40 + (i / 23) * (sr[1] + 0.28 * u - a.headTop + 40); return [wall(y), y]; });
      inkLine(p, 56081, edge, {closed: false, weight: 9, color: '#bfe6ff', curve: 0.3, still: true});
      const mouthY = a.chin - fh * 0.24;
      washAt(p, 56082, '#e8f8ff', 80, circlePts(wall(mouthY) - 8, mouthY, fh * 0.07, fh * 0.17, 16), 0.1, 0.1);
      // flat palms seen edge-on against the wall: heel at the wrist, straight fingers up along the glass, thumb back toward him
      for (const [k, h] of [far, near].entries()) {
        const x = wall(h[1] - 0.08 * u) - 2, y = h[1], H = (dx: number, dy: number): Pt => [x + dx * u, y + dy * u];
        const thumb = [H(-0.045, -0.005), H(-0.085, -0.055), H(-0.082, -0.078), H(-0.064, -0.08), H(-0.025, -0.045)];
        const palm = [H(-0.04, 0.025), H(-0.046, -0.04), H(-0.026, -0.1), H(-0.016, -0.165), H(0, -0.172), H(0.008, -0.155), H(0.01, -0.05), H(0.004, 0.02), H(-0.016, 0.036)];
        for (const [m, q] of [thumb, palm].entries()) { hardFill(p, 56090 + k * 6 + m * 2, def.head.skin, q); inkLine(p, 56091 + k * 6 + m * 2, q, {weight: 2.5, color: '#3a2014', curve: 0.3, still: true}); }
        washAt(p, 56110 + k, '#dff4ff', 70, circlePts(x + 10, y - 0.08 * u, 9, 0.1 * u, 14), 0.1, 0.1);
      }
    }
  }},
  // LF56-04 SET02 Z4 lamp: C04-S01-SH05 (L057), the shirt red again under the lamp; Jo hugs it, happy-crying.
  'LF56-04': {paper: ZONES.Z4.bottom, depth: 1000, caption: 'เสื้อผม! เสื้อผมฟื้นแล้ว!', paint: (p, log) => {
    const z = ZONES.Z4, c = CAM_C;
    paintWater(p, z); paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', 110); paintParticles(p, c, z, {n: 140, t: 0, lit: {at: [0, 1.1, 0], reach: 3, col: '#fff0d6'}});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z4', {lampOn: true})));
    figure(p, c, {def: jo(), at: [-0.2, -0.85, 0.75], pose: 'P42', face: 'crying', tint: {to: '#3a2414', u: 0.08}}, 56090, log);
    paintBubbleFront(p, c, bubbleOf('Z4', {lampOn: true, sheenFrom: 196, sheenTo: 232}));
  }},
  // LF56-05 SET03 slope, Z5: C05-S03-SH03 (L094), the "market": scavengers on the whale bones in the lamp pool.
  'LF56-05': {paper: ZONES.Z5.bottom, depth: 5000, caption: 'ตรงนี้ไม่ใช่สุสานนะ มันคือตลาดนัด', paint: (p, log) => {
    const z = ZONES.Z5, c = CAM_SLOPE_A, o = SLOPE_BUBBLE, lamp = plus(o, [0, 1.1, 0]);
    paintWater(p, z); paintSlope(p, c, lamp);
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z5', {lampOn: true, o})));
    figure(p, c, {def: jo(), at: plus(o, [-0.2, -0.85, 0.3]), pose: 'P12', face: 'disgusted', tint: {to: '#3a2414', u: 0.1}}, 57600, log);
    paintBubbleFront(p, c, bubbleOf('Z5', {lampOn: true, o}));
    paintHalo(p, 59100, [1220, 780], 520, '#c8a870', 60, 5, 0.45);
    paintSlopeFore(p);
    paintParticles(p, c, z, {n: 220, t: 0, rise: 0.25, box: [[-6, -3, -6], [8, 6, 6]], size: 0.02, lit: {at: lamp, reach: 6, col: '#efe6d2'}});
  }},
  // LF56-06 SET04 floor, Z6: C06-S06-SH08 (L133), the ending frame: Jo kneels holding the phone at his chest, screen toward us, the bag behind.
  'LF56-06': {paper: ZONES.Z6.bottom, depth: 10900, caption: 'สิบเอ็ดกิโล… ถุงพลาสติกยังมาถึง… แต่เน็ตไม่มา', paint: (p, log) => {
    const z = ZONES.Z6, c = CAM_FLOOR_B, o = FLOOR_BUBBLE;
    paintWater(p, z); paintFloor(p, c); paintLampPool(p, c, o, 2.5, '#fff0d6', 90);
    paintParticles(p, c, z, {n: 110, t: 0, box: [[-4, 0.1, -6], [4, 3.5, 2.8]], lit: {at: plus(o, [0, 1.1, 0]), reach: 2.5, col: '#efe6d2'}});
    logDisc(log, paintBubbleBack(p, c, bubbleOf('Z6', {lampOn: true, o, noFrontBand: true})));
    // R1 fix: the front kneel read as a short man standing. Seen from the side (P34 profile) the folded shins lie on the floor behind the
    // knees, so the kneel reads; his face turns to the lens and the near hand holds the phone out with its screen to us.
    const def = jo(), at: V3 = [-0.1, 0.3, 0.2], u = camUnit(c, at), fig: Partial<FigPose> = {kneel: 1, head: 'front'};
    const sr = shoulder(c, def, at, 'r', 'right', fig);
    const hand: Pt = [sr[0] + 0.4 * u, sr[1] + 0.14 * u];
    const a = figure(p, c, {def, at, view: 'right', pose: 'P34', face: 'tired', shadow: '#2a241c', tint: {to: '#3a2414', u: 0.08}, fig: {...fig,
      rArm: {to: hand, via: [sr[0] + 0.12 * u, sr[1] + 0.26 * u], exact: true},
      lArm: {to: [sr[0] + 0.12 * u, sr[1] + 0.5 * u], via: [sr[0] - 0.02 * u, sr[1] + 0.26 * u], exact: true}}}, 57900, log);
    if (a) { // the phone stands in his hand, screen to the lens, with a crossed-out signal icon; fingers wrap its lower edge
      const mx = hand[0] + 0.05 * u, my = hand[1] - 0.07 * u;
      paintHalo(p, 57950, [mx, my], 0.22 * u, '#e8f4ff', 80, 3);
      const box = (w: number, h: number): Pt[] => [[mx - w * u, my - h * u], [mx + w * u, my - h * u], [mx + w * u, my + h * u], [mx - w * u, my + h * u]];
      hardFill(p, 57960, '#1c1f24', box(0.062, 0.105)); hardFill(p, 57961, '#e8f4ff', box(0.05, 0.09));
      for (let i = 0; i < 4; i++) hardFill(p, 57962 + i, '#9aa4b0', [[mx - 0.033 * u + i * 0.019 * u, my + 0.012 * u], [mx - 0.021 * u + i * 0.019 * u, my + 0.012 * u], [mx - 0.021 * u + i * 0.019 * u, my - 0.008 * u - i * 0.011 * u], [mx - 0.033 * u + i * 0.019 * u, my - 0.008 * u - i * 0.011 * u]]);
      inkLine(p, 57968, [[mx - 0.036 * u, my - 0.045 * u], [mx + 0.036 * u, my + 0.024 * u]], {closed: false, weight: 5, color: '#d8382c', curve: 0, still: true});
      for (let i = 0; i < 3; i++) { const f = circlePts(mx - 0.03 * u + i * 0.028 * u, my + 0.095 * u, 0.014 * u, 0.026 * u, 12); hardFill(p, 57970 + i, def.head.skin, f); inkLine(p, 57980 + i, f, {weight: 1.5, color: '#4a2a1a', curve: 0.2, still: true}); }
      log({phone: [r(mx), r(my), r(0.124 * u), r(0.21 * u)]});
    }
    paintBubbleFront(p, c, bubbleOf('Z6', {lampOn: true, o, noFrontBand: true, sheenFrom: 198, sheenTo: 236}));
    paintSilt(p, c, o);
    paintBag(p, [1560, 520], 330);
  }},
  // LF56-07 SET05 section: C01-S03-SH03 (L014), Everest dropped into the trench, summit 2.05 km under the surface.
  'LF56-07': {paper: '#cfe6ee', depth: 0, caption: 'ยอดเขายังจมอยู่ใต้น้ำอีกตั้งสองกิโล', paint: (p) => paintSection(p, {everest: 1})},
};

const Painted = ({id, look}: {id: string; look: Look}) => {
  const fn = useCallback(({brush, frame: fr}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: fr, seedBase: 56000, fade: look.paper});
    look.paint(p, (o) => console.log(`LOOK56 ${id} ${JSON.stringify(o)}`));
  }, [id, look]);
  return <BrushCanvas paint={fn} paper={look.paper} />;
};

const fmt = (m: number) => `${m.toLocaleString('en-US')} ม.`;
/** Depth-gauge mock (VD56-11 proposal; Boss builds the component, B56-09): readout, 0-11,000 m column with the zone bands, bubble marker. */
const GaugeMock = ({depth}: {depth: number}) => {
  const top = 74, h = 280, x = 1846, y = (m: number) => top + (h * m) / 11000;
  const bands: [number, number, string][] = [[0, 200, '#4fb0cc'], [200, 1000, '#2d5f8c'], [1000, 4000, '#22406a'], [4000, 6000, '#1b3354'], [6000, 11000, '#142540']];
  return <svg width={W56} height={H56} style={{position: 'absolute', left: 0, top: 0}}>
    {bands.map(([a, b, col]) => <rect key={a} x={x} y={y(a)} width={14} height={y(b) - y(a)} fill={col} />)}
    <rect x={x} y={top} width={14} height={h} fill="none" stroke="#fff1da" strokeWidth={2} />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={x - (i === 1 ? 8 : 5)} x2={x} y1={y((i + 1) * 1000)} y2={y((i + 1) * 1000)} stroke="#fff1da" strokeWidth={2} />)}
    <circle cx={x + 7} cy={y(depth)} r={9} fill="#e8f8ff" stroke="#2b1a12" strokeWidth={3} />
    <circle cx={1700} cy={330} r={11} fill="none" stroke="#fff1da" strokeWidth={2} /><line x1={1700} y1={330} x2={1700} y2={321} stroke="#fff1da" strokeWidth={2} />
    <text x={1830} y={92} textAnchor="end" fontFamily="Noto Sans Thai" fontWeight={700} fontSize={46} fill="#fff" stroke="#2b1a12" strokeWidth={10} paintOrder="stroke" style={{fontVariantNumeric: 'tabular-nums'}}>{fmt(depth)}</text>
  </svg>;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const guides = props.guides ?? look.spike;
  const dash = '3px dashed rgba(255,230,90,0.95)';
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted id={id} look={look} />
      <Grain opacity={0.05} />
      {props.caption !== false && <>
        {look.caption && <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: CAPTION_SCALE, ...CAPTION_OUTLINE}} />}
        <span lang="th" style={{position: 'absolute', top: 40, left: 48, fontSize: 34, fontFamily: 'Noto Sans Thai', color: '#fff1da', fontWeight: 600,
          WebkitTextStroke: `6px ${CAPTION_OUTLINE.strokeColor}`, paintOrder: 'stroke fill', textShadow: CAPTION_OUTLINE.textShadow}}>NG Story</span>
        <span lang="th" style={{position: 'absolute', top: LABEL_BOX.y, left: LABEL_BOX.x, padding: '4px 14px', borderRadius: 30, background: 'rgba(0,0,0,0.45)', fontSize: 40,
          lineHeight: '56px', fontFamily: 'Noto Sans Thai', fontWeight: 700, color: '#fff', WebkitTextStroke: `8px ${CAPTION_OUTLINE.strokeColor}`, paintOrder: 'stroke fill'}}>{STORY_LABEL}</span>
        <GaugeMock depth={look.depth} />
      </>}
      {guides && <>
        <div style={{position: 'absolute', left: BAND.x0, top: BAND.y0, width: BAND.x1 - BAND.x0, height: BAND.y1 - BAND.y0, border: dash}} />
        <div style={{position: 'absolute', left: GAUGE.x0, top: GAUGE.y0, width: GAUGE.x1 - GAUGE.x0, height: GAUGE.y1 - GAUGE.y0, border: dash}} />
        <div style={{position: 'absolute', left: LABEL_BOX.x - 4, top: LABEL_BOX.y - 4, width: 250, height: 72, border: dash}} />
      </>}
    </AbsoluteFill>
  );
};

export const LOOK_IDS = Object.keys(LOOK_DEFS);
export const LOOKS = Object.fromEntries(LOOK_IDS.map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
