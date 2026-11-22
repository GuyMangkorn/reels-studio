import type {CSSProperties} from 'react';
import type {Pt} from '../kit/painter';
import {MODERN, PHONE_BOXES} from './phone';

// EDU-EP35-SHORT DOM layers shared by the W5.2 plates (Boss, 2026-11-22): the B01 chat bubbles (crisp text, as the LF-PHONE look frame lays its
// DOM text over the painted boxes; here the bubble shapes move with the text so they can pop and slide) and the VD35-10 chip (white rounded
// rectangle, dark outline, 46 px, the look.tsx chip). Screen px, 1080 x 1920.

type Box = readonly [number, number, number, number];
const THAI: CSSProperties = {fontFamily: 'Noto Sans Thai', lineHeight: 1};

/** Pop scale of an element that appears at frame `on`: two-frame overshoot (VD35 chat pops), 1 after; 0 before. */
export const popScale = (L: number, on: number) => {
  const k = L - on;
  return k < 0 ? 0 : k === 0 ? 0.62 : k === 1 ? 1.12 : k === 2 ? 1.04 : 1;
};

/** One chat bubble: rounded box, optional tail toward `tail`, Thai text centred (46 px at the 80 px LF-PHONE box height, scaled with the box). `origin` = the scale pivot (screen px). */
export const Bubble = ({box, text, fill, color, r, scale = 1, opacity = 1, origin, tail}: {
  box: Box; text: string; fill: string; color: string; r: number; scale?: number; opacity?: number; origin?: Pt; tail?: {to: Pt; w: number};
}) => {
  if (scale <= 0 || opacity <= 0) return null;
  const [x0, y0, x1, y1] = box, o = origin ?? [(x0 + x1) / 2, (y0 + y1) / 2];
  const tr = `translate(${o[0]} ${o[1]}) scale(${scale}) translate(${-o[0]} ${-o[1]})`;
  const tailPath = tail && (() => {
    // a wedge from the box edge nearest the target, `w` wide at its base
    const cx = Math.max(x0 + r, Math.min(x1 - r, tail.to[0])), cy = Math.max(y0 + r * 0.6, Math.min(y1 - r * 0.6, tail.to[1]));
    const dx = tail.to[0] - cx, dy = tail.to[1] - cy, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    return `M${cx + nx * tail.w / 2},${cy + ny * tail.w / 2} L${tail.to[0]},${tail.to[1]} L${cx - nx * tail.w / 2},${cy - ny * tail.w / 2} Z`;
  })();
  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={tr}>
          {tailPath && <path d={tailPath} fill={fill} />}
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={r} ry={r} fill={fill} />
        </g>
      </svg>
      <span lang="th" style={{...THAI, position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 600, fontSize: Math.round(46 * (y1 - y0) / 80), color, transformOrigin: `${o[0] - x0}px ${o[1] - y0}px`, transform: `scale(${scale})`}}>{text}</span>
    </div>
  );
};

/** The user's green bubble "ลาป่วยค่ะ" with the two read ticks under it (ticks from `ticksOn`). */
export const UserBubble = ({L, on, ticksOn}: {L: number; on: number; ticksOn: number}) => {
  const b = PHONE_BOXES.userBubble;
  return (
    <>
      <Bubble box={b} text="ลาป่วยค่ะ" fill={MODERN.green} color="#ffffff" r={34} scale={popScale(L, on)} origin={[b[2], b[3]]} />
      {L >= ticksOn && (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M790,614 L800,624 L816,606" fill="none" stroke={MODERN.teal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M808,618 L814,624 L830,606" fill="none" stroke={MODERN.teal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );
};

/** The boss's typing dots (grey pill at the left, y 640): three dots bounce in turn, 12-frame cycle. */
export const TypingDots = ({L, on, off}: {L: number; on: number; off: number}) => {
  if (L < on || L >= off) return null;
  const s = popScale(L, on);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(230 712) scale(${s}) translate(-230 -712)`}>
        <rect x={230} y={640} width={130} height={72} rx={36} ry={36} fill={MODERN.grey} />
        {[265, 295, 325].map((x, i) => {
          const ph = ((L - on) / 12 - i / 6) % 1, up = ph >= 0 && ph < 0.35 ? Math.sin((ph / 0.35) * Math.PI) * 9 : 0;
          return <circle key={x} cx={x} cy={676 - up} r={9} fill="#8b9298" />;
        })}
      </g>
    </svg>
  );
};

/** The header name "หัวหน้า" (static, as LF-PHONE). */
export const HeaderName = () => {
  const [x0, y0, x1, y1] = PHONE_BOXES.header;
  return <span lang="th" style={{...THAI, position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', fontWeight: 700, fontSize: 40, color: MODERN.ink}}>หัวหน้า</span>;
};

/** VD35-10 chip (the look.tsx chip) at `box`, popping in at `on` (two-frame overshoot), `opacity` for a fade. */
export const Chip = ({text, box, L, on, opacity = 1}: {text: string; box: Box; L: number; on: number; opacity?: number}) => {
  const s = popScale(L, on);
  if (s <= 0 || opacity <= 0) return null;
  const [x0, y0, x1, y1] = box;
  return <span lang="th" style={{...THAI, position: 'absolute', left: x0, top: y0, width: x1 - x0, height: y1 - y0, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#ffffff', border: '3px solid #2c2630', borderRadius: 18, fontWeight: 700, fontSize: 46, color: '#2c2630', boxSizing: 'border-box', opacity, transform: `scale(${s})`, transformOrigin: '50% 50%'}}>{text}</span>;
};
