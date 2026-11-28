import {CARD_ABOUT, paintStandard, STANDARD, type StandardState} from '../inserts';
import {easeOut, frameOf, lerp, lin, shot48} from '../shot48';
import {keysAt} from '../keys';

// B04-SH03 (Boss W5.2; BOARD-R4): the standard card. Slides in from frame right with its heading f0-9; left panel draws in f75-85, the ring
// nudges up once f85-93; right panel f125-135 and lifts 8 px; the air line runs through the gap from f130; push 1.00 -> 1.08, drifting
// toward the right panel from f125.
const pop = (f: number, a: number, b: number) => f < a ? 0 : keysAt(f, [[a, 0.5], [a + (b - a) * 0.65, 1.06], [b, 1]]);
export const stateAt = (f: number): StandardState => ({
  slide: 1100 * (1 - easeOut(lin(f, 0, 9))), push: lerp(1, 1.08, lin(f, 0, 159)), drift: -22 * lin(f, 125, 159),
  left: pop(f, 75, 85), ring: -7 * Math.sin(Math.PI * lin(f, 85, 93)), right: pop(f, 125, 135), lift: -8 * easeOut(lin(f, 128, 138)), air: lin(f, 130, 142),
});
export const shot = shot48('B04-SH03', STANDARD.ground, (p, f, sec) => paintStandard(p, sec, 'B04-SH03', stateAt(f)), {
  // The "ISO 11540" heading, placed exactly as the painted card (tilt, slide, push, drift).
  Overlay: ({tl, opacity}) => {
    const {slide = 0, push = 1, drift = 0} = stateAt(frameOf('B04-SH03', tl)), [ax, ay] = CARD_ABOUT, [cx, cy] = STANDARD.centre;
    return (
      <div style={{position: 'absolute', inset: 0, opacity, transformOrigin: '0 0', transform: `translate(${ax + drift}px, ${ay}px) scale(${push}) translate(${slide - ax}px, ${-ay}px)`}}>
        <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${STANDARD.tilt}deg)`}}>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 310, height: 100, lineHeight: '100px', textAlign: 'center', fontFamily: 'Noto Sans Thai', fontWeight: 700, fontSize: 72, letterSpacing: 6, color: STANDARD.ink}}>ISO 11540</div>
        </div>
      </div>
    );
  },
});
