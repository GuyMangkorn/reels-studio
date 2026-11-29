// EDU-EP51-SHORT PHONE-UI pop-out card (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 VD51-02, "PHONE-UI"). Screen space px, 1080 x 1920, origin top-left.
// Default card x 70..530, y 180..1000 (460 x 818), bezel 14 px, corner radius 46 px, tilted -3 deg about its centre. The clip is drawn in the
// screen area (432 x 790 viewBox) by clip-ball.tsx / clip-cat.tsx. An SVG layer over the painted canvas, never a second brush canvas
// (DF-20261116-brush-scale-cumulative). No light, line or glow leaves the card (picture honesty).
import type {ReactNode} from 'react';

export const CARD = {x0: 70, y0: 180, w: 460, h: 818, bezel: 14, radius: 46, tilt: -3};
export const SCREEN = {w: CARD.w - 2 * CARD.bezel, h: CARD.h - 2 * CARD.bezel};

/** The card at its default box scaled by `scale` about `origin` (the camera push), or at an explicit box. */
export const PhoneCard = ({children, scale = 1, origin = [540, 960], box, tilt = CARD.tilt, ui = true}: {
  children: ReactNode; scale?: number; origin?: [number, number]; box?: {x0: number; y0: number; w: number; h: number}; tilt?: number; ui?: boolean;
}) => {
  const b = box ?? {x0: origin[0] + (CARD.x0 - origin[0]) * scale, y0: origin[1] + (CARD.y0 - origin[1]) * scale, w: CARD.w * scale, h: CARD.h * scale};
  const k = b.w / CARD.w;
  return (
    <div style={{position: 'absolute', left: b.x0, top: b.y0, width: b.w, height: b.h, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 50%',
      borderRadius: CARD.radius * k, background: '#151515', boxShadow: `0 ${10 * k}px ${26 * k}px rgba(30,18,10,0.45)`}}>
      <div style={{position: 'absolute', left: CARD.bezel * k, top: CARD.bezel * k, width: SCREEN.w * k, height: SCREEN.h * k, borderRadius: (CARD.radius - CARD.bezel) * k, overflow: 'hidden', background: '#000'}}>
        <svg viewBox={`0 0 ${SCREEN.w} ${SCREEN.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          {children}
          {ui && <g>
            {/* generic short-video chrome: a progress bar and a heart; no brand */}
            <rect x={16} y={SCREEN.h - 22} width={SCREEN.w - 32} height={6} rx={3} fill="rgba(255,255,255,0.35)" />
            <rect x={16} y={SCREEN.h - 22} width={(SCREEN.w - 32) * 0.62} height={6} rx={3} fill="#ffffff" />
            <path d={`M ${SCREEN.w - 40} ${SCREEN.h - 120} c -14 -16 -34 -2 -20 14 l 20 20 l 20 -20 c 14 -16 -6 -30 -20 -14 z`} fill="#ff5a6e" stroke="#fff" strokeWidth={3} />
          </g>}
        </svg>
      </div>
      {/* camera notch */}
      <div style={{position: 'absolute', left: b.w / 2 - 34 * k, top: 22 * k, width: 68 * k, height: 18 * k, borderRadius: 9 * k, background: '#151515'}} />
    </div>
  );
};

/** Comic starburst (the hit hides the contact point): yellow with an orange edge, Ø `d`. */
export const Starburst = ({cx, cy, d = 260, rot = 0}: {cx: number; cy: number; d?: number; rot?: number}) => {
  const n = 12, pts = Array.from({length: n * 2}, (_, i) => { const r = (i % 2 ? 0.30 : 0.5) * d * (i % 4 === 0 ? 1 : 0.86), a = (i / (n * 2)) * Math.PI * 2 + rot; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(' ');
  const inner = Array.from({length: n * 2}, (_, i) => { const r = (i % 2 ? 0.17 : 0.3) * d, a = (i / (n * 2)) * Math.PI * 2 + rot + 0.1; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(' ');
  return <g><polygon points={pts} fill="#ffe14d" stroke="#ff8a1f" strokeWidth={6} strokeLinejoin="round" /><polygon points={inner} fill="#fff6b0" /></g>;
};
