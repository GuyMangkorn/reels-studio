import {MAID_FOCUS, C, paintMouthInsert} from '../looks';
import {mix, plate, smooth, span} from '../plate';

// B04-SH01 (EDU-EP42-SCENE-R1, G681-792, 111 f): INSERT-MOUTH lower view, the saliva maid dozing at the left molar; the party small and dim,
// barely moving (it gets its turn in SH02). Fixed plane pushed 1.00 -> 1.15 about the maid (167, 927), ease-in-out (maid ~270 -> ~310 px,
// coordinator ruling: mini-character). Label `ภาพจำลองแบบง่าย` is DOM chrome (Editor).
export const shot = plate('B04-SH01', C.mouthDark, (p, f) => {
  // the party barely moves: one key change every 1.2 s
  paintMouthInsert(p, {f, beat: Math.floor(f / 36), party: 0, puffs: []});
}, (f) => {
  const s = mix(1, 1.15, smooth(span(f, 0, 110)));
  return {s, fx: MAID_FOCUS[0], fy: MAID_FOCUS[1], dx: 0, dy: 0};
});
