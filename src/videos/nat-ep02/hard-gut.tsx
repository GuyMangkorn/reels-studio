import {useId} from 'react';
import {compose, cssMatrix, EASE, scaleAbout, translate, type Mat} from '../../photo/kit/camera';
import {clamp01, mixHex, ramp} from './hard-rig';
import {cumulative, pointAtLen, type Pt} from './hard-tapes';

/**
 * Animated gut card (Boss W5.2; scene sheets B02-SH01..SH04 and B03-SH03; VD06/VD07). One component, every state a pure function of the
 * composition frame `g`: a round lump travels the tube and squares up into a rounded cube inside the banded end (corner radius 50% -> 18%,
 * a rounded-rect tween, never a free shape, so it cannot read as an exit), stiff bands darken, soft bands lighten, three squeeze pulses,
 * corner firm-up 18% -> 12%, droplets from the walls, dry state. The card is a drawn icon: tube ends are cropped by the card edge.
 */
export const CARD = {x: 70, y: 650, w: 940, h: 1050};
export const CARD_CENTRE = {x: CARD.x + CARD.w / 2, y: CARD.y + CARD.h / 2};

const quad = (p0: Pt, c: Pt, p1: Pt, n = 14): Pt[] => Array.from({length: n}, (_, i) => {
  const t = (i + 1) / n;
  return {x: (1 - t) ** 2 * p0.x + 2 * t * (1 - t) * c.x + t * t * p1.x, y: (1 - t) ** 2 * p0.y + 2 * t * (1 - t) * c.y + t * t * p1.y};
});
const P = (x: number, y: number): Pt => ({x, y});
/** The looks.tsx `TUBE` path as a polyline (curves sampled). */
export const TUBE_D = 'M 250 560 V 760 Q 250 840 330 840 H 760 Q 860 840 860 940 Q 860 1040 760 1040 H 330 Q 230 1040 230 1140 Q 230 1240 330 1240 H 760 Q 860 1240 860 1340 Q 860 1440 760 1440 H 0';
export const TUBE: Pt[] = [
  P(250, 560), P(250, 760), ...quad(P(250, 760), P(250, 840), P(330, 840)), P(760, 840),
  ...quad(P(760, 840), P(860, 840), P(860, 940)), ...quad(P(860, 940), P(860, 1040), P(760, 1040)), P(330, 1040),
  ...quad(P(330, 1040), P(230, 1040), P(230, 1140)), ...quad(P(230, 1140), P(230, 1240), P(330, 1240)), P(760, 1240),
  ...quad(P(760, 1240), P(860, 1240), P(860, 1340)), ...quad(P(860, 1340), P(860, 1440), P(760, 1440)), P(0, 1440),
];
const CUM = cumulative(TUBE);
const LEN_760 = CUM[TUBE.findIndex((p, i) => i > 0 && p.x === 760 && p.y === 1440 && TUBE[i - 1].x !== 760)];
/** Path length at which the lump rests: x 330 on the last row (inside the banded end x 110..630). */
export const LUMP_END = LEN_760 + (760 - 330);
const TUBE_LEN = CUM.at(-1) ?? 0;

export const BANDS = Array.from({length: 10}, (_, k) => ({x0: 110 + k * 52, stiff: k % 2 === 0}));
const CUBE = 72, CUBE_AT = {x: 330, y: 1440};

// ---- keyed times on the composition clock g (scene sheets)
export const T = {lumpIn: 525, lumpAt: 567, morphEnd: 579, stiff: 712, soft: 735, squeeze: [774, 783, 792] as const, firm: 801, dropFrom: 1028, dryFrom: 1064, dryEnd: 1078, crack: 1078};

