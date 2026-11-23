import {createElement, Fragment} from 'react';
import {ramp, type Painter} from '../../kit/painter';
import {hardFill} from '../../kit/draw';
import {MEASURE} from '../measure';
import {MODERN, paintPhoneShot, PHONE, rrect} from '../phone';
import {PhoneHandSvg} from '../phone-hand';
import {Bubble, HeaderName, UserBubble} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {EG} from '../style';
import {addPose, idle, paintCrew, paintWallGround, paintWallScribe, REST, scribeMouth, wallCam} from '../wall';
import {b01sh02Cam, bubbleOnWall, mixBox, PHONE_SPOT} from '../wall-bubble';
import {POSES} from '../cast';

// SCENES-R1.7. Glass becomes plaster, the seven figures paint in, and the question travels to the scribe.
const PHONE_S = 1.06;
const withPhonePush = (p: Painter, draw: () => void) => {
  p.brush.push(); p.brush.translate(540, 560); p.brush.scale(PHONE_S); p.brush.translate(-540, -560); draw(); p.brush.pop();
};
const paintIn = (L: number, k: number) => ramp(L, 5 + 2 * k, 8 + 2 * k);

export const paintB01SH02 = (p: Painter, L: number) => {
  const c = b01sh02Cam(L, 25), xf = wallCam(c.view, c.s);
  const wallA = ramp(L, 3, 13);
  if (wallA < 1) {
    withPhonePush(p, () => {
      paintPhoneShot(p, 0);
      // glass turns to plaster: the plaster ground over the screen, f53–64
      const g = ramp(L, 2, 13);
      if (g > 0) hardFill(p.layer(g, 0), 37190, EG.ground, rrect(PHONE.screen, 56));
    });
  }
  paintWallGround(wallA < 1 ? p.layer(wallA, 0) : p, xf);
  if (L <= 5) return;
  const crew = paintCrew(p, xf, {alpha: (i) => paintIn(L, i), pose: (i) => addPose(POSES.stand, idle(L, i))});
  const sa = paintIn(L, 6);
  if (sa > 0) {
    const s = paintWallScribe(sa < 1 ? p.layer(sa, 0) : p, xf, {pose: addPose(REST, idle(L, 6, 0.8)), pen: 'ear'}, 'B01-SH02-SCRIBE');
    const [x, y] = scribeMouth(s), bubble = b01sh02Bubble(L);
    MEASURE['B01-SH02-mouth'] = {x: Math.round(x), y: Math.round(y), left: Math.round(s.box[0]), right: Math.round(s.box[2]), bubbleGap: Math.round(Math.hypot(x - bubble.box[2], y - (bubble.box[1] + bubble.box[3]) / 2))};
  }
  const vis = crew.map((q, i) => (q && q.box[2] > 0 && q.box[0] < 1080 ? `W${i + 1}` : '')).filter(Boolean);
  const boxes = crew.flatMap((q) => q ? [q.box] : []);
  MEASURE['B01-SH02-crew'] = {visible: vis.join(' '), drawn: boxes.length, left: Math.round(Math.min(...boxes.map((b) => b[0]))), right: Math.round(Math.max(...boxes.map((b) => b[2])))};
};

/** The bubble follows a 40 px arc while moving from the phone to the wall. */
export const b01sh02Bubble = (L: number) => {
  const c = b01sh02Cam(L, 25), wall = bubbleOnWall(c.view, c.s), u = ramp(L, 11, 23);
  const box = mixBox(PHONE_SPOT, wall.box, u);
  const arc = 160 * u * (1 - u);
  box[1] -= arc;
  box[3] -= arc;
  return {box, mouth: wall.mouth, tail: ramp(L, 19, 23)};
};

export default defineEp35Plate('B01-SH02', {
  paper: EG.ground,
  paint: paintB01SH02,
  overlay: (L) => {
    const handA = 1 - ramp(L, 3, 13), glassA = 1 - ramp(L, 2, 13), b = b01sh02Bubble(L);
    return createElement(Fragment, null,
      handA > 0 ? createElement('div', {style: {position: 'absolute', inset: 0, transformOrigin: '540px 560px', transform: `scale(${PHONE_S})`}}, createElement(PhoneHandSvg, {opacity: handA})) : null,
      // the glass's own DOM (header name, the user's bubble and read ticks) goes with the glass, f53–64
      glassA > 0 ? createElement('div', {style: {position: 'absolute', inset: 0, opacity: glassA, transformOrigin: '540px 560px', transform: `scale(${PHONE_S})`}},
        createElement(HeaderName), createElement(UserBubble, {L: 99, on: 6, ticksOn: 13})) : null,
      createElement(Bubble, {box: b.box, text: 'เป็นอะไร', fill: MODERN.grey, color: MODERN.ink, r: 36 * ((b.box[3] - b.box[1]) / 80),
        tail: b.tail > 0 ? {to: [b.box[2] + (b.mouth[0] - b.box[2]) * 0.75 * b.tail, b.box[3] - 20 + (b.mouth[1] - b.box[3] + 20) * 0.75 * b.tail], w: 30} : undefined}));
  },
});
