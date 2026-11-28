import type {PaintedShot} from '../shot';
import {SHOTS50, plateId} from '../edu50/poses';
import {easyShots} from '../edu50/shots-easy';
import {hardShots} from '../edu50/shots-hard';

/** EDU-EP50-SHORT plates (`EDU50-<shot>`, src/painted/edu50/poses.ts): the hard batch (shots-hard.ts) and the easy batch (shots-easy.ts), board order. */
const byId = new Map([...hardShots, ...easyShots].map((s) => [s.id, s]));
export const edu50Shots: PaintedShot[] = SHOTS50.map(([id]) => byId.get(plateId(id))).filter((s): s is PaintedShot => !!s);
