import type {PaintedShot} from '../../shot';
import {STILL_CAMERA} from '../../kit/camera';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {YCam} from '../../kit/ycam';
import type {Item} from '../../kit/world';
import type {Pt} from '../../kit/painter';
import {ease, lin, mix} from '../easy-lib';
import {COUNT, fig, LF_DUSK_CAM} from '../looks';
import {paintQuay, W} from '../set';

// B05-SH01: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// QUAY at dusk (approved LF-DUSK = the end of the push, z 2.75 -> 3.00 over f0-f34). The count looks down into the open tar barrel, breathing;
// RIGHT mitten loosely on the torn cape hem; one slow bubble rises f8-f22 and swells. He never touches the tar.

const AT: [number, number, number] = [0.3, 0, 4.85];
const camAt = (f: number): YCam => ({...LF_DUSK_CAM, z: mix(2.75, 3.0, ease(f, 0, 34))});

export const shot: PaintedShot = {
  id: 'EDU47-B05-SH01',
  serves: ['B05-SH01'],
  paper: '#3d4f6b',
  camera: () => STILL_CAMERA,
  paint: (p, {tl}) => {
    const f = tl * 30, c = camAt(f), breath = Math.sin(tl * 2.4);
    const items: Item[] = [{at: AT, draw: (q, cc) => {
      const g: Pt = W(cc, AT), u = cc.f / Math.hypot(AT[0] - cc.x, AT[2] - cc.z);
      fig(q, cc, COUNT, {at: AT, view: 'left', pose: 'P01', face: 'worried', faceState: {look: [-0.6, 0.8]}, t: tl, seed: 4750, tint: {to: '#f08a4b', u: 0.12},
        fig: {headPitch: 0.35, rise: 0.006 * breath, rArm: {to: [g[0] + (0.1 + 0.006 * Math.sin(tl * 3.1)) * u, g[1] - 0.74 * u], exact: true, fist: mittenThumbSide('right', 'back')}}},
      {id: 'count-1600s', wig: {askew: 0.22}, moustache: true, bruise: 3, torn: true, rim: '#f0904e'}, 'B05-SH01', 'count');
    }}];
    const bubble = f < 8 ? 0 : 0.35 + 0.75 * ease(f, 8, 22) + 0.35 * lin(f, 22, 35);
    paintQuay(p, c, {light: 'dusk', extra: items, bubble});
  },
};
