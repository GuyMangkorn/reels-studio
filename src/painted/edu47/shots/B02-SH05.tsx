import type {YCam} from '../../kit/ycam';
import {GobletLayer} from '../hand47';
import {LF_SHOP_CAM, lfShop} from '../looks';
import {camYaw, easeInOut, frameOf, keyed, lerp, lerp3, shot47, span} from '../shot47';
import {gobletSpec} from '../spoon47';

// B02-SH05 (Boss W5.2, 26 Nov 2026; BOARD-R5): the hook framing returns, COUNTER-REV arc yaw 180 -> 172 about the face. P19 drink_cup with the
// five-finger RIGHT hand `grip` on the goblet stem (Three.js layer, spoon standing in the goblet): to the lips f0-12, sip, swallow f47, the goblet
// stays at the lips (pass 2), eyes water f50-64 (tears 0.5 max), connoisseur nod f70-84.
const ID = 'B02-SH05';
const cam = (f: number): YCam => { const e = easeInOut(f / 100); return camYaw([lerp(0.45, 0.37, e), 1.575, lerp(-0.69, -0.62, e)], lerp(180, 172, e), LF_SHOP_CAM.f, LF_SHOP_CAM.hy, 0, 0.05); };
// Pass 2: the goblet stays at the lips all shot as the sheet says (rim 0.06 m higher than pass 1, on the lower lip), tipped for the sip f0-47,
// eased back level at the lips for the swallow and the nod (no lowering toward the lens, so the hand is never large in the foreground).
const spec = (f: number) => {
  const up = easeInOut(span(f, 0, 12)), level = easeInOut(span(f, 48, 56));
  const r0 = lerp3(lerp3([0.45, 1.36, -0.24], [0.45, 1.525, -0.16], up), [0.45, 1.5, -0.165], level);
  // R3-08: after the swallow the rim drops 0.08 m (same z) so the smile and the nod are seen.
  const rim: [number, number, number] = [r0[0], r0[1] - 0.08 * easeInOut(span(f, 52, 62)), r0[2]];
  const axis = lerp3(lerp3([0, 1, 0.25], [0, 0.72, 0.69], up), [0, 0.95, 0.3], level);
  return gobletSpec(rim, axis);
};
export const shot = shot47(ID, '#3b2a1e', (p, f) => {
  const g = spec(f), tears = 0.3 * span(f, 50, 64), nod = keyed(f, [[70, 0], [76, 0.07], [84, 0]]);
  lfShop(cam(f), {arm: g, bowl: false, face: f < 47 ? 'smug' : 'disgusted', faceState: {look: [0, 0], ...(f >= 64 ? {brow: 'up' as const} : {}), tears, squint: f >= 47 ? 0.35 : 0, ...(f >= 44 && f <= 49 ? {eyes: 'shut'} : {})}, fig: {nod: [0, nod]}}).paint(p);
}, {Overlay: ({tl}) => { const f = frameOf(ID, tl); return <GobletLayer cam={cam(f)} g={spec(f)} />; }});
