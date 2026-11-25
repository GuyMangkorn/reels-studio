import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * EDU-EP45 DG-PUSH (VD45-10, SH08): flat SVG, pure function of the shot frame `f`. The shoe pushes the floor back (grey arrow, screen left);
 * from the second beat the floor's arrow pushes the foot forward (red, screen right). Arrows 160 px long, 11 px ink, as the cards.
 */
const INK = '#18161e';
/** A block arrow with its tail at (x, y), `len` px long, pointing `dir` (+1 right, -1 left). */
const Arrow = ({x, y, dir, color, len = 160, grow = 1}: {x: number; y: number; dir: 1 | -1; color: string; len?: number; grow?: number}) => {
  const l = len * grow, h = 46, b = 21, n = Math.min(64, l), s = (v: number) => x + dir * v;
  return <path d={`M${s(0)} ${y - b}L${s(l - n)} ${y - b}L${s(l - n)} ${y - h}L${s(l)} ${y}L${s(l - n)} ${y + h}L${s(l - n)} ${y + b}L${s(0)} ${y + b}Z`} fill={color} stroke={INK} strokeWidth={11} strokeLinejoin="round"/>;
};
const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
/** A one-off pulse 1 -> 1.12 -> 1 over 8 f from `f0`. */
const pulse = (f: number, f0: number) => 1 + 0.12 * Math.sin(Math.PI * clamp01((f - f0) / 8));
/** Scale a group about (cx, cy). */
const about = (cx: number, cy: number, k: number) => `translate(${cx} ${cy}) scale(${k.toFixed(4)}) translate(${-cx} ${-cy})`;
/**
 * `look` = look frame L6 (unchanged). `sh08` (SCENES-R2): grey arrow grows on l17 ("พื้นต่างหาก"), red on l42 ("ดัน"), both pulse once at l52, zoom 1.00 -> 1.04 over l0-68.
 * `sh09`: the SH08 end state; l21 ("พื้น") the red arrow carries a tiny suitcase (hard change), l35 ("ลาออก") it hops off to screen right (6 f hops), out of frame by l59;
 * the shoe flaps in place l35-69. The zoom of the shot pair is about (540, 1000) so the floor slab stays above y 1060.
 */
