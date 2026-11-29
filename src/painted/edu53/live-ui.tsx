// EDU-EP53-SHORT LIVE-UI (Film W3.1 look pass, 29 Nov 2026; EDU-EP53-BRIEF-R1 "LIVE-UI layout", VD53-02). Screen px, 1080 x 1920, origin
// top-left. An SVG layer over the painted canvas, never a second brush canvas (DF-20261116-brush-scale-cumulative); it never scales with the
// picture-stage push. LIVE pill x 400-540, y 196-250; viewer pill x 552-700; chat column x 60-560, y 760-1040 (newest at the bottom);
// floating hearts x 760-870. Generic shapes only: no platform logo, name or signature colour beyond the red LIVE pill.

/** `pop` 0..1: the newest bubble's entry (slides up 40 px and fades in; 1 = settled, the default). `heartT`: seconds since a heart burst
 *  started (absent = the static stack of `hearts`): each heart rises 260 px over 1.6 s, swaying, and fades, staggered 0.18 s (W5.2 H1). */
export type LiveUIState = {viewers: string; chat: string[]; hearts?: number; ended?: boolean; pop?: number; heartT?: number;
  /** R1-02: right-align the chat column (right edge x 888) and set the heart burst's start height (default 1030). */
  chatRight?: boolean; heartY?: number;
  /** W5.2 H2 (B03-SH05): the phone's own selfie camera instead of the stream: a thin rounded frame and a shutter dot at the bottom centre (y 1700, below the captions); nothing else. */
  selfie?: boolean};

/** Viewer count text: below 1000 as is, then one decimal and `K` (312, 1.2K, 9.9K). The numbers are story dressing (BOARD-R2). */
export const viewersText = (n: number) => (n < 1000 ? String(Math.round(n)) : `${(Math.floor(n / 100) / 10).toFixed(1)}K`);
/** Chat column of a shot: the bubbles that have arrived by `local` ([[arrival frame, text], ...]) and the newest one's entry. */
export const chatAt = (local: number, ks: [number, string][], popFrames = 5): {chat: string[]; pop: number} => {
  const on = ks.filter(([f]) => local >= f), last = on.length ? on[on.length - 1][0] : -99;
  return {chat: on.map(([, t]) => t), pop: Math.min(1, (local - last) / popFrames)};
};

const Eye = ({x, y}: {x: number; y: number}) => (
  <g transform={`translate(${x},${y})`} fill="none" stroke="#ffffff" strokeWidth={3}>
    <path d="M -14 0 Q 0 -11 14 0 Q 0 11 -14 0 Z" />
    <circle cx={0} cy={0} r={4.5} fill="#ffffff" />
  </g>
);
const Heart = ({x, y, s, o}: {x: number; y: number; s: number; o: number}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} opacity={o} fill="#ff6b8a" stroke="#ffffff" strokeWidth={2}
    d="M 0 8 C -14 -4 -12 -16 -4 -16 C 0 -16 0 -12 0 -10 C 0 -12 0 -16 4 -16 C 12 -16 14 -4 0 8 Z" />
);

export const LiveUI = ({s}: {s: LiveUIState}) => {
  if (s.selfie) return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={34} y={34} width={1012} height={1852} rx={64} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={4} />
      <circle cx={540} cy={1700} r={58} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.9} />
      <circle cx={540} cy={1700} r={44} fill="#ffffff" opacity={0.85} />
    </svg>
  );
  const bubbles = s.chat.slice(-3);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={400} y={196} width={140} height={54} rx={12} fill={s.ended ? '#8a8a8e' : '#ff3b4e'} />
      {s.ended ? <rect x={418} y={213} width={20} height={20} rx={3} fill="#ffffff" /> : <circle cx={426} cy={223} r={8} fill="#ffffff" />}
      <text x={447} y={234} fontFamily="Arial, Helvetica, sans-serif" fontWeight={900} fontSize={30} fill="#ffffff">LIVE</text>
      <rect x={552} y={196} width={148} height={54} rx={12} fill="rgba(20,20,24,0.45)" />
      <Eye x={584} y={223} />
      <text x={608} y={234} fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={28} fill="#ffffff">{s.viewers}</text>
      {bubbles.map((t, i) => {
        const newest = i === bubbles.length - 1, pop = newest ? (s.pop ?? 1) : 1, e = pop * pop * (3 - 2 * pop);
        const y = 1040 - (bubbles.length - i) * 78 + (newest ? (1 - e) * 40 : 0);
        const w = Math.min(500, 120 + t.length * 21);
        const x = s.chatRight ? 888 - w : 60;
        return (
          <g key={i} opacity={newest ? e : 1}>
            <rect x={x} y={y} width={w} height={64} rx={30} fill="rgba(20,20,24,0.45)" />
            <circle cx={x + 32} cy={y + 32} r={16} fill={['#f2c14e', '#7fc8a9', '#9db4ff'][i % 3]} />
            <text x={x + 60} y={y + 44} lang="th" fontFamily="Noto Sans Thai, sans-serif" fontWeight={600} fontSize={36} fill="#ffffff">{t}</text>
          </g>
        );
      })}
      {s.heartT === undefined
        ? Array.from({length: s.hearts ?? 0}, (_, i) => <Heart key={i} x={800 + ((i * 37) % 60)} y={1020 - i * 70} s={1.6 - i * 0.12} o={1 - i * 0.12} />)
        : Array.from({length: s.hearts ?? 0}, (_, i) => {
          const t = (s.heartT! - i * 0.18) / 1.6;
          if (t <= 0 || t >= 1) return null;
          return <Heart key={i} x={815 + ((i * 23) % 40) + Math.sin(t * 6 + i) * 12} y={(s.heartY ?? 1030) - t * 260} s={1.2 + 0.3 * Math.sin(t * Math.PI)} o={t < 0.15 ? t / 0.15 : 1 - Math.max(0, t - 0.6) / 0.4} />;
        })}
    </svg>
  );
};
