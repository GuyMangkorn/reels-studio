import type {ReactNode} from 'react';

// EDU-EP50 INSERT-SKIN (Film, W3.1 look frame LF-SKIN, 28 Nov 2026; EDU-EP50-BRIEF-R1 "Set plans" INSERT-SKIN, VD50-06). A flat schematic cutaway of
// chameleon skin in screen px (1080 x 1920, origin top-left): a 3/4 slab cut open like a cake slice, the green surface strip on top, the yellow layer, and
// 5 x 7 equal hexagonal crystals. Binding (research findings 3-4, FC05): light is reflected, never emitted: one white arrow in from the upper left, one
// arrow bounced off the crystals to the upper right, no glow, halo or particles; crystals keep their 46 px size and only the pitch grows (70 -> 92 px).
// Wordless (Q2 recommendation): the chips and arrows carry the sum, the captions carry the words. Boss drives the props per frame for B03-SH03..SH05.
// W5.2 easy batch (28 Nov 2026, viewer-check minor notes): deeper ground and darker outline behind the crystals; a larger "at first" inset (Ø200, was
// Ø140) kept clear of the bounce arrow; per-frame props `open`, `pulse`, `tick`, `blueFade` and `hole` (the inset is the plate's own canvas, seen
// through a circular hole, so the shot needs no second canvas).

export const SKIN = {
  page: '#f6f0e2', field: '#22382a', yellow: '#f2cf3a', crystalFill: '#f7f9fb', crystalLine: '#46617d', crystalBed: '#a7b9cc',
  green: '#5aa23a', blue: '#3a78d0', orange: '#f2a12a', ink: '#5b5346', epidermis: '#efe2cf', dermis: '#d9c7ad',
};
const SLAB = {x0: 90, x1: 840, top: 330, bottom: 1000, back: 250, dx: 24};
const GRID = {cx: 465, cy: 730, cols: 7, rows: 5, size: 46};
/** The "at first" inset circle (before the push): diameter and centre, px. */
export const INSET_CIRCLE = {d: 200, cx: 905, cy: 318};
/** Screen position of the inset circle at a push scale (about the slab centre 465, 665). */
export const insetAt = (push: number) => ({cx: 465 + (INSET_CIRCLE.cx - 465) * push, cy: 665 + (INSET_CIRCLE.cy - 665) * push, d: INSET_CIRCLE.d * push});