export type PushMode = 'look' | 'sh08' | 'sh09';
const SH08_END = 68;
export const PushDiagram = ({f, mode = 'look'}: {f: number; mode?: PushMode}) => {
  const look = mode === 'look', s9 = mode === 'sh09';
  const a = look ? ease(f / 8) : s9 ? 1 : ease((f - 17) / 6), b = look ? ease((f - 16) / 8) : s9 ? 1 : ease((f - 42) / 6);
  const z = look ? 1 + 0.0006 * f : 1 + (0.04 * Math.min(s9 ? SH08_END : f, SH08_END)) / SH08_END;
  const nudge = look ? 10 * Math.sin(Math.max(0, f - 16) / 9) * b : 10 * Math.sin(Math.max(0, (s9 ? SH08_END : f) - 42) / 9) * b;
  const p = mode === 'sh08' ? pulse(f, 52) : 1;
  const hop = s9 ? Math.max(0, f - 35) : 0, redX = 170 + nudge + (s9 ? (930 * Math.min(hop, 24)) / 24 : 0), redY = 866 - (s9 && hop > 0 ? 70 * Math.abs(Math.sin((Math.PI * hop) / 6)) : 0);
  const flap = s9 && f >= 35 ? -7 * Math.abs(Math.sin((Math.PI * (f - 35)) / 8)) : 0, bag = s9 && f >= 21, red = b > 0 && (!s9 || f < 59);
  return <AbsoluteFill style={{background: '#fdfcf8'}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920"><g transform={about(540, look ? 700 : 1000, z)}>
      {/* the floor: one slab in section, its top at y 930; everything ends at y 1050 */}
      <rect x={-40} y={930} width={1160} height={112} fill="#c3c9bf" stroke={INK} strokeWidth={11}/>
      {[70, 290, 510, 730, 950].map((x) => <path key={x} d={`M${x} 938l-34 96`} stroke="#9aa39a" strokeWidth={9} strokeLinecap="round"/>)}
      {/* leg, trouser hem and the big brown shoe (the shoe flaps about its heel in SH09) */}
      <g transform={`translate(${nudge.toFixed(2)} 0)`}>
        <path d="M352 330Q360 500 372 610L520 606Q540 470 560 330Z" fill="#3f5f78" stroke={INK} strokeWidth={11} strokeLinejoin="round"/>
        <path d="M366 572L528 566L524 616L372 622Z" fill="#4f7390" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
        <g transform={`rotate(${flap.toFixed(2)} 372 926)`}>
          <path d="M374 622Q356 700 344 782Q336 850 360 876L860 876Q884 822 820 780Q700 752 618 694Q560 664 524 616Z" fill="#8a5a34" stroke={INK} strokeWidth={12} strokeLinejoin="round"/>
          <path d="M344 872Q340 918 372 926L846 926Q892 922 872 870Z" fill="#5d3a20" stroke={INK} strokeWidth={11} strokeLinejoin="round"/>
          <path d="M694 742Q690 806 720 872M372 760Q430 780 476 760" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round"/>
          {[[566, 664], [604, 694], [648, 722]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-34 34`} stroke="#f3efe4" strokeWidth={12} strokeLinecap="round"/>)}
        </g>
      </g>
      {a > 0 && <g transform={about(610, 987, p)}><Arrow x={690} y={987} dir={-1} color="#9aa0a6" grow={a}/></g>}
      {red && <g transform={about(redX + 80, redY, p)}>
        <Arrow x={redX} y={redY} dir={1} color="#d23a32" grow={b}/>
        {/* the tiny suitcase rides on the shaft */}
        {bag && <g transform={`translate(${(redX + 22).toFixed(1)} ${redY - 21 - 50})`}>
          <path d="M18 2 L18 -10 Q18 -16 24 -16 L44 -16 Q50 -16 50 -10 L50 2" fill="none" stroke={INK} strokeWidth={7}/>
          <rect x={0} y={0} width={68} height={50} rx={8} fill="#c58a3c" stroke={INK} strokeWidth={8}/>
          <path d="M22 4 L22 46 M46 4 L46 46" stroke="#8a5a2a" strokeWidth={6}/>
        </g>}
      </g>}
    </g></svg>
  </AbsoluteFill>;
};

/**
 * DG-TRIO (SH15, SCENES-R2): three panels pop, knot l0 ("ปม"), nail l10 ("ตะปู"), nut l30 ("น็อต"), each with two tiny friction arrows facing each other at the
 * grip; l42 ("ยึด") the arrows fade; from l63 ("ความฝืด") each gives a little: the knot loop slackens, the nail creeps out 18 px, the nut turns a quarter.
 * Zoom 1.00 -> 1.03 about (540, 1000). Nothing falls; every ink stays above y 1000.
 */
const PANEL_Y0 = 400, PANEL_Y1 = 960, PANEL_W = 316, PANEL_X = [26, 382, 738];
const Tiny = ({x, y, dir}: {x: number; y: number; dir: 1 | -1}) => <Arrow x={x} y={y} dir={dir} color="#d23a32" len={46}/>;
const Facing = ({cx, y, gap, op}: {cx: number; y: number; gap: number; op: number}) => op <= 0 ? null : <g opacity={op.toFixed(3)} transform={about(cx, y, 0.75)}>
  <Tiny x={cx - gap - 46} y={y} dir={1}/><Tiny x={cx + gap + 46} y={y} dir={-1}/></g>;
/** A tan rope with twist marks (a darker dash along it). */
const Rope = ({d}: {d: string}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={40}/><path d={d} stroke="#dcbb7c" strokeWidth={26}/>
  <path d={d} stroke="#a9824a" strokeWidth={26} strokeDasharray="5 13" strokeLinecap="butt"/></g>;
export const TrioDiagram = ({f}: {f: number}) => {
  const z = 1 + (0.03 * Math.min(f, 79)) / 79, fade = 1 - clamp01((f - 42) / 8), give = ease((f - 63) / 10);
  const pop = (f0: number) => ({k: 0.6 + 0.4 * ease((f - f0 + 1) / 6), o: clamp01((f - f0 + 1) / 3)});
  const panel = (i: number, f0: number, body: ReactNode) => {
    if (f < f0) return null;
    const {k, o} = pop(f0), x = PANEL_X[i], cx = x + PANEL_W / 2, cy = (PANEL_Y0 + PANEL_Y1) / 2;
    return <g key={i} opacity={o.toFixed(3)} transform={about(cx, cy, k)}>
      <rect x={x} y={PANEL_Y0} width={PANEL_W} height={PANEL_Y1 - PANEL_Y0} rx={28} fill="#ffffff" stroke={INK} strokeWidth={10}/>{body}</g>;
  };
  // knot (cx 184): a rope across the panel with an overhand knot in the middle (loop up, the end back through); the loop widens with `give`
  const s = 18 * give, k0 = 184;
  const knot = `M${k0 - 128} 760 C${k0 - 70} 760 ${k0 - 20} 750 ${k0 + 12} 700 C${k0 + 46 + s} ${640 - s} ${k0 + 14 + s} ${574 - s} ${k0 - 26} ${590 - s} C${k0 - 66 - s} ${606 - s} ${k0 - 58 - s} 672 ${k0 - 14} 712 C${k0 + 24} 748 ${k0 + 70} 760 ${k0 + 128} 760`;
  const knotTop = `M${k0 - 48 - s * 0.6} 660 C${k0 - 30} 690 ${k0 - 6} 716 ${k0 + 14} 740`;
  // nail (cx 540): wood block, nail head and shank above the wood, creeping out 18 px
  const n0 = 540, up = -18 * give;
  // nut (cx 896): the bolt end seen head-on, a hex nut on it with one notch; a quarter turn with `give`
  const u0 = 896, rot = 90 * give, hex = Array.from({length: 6}, (_, i) => { const t = (Math.PI / 3) * i + Math.PI / 6; return `${(u0 + 92 * Math.cos(t)).toFixed(1)} ${(680 + 92 * Math.sin(t)).toFixed(1)}`; }).join(' ');
  return <AbsoluteFill style={{background: '#fdfcf8'}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920"><g transform={about(540, 1000, z)}>
      {panel(0, 0, <g><Rope d={knot}/><Rope d={knotTop}/><Facing cx={k0 - 10} y={690} gap={40} op={fade}/></g>)}
      {panel(1, 10, <g>
        <g transform={`translate(0 ${up.toFixed(2)})`}>
          <rect x={n0 - 9} y={600} width={18} height={140} fill="#9aa0a6" stroke={INK} strokeWidth={7}/>
          <rect x={n0 - 52} y={584} width={104} height={22} rx={6} fill="#b9bec4" stroke={INK} strokeWidth={8}/>
        </g>
        <rect x={n0 - 128} y={720} width={256} height={170} rx={10} fill="#c9925a" stroke={INK} strokeWidth={10}/>
        <path d={`M${n0 - 104} 760 Q${n0 - 30} 748 ${n0 + 40} 768 T${n0 + 104} 762 M${n0 - 104} 820 Q${n0 - 20} 836 ${n0 + 50} 816 T${n0 + 104} 826 M${n0 - 90} 864 Q${n0} 856 ${n0 + 96} 868`} fill="none" stroke="#8a5a2a" strokeWidth={6} strokeLinecap="round"/>
        <rect x={n0 - 9} y={720 + 5} width={18} height={70} fill="#9aa0a6" opacity={0.35}/>
        <Facing cx={n0} y={800} gap={22} op={fade}/></g>)}
      {panel(2, 30, <g>
        <g transform={`rotate(${rot.toFixed(2)} ${u0} 680)`}>
          <polygon points={hex} fill="#b9bec4" stroke={INK} strokeWidth={10} strokeLinejoin="round"/>
          <path d={`M${u0} ${680 - 80} L${u0} ${680 - 58}`} stroke={INK} strokeWidth={9} strokeLinecap="round"/>
        </g>
        <circle cx={u0} cy={680} r={44} fill="#8e949a" stroke={INK} strokeWidth={9}/>
        {[30, 20].map((r) => <circle key={r} cx={u0} cy={680} r={r} fill="none" stroke="#5f666d" strokeWidth={5}/>)}
        <Facing cx={u0} y={680} gap={60} op={fade}/></g>)}
    </g></svg>
  </AbsoluteFill>;
};
