// EDU-EP56-LONG C01-S04-SH01 [1867, 1971), SET01-C, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S04-SH01.md).
// Built by Boss G03 (30 Nov 2026). Jo rallies inside the bubble: from C01-S03-SH04's worried P04 (hand on the crown) he straightens, the
// hand comes down and out into a P29 thumbs-up at the lens (kit `poseMix`, bones kept), chin up, smug by f62; speaking L017 (f4-99).
// Same mark as C01-S03-SH04 (`JO_C56`). Camera: SET01-C pushing z -1.20 -> -1.10 over f0-103.
import {paintBubbleBack, paintBubbleFront} from '../bubble';
import {jo} from '../cast56';
import {hardFill, inkLine} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {paintBoatBack, paintBoatFore, paintBoatRail, SET01} from '../set-boat';
import {camLine, easeIO, seg, type ShotFn56} from '../shots56';
import {deckLook56, GLASS_SHADOW56, paintWho56, talk56} from './C01-S03-SH01';
import {JO_C56} from './C01-S03-SH04';

const CAM0 = {...SET01.C, z: -1.2}, CAM1 = {...SET01.C, z: -1.1};
/** The raised thumb on the kit P29 fist (the rig draws a plain fist at this size): a skin capsule standing up out of the top of the fist,
 *  `grow` 0..1, `uj` px per metre at Jo. Hand line: JO RIGHT hand, thumbs-up fist, shows back (knuckles), wrist -> fingers screen right
 *  (toward his midline), thumb up = the counter-clockwise side for the back of a right hand (hand-drawing s.2). */
const paintThumb = (p: Painter, [x, y]: Pt, uj: number, grow: number, skin: string, S = 57490) => {
  if (grow <= 0) return;
  const w = 0.021 * uj, b: Pt = [x + 0.006 * uj, y - 0.02 * uj], t: Pt = [x + 0.01 * uj, y - (0.02 + 0.045 * grow) * uj];
  const cap: Pt[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI; cap.push([t[0] + w * Math.cos(a), t[1] + w * Math.sin(a)]); }
  const pts: Pt[] = [[b[0] - w, b[1] + w * 0.6], ...cap, [b[0] + w, b[1] + w * 0.6]];
  hardFill(p, S, skin, pts);
  inkLine(p, S + 1, pts, {weight: 2.5, color: '#4a2a1a', curve: 0.1, still: true});
  inkLine(p, S + 2, [[t[0] - w * 0.5, t[1] + w * 0.2], [t[0] + w * 0.5, t[1] + w * 0.2]], {closed: false, weight: 1.4, color: '#4a2a1a', curve: 0.3, still: true});
};

export const shot: ShotFn56 = (f) => {
  const c = camLine(CAM0, CAM1, f, 0, 103);
  const k = seg(f, 24, 62, easeIO), chin = seg(f, 50, 68, easeIO);
  const def = jo(), m = poseMix('P04', 'P29', k, def, camPoint(c, JO_C56)!, camUnit(c, JO_C56), 'front');
  const out: Record<string, unknown> = {};
  return {paper: '#86aed3', log: {k: Math.round(k * 100) / 100}, paint: (p) => {
    paintBoatBack(p, c);
    const look = deckLook56();
    const d = paintBubbleBack(p, c, look);
    const a = paintWho56(p, c, {def, at: JO_C56, pose: 'P01', face: k < 0.35 ? 'worried' : 'smug', shadow: GLASS_SHADOW56,
      faceState: {look: [0, -0.15 * chin], ...talk56(f, 4, 99)}, fig: {...m, view: 'front', nod: [0, -0.1 * chin], rise: 0.02 * chin}}, 57450, out, 'jo');
    if (a) paintThumb(p, a.rHand, camUnit(c, JO_C56), seg(f, 52, 62, easeIO), def.head.skin);
    paintBubbleFront(p, c, look);
    paintBoatRail(p, c);
    paintBoatFore(p);
    return {...out, bubble: {x: Math.round(d.x), y: Math.round(d.y), r: Math.round(d.r)}};
  }};
};
