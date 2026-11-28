import {POP_FADE_OUT_FRAMES, POP_FROM_SCALE, POP_IN_FRAMES, POP_OPACITY_FRAMES, POP_RISE_PX} from '../../painted/edu26/captions26';
import {CAPS49} from '../../painted/edu49/captions';

// EDU-EP49-SHORT captions (Editor, W5.3, 28 Nov 2026): the cards K01-K32 of ../../painted/edu49/captions.ts (one list for the plates' QA entry and
// the assembly) with the EC05 pop-in. No card on f1328-1340 (the silent beat and the horn); the last card stays to f1672.
/** Pure function of the composition frame: a card with no successor fades out (not the last frame of the video), the card at frame 0 is at rest. */
export const pose = (g: number) => {
  const card = CAPS49.find(([start, end]) => start <= g && g < end);
  if (!card) return null;
  const [start, end] = card;
  const held = CAPS49.some(([s]) => s === end) || end === CAPS49[CAPS49.length - 1][1];
  const fadeOut = held ? 1 : Math.min(1, (end - g) / POP_FADE_OUT_FRAMES);
  if (start === 0) return {card, opacity: 1, dy: 0, scale: 1};
  const k = g - start, e = 1 - Math.pow(1 - Math.min(1, k / POP_IN_FRAMES), 3);
  return {card, opacity: Math.min(1, (k + 1) / POP_OPACITY_FRAMES) * fadeOut, dy: (1 - e) * POP_RISE_PX, scale: POP_FROM_SCALE + (1 - POP_FROM_SCALE) * e};
};
