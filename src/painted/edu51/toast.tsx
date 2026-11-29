// EDU-EP51-SHORT pairing toast (Boss, W5.2 G2, 28 Nov 2026; EDU-EP51-BOARD-R3 B03-SH02, brief VD51-08, delivery record Film Q2): a screen-space
// UI pop-up beside Jay's head: a white rounded card with a generic pairing icon (two dots joined by signal arcs, not the Bluetooth logo), a
// spinner, then a check. No text, no device name, no face; nothing connects it to his body or the phone. `PairIcon` is shared with the
// B04-SH01 quick-panel tile (G4).

/** Board box (screen px): x 690-1040, y 360-540. */
export const TOAST_BOX = {x0: 690, y0: 360, w: 350, h: 180};
export const TOAST = {card: '#ffffff', ink: '#2b2f36', blue: '#3a86e8', green: '#2fae5a', track: '#d9dde3'};

/** Generic pairing icon centred on (cx, cy), `s` = its half-width in px: two dots with two signal arcs between them, facing each other. */
export const PairIcon = ({cx, cy, s, color = TOAST.blue}: {cx: number; cy: number; s: number; color?: string}) => {
  const d = s * 0.2, w = s * 0.11;
  // each dot sends two arcs toward the other one; the farther arc is the larger (signal spreading)
  const arc = (x: number, r: number, dir: 1 | -1) => `M ${x} ${cy - r} Q ${x + dir * r * 0.7} ${cy} ${x} ${cy + r}`;
  return (
    <g fill="none" stroke={color} strokeWidth={w} strokeLinecap="round">
      <circle cx={cx - s * 0.8} cy={cy} r={d} fill={color} stroke="none" />
      <circle cx={cx + s * 0.8} cy={cy} r={d} fill={color} stroke="none" />
      <path d={arc(cx - s * 0.52, s * 0.2, 1)} /><path d={arc(cx - s * 0.27, s * 0.36, 1)} />
      <path d={arc(cx + s * 0.52, s * 0.2, -1)} /><path d={arc(cx + s * 0.27, s * 0.36, -1)} />
    </g>
  );
};

/**
 * The toast at `box`. `pop` is the scale (0 = gone, the board's 0 -> 1.08 -> 1.0 is the caller's curve) about the card's left edge centre
 * (the side toward his head); `spin` 0..1 turns the spinner (one turn per 0.5); `done` 0..1 crossfades spinner -> check.
 */
export const PairToast = ({box = TOAST_BOX, pop, spin, done}: {box?: {x0: number; y0: number; w: number; h: number}; pop: number; spin: number; done: number}) => {
  if (pop <= 0.01) return null;
  const {x0, y0, w, h} = box, cy = y0 + h / 2, ox = x0, iconX = x0 + h * 0.62, stX = x0 + w - h * 0.5, r = h * 0.2;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${ox} ${cy}) scale(${pop}) translate(${-ox} ${-cy})`}>
        <rect x={x0 + 4} y={y0 + 10} width={w} height={h} rx={h * 0.28} fill="rgba(30,18,10,0.28)" />
        <rect x={x0} y={y0} width={w} height={h} rx={h * 0.28} fill={TOAST.card} stroke="#e4e1da" strokeWidth={3} />
        <circle cx={iconX} cy={cy} r={h * 0.36} fill="#eaf2fd" />
        <PairIcon cx={iconX} cy={cy} s={h * 0.27} />
        {/* spinner: a grey track with a blue quarter arc turning */}
        <g opacity={1 - done}>
          <circle cx={stX} cy={cy} r={r} fill="none" stroke={TOAST.track} strokeWidth={h * 0.07} />
          <path d={`M ${stX} ${cy - r} A ${r} ${r} 0 0 1 ${stX + r} ${cy}`} fill="none" stroke={TOAST.blue} strokeWidth={h * 0.07} strokeLinecap="round"
            transform={`rotate(${spin * 720} ${stX} ${cy})`} />
        </g>
        {/* check: a green disc with a white tick, popping slightly */}
        <g opacity={done} transform={`translate(${stX} ${cy}) scale(${0.7 + 0.3 * done}) translate(${-stX} ${-cy})`}>
          <circle cx={stX} cy={cy} r={r * 1.25} fill={TOAST.green} />
          <path d={`M ${stX - r * 0.6} ${cy + r * 0.02} L ${stX - r * 0.15} ${cy + r * 0.5} L ${stX + r * 0.65} ${cy - r * 0.45}`} fill="none" stroke="#ffffff" strokeWidth={h * 0.075} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* a short dotted link between icon and status (the pairing itself, inside the card only) */}
        {[0, 1, 2].map((i) => <circle key={i} cx={iconX + h * 0.55 + i * (stX - iconX - h * 0.85) / 2} cy={cy} r={h * 0.035} fill={done > 0.5 ? TOAST.green : TOAST.track} />)}
      </g>
    </svg>
  );
};
