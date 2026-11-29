// EDU-EP53-SHORT W5.2 easy batch E1 screen layers (Boss, 29 Nov 2026): crisp SVG layers over the painted picture (screen px, 1080 x 1920),
// put on a `LookDef.overlay`. No letters on anything.

/** Mom's theory doodle (B02-SH07, burst in B03-SH01): black ink on a cream bubble, an orange slice and a mint leaf crossing two little
 *  swords. `cx`, `cy` bubble centre; 170 x 160 px at `k` 1; tail down to `tail`. A cartoon theory, never painted like the set. */
export const TheoryDoodle = ({cx, cy, k = 1, o = 1, tail}: {cx: number; cy: number; k?: number; o?: number; tail?: [number, number]}) => {
  if (k <= 0.02 || o <= 0.02) return null;
  const ink = '#2a2420', cream = '#fff6dc';
  const sword = (a: number) => (
    <g transform={`rotate(${a})`} stroke={ink} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" fill={cream}>
      <path d="M -4 22 L -4 -38 L 0 -48 L 4 -38 L 4 22 Z" />
      <path d="M -14 22 L 14 22" fill="none" strokeWidth={6} />
      <path d="M 0 22 L 0 40" fill="none" strokeWidth={6} />
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}} opacity={o}>
      {tail && <path d={`M ${cx - 6} ${cy + 55 * k} L ${tail[0]} ${tail[1]} L ${cx + 36 * k} ${cy + 60 * k} Z`} fill={cream} stroke={ink} strokeWidth={4} strokeLinejoin="round" />}
      <g transform={`translate(${cx},${cy}) scale(${k})`}>
        <ellipse rx={85} ry={80} fill={cream} stroke={ink} strokeWidth={5} />
        <g transform="translate(0,8)">{sword(38)}{sword(-38)}</g>
        {/* orange slice, left */}
        <g transform="translate(-42,-4) rotate(-12)" stroke={ink} strokeWidth={3} fill={cream}>
          <circle r={29} /><circle r={21} fill="none" />
          {[0, 60, 120].map((a) => <path key={a} d="M -21 0 L 21 0" transform={`rotate(${a})`} fill="none" />)}
        </g>
        {/* mint leaf, right */}
        <g transform="translate(43,-2) rotate(28)" stroke={ink} strokeWidth={3} fill={cream} strokeLinejoin="round">
          <path d="M 0 -34 L 8 -26 L 16 -22 L 15 -13 L 23 -6 L 18 2 L 22 12 L 12 16 L 10 26 L 0 31 L -10 26 L -12 16 L -22 12 L -18 2 L -23 -6 L -15 -13 L -16 -22 L -8 -26 Z" />
          <path d="M 0 -24 L 0 40 M 0 -8 L 12 -18 M 0 -8 L -12 -18 M 0 8 L 12 -1 M 0 8 L -12 -1" fill="none" />
        </g>
        <path d="M -8 -62 L -12 -72 M 4 -62 L 6 -74 M 16 -58 L 24 -68" stroke={ink} strokeWidth={4} strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
};

/** Three different unbranded toothpaste tubes (B03-SH02): blue-and-white, red-striped white, pale yellow; 360 px long, cap down, 15 deg
 *  tilt, centres `xs` at y 760. */
export const Tubes = ({xs, y = 760}: {xs: number[]; y?: number}) => {
  const body = 'M -56 -168 L 56 -168 L 50 -40 Q 46 90 30 122 L -30 122 Q -46 90 -50 -40 Z';
  const art = [
    <g key="b"><rect x={-60} y={-170} width={120} height={300} fill="#ffffff" /><path d="M -60 -60 Q -30 -90 0 -60 T 60 -60 L 60 130 L -60 130 Z" fill="#2f78c8" /><path d="M -60 -30 Q -30 -60 0 -30 T 60 -30" stroke="#9fd0f4" strokeWidth={12} fill="none" /><circle cx={0} cy={-112} r={20} fill="#9fd0f4" /></g>,
    <g key="r"><rect x={-60} y={-170} width={120} height={300} fill="#fbf7f2" />{[-1, 0, 1].map((i) => <path key={i} d={`M ${i * 30 - 6} -170 L ${i * 30 + 10} -170 L ${i * 22 + 7} 130 L ${i * 22 - 6} 130 Z`} fill="#d63a34" />)}</g>,
    <g key="y"><rect x={-60} y={-170} width={120} height={300} fill="#ffe89a" />{[[-18, -100, 15], [16, -62, 10], [-8, -20, 20], [22, 26, 8], [-20, 50, 9]].map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} fill="#fffbe6" stroke="#e0b93a" strokeWidth={4} />)}</g>,
  ];
  const cap = ['#1f5a9c', '#b82a26', '#d9a824'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      {xs.map((x, i) => (
        <g key={i} transform={`translate(${x},${y}) rotate(15)`}>
          <ellipse cx={14} cy={178} rx={50} ry={12} fill="rgba(40,50,60,0.22)" />
          <clipPath id={`tube53-${i}`}><path d={body} /></clipPath>
          <g clipPath={`url(#tube53-${i})`}>{art[i]}<rect x={20} y={-170} width={18} height={300} fill="#ffffff" opacity={0.35} /></g>
          <path d={body} fill="none" stroke="#3a4650" strokeWidth={4} strokeLinejoin="round" />
          {/* crimped tail */}
          <rect x={-58} y={-188} width={116} height={22} fill="#e8ecee" stroke="#3a4650" strokeWidth={4} />
          {Array.from({length: 11}, (_, k) => <path key={k} d={`M ${-48 + k * 9.6} -185 L ${-48 + k * 9.6} -169`} stroke="#8a969e" strokeWidth={2.5} />)}
          {/* ribbed cap */}
          <rect x={-30} y={122} width={60} height={50} rx={8} fill={cap[i]} stroke="#3a4650" strokeWidth={4} />
          {[-18, -6, 6, 18].map((xx) => <path key={xx} d={`M ${xx} 128 L ${xx} 166`} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={3} />)}
        </g>
      ))}
    </svg>
  );
};

/** Picture-stage vignette, `k` is the board's strength (0.18 = about 36 % dark at the corners). */
export const Vignette = ({k}: {k: number}) => (k <= 0 ? null : <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 75% 60% at 50% 40%, rgba(20,12,6,0) 45%, rgba(20,12,6,${Math.min(1, k * 2)}) 100%)`}} />);
