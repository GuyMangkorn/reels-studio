import {createElement, Fragment} from 'react';
import type {Camera} from '../../kit/camera';
import {MODERN, paintPhoneShot, PHONE_BOXES} from '../phone';
import {PhoneHandSvg} from '../phone-hand';
import {Bubble, HeaderName, popScale, TypingDots, UserBubble} from '../overlay35';
import {defineEp35Plate} from '../plate';

// B01-SH01 — the phone (hook), SCENES-R1.7, [0, 51). Look frame LF-PHONE (fix1). Canvas: desk, phone, chat UI with the two wordless earlier
// bubbles (paintPhoneShot stage 0). Overlay inside the one picture push: the SVG hand `PhoneHandSvg` (still, the whole shot), the chat bubbles
// and the header name as crisp DOM (so they pop with a two-frame overshoot). Events: f6 green "ลาป่วยค่ะ" pops, read ticks f13; f15–31 typing
// dots; f32 grey "เป็นอะไร" pops; f32–51 hold.

/** Picture push s 1.00 -> 1.06 about (540, 560) over the 51-frame plate, linear (sheet camera line). */
export const B01SH01_PUSH = (L: number): Camera => ({s: 1 + 0.06 * (L / 50), fx: 540, fy: 560, dx: 0, dy: 0});
export const BOSS_POP = 32;

export default defineEp35Plate('B01-SH01', {
  paper: MODERN.wall,
  picture: B01SH01_PUSH,
  paint: (p) => { paintPhoneShot(p, 0); },
  overlay: (L) => createElement(Fragment, null,
    createElement(PhoneHandSvg),
    createElement(HeaderName),
    createElement(UserBubble, {L, on: 6, ticksOn: 13}),
    createElement(TypingDots, {L, on: 15, off: 32}),
    createElement(Bubble, {box: PHONE_BOXES.bossBubble, text: 'เป็นอะไร', fill: MODERN.grey, color: MODERN.ink, r: 36, scale: popScale(L, BOSS_POP), origin: [PHONE_BOXES.bossBubble[0], PHONE_BOXES.bossBubble[3]]})),
});
