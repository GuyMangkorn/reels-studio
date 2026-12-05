import type {Painter} from '../../kit/painter';
import {paintSection, secCam} from '../section';
import {defineEp67Plate, ease, easeIn, span, track} from '../plate';

// B03-SH02 [670, 776) SEC-B cutaway: clog lower edge 6 mm above the gap mouth f 0 -> 44; press and smudge draw f 44 -> 62; creep to 3 mm
// f 62 -> 92 (ease in-out); hold f 92 -> 95; drawn left to -0.06 m f 95 -> 104 (ease-in); the smudge stays. Camera `secCam` (yaw 30 -> 24, push).
const ID = 'B03-SH02';
export const state = (L: number) => ({edge: 0.006 - 0.003 * ease(L, 62, 92), pull: 0.06 * easeIn(L, 95, 104), smear: track([[44, 0], [62, 0.7], [92, 1]], L) * (span(L, 43, 44) > 0 ? 1 : 0)});
export const paint = (p: Painter, L: number) => paintSection(p, secCam(L), state(L), ID);
export default defineEp67Plate(ID, {paper: '#efe6d2', paint});