/** Cube corner radius as a fraction of its side (0.5 = a circle). */
export const cubeRadius = (g: number) => g < T.lumpAt ? 0.5 : g < T.morphEnd ? 0.5 + (0.18 - 0.5) * EASE.easeInOutSine(ramp(g, T.lumpAt, T.morphEnd)) : g < T.firm ? 0.18 : 0.18 + (0.12 - 0.18) * EASE.easeOutCubic(ramp(g, T.firm, T.firm + 4));
export const lumpPos = (g: number): Pt => pointAtLen(TUBE, LUMP_END * EASE.easeInOutSine(ramp(g, T.lumpIn, T.lumpAt)));
/** Band fills: stiff darken at g712 over 6 f, soft lighten at g735 over 6 f (held). */
export const stiffFill = (g: number) => mixHex('#c4706a', '#9a4742', ramp(g, T.stiff, T.stiff + 6));
export const softFill = (g: number) => mixHex('#f6d3cc', '#fff0eb', ramp(g, T.soft, T.soft + 6));
/** Squeeze weight 0..1 of band k at g: a window three bands wide runs left -> right over 12 f for each of the three pulses. */
export const squeezeWeight = (g: number, k: number) => {
  const x = BANDS[k].x0 + 26;
  let w = 0;
  for (const s of T.squeeze) {
    const t = g - s;
    if (t < 0 || t > 12) continue;
    const c = 188 + (552 - 188) * (t / 12);
    w = Math.max(w, clamp01(1 - Math.abs(x - c) / 104));
  }
  return w;
};
const dryFill = (g: number) => mixHex('#7a5638', '#a8865f', ramp(g, T.dryFrom, T.dryEnd));

/** Droplets (B03-SH03): 28 seeded teardrops on the tube walls from g1028, grow 6 f, fall 40 px with gravity over 20 f, fade. */
const frac = (v: number) => v - Math.floor(v);
export const DROPS = Array.from({length: 28}, (_, i) => {
  const born = 1028 + Math.round((i * 47) / 27), f = frac(i * 0.6180339 + 0.13), len = 110 + f * (LUMP_END - 110 - 40);
  const p = pointAtLen(TUBE, len), side = i % 2 ? 1 : -1;
  return {born, x: p.x - p.ty * 56 * side, y: p.y + p.tx * 56 * side, h: 14 + ((i * 5) % 9)};
});
const Drop = ({g, d}: {g: number; d: (typeof DROPS)[number]}) => {
  const a = g - d.born;
  if (a < 0 || a >= 26) return null;
  const grow = clamp01(a / 6), u = clamp01((a - 6) / 20), r = (d.h / 2.4) * grow;
  const y = d.y + 40 * u * u, o = a < 6 ? 1 : 1 - u;
  return <path transform={`translate(${d.x} ${y})`} d={`M 0 ${-r * 1.6} C ${r * 0.5} ${-r * 0.6} ${r} ${r * 0.1} 0 ${r} C ${-r} ${r * 0.1} ${-r * 0.5} ${-r * 0.6} 0 ${-r * 1.6} Z`} fill="#4fb0e6" stroke="#1f6fa8" strokeWidth={2.5} opacity={o}/>;
};

/** The card drawing in card space (tube, bands, lump/cube, droplets, crackle), clipped by `clip`. */
export const GutArt = ({g, clip, drops = false}: {g: number; clip: string; drops?: boolean}) => {
  const r = cubeRadius(g), traveling = g >= T.lumpIn;
  const pos = g >= T.lumpAt ? CUBE_AT : lumpPos(g);
  const fill = dryFill(g), stiff = stiffFill(g), soft = softFill(g);
  return <g clipPath={`url(#${clip})`} fill="none">
    <path d={TUBE_D} stroke="#8a4b45" strokeWidth={112} strokeLinejoin="round"/>
    <path d={TUBE_D} stroke="#f0b7ad" strokeWidth={96} strokeLinejoin="round"/>
    <rect x={BANDS[0].x0} y={1440 - 64} width={520} height={128} fill="#fff4e0"/>
    {BANDS.map((b, k) => {
      const w = squeezeWeight(g, k), h = 96 * (1 - 0.22 * w);
      return <g key={k}>
        <rect x={b.x0} y={1440 - (h + 16) / 2} width={52} height={h + 16} fill="#8a4b45"/>
        <rect x={b.x0} y={1440 - h / 2} width={52} height={h} fill={b.stiff ? stiff : soft}/>
      </g>;
    })}
    {BANDS.map((b, k) => k > 0 ? <line key={k} x1={b.x0} x2={b.x0} y1={1440 - 40} y2={1440 + 40} stroke="#8a4b45" strokeWidth={4} opacity={0.5}/> : null)}
    {traveling ? <g>
      <rect x={pos.x - CUBE / 2} y={pos.y - CUBE / 2} width={CUBE} height={CUBE} rx={CUBE * r} fill={fill} stroke="#4f3622" strokeWidth={4}/>
      <path d={`M ${pos.x - 26} ${pos.y - 20} Q ${pos.x - 18} ${pos.y - 28} ${pos.x - 8} ${pos.y - 28}`} stroke="#a8865f" strokeWidth={5} strokeLinecap="round" opacity={g < T.dryFrom ? 1 : 1 - ramp(g, T.dryFrom, T.dryEnd)}/>
      {g >= T.crack ? <g stroke="#4f3622" strokeWidth={3} strokeLinecap="round">
        <path d={`M ${pos.x - 20} ${pos.y - 30} L ${pos.x - 8} ${pos.y - 8} L ${pos.x - 16} ${pos.y + 6}`}/>
        <path d={`M ${pos.x + 22} ${pos.y + 28} L ${pos.x + 8} ${pos.y + 10}`}/>
        <path d={`M ${pos.x + 6} ${pos.y - 30} L ${pos.x + 14} ${pos.y - 14}`}/>
      </g> : null}
    </g> : null}
    {drops ? DROPS.map((d, i) => <Drop key={i} g={g} d={d}/>) : null}
  </g>;
};

