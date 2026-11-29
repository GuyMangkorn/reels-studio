import type {PaintedShot} from './shot';
import {edu52PlateShots} from './shots/edu52-plates';

/** Shots that exist only for the plate gallery (a set from an episode drawn by an overlay, not by painted shots). Kept out of
 *  `registry.ts`: that file is in the render-input graph of every video, so adding to it would change pinned scene keys (EDU-EP52 W8.4). */
export const plateOnlyShots: Readonly<Record<string, PaintedShot>> = Object.fromEntries(edu52PlateShots.map((s) => [s.id, s]));
