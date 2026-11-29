// EDU-EP51-SHORT INSERT-TORSO (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 VD51-12, fact-check O4, "INSERT-TORSO"). A womb with a simple curled
// front-view baby; inside its trunk two kidney beans, two dots just below and outside the kidneys (never inside); each dot's cord is plugged into one
// round socket at the navel (belly level), never into a kidney. `slide` 0..1 moves the dots down and out to the trunk's sides at hip level while the
// cords stretch and stay plugged in; dashed ghost rings stay at the start. Design pass D1: no midline, cords never converge to a tip, dots never a low
// centred pair (genital-read finding). Wordless.
// `AdultTorso` = the VD51-12 fallback for comparison (T2): one adult torso outline, a small baby badge and a dotted leader to the high position.
import {BRAIN} from './insert-brain';

const T = {womb: '#e9b9b0', kidney: '#b8675a', dot: '#fff6ea', wire: '#fff1dc', line: BRAIN.line, fill: '#f1d9c4'};
/** Design pass D1 (28 Nov 2026; viewer check R-C): the round-2 layout (one plug on a dashed midline, two cords converging on it, two dots low and side by
 *  side at the bottom centre) read as genitals. New layout: no midline; organs lower in a longer trunk (kidneys clear of the chin); the nerve end is a
 *  round socket AT THE NAVEL, and each cord leaves it sideways (left cord out of its left side, right cord out of its right side), so the two cords run
 *  apart and never meet in a tip; the dots travel down and OUT to the trunk's outer sides at hip level (220 px apart), never to the bottom centre. */
const DOT0 = [[452, 742], [628, 742]] as const, DOT1 = [[438, 880], [642, 880]] as const, NAVEL = [540, 812] as const, SOCKET_R = 20;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

const Plug = ({x, y}: {x: number; y: number}) => (
  <g><rect x={x - 9} y={y - 7} width={18} height={14} rx={3} fill="#ffe2b8" stroke="#3b2a22" strokeWidth={2.5} /><path d={`M ${x - 4} ${y + 7} v 6 M ${x + 4} ${y + 7} v 6`} stroke="#3b2a22" strokeWidth={2.5} /></g>
);
/** `draw` 0..1: the outline draws on and the fill fades up (1 = whole); `pulse`: scale about its own centre. */
const Kidney = ({x, y, flip, draw = 1, pulse = 1}: {x: number; y: number; flip: 1 | -1; draw?: number; pulse?: number}) => draw <= 0 ? null : (
  <path transform={`translate(${x} ${y}) scale(${flip * pulse} ${pulse})`} d="M -6 -40 C 20 -42 28 -14 24 4 C 22 22 26 38 0 40 C -22 40 -26 18 -24 0 C -22 -12 -10 -6 -10 -16 C -12 -30 -22 -38 -6 -40 Z" fill={T.kidney} stroke="#5b2f28" strokeWidth={3}
    {...(draw < 1 ? {fillOpacity: draw * draw, pathLength: 1, strokeDasharray: `${draw} 1`} : {})} />
);

const NERVE = '#2a1f6e', GHOST = '#6f64a8';

/** Timing of the wiring (defaults = the locked look): `pop` dot scale, `cord` 0..1 drawn from the socket, `ghost` ring opacity, `glint` 0..1 on the
 *  socket, `twang` px sideways wobble of the cords' dot-side control point (the cord still leaves the socket horizontally and ends in its dot). */
