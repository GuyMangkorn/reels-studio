import type {Painter, Pt} from '../../kit/painter';
import {ramp} from '../../kit/painter';
import type {Pose} from '../cutout';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {EG, type Xf} from '../style';
import {FLAT_POSE, PEN_LEN, paintWallPicture} from '../transition';
import {addPose, flakeRest, mixPose, paintWallGround, reachPen, scribeRig, STAND, wallCam, WRITE, type ScribeState} from '../wall';
import {paintFlake} from '../flake';

// B02-SH02 — the vow, SCENES-R1.6, [260, 357), L = f - 387. Wall camera view (1180, 470) -> (1260, 450), s 1.20 -> 1.32 (linear), so f483 is
// exactly B02-SH03's phase A start. The picture is the B02-SH03 break picture (transition.ts `paintWallPicture`: W5 and W6 at the left edge, the
// mat, the flake on its stand with its red marks) over the wide wall, with the scribe's own pose: writing (f387) -> straightens, chin up, smug
// (f390-275) -> raises the reed pen like a pointer into the `vowHold` key (f437-340) -> holds -> one tap f477-354 (the pen dips and comes back;
// no palette on the wall, see the handoff) -> `vowHold` again from f483, identical to B02-SH03 f0.

const NOOP = {brush: new Proxy({}, {get: () => () => undefined}), flat: () => undefined, layer: () => NOOP, inkStill: () => undefined, ink: () => undefined} as unknown as Painter;

export const b02sh02Cam = (L: number) => { const u = Math.min(1, L / 96); return {view: [1180 + 80 * u, 470 - 20 * u] as Pt, s: 1.2 + 0.12 * u}; };

/** Upright, chin up, the pen held low in front of the belly (the straighten key). */
const STRAIGHT: Pose = {...FLAT_POSE, a: {...FLAT_POSE.a, torso: 5, head: 10, armF: 38, foreF: 74, handF: 12}};
/** The tap: the raised pen's forearm drops so the tip dips about 30 px, then returns. */
const TAP: Pose = addPose(FLAT_POSE, {handF: -30}); // the pen flicks toward the crew (tip ~70 px left) and back; the first foreF dip put the pen at his mouth (W5.2 QA)

const scribeAt = (xf: Xf, f: number): ScribeState => {
  if (f < 263) {
    // writing on the flake at the start (the pen on row 5's red reason), as B01-SH03 left him
    const r = flakeRest(), c = xf.pt([r.cx, r.cy]);
    const fl = paintFlake(NOOP, {cx: c[0], cy: c[1], w: STAND.w * xf.k, rows: 5, allRows: true, id: 9});
    const tip: Pt = fl.redTips[0] ?? [fl.box[2] - 0.2 * (fl.box[2] - fl.box[0]), (fl.box[1] + fl.box[3]) / 2];
    return {pose: reachPen(NOOP, xf, WRITE, tip).pose, pen: 'hand', face: 'plain'};
  }
  const write = scribeAt(xf, 262).pose;
  if (f < 332) return {pose: mixPose(write, STRAIGHT, ramp(f, 263, 275)), pen: 'hand', face: 'smug'};
  if (f < 350) return {pose: mixPose(STRAIGHT, FLAT_POSE, ramp(f, 332, 340)), pen: 'hand', face: 'smug'};
  if (f < 356) return {pose: f <= 354 ? mixPose(FLAT_POSE, TAP, ramp(f, 350, 354)) : mixPose(TAP, FLAT_POSE, ramp(f, 354, 356)), pen: 'hand', face: 'smug'};
  return {pose: FLAT_POSE, pen: 'hand', face: 'smug'};
};

export const paintB02SH02 = (p: Painter, L: number) => {
  const f = 260 + L, c = b02sh02Cam(L), xf = wallCam(c.view, c.s);
  paintWallGround(p, xf);
  const st = scribeAt(xf, f);
  const sc = paintWallPicture(p, xf, f === 356 ? undefined : {rig: scribeRig(st), pose: st.pose});
  const tip = sc.at('pen', [0, PEN_LEN * 0.7]), back = sc.at('pen', [0, -PEN_LEN * 0.35]), hb = sc.pieceBox.head;
  MEASURE['B02-SH02-scribe'] = {frame: f, top: Math.round(sc.box[1]), bottom: Math.round(sc.box[3]), px: Math.round(sc.box[3] - sc.box[1]), faceTop: Math.round(hb[1]), faceBottom: Math.round(hb[3]),
    penTip: tip.map(Math.round).join(','), penBack: back.map(Math.round).join(','), penPointsLeft: tip[0] < back[0] ? 1 : 0};
};

export default defineEp35Plate('B02-SH02', {paper: EG.ground, paint: paintB02SH02});
