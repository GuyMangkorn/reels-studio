import {withLevel} from './cup41';
import {lfHead, lfStop, CUP_STOP, LF_STOP_CAM, type LookDef} from './looks';
import {tongueUp, yaiSeated} from './pao41';
import {C, YAI_AT, paintStop, ycam} from './set';

// EDU-EP41 W5.2 spike stills (Boss, 27 Nov 2026; BOARD-R2 Dependencies): rendered through the look entry (render-looks.sh <version> <IDs>).
// SP41-1-CRUSH: the 3D crushed cup (hourglass, caved lid, bent straw, residue) in PAO's RIGHT grip through the LF-STOP camera (mesh check
// only; B06-SH01/SH04 stage it). SP41-2-TONGUE: YAI seated, front, head about 300 px, `tongue-up-open`. SP41-3-PULSE (B02-SH04) and
// SP41-3-WARM (B05-SH02): the INSERT-HEAD pulse dot and warm-tongue states.
export const SPIKE_DEFS: Record<string, () => LookDef> = {
  'SP41-1-CRUSH': () => ({...lfStop(LF_STOP_CAM, withLevel(CUP_STOP, 0, 1), 'SP41-1-CRUSH'), shot: 'B06-SH01, B06-SH04', caption: undefined}),
  'SP41-2-TONGUE': () => {
    const c = {...ycam(-0.55, 1.0, 0.6, 0, 1080, 760), near: 0.05};
    return {shot: 'B05-SH01', t: 0, paper: C.sky, paint: (p) => paintStop(p, c, {soft: 0.2, yaiDraw: (q, cc) => { const r = yaiSeated(q, cc, YAI_AT, 0, 4600, 'SP41-2-TONGUE', {faceState: {mouth: 'flat', look: [0, 0]}}); if (r) tongueUp(q, 4700, r.a); }})};
  },
  'SP41-3-PULSE': () => ({...lfHead(false), shot: 'B02-SH04', caption: undefined, insert: {frost: 1, branches: 1, trunk: 1, pulse: 0.5, dial: 'rest'}}),
  'SP41-3-WARM': () => ({...lfHead(false), shot: 'B05-SH02', caption: undefined, insert: {frost: 0.4, warm: 1}}),
};
