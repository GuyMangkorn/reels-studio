import {Hands3D} from '../../kit/hand3d';
import {LANDMARKS, specHand, toneFromSkin} from '../../kit/hand-place';
import {seatedGround} from '../../kit/car-seat';
import type {V3} from '../../kit/space';
import {camUnit} from '../../kit/ycam';
import type {Item} from '../../kit/world';
import {BEAM, CAP, MOUTH_CAP_K, capInTeeth} from '../cast48';
import {paintBag} from '../bay48';
import {coneCap} from '../inserts';
import {BEAM_BED, fig} from '../looks';
import {rec} from '../measure';
import {bump, easeIn, easeInOut, frameOf, lerp, lerp3, lin, shot48} from '../shot48';
import {C, W, add, clipPainter, paintBay, ycam} from '../set';
import {elbowOf} from './B03-SH02';
import {facing} from '../hands48';

// B05-SH02 (Boss W5.2 batch F; BOARD-R4): BAY-BEAM close, Beam `front` (camera yaw 270 looks -x at him in the bed). Silent beat: his RIGHT
// hand, pinching the clip's free tail so the whole cone shows (user note on the cap size fix), lifts the cap from the open bag in his LEFT hand to his lips (local 0-17); local 18 (f1454) the cap is in his teeth (capInTeeth
// k MOUTH_CAP_K, tilt 18, narrow end between the rig's own teeth) and the hand drops out of frame; the LEFT hand and the bag drop out too (local 18-24, behind the blanket's far edge; fixlist C2).
// Departure: the wide end sticks out toward his RIGHT (screen left), not his LEFT as B02-SH01, so the RIGHT hand brings it in from its own
// side instead of crossing the chest (the crossed arm hid the face at 270 px); the bag sits at mid chest, not to screen right. From local 24 he chews happily, eyes half closed, the cap bobbing;
// one chew accent local 105. Five-finger Hands3D for both hands (close shot); the bag is drawn foreshortened (opening toward the lens).
export const camAt = (f: number) => ({...ycam(lerp(0.38, 0.28, easeInOut(lin(f, 0, 145))), 1.39, 0, 270, 1000, 700), near: 0.05});
const tone = toneFromSkin(BEAM.head.skin, '#f4f1ea');
/** Shoulders (world, estimated from the seated rig: hip BEAM_BED, front view to this camera; his RIGHT at +z = screen left). */
export const SHOULDER_R: V3 = [-0.22, 1.15, 0.125], SHOULDER_L: V3 = [-0.22, 1.15, -0.125];
/** Mouth (estimate, for the record only) and the cap's wide end at local 17 (PINCH_END), where the teeth cap's outer end (`capInTeeth`) lands on local 18. */
const LIPS: V3 = [-0.075, 1.369, 0], PINCH_END: V3 = [-0.075, 1.3796, 0.0636], BAG_HAND: V3 = [-0.1, 1.255, -0.06], OUT_R: V3 = [-0.02, 0.86, 0.2], OUT_L: V3 = [-0.02, 0.86, -0.2];
/** Cap angle on the way to the mouth (screen, radians; ends at the teeth cap's 18 deg). */
const capAng = (f: number) => -18 * Math.PI / 180 * (0.5 + 0.5 * lin(f, 0, 17));
/** The RIGHT hand pinches the clip's free tail beyond the wide end, so the whole cone shows past the fingers. World vector pinch -> the cap's
 *  wide end for this camera (screen right = -z, screen down = -y): back along the tail, then across to the clip's side (the upper one,
 *  as in the teeth). */
