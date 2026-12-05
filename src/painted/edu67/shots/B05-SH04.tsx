import type {Painter} from '../../kit/painter';
import {bank, lung, schoolgirl, standLegs} from '../cast-items';
import {camAt, defineEp67Plate, groundAt, PLATE_SET, rideState, sAt, track, type CamMark} from '../plate';
import {paintEscSet} from '../set';

// B05-SH04 [1470, 1530) the hold: CAM-HOLD rides from s_ref 10.55 + push 0.05 m. Bank chest-up, facing down (+z), shock frozen (event clock
// frozen at f 0), whistle hanging; Lung Chai over his left shoulder (screen right), P44, one tiny proud nod f 20 -> 34; the schoolgirl
// (P01, happy) at screen left beyond. Ambient clock: step phase, handrail, the ride, the nod.
const ID = 'B05-SH04';
const M: CamMark = [-0.15, 6.53, -9.19, 0, 6, 900, 900];
export const paint = (p: Painter, L: number) => {
  const s = sAt(10.55, L), c = camAt(M, M, 0, {push: 0.05 * (L / 59), ride: L / 60}), at = groundAt(s, 0.0);
  const nod = track([[20, 0], [26, 1], [34, 0]], L);
  paintEscSet(p, c, {...rideState(s), cleat: 0.05, ...PLATE_SET, items: [
    schoolgirl(ID, {faceState: {look: [0.2, 0.5]}}),
    lung(ID, {face: 'neutral', faceState: {mouth: 'smile', look: [-0.3, 0.5]}, fig: {headCock: 0, nod: [0, 0.035 * nod]}}),
    bank(ID, at, {facing: [0, 1], legs: standLegs(-0.085, 0.085, 'sneaker'), face: 'shock', t: 0.0, whistle: {cord: '#c8302a', inMouth: false}, faceState: {look: [0.1, 0.55]}}),
  ]});
};
export default defineEp67Plate(ID, {paper: '#c9c6bd', paint});
