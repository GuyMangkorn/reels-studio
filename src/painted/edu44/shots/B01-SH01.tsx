import type {Painter} from '../../kit/painter';
import {fig, LEK, seated} from '../looks';
import {defineEp44Plate, camMove} from '../plate';
import {C, SEAT_LEK} from '../set';
import {tent} from '../cast44';

// B01-SH01 [0, 24) the hook: LF-HOOK v6 as the plate with the 0.03 m push (ease in-out over L 0–23); Lek soft and darker behind, eyes down.
const ID = 'B01-SH01';
const move = camMove([-0.55, 0.82, 0.0, 0, 1150, 650], [-0.55, 0.82, -0.03, 0, 1150, 650], 24);
export const cam = (L: number) => ({...move(L), near: 0.05});
export const paint = (p: Painter, L: number) => {
  const items = [{at: [SEAT_LEK[0], SEAT_LEK[1], SEAT_LEK[2] + 0.01] as [number, number, number], draw: (q: Painter, cc: import('../../kit/ycam').YCam) => fig(q, cc, LEK, {at: seated(LEK, SEAT_LEK), view: 'front', pose: 'P31', face: 'neutral', faceState: {mouth: 'flat', open: 0, look: [0, 0.9]}, t: 0, seed: 4401, tint: {to: '#6b5645', u: 0.3}, fig: {headPitch: 0.3}}, ID, 'lek (soft)')}];
  tent(p, cam(L), ID, items, {heroSlice: true, trayLit: 0.35, stackSoft: {to: '#8f8567', u: 0.4}, lekCounts: [8, 8, 7, 8, 8]});
};
export default defineEp44Plate(ID, {paper: C.sky, paint});
