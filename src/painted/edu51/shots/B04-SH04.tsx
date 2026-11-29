import {AbsoluteFill} from 'remotion';
import {STILL_CAMERA} from '../../kit/camera';
import type {PaintedShot} from '../../shot';
import {BRAIN} from '../insert-brain';
import {InsertTorso} from '../insert-torso';

// B04-SH04 (Boss W5.2 easy; BOARD-R3; 99 f): INSERT-TORSO stage 1. Womb and curled baby fade up f8-22, kidneys draw on f24-36, the two dots pop at f48
// beside and below the kidneys with their cords drawn out from the navel socket (f48-54), kidneys pulse once f75-81; push 1.00 -> 1.05 about (540, 660).
// The 0-10 dissolve in from B04-SH03 is the timeline's (dissolveSec 10/30); the Overlay follows its `opacity`.
export const N = 99;
const lin = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
/** The baby's breath (1 %, 60 f cycle) on a clock that runs on into B04-SH05. */
export const breathAt = (f: number) => 1 + 0.005 * (1 - Math.cos((f / 60) * Math.PI * 2));
/** Dot scale 0 -> 1.15 -> 1.0 over f48-52. */
const popAt = (f: number) => (f < 48 ? 0 : f < 51 ? 1.15 * lin(f, 47, 51) : 1.15 - 0.15 * lin(f, 51, 52));

export const shot: PaintedShot = {
  id: 'EDU51-B04-SH04',
  serves: ['B04-SH04'],
  paper: BRAIN.field,
  camera: () => STILL_CAMERA,
  paint: () => {},
  Overlay: ({tl, opacity}) => {
    const f = Math.max(0, Math.min(N - 1, Math.round(tl * 30)));
    return (
      <AbsoluteFill style={{opacity}}>
        <InsertTorso slide={0} push={1 + 0.05 * lin(f, 0, N)} body={lin(f, 8, 22)} breath={breathAt(f)} kidneys={lin(f, 24, 36)}
          kidneyPulse={1 + 0.08 * Math.sin(Math.PI * lin(f, 75, 81))} pop={popAt(f)} cord={lin(f, 47, 54)} />
      </AbsoluteFill>
    );
  },
};
