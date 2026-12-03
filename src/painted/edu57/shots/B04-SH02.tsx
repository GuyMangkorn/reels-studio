import type {Painter} from '../../kit/painter';
import {rec} from '../measure';
import {defineEp57Plate, camMove} from '../plate';
import {paintSip} from '../sip';

// B04-SH02 [1415, 1479) "อึกต่ออึก": INSERT-SIP, two identical glasses, same fill line, milk left and water right on a warm dark plank, bulb bokeh behind;
// CAM-GLASSES slow push 0.40 → 0.34 m. Even soft key; no text, number, ice, drops or comic cue.
const ID = 'B04-SH02';
export const cam = (L: number) => ({...camMove([0, 0.06, 0.4, 0, 1100, 900, -4], [0, 0.06, 0.34, 0, 1100, 900, -4], 64)(L)});
export const paint = (p: Painter, L: number) => { paintSip(p, cam(L), {rec: (kv) => rec(ID, kv), L}); };
export default defineEp57Plate(ID, {paper: '#2a1a14', paint});
