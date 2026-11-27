import type {PaintedShot} from '../../shot';
import type {Camera} from '../../kit/camera';
import {ease, lin, mix, PropText} from '../easy-lib';
import {BOOK, bookTagCentre, paintBook} from '../set-b';

// B04-SH02: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// INSERT-BOOK close on the pot: cut in at 1.60 and push to 1.70 about (300, 850), f0-f56. On f8 a wet gloss sweeps onto the pitch (the
// first glossy black of the film), one bubble swells f20-f30 and pops at f30; the tag sways.

// `dy` lifts the close picture so the page foot stays above the caption band.
const camera = (tl: number): Camera => { const s = mix(1.6, 1.7, lin(tl * 30, 0, 56)); return {s, fx: BOOK.pot[0], fy: BOOK.pot[1], dx: 0, dy: 1088 - (850 + 244 * s)}; };
// The clock carries on from B04-SH01 (123 frames) so the creep and sway do not jump at the cut.
const T = (tl: number) => tl + 123 / 30;
const sway = (tl: number) => 0.055 * Math.sin(T(tl) * 2.2);

export const shot: PaintedShot = {
  id: 'EDU47-B04-SH02',
  serves: ['B04-SH02'],
  paper: '#2a1a10',
  camera,
  paint: (p, {tl}) => {
    const f = tl * 30;
    paintBook(p, {creep: T(tl), tagRot: sway(tl), gloss: ease(f, 8, 18), bubble: f >= 20 && f < 30 ? 0.25 + 0.75 * ease(f, 20, 29) : 0, pop: f >= 30 ? lin(f, 30, 36) : 0});
  },
  Overlay: ({tl, camera: cam}) => {
    const r = sway(tl), [x, y] = bookTagCentre(r);
    return <PropText camera={cam} x={x + 6} y={y + 2} size={34} text="mumia" color="#221a14" rotate={(r * 180) / Math.PI} />;
  },
};