type WireProps = {pop?: number; cord?: number; ghost?: number; glint?: number; twang?: number};
/** Dots, cords, ghost rings and the navel socket at slide `u`. Each cord leaves the socket horizontally on its own side, then bends to its dot. */
const Wiring = ({u, pop = 1, cord = 1, ghost = 1, glint = 0, twang = 0}: {u: number} & WireProps) => {
  const e = u * u * (3 - 2 * u);
  const dots = DOT0.map((d0, i) => [lerp(d0[0], DOT1[i][0], e), lerp(d0[1], DOT1[i][1], e)]);
  return (
    <g>
      {/* ghost rings at the start: darker violet dashes so they read on the pale skin at 270 px (D1) */}
      {u > 0 && ghost > 0 && DOT0.map(([x, y], i) => <circle key={`g${i}`} cx={x} cy={y} r={22} fill="none" stroke={GHOST} strokeWidth={5} strokeDasharray="9 7" opacity={ghost} />)}
      {cord > 0 && dots.map(([x, y], i) => { const s = i ? 1 : -1, x0 = NAVEL[0] + s * (SOCKET_R - 2); return <path key={`w${i}`} d={`M ${x0} ${NAVEL[1]} C ${x0 + s * 50} ${NAVEL[1]} ${x + s * twang} ${NAVEL[1] + (y - NAVEL[1]) * 0.15 + twang * 1.5} ${x} ${y}`} fill="none" stroke={NERVE} strokeWidth={13} strokeLinecap="round" {...(cord < 1 ? {pathLength: 1, strokeDasharray: `${cord} 2`} : {})} />; })}
      {/* navel socket: round, amber, two slots; it is the belly button */}
      {glint > 0 && <circle cx={NAVEL[0]} cy={NAVEL[1]} r={SOCKET_R + 14} fill="#fff1dc" fillOpacity={0.55 * glint} stroke="#fff6ea" strokeWidth={4} strokeOpacity={glint} />}
      <circle cx={NAVEL[0]} cy={NAVEL[1]} r={SOCKET_R} fill="#ffb36b" stroke={NERVE} strokeWidth={5} />
      <path d={`M ${NAVEL[0] - 6} ${NAVEL[1] - 7} v 14 M ${NAVEL[0] + 6} ${NAVEL[1] - 7} v 14`} stroke={NERVE} strokeWidth={4} strokeLinecap="round" />
      {pop > 0 && dots.map(([x, y], i) => <circle key={`d${i}`} cx={x} cy={y} r={21} fill={T.dot} stroke={NERVE} strokeWidth={7} {...(pop !== 1 ? {transform: `translate(${x} ${y}) scale(${pop}) translate(${-x} ${-y})`} : {})} />)}
    </g>
  );
};

/** Fix round L3 (28 Nov 2026): the womb is a pear (wide fundus, narrow neck) with a thick soft wall, and the baby is curled: a big bowed head overlapping
 *  the trunk's top, knees drawn up at the trunk's sides with both hands on them, feet crossed below. Arms and legs stay outside the inner area
 *  (kidneys x 458..622, dot paths x 480..600), so nothing crosses the organs or the wires. */