const tailToBase = (a: number): V3 => {
  const along = CAP.len * MOUTH_CAP_K * 0.94 * CAP.clipTo * 0.92, w = CAP.dw * MOUTH_CAP_K, across = w * (0.5 + CAP.clipW / 2 + 0.14) + 0.0005;
  const x = Math.cos(a) * along - Math.sin(a) * across, y = Math.sin(a) * along + Math.cos(a) * across;
  return [0, -y, -x];
};
export const handsAt = (f: number) => {
  const lift = easeInOut(lin(f, 0, 17)), dropR = easeIn(lin(f, 18, 24)), dropL = easeInOut(lin(f, 18, 24));
  const capBase = add(lerp3(add(BAG_HAND, [0.01, 0.005, 0.05]), PINCH_END, lift), [0, 0.03 * Math.sin(Math.PI * lift), 0]);
  // From local 18 the hand lets go: it first slides off along the tail (away from the cone), then drops.
  const back = tailToBase(capAng(f)).map((v) => -v) as V3, off = Math.min(1, lin(f, 17, 20));
  const rPinch = lerp3(add(add(capBase, back), [0, -0.01 * off, 0.025 * off]), OUT_R, dropR);
  const lPinch = lerp3(BAG_HAND, OUT_L, dropL);
  const r = specHand({gesture: 'pinch', side: 'right', forward: [0, 0.8, -1], back: [1, 0, 0.1], put: {landmark: LANDMARKS.pinch, at: rPinch}, size: 0.95, tone, base: 5600});
  const l = specHand({gesture: 'pinch', side: 'left', forward: [0.15, 0.2, 1], back: [1, 0.1, 0], put: {landmark: LANDMARKS.pinch, at: lPinch}, size: 0.95, tone, base: 5660});
  return {r: {hand: r, elbow: elbowOf(SHOULDER_R, r.wrist, [0, -1, 0.2 + 0.2 * dropR]), sleeve: BEAM.head.skin}, l: {hand: l, elbow: elbowOf(SHOULDER_L, l.wrist, [0, -1, -0.4]), sleeve: BEAM.head.skin}, rPinch, lPinch, capBase};
};
/** Screen row of the blanket's far top edge (set.ts paintBay: x -0.36, top 0.87). The dropping forearms, hands and bag go behind it from local 18. */
export const blanketY = (f: number) => W(camAt(f), [-0.36, 0.872, 0])[1];
export const shot = shot48('B05-SH02', '#e9e4d8', (p, f, sec) => {
  const c = camAt(f), id = 'B05-SH02', h = handsAt(f), inTeeth = f >= 18, chewing = f >= 24;
  const accent = bump(f, 105, 4);
  const beam: Item = {at: [BEAM_BED[0], 0, 0], draw: (q, cc) => {
    const at = seatedGround(BEAM, BEAM_BED, 'front');
    const cap = inTeeth ? capInTeeth(camUnit(cc, at), {t: chewing ? sec : 0, dir: -1, amp: 1 + 1.5 * accent}) : null;
    fig(q, cc, BEAM, {at, view: 'front', pose: 'P31', face: 'happy', t: 2 + f / 30, seed: 4843, tint: {to: C.warm, u: 0.08},
    faceState: {...(cap ? {bite: cap.bite} : {}), eyes: chewing ? 'half' : 'dot', squint: chewing ? 0.45 : 1, mouth: inTeeth ? 'clench' : f < 14 ? 'smile' : 'o', open: !inTeeth && f >= 14 ? 0.3 : 0, look: [0, 0.2]},
    fig: {nod: [0, chewing ? 0.012 * Math.max(0, Math.sin(sec * 2.5 * 2 * Math.PI)) + 0.03 * accent : 0], rArm: {to: W(cc, h.r.hand.wrist), via: W(cc, h.r.elbow), exact: true, noHand: true}, lArm: {to: W(cc, h.l.hand.wrist), via: W(cc, h.l.elbow), exact: true, noHand: true}}},
  id, 'beam', {held: (pp, a, u) => {
    rec(id, {'R shoulder px': a.rShoulder.map(Math.round).join(','), 'L shoulder px': a.lShoulder.map(Math.round).join(','), 'est R shoulder px': W(cc, SHOULDER_R).map(Math.round).join(','), 'est L shoulder px': W(cc, SHOULDER_L).map(Math.round).join(','), 'lips est px': W(cc, LIPS).map(Math.round).join(',')});
    if (!cap) return;
    rec(id, {'mouth px': cap.mouth.map(Math.round).join(','), 'cap outer end': cap.end.map(Math.round).join(','), 'cap px long': Math.round(CAP.len * u * MOUTH_CAP_K * 0.94)});
  }});
  }};
  paintBay(p, c, {beforeBlanket: [beam], t: 47.9 + f / 30});
  // The open bag hangs from the LEFT pinch (foreshortened: its opening tips toward the lens), then the cap in the RIGHT pinch until the pop.
  paintBag(inTeeth ? clipPainter(p, [[0, 0, 1080, blanketY(f)]]) : p, c, add(h.lPinch, [0, -0.008, 0]), {cap: false, hk: 0.45, tilt: -8});
  if (!inTeeth) {
    // Held by the clip tail past its wide (pen) end, the narrow end pointing at the mouth (screen right, a little up), as it sits in the teeth on local 18.
    const q = W(c, h.capBase), u = camUnit(c, h.capBase), L = CAP.len * u * MOUTH_CAP_K * 0.94, w = CAP.dw * u * MOUTH_CAP_K;
    coneCap(p, 4950, q, capAng(f), L, w, {chewed: true, ends: 0.34, clipSide: -1});
    rec(id, {'cap wide end px': q.map(Math.round).join(',')});
  }
  const fr = facing(c, h.r.hand), fl = facing(c, h.l.hand);
  rec(id, {'R shows': fr.shows, 'R thumb': fr.thumbOnScreen, 'L shows': fl.shows, 'L thumb': fl.thumbOnScreen, 'R arm px / 2 bone': +(Math.hypot(...([0, 1, 2].map((i) => h.r.hand.wrist[i] - SHOULDER_R[i]) as [number, number, number])) / 0.48).toFixed(2)});
  rec(id, {'R pinch px': W(c, h.rPinch).map(Math.round).join(','), 'L pinch px': W(c, h.lPinch).map(Math.round).join(',')});
}, {Overlay: ({tl}) => {
  const f = frameOf('B05-SH02', tl), h = handsAt(f), drop = f >= 18;
  if (f >= 24) return null;
  // Dropping (local 18-23): full forearms to the world elbows, clipped at the blanket's far edge.
  // No `sleeve` (short-sleeve gown: the sleeve tube in the skin colour rendered as an orange patch at the elbow).
  const hands = <Hands3D cam={camAt(f)} arms={[h.r, h.l].map((arm) => ({...arm, sleeve: undefined, handOnly: !drop}))} />;
  return drop ? <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: blanketY(f), overflow: 'hidden'}}>{hands}</div> : hands;
}});