const mix = (a: string, b: string, t: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [A, B] = [h(a), h(b)];
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
/** The bounced colour along the brief's ramp blue -> green -> yellow-orange (spread 0 rest .. 1 display). */
export const bounceColour = (spread: number) => (spread < 0.5 ? mix(SKIN.blue, SKIN.green, spread * 2) : mix(SKIN.green, SKIN.orange, spread * 2 - 1));

const hex = (cx: number, cy: number, d: number) => Array.from({length: 6}, (_, i) => { const a = (Math.PI / 3) * i; return `${(cx + (d / 2) * Math.cos(a)).toFixed(1)},${(cy + (d / 2) * Math.sin(a)).toFixed(1)}`; }).join(' ');

/** A flat arrow: grey edge under a coloured core, a triangular head at `to`. */
const Arrow = ({from, to, colour, w = 14}: {from: [number, number]; to: [number, number]; colour: string; w?: number}) => {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]], L = Math.hypot(dx, dy), [ux, uy] = [dx / L, dy / L], hl = w * 2.6, hw = w * 1.7;
  const base: [number, number] = [to[0] - ux * hl, to[1] - uy * hl];
  const head = `${to[0]},${to[1]} ${base[0] - uy * hw},${base[1] + ux * hw} ${base[0] + uy * hw},${base[1] - ux * hw}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <line x1={from[0]} y1={from[1]} x2={base[0]} y2={base[1]} stroke={SKIN.ink} strokeWidth={w + 8} />
      <polygon points={head} fill={SKIN.ink} stroke={SKIN.ink} strokeWidth={8} />
      <line x1={from[0]} y1={from[1]} x2={base[0] + ux * 2} y2={base[1] + uy * 2} stroke={colour} strokeWidth={w} />
      <polygon points={head} fill={colour} />
    </g>
  );
};

export type SkinDiagramProps = {
  /** Crystal centre-to-centre pitch, px: 70 at rest (SH03-SH04), 92 at display (SH05). Size stays 46 px. */
  pitch?: number;
  /** Surface-strip and result-chip colour, 0 green (rest) .. 1 yellow-orange (display). */
  wash?: number;
  /** Bounced-ray colour ramp, 0 blue .. 1 yellow-orange. */
  spread?: number;
  /** Show the incoming and bounced arrows (0..1 drawn length). */
  rays?: number;
  /** Colour-sum chips shown: 0 none, 1 yellow, 2 + blue, 3 = green. */
  chips?: 0 | 1 | 2 | 3;
  /** Picture-stage push scale about the slab centre. */
  push?: number;
  /** The "at first" inset content (a painted still), laid out for a Ø140 x push box and scaled into the `INSET_CIRCLE`. */
  inset?: ReactNode;
  /** The inset is whatever lies UNDER this layer: a circular hole in the diagram, ringed. 0..1 = how far the hole has faded in (page colour over it). */
  hole?: number;
  /** Cutaway drawn open from the top, 0 (surface strip only) .. 1. */
  open?: number;
  /** Yellow layer brightness pulse, 0..1. */
  pulse?: number;
  /** Crystal outline tick (outlines brighten and thicken), 0..1. */
  tick?: number;
  /** Fade of the blue chip and its plus, 0..1. */
  blueFade?: number;
};

export const SkinDiagram = ({pitch = 70, wash = 0, spread = 0, rays = 1, chips = 3, push = 1, inset, hole, open = 1, pulse = 0, tick = 0, blueFade = 0}: SkinDiagramProps) => {
  const {x0, x1, top, bottom, back, dx} = SLAB;
  const surface = mix(SKIN.green, SKIN.orange, wash);
  const scales: ReactNode[] = [];
  for (let r = 0, y = back + 7; y < top - 3; r++, y += 11) {
    const k = (top - y) / (top - back);
    for (let x = x0 + k * dx + (r % 2) * 7 + 4; x < x1 + k * dx - 4; x += 14)
      scales.push(<ellipse key={`${r}-${x}`} cx={x} cy={y} rx={5.6} ry={4} fill={mix(surface, (r + Math.round(x / 14)) % 3 ? '#ffffff' : '#000000', 0.12)} />);
  }
  const fieldScales: ReactNode[] = [];
  for (let r = 0, y = 20; y < 1940; r++, y += 64)
    for (let x = (r % 2) * 40 - 20; x < 1120; x += 80)
      fieldScales.push(<ellipse key={`f${r}-${x}`} cx={x} cy={y} rx={34} ry={27} fill={(r * 3 + Math.round(x / 80)) % 4 ? '#273f2e' : '#1f3428'} />);
  const cells: ReactNode[] = [];
  for (let r = 0; r < GRID.rows; r++)
    for (let c = 0; c < GRID.cols; c++) {
      const [cx, cy] = [GRID.cx + (c - (GRID.cols - 1) / 2) * pitch, GRID.cy + (r - (GRID.rows - 1) / 2) * pitch];
      cells.push(<polygon key={`${r}-${c}`} points={hex(cx, cy, GRID.size)} fill={SKIN.crystalFill} stroke={mix(SKIN.crystalLine, '#ffffff', 0.85 * tick)} strokeWidth={3 + 2.5 * tick} strokeLinejoin="round" />);
    }
  // light path: in from the upper left to the top-left crystals, bounced off toward the upper right (lengths scale with `rays`)
  const hit: [number, number] = [GRID.cx - 2 * pitch - 6, GRID.cy - 2 * pitch - 34];
  const inFrom: [number, number] = [118, 262], outTo: [number, number] = [718, 268];
  const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const inT = Math.min(1, rays * 2), outT = Math.max(0, rays * 2 - 1);
  const chipY = [452, 540, 628];
  const {cx: icx, cy: icy, d: id} = insetAt(push);
  const holed = hole !== undefined, lit = mix(SKIN.yellow, '#ffffff', 0.55 * pulse), cut = top + (bottom - top) * open;
  return (
    <>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      {holed && <mask id="edu50-inset-hole" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}><rect width={1080} height={1920} fill="#fff" /><circle cx={icx} cy={icy} r={id / 2} fill="#000" /></mask>}
      <g mask={holed ? 'url(#edu50-inset-hole)' : undefined}>
      <rect width={1080} height={1920} fill={SKIN.field} />
      {/* the field is Khiao's own flank, pushed past focus (B03-SH03 pushes into it): big soft scales one value step off the field */}
      {fieldScales}
      <g transform={`translate(465 665) scale(${push}) translate(-465 -665)`}>
        <rect x={56} y={196} width={968} height={856} rx={30} fill={SKIN.page} />
        {/* slab: right side face, top (surface strip), front cut face; `open` draws the cutaway open from the top */}
        <clipPath id="edu50-slab-open"><rect x={0} y={0} width={1080} height={cut} /></clipPath>
        <polygon points={`${x0},${top} ${x1},${top} ${x1 + dx},${back} ${x0 + dx},${back}`} fill={surface} />
        {scales}
        <g clipPath={open < 1 ? 'url(#edu50-slab-open)' : undefined}>
          <polygon points={`${x1},${top} ${x1 + dx},${back} ${x1 + dx},${bottom - (top - back)} ${x1},${bottom}`} fill={mix(SKIN.dermis, '#000000', 0.12)} />
          <polygon points={`${x1},360 ${x1 + dx},${360 - (top - back)} ${x1 + dx},${470 - (top - back)} ${x1},470`} fill={mix(lit, '#000000', 0.1)} />
          <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={SKIN.dermis} />
          <rect x={x0} y={top} width={x1 - x0} height={30} fill={SKIN.epidermis} />
          <rect x={x0} y={360} width={x1 - x0} height={110} fill={lit} />
          <rect x={x0} y={482} width={x1 - x0} height={490} fill={SKIN.crystalBed} />
          {cells}
          <polygon points={`${x0},${top} ${x1},${top} ${x1},${bottom} ${x0},${bottom}`} fill="none" stroke={SKIN.ink} strokeWidth={3} strokeLinejoin="round" />
          <polyline points={`${x1 + dx},${back} ${x1 + dx},${bottom - (top - back)} ${x1},${bottom}`} fill="none" stroke={SKIN.ink} strokeWidth={3} strokeLinejoin="round" />
        </g>
        <polyline points={`${x0},${top} ${x0 + dx},${back} ${x1 + dx},${back}`} fill="none" stroke={SKIN.ink} strokeWidth={3} strokeLinejoin="round" />
        <line x1={x1} y1={top} x2={x1 + dx} y2={back} stroke={SKIN.ink} strokeWidth={3} />
        {rays > 0 && <Arrow from={inFrom} to={lerp(inFrom, hit, inT)} colour="#ffffff" />}
        {outT > 0 && <Arrow from={hit} to={lerp(hit, outTo, outT)} colour={bounceColour(spread)} />}
        {/* colour sum: yellow + blue = green (wordless) */}
        {chips >= 1 && <circle cx={915} cy={chipY[0]} r={32} fill={SKIN.yellow} stroke={SKIN.ink} strokeWidth={3} />}
        {chips >= 2 && <g opacity={1 - blueFade} stroke={SKIN.ink} strokeWidth={5} strokeLinecap="round"><line x1={905} y1={496} x2={925} y2={496} /><line x1={915} y1={486} x2={915} y2={506} /></g>}
        {chips >= 2 && <circle opacity={1 - blueFade} cx={915} cy={chipY[1]} r={32} fill={SKIN.blue} stroke={SKIN.ink} strokeWidth={3} />}
        {chips >= 3 && <g stroke={SKIN.ink} strokeWidth={5} strokeLinecap="round"><line x1={904} y1={579} x2={926} y2={579} /><line x1={904} y1={589} x2={926} y2={589} /></g>}
        {chips >= 3 && <circle cx={915} cy={chipY[2]} r={32} fill={surface} stroke={SKIN.ink} strokeWidth={3} />}
      </g>
      </g>
      {holed && <g>
        {hole < 1 && <circle cx={icx} cy={icy} r={id / 2} fill={SKIN.page} opacity={1 - hole} />}
        <circle cx={icx} cy={icy} r={id / 2} fill="none" stroke={SKIN.page} strokeWidth={10 * push} opacity={hole} />
        <circle cx={icx} cy={icy} r={id / 2 + 5 * push} fill="none" stroke={SKIN.ink} strokeWidth={3} opacity={hole} />
      </g>}
    </svg>
    {/* "at first" inset: a painted still clipped to the circle (an HTML layer so a BrushCanvas can sit in it), cream ring and ink edge */}
    {inset && <div style={{position: 'absolute', left: icx - id / 2, top: icy - id / 2, width: id, height: id, borderRadius: '50%', overflow: 'hidden', border: `${8 * push}px solid ${SKIN.page}`, boxShadow: `0 0 0 ${3 * push}px ${SKIN.ink}`, boxSizing: 'content-box', transform: `translate(${-8 * push}px, ${-8 * push}px)`}}><div style={{width: 140 * push, height: 140 * push, position: 'relative', transform: `scale(${id / (140 * push)})`, transformOrigin: '0 0'}}>{inset}</div></div>}
    </>
  );
};
