import {AbsoluteFill} from 'remotion';
import {STILL_CAMERA} from '../../kit/camera';
import type {PaintedShot} from '../../shot';
import {BRAIN} from '../insert-brain';
import {InsertTorso} from '../insert-torso';
import {breathAt, N as PREV} from './B04-SH04';

// B04-SH05 (Boss W5.2 easy; BOARD-R3; 114 f): INSERT-TORSO stage 2, continuous from B04-SH04 (same push, same breath clock). Ghost rings fade in at the
// start points f14-20, both dots slide down and out f14-44 (smoothstep inside InsertTorso) with the cords staying plugged into the navel socket; f63 the
// socket glints (4 f) and the cords twang (f63-69). Push 1.05 -> 1.08 with a 20 px drift over the shot; end state = LF-TORSO.
const N = 114;
const lin = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));

export const shot: PaintedShot = {
  id: 'EDU51-B04-SH05',
  serves: ['B04-SH05'],
  paper: BRAIN.field,
  camera: () => STILL_CAMERA,
  paint: () => {},
  Overlay: ({tl, opacity}) => {
    const f = Math.max(0, Math.min(N - 1, Math.round(tl * 30)));
    const u = lin(f, 0, N - 1), w = lin(f, 63, 69);
    return (
      <AbsoluteFill style={{opacity}}>
        <InsertTorso slide={lin(f, 14, 44)} push={1.05 + 0.03 * u} drift={20 * u} breath={breathAt(PREV + f)} ghost={lin(f, 14, 20)}
          glint={f >= 63 && f < 67 ? 1 - (f - 63) / 4 : 0} twang={w > 0 && w < 1 ? 16 * (1 - w) * Math.sin(w * Math.PI * 4) : 0} />
      </AbsoluteFill>
    );
  },
};
