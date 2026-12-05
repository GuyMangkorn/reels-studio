import type {Painter} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {bank, standLegs} from '../cast-items';
import {add} from '../figs67';
import {camAt, defineEp67Plate, groundAt, mix, PLATE_SET, rideState, sAt, smooth, span, track, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B02-SH05 [510, 536) BANK "ทำไมมันดูด…": `new: hop-to-centre` (startled-cat): take-off f 2, apex f 8 (+0.18 m), lands at x 0.00 f 14 on both
// feet, knees bend f 14 -> 18, settled f 20; arms fling up and out (both mittens open, palms); terrified, looks at his right clog.
const ID = 'B02-SH05';
// The written camera (y 5.31) is 0.29 m UNDER the nose line at z -10.90 (inside the steps); raised 1.3 m above it, aimed at the same point,
// lens lengthened to keep the lead (value chosen, build notes 03).
const M: CamMark = [0.05, 6.9, -10.9, 180, -38, 1150, 800];
export const paint = (p: Painter, L: number) => {
  const s = sAt(8.03, L), c = camAt(M, M, 0, {push: 0.1 * (L / 25), ride: L / 60});
  const u = smooth(span(L, 2, 14)), px = mix(0.2, 0.0, u), at = groundAt(s, px);
  const air = L > 2 && L < 14 ? 0.18 * Math.sin(Math.PI * (L - 2) / 12) : 0, dip = track([[14, 0], [17, 0.07], [20, 0.01], [24, 0]], L);
  const rx = mix(0.412, 0.085, u), lx = mix(0.1, -0.085, u);
  const fl = span(L, 1, 6) * (1 - span(L, 16, 24) * 0.6);
  const rArm = {to: add(at, [0.28 + 0.08 * fl, 0.75 + 0.7 * fl, -0.02]), via: add(at, [0.26 + 0.05 * fl, 1.0 + 0.25 * fl, 0.02]), open: mittenThumbSide('right', 'palm')};
  const lArm = {to: add(at, [-0.28 - 0.08 * fl, 0.75 + 0.62 * fl, -0.02]), via: add(at, [-0.26 - 0.05 * fl, 1.0 + 0.22 * fl, 0.02]), open: mittenThumbSide('left', 'palm')};
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [bank(ID, at, {legs: standLegs(rx, lx, 'clog', {dip, cuff: true, kneeOut: L >= 14 ? {r: 0.05, l: 0.05} : {r: 0.03}}), lift: air,
    rArm, lArm, face: 'terrified', faceState: {look: [-0.3, 0.6]}})]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
