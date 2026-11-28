import type {PaintedShot} from '../shot';
import {shot as s101} from '../edu49/shots/B01-SH01';
import {shot as s102} from '../edu49/shots/B01-SH02';
import {shot as s103} from '../edu49/shots/B01-SH03';
import {shot as s201} from '../edu49/shots/B02-SH01';
import {shot as s202} from '../edu49/shots/B02-SH02';
import {shot as s203} from '../edu49/shots/B02-SH03';
import {shot as s204} from '../edu49/shots/B02-SH04';
import {shot as s301} from '../edu49/shots/B03-SH01';
import {shot as s302} from '../edu49/shots/B03-SH02';
import {shot as s303} from '../edu49/shots/B03-SH03';
import {shot as s401} from '../edu49/shots/B04-SH01';
import {shot as s402} from '../edu49/shots/B04-SH02';
import {shot as s403} from '../edu49/shots/B04-SH03';
import {shot as s501} from '../edu49/shots/B05-SH01';
import {shot as s502} from '../edu49/shots/B05-SH02';
import {shot as s503} from '../edu49/shots/B05-SH03';
import {shot as s504} from '../edu49/shots/B05-SH04';

/**
 * EDU-EP49-SHORT plates (`EDU49-<shot>`, src/painted/edu49/shot49.ts). The hard batch appends its shots to this list: the painted registry,
 * the single-shot videos (src/videos/edu-ep49) and the QA entry (edu49/shot-index.tsx) all read it.
 */
export const edu49Shots: PaintedShot[] = [s101, s102, s103, s201, s202, s203, s204, s301, s302, s303, s401, s402, s403, s501, s502, s503, s504];
