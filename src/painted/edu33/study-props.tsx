import type {Pt} from '../kit/painter';
import {clamp01} from '../kit/painter';

/** Screen-space speech bubble. Scale from the projected mouth so its tail remains attached. */
export const StudySpeechBubble = ({mouth: [x, y], progress}: {mouth: Pt; progress: number}) => {
  if (progress <= 0) return null;
  const scale = clamp01(progress);
  const body = 'M 619 444 H 943 Q 994 444 994 492 V 624 Q 994 674 943 674 H 624';
  return <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none'}}>
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
      <path
        d={`${body} Q ${x + 59} ${y - 23} ${x} ${y} Q ${x + 43} ${y - 44} 584 663 Q 568 648 568 624 V 492 Q 568 444 619 444 Z`}
        fill="#fbf9f0"
        stroke="#616167"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <text x={781} y={545} textAnchor="middle" lang="th" fontFamily="Noto Sans Thai, sans-serif" fontSize={46} fontWeight={700} fill="#463e49">
        <tspan x={781}>ใจเย็นนะพี่…</tspan>
        <tspan x={781} dy={66}>อย่าดุผมเลย</tspan>
      </text>
    </g>
  </svg>;
};