/**
 * The full-frame card (screen-locked sticker): cream card, white border, drop shadow. `m` is the group transform (zoom/shift/punch) in stage px,
 * so the clip and the border scale with the card.
 */
export const GutCard = ({g, m, drops = false}: {g: number; m: Mat; drops?: boolean}) => {
  const id = `gut-card-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 12px 22px rgba(0,0,0,0.45))'}}>
    <defs><clipPath id={id}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={40}/></clipPath></defs>
    <g transform={cssMatrix(m)}>
      <rect x={CARD.x - 10} y={CARD.y - 10} width={CARD.w + 20} height={CARD.h + 20} rx={50} fill="#fff"/>
      <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={40} fill="#fff4e0"/>
      <GutArt g={g} clip={id} drops={drops}/>
    </g>
  </svg>;
};
export const cardPunch = (g: number, at: number): Mat => scaleAbout(1 + 0.05 * EASE.easeOutCubic(clamp01((g - at) / 4)), CARD_CENTRE.x, CARD_CENTRE.y);

/** B02-SH03/SH04 card-zoom: scale 1.00 -> 1.60 about (330, 1440) and shift (+210, -190) over l0-l30 easeInOutCubic, then a creep 1.60 -> 1.65 to the shot end. */
export const bandZoom = (l: number, frames: number): Mat => {
  const u = EASE.easeInOutCubic(clamp01(l / 30));
  const s = 1 + 0.6 * u + (l > 30 ? 0.05 * clamp01((l - 30) / Math.max(1, frames - 30)) : 0);
  return compose(translate(210 * u, -190 * u), scaleAbout(s, 330, 1440));
};

/** Small gut icon (B02-SH01): the same drawing cropped to the banded end with a cube at rest, w x h stage px, centred at (cx, cy) of the enclosing space. */
export const GutIcon = ({cx, cy, w, h, rot = 0, scale = 1}: {cx: number; cy: number; w: number; h: number; rot?: number; scale?: number}) => {
  const id = `gut-icon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const vb = {x: 70, y: 880, w: 846, h: 846 * (h / w)};
  const b = 10;
  return <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${scale})`} style={{filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.45))'}}>
    <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + 2 * b} rx={26} fill="#fff"/>
    <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18}/></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fff4e0"/>
      <g transform={`scale(${w / vb.w}) translate(${-vb.x - vb.w / 2} ${-vb.y - vb.h / 2})`}><GutArtIcon/></g>
    </g>
  </g>;
};
/** Icon contents at the rest state (cube at rest, no clip needed: the icon clip crops it). */
const GutArtIcon = () => {
  return <g fill="none">
    <path d={TUBE_D} stroke="#8a4b45" strokeWidth={112} strokeLinejoin="round"/>
    <path d={TUBE_D} stroke="#f0b7ad" strokeWidth={96} strokeLinejoin="round"/>
    <rect x={BANDS[0].x0} y={1440 - 64} width={520} height={128} fill="#fff4e0"/>
    {BANDS.map((b, k) => <g key={k}><rect x={b.x0} y={1440 - 56} width={52} height={112} fill="#8a4b45"/><rect x={b.x0} y={1440 - 48} width={52} height={96} fill={b.stiff ? '#c4706a' : '#f6d3cc'}/></g>)}
    <rect x={CUBE_AT.x - CUBE / 2} y={CUBE_AT.y - CUBE / 2} width={CUBE} height={CUBE} rx={CUBE * cubeRadius(600)} fill="#7a5638" stroke="#4f3622" strokeWidth={4}/>
  </g>;
};