const WOMB = 'M 540 232 C 800 232 940 400 930 600 C 920 800 770 960 610 1012 Q 540 1034 470 1012 C 310 960 160 800 150 600 C 140 400 280 232 540 232 Z';
const limbStroke = (d: string, w: number) => <g><path d={d} fill="none" stroke={T.line} strokeWidth={w + 12} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={T.fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>;

export const InsertTorso = ({slide = 1, push = 1, drift = 0, body = 1, breath = 1, kidneys = 1, kidneyPulse = 1, ...wiring}:
  {slide?: number; push?: number; drift?: number; /** womb, baby and navel socket opacity */ body?: number; /** baby scale about the trunk */ breath?: number; kidneys?: number; kidneyPulse?: number} & WireProps) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill={BRAIN.field} />
    <g transform={`translate(540 ${660 - drift}) scale(${push}) translate(-540 -660)`}>
      <g opacity={body}>
      {/* womb: pear, thick soft wall, a lighter fluid sheen top left */}
      <path d={WOMB} fill={T.womb} fillOpacity={0.38} stroke="#c98f88" strokeWidth={28} strokeOpacity={0.55} strokeLinejoin="round" />
      <path d={WOMB} fill="none" stroke="#e7b3aa" strokeWidth={5} strokeOpacity={0.9} />
      <ellipse cx={400} cy={380} rx={120} ry={60} fill="#ffffff" fillOpacity={0.07} transform="rotate(-30 400 380)" />
      <g {...(breath !== 1 ? {transform: `translate(540 745) scale(${breath}) translate(-540 -745)`} : {})}>
      {/* baby trunk (D1: longer, y 530..960, so the organs sit at waist level, well below the chin) */}
      <ellipse cx={540} cy={745} rx={165} ry={215} fill={T.fill} stroke={T.line} strokeWidth={6} />
      {/* knees drawn up at the trunk's lower sides, feet crossed below (D1: lower and further out, clear of the dots' hip positions) */}
      <ellipse cx={392} cy={922} rx={60} ry={86} transform="rotate(-24 392 922)" fill={T.fill} stroke={T.line} strokeWidth={6} />
      <ellipse cx={688} cy={922} rx={60} ry={86} transform="rotate(24 688 922)" fill={T.fill} stroke={T.line} strokeWidth={6} />
      <ellipse cx={514} cy={978} rx={44} ry={22} transform="rotate(12 514 978)" fill={T.fill} stroke={T.line} strokeWidth={6} />
      <ellipse cx={566} cy={982} rx={44} ry={22} transform="rotate(-12 566 982)" fill={T.fill} stroke={T.line} strokeWidth={6} />
      {/* arms down the trunk's outer sides, elbows out, hands on the knees */}
      {limbStroke('M 410 578 Q 346 700 362 846', 30)}
      {limbStroke('M 670 578 Q 734 700 718 846', 30)}
      <circle cx={364} cy={856} r={22} fill={T.fill} stroke={T.line} strokeWidth={5} />
      <circle cx={716} cy={856} r={22} fill={T.fill} stroke={T.line} strokeWidth={5} />
      {/* big head, bowed forward onto the chest (overlaps the trunk's top by 25 px); eyes closed, low on the face */}
      <circle cx={540} cy={430} r={125} fill={T.fill} stroke={T.line} strokeWidth={6} />
      <ellipse cx={418} cy={445} rx={16} ry={26} fill={T.fill} stroke={T.line} strokeWidth={5} />
      <ellipse cx={662} cy={445} rx={16} ry={26} fill={T.fill} stroke={T.line} strokeWidth={5} />
      <path d="M 492 467 q 16 12 32 0 M 556 467 q 16 12 32 0" fill="none" stroke="#7a6052" strokeWidth={5} strokeLinecap="round" />
      <path d="M 532 503 q 8 5 16 0" fill="none" stroke="#7a6052" strokeWidth={4} strokeLinecap="round" />
      </g>
      </g>
      {/* inside the trunk (D1): no midline; kidneys at waist level, then the navel socket, cords and dots */}
      <Kidney x={470} y={670} flip={-1} draw={kidneys} pulse={kidneyPulse} />
      <Kidney x={610} y={670} flip={1} draw={kidneys} pulse={kidneyPulse} />
      <g opacity={body}><Wiring u={slide} {...wiring} /></g>
    </g>
  </svg>
);

/** VD51-12 fallback (T2 for comparison): adult torso outline, the dots low, a baby badge with a dotted leader to the high start position. */
export const AdultTorso = () => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill={BRAIN.field} />
    <path d="M 400 260 Q 540 230 680 260 Q 760 300 740 420 L 720 700 Q 712 860 660 960 L 420 960 Q 368 860 360 700 L 340 420 Q 320 300 400 260 Z" fill={T.fill} stroke={T.line} strokeWidth={6} />
    <path d="M 540 300 V 900" stroke="#9c7f72" strokeWidth={5} strokeDasharray="12 10" />
    <Kidney x={470} y={540} flip={-1} /><Kidney x={610} y={540} flip={1} />
    <Plug x={540} y={590} />
    {[[490, 930], [590, 930]].map(([x, y], i) => <g key={i}><path d={`M ${540 + (i ? 5 : -5)} 596 Q ${(540 + x) / 2 + (i ? 16 : -16)} ${(596 + y) / 2} ${x} ${y}`} fill="none" stroke={T.wire} strokeWidth={3} /><circle cx={x} cy={y} r={13} fill={T.dot} stroke="#3b2a22" strokeWidth={3} /></g>)}
    {[[468, 604], [612, 604]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="none" stroke={T.dot} strokeWidth={2.5} strokeDasharray="3 5" />)}
    {/* baby badge: "before birth" without words */}
    <circle cx={860} cy={420} r={80} fill={T.womb} fillOpacity={0.5} stroke={T.line} strokeWidth={5} />
    <circle cx={860} cy={392} r={30} fill={T.fill} stroke={T.line} strokeWidth={4} /><ellipse cx={860} cy={455} rx={34} ry={38} fill={T.fill} stroke={T.line} strokeWidth={4} />
    <path d="M 784 446 Q 700 520 628 596" fill="none" stroke={T.line} strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
  </svg>
);
