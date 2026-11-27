import type {PaintedShot} from '../../shot';
import type {Camera} from '../../kit/camera';
import {lin, mix, PropText} from '../easy-lib';
import {BOOK, bookTagCentre, paintBook} from '../set-b';

// B04-SH01: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// INSERT-BOOK (approved LF-BOOK = f0). Flat push 1.00 -> 1.08 about the pot (300, 850), linear f0-f122; the matte pitch creeps down the
// ribbon, the tag sways on its string.

// `dy` keeps the page foot (y 1094) above the caption band as the push grows it.
const camera = (tl: number): Camera => { const s = mix(1, 1.08, lin(tl * 30, 0, 122)); return {s, fx: BOOK.pot[0], fy: BOOK.pot[1], dx: 0, dy: Math.min(0, 1088 - (850 + 244 * s))}; };
const sway = (tl: number) => 0.055 * Math.sin(tl * 2.2);

export const shot: PaintedShot = {
  id: 'EDU47-B04-SH01',
  serves: ['B04-SH01'],
  paper: '#2a1a10',
  camera,
  paint: (p, {tl}) => paintBook(p, {creep: tl, tagRot: sway(tl)}),
  Overlay: ({tl, camera: cam}) => {
    const r = sway(tl), [x, y] = bookTagCentre(r);
    return <PropText camera={cam} x={x + 6} y={y + 2} size={34} text="mumia" color="#221a14" rotate={(r * 180) / Math.PI} />;
  },
};
