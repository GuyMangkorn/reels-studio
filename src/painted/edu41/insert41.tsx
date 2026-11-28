import {ell, hardFill, inkLine} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {Camera} from '../kit/camera';
import {frameOf, shot41, START41} from './shot41';
import {washAt} from './wash';

// SP41-3 INSERT-HEAD (EDU-EP41 B02-SH03 to SH05, B05-SH02; Boss W3.1, 27 Nov 2026; brief VD41-04 and the INSERT-HEAD plan): a paper cutaway
// of PAO's head in left profile facing screen right, painted in the episode's one BrushCanvas as a fixed screen plane (no ycam), with the
// diagram marks as a crisp SVG overlay above the canvas and below the captions. Picture limits (brief "picture honesty"): cold and frost only
// on the palate; the pulse only palate -> junction -> trunk -> dial; the forehead glow only when the dial's forehead lamp is lit; no path from
// the palate or the dial to the forehead; no skull, vessels or realistic nerves. Push and pan are a picture-stage transform of this plane.

export const INS = {
  paper: '#f3e6cf', skin: '#d4a073', skinShade: '#b98a5e', hair: '#1a1716', brain: '#f1a7a9', brainShade: '#e08c90', cavity: '#7a2f3a',
  cold: '#8fd3f0', pain: '#ff5a3c', nerve: '#f2c84b', tongue: '#ff9a62', ink: '#3a2a26',
  palate: {x0: 600, x1: 860, y: 862}, junction: [600, 740] as Pt, dial: [470, 560] as Pt, forehead: [800, 520] as Pt,
};
/** Head outline, left profile facing screen right: back of the head x 220, crown (480, 330), nose tip x 905, lips at x ~885 y 900-960 (fix r1
 *  F-16: upper and lower lip bumps, slightly open), chin about (800, 1012); the neck runs on into the shirt (F-18), the head itself above y 1060. */
const HEAD: Pt[] = [
  [380, 1150], [372, 1040], [330, 975], [290, 930], [240, 840], [220, 720], [228, 600], [262, 480], [330, 395], [480, 330], [620, 335], [730, 385], [800, 460],
  [835, 545], [842, 610], [870, 660], [905, 712], [892, 740], [862, 752], [866, 795], [878, 850], [880, 880], [890, 898], [893, 914], [882, 926],
  [872, 932], [884, 942], [888, 956], [876, 970], [858, 990], [800, 1012], [720, 1020], [664, 1040], [640, 1150],
];
const HAIR: Pt[] = [[226, 600], [262, 470], [330, 385], [480, 318], [630, 322], [745, 372], [815, 455], [828, 500], [760, 478], [700, 445], [600, 430], [470, 430], [360, 470], [300, 540], [262, 640], [236, 690]];
const BRAIN: Pt[] = [[300, 560], [318, 470], [380, 410], [470, 382], [570, 384], [650, 410], [705, 470], [722, 560], [700, 640], [640, 690], [540, 702], [430, 698], [350, 660], [306, 610]];
/** Mouth (F-16): a rounded dark-red cavity from the lips back to x ~600 under a curved palate arch, a soft pink tongue mound on its floor. */
export const ARCH = {x0: 600, x1: 872, y0: 912, top: 846};
const archY = (x: number) => { const u = (x - ARCH.x0) / (ARCH.x1 - ARCH.x0); return ARCH.y0 - (ARCH.y0 - ARCH.top) * 4 * u * (1 - u); };
const ARCH_PTS: Pt[] = Array.from({length: 13}, (_, i) => { const x = ARCH.x0 + ((ARCH.x1 - ARCH.x0) * i) / 12; return [x, archY(x)]; });
const CAVITY: Pt[] = [...ARCH_PTS, [878, 926], [872, 940], [850, 968], [780, 982], [690, 980], [626, 966], [596, 940]];
const TONGUE: Pt[] = [[606, 962], [640, 936], [700, 922], [770, 920], [830, 934], [858, 960], [780, 978], [680, 976]];
/** Shirt and collar (F-18, F-19): PAO's white school shirt in the same paper cut, filling the lower frame below the head. */
const SHIRT: Pt[] = [[-20, 1930], [-20, 1340], [60, 1260], [200, 1205], [360, 1150], [500, 1140], [660, 1150], [820, 1200], [960, 1262], [1100, 1330], [1100, 1930]];
const COLLAR_L: Pt[] = [[360, 1150], [380, 1120], [500, 1215], [440, 1265], [330, 1190]];
const COLLAR_R: Pt[] = [[660, 1150], [640, 1118], [520, 1215], [586, 1268], [700, 1192]];
const grain = (p: Painter, seed: number, color: string, op: number, x0: number, x1: number, y0: number, y1: number, n: number) => {
  for (let i = 0; i < n; i++) {
    const x = x0 + (((i * 73 + seed) % 97) / 97) * (x1 - x0), y = y0 + (((i * 41 + seed * 3) % 89) / 89) * (y1 - y0), r = 14 + ((i * 29) % 30);
    washAt(p, seed + i, color, op, ell(x, y, r * 1.6, r, 10, ((i * 17) % 10) / 10), 0.5, 0.7);
  }
};

/** Painted base (paper, shirt and collar, head silhouette with hair and ear, brain with soft fold arcs, mouth cavity, palate arch, tongue). */
/** `noTongue`: the shot draws its own tongue in the overlay (B05-SH02). `brain`: the brain outline's breathing scale about its centre. */
export const paintInsertHead = (p: Painter, o: {noTongue?: boolean; brain?: number} = {}) => {
  const bk = o.brain ?? 1, brain: Pt[] = BRAIN.map(([x, y]) => [510 + (x - 510) * bk, 545 + (y - 545) * bk]);
  hardFill(p, 4600, INS.paper, [[-10, -10], [1090, -10], [1090, 1930], [-10, 1930]]);
  for (let i = 0; i < 6; i++) washAt(p, 4601 + i, '#e9d8b9', 0.25, ell(180 + i * 160, 300 + ((i * 410) % 1300), 260, 200, 18), 0.4, 0.5);
  // Shirt below the head: drop shadow, white cloth with grain, a cool fold under each collar point, placket and two buttons, collar points.
  washAt(p, 4640, '#c9b08a', 0.4, SHIRT.map(([x, y]) => [x + 12, y + 14] as Pt), 0.2, 0.3);
  hardFill(p, 4641, '#f4f1ea', SHIRT);
  grain(p, 4642, '#dcd6ca', 0.07, 0, 1080, 1180, 1900, 22);
  washAt(p, 4670, '#cfd3d8', 0.25, [[330, 1200], [500, 1300], [520, 1900], [300, 1900], [180, 1400]], 0.3, 0.4);
  inkLine(p, 4671, [[510, 1250], [512, 1930]], {closed: false, weight: 2, color: '#b8b2a6'});
  for (const y of [1420, 1640]) { hardFill(p, 4672 + y, '#e8e3d8', ell(532, y, 11, 11, 10)); inkLine(p, 4673 + y, ell(532, y, 11, 11, 10), {weight: 1.4, color: '#9a9488'}); }
  inkLine(p, 4676, SHIRT, {weight: 2.6, color: INS.ink});
  washAt(p, 4610, '#c9b08a', 0.4, HEAD.map(([x, y]) => [x + 14, y + 16] as Pt), 0.2, 0.3);
  hardFill(p, 4611, INS.skin, HEAD);
  grain(p, 4650, INS.skinShade, 0.07, 240, 880, 340, 1140, 26);
  washAt(p, 4612, INS.skinShade, 0.35, [[240, 840], [290, 930], [330, 975], [372, 1040], [380, 1150], [470, 1150], [430, 900], [300, 760]], 0.2, 0.3);
  washAt(p, 4613, INS.skinShade, 0.4, [[400, 1030], [560, 1036], [650, 1046], [640, 1110], [520, 1124], [400, 1110]], 0.45, 0.4);
  hardFill(p, 4614, INS.hair, HAIR);
  // Ear (behind the cut) with its inner C-curve, eye and brow on the profile.
  hardFill(p, 4615, INS.skin, ell(420, 760, 36, 54, 16));
  inkLine(p, 4616, ell(420, 760, 36, 54, 16), {weight: 2, color: INS.ink});
  inkLine(p, 4617, [[432, 724], [412, 730], [402, 756], [408, 784], [426, 796]], {closed: false, weight: 6, color: INS.skinShade, curve: 0.6});
  hardFill(p, 4618, '#2a201c', ell(800, 610, 9, 13, 12));
  inkLine(p, 4619, [[770, 575], [812, 568], [836, 578]], {closed: false, weight: 3, color: INS.hair});
  // Collar points over the neck base.
  for (const [k, c] of [COLLAR_L, COLLAR_R].entries()) { hardFill(p, 4680 + k * 2, '#fbf9f4', c); inkLine(p, 4681 + k * 2, c, {weight: 2.2, color: INS.ink}); }
  // The cut-away window: brain and mouth cavity on a pale inner ground.
  hardFill(p, 4620, '#f6dccb', ell(510, 545, 250, 205, 28));
  hardFill(p, 4621, INS.brain, brain);
  grain(p, 4660, INS.brainShade, 0.08, 320, 700, 400, 690, 14);
  // F-17 fold arcs: drawn crisp and soft in the SVG overlay (InsertOverlay `folds`).
  inkLine(p, 4630, brain, {weight: 2.2, color: '#c97a80'});
  hardFill(p, 4631, INS.cavity, CAVITY);
  if (!o.noTongue) {
    hardFill(p, 4633, '#f08f9a', TONGUE);
    washAt(p, 4634, '#ffc0c6', 0.5, ell(730, 936, 70, 9, 12), 0.3, 0.3);
  }
  // Palate arch: the roof of the cavity, a pale pink band along the arch.
  inkLine(p, 4632, ARCH_PTS, {closed: false, weight: 9, color: '#f0b49a', curve: 0.5});
  // Lips: upper and lower lip in a deeper skin rose over the profile.
  hardFill(p, 4636, '#c8796a', [[878, 900], [892, 900], [893, 914], [882, 926], [872, 924]]);
  hardFill(p, 4637, '#c8796a', [[872, 934], [884, 942], [888, 956], [876, 966], [866, 950]]);
  // M7 (HEAD-R2-M2, W5.2): the head outline open at the neck base (no closing line across the neck), then the collar points repainted over
  // the neck sides with a back-collar band behind the neck, so the neck runs into the collar and the flaps read attached.
  inkLine(p, 4635, HEAD, {closed: false, weight: 2.6, color: INS.ink});
  hardFill(p, 4636, '#ece8df', [[372, 1128], [380, 1112], [640, 1110], [650, 1128], [520, 1150], [500, 1150]]);
  inkLine(p, 4637, [[372, 1128], [380, 1112], [640, 1110], [650, 1128]], {closed: false, weight: 2, color: INS.ink});
  hardFill(p, 4638, INS.skin, [[384, 1126], [638, 1124], [520, 1212], [502, 1212]]);
  for (const [k, c] of [COLLAR_L, COLLAR_R].entries()) { hardFill(p, 4690 + k * 2, '#fbf9f4', c); inkLine(p, 4691 + k * 2, c, {weight: 2.2, color: INS.ink}); }
  inkLine(p, 4638, ell(510, 545, 250, 205, 28), {weight: 1.6, color: '#b98a6a'});
};

/** `dim` (F-15, B02-SH05): both branches fade to an unlit pale yellow (30 % opacity, stroke 10 -> 6 px) while the trunk and dial stay lit. */
export type InsertState = {frost: number; branches?: number; trunk?: number; pulse?: number | null; dial?: 'rest' | 'mouth' | 'forehead'; needle?: number; glow?: number; warm?: number; dim?: number;
  /** W5.2 easy batch (absent = the full state): frost grown from the lips side (x 860 -> 600), each crystal's pop scale, frost edge softening. */
  frostGrow?: number; crystals?: number[]; soften?: number;
  /** Branch draw 0..1 (each on its own cue), junction glow, dial opacity, pulse position 0..1 along palate -> junction -> trunk -> dial. */
  palBr?: number; foreBr?: number; jGlow?: number; dialOp?: number; pulseAt?: number | null;
  /** Forehead lamp halo ramp 0..1; warm tongue: 0 on the floor, 1 pressed on the palate, and its glow into the frost. */
  lit?: number; tongue?: number; warmth?: number};
export const LIT = '#ff6a3d';
const crystal = (cx: number, cy: number, r: number, k: number) => (
  <g key={k} stroke="#ffffff" strokeWidth={3} strokeLinecap="round">
    {[0, 60, 120].map((a) => { const t = (a * Math.PI) / 180; return <line key={a} x1={cx - Math.cos(t) * r} y1={cy - Math.sin(t) * r} x2={cx + Math.cos(t) * r} y2={cy + Math.sin(t) * r} />; })}
  </g>
);
/** The S-star (VD41-11): the forehead stab and the lit lamp's spot share it (the icon link, F-13). */
const star = (cx: number, cy: number, r: number, k?: string) => {
  const pts = Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.45 : r; return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr}`; }).join(' ');
  return <polygon key={k} points={pts} fill="#ffffff" stroke={LIT} strokeWidth={Math.max(2, r * 0.15)} strokeLinejoin="round" />;
};
/** Mini head profile facing screen right (about 56 px tall at s 1), centred on (cx, cy), with one marked spot at the mouth or the forehead. */
const miniHead = (cx: number, cy: number, spot: 'mouth' | 'forehead', lit: boolean) => {
  const P = (x: number, y: number) => `${cx + x},${cy + y}`;
  const d = `M ${P(-17, 27)} L ${P(-15, 12)} C ${P(-26, 4)} ${P(-26, -22)} ${P(-4, -28)} C ${P(14, -30)} ${P(20, -18)} ${P(20, -8)} L ${P(26, 2)} L ${P(21, 5)} L ${P(22, 12)} C ${P(19, 18)} ${P(12, 19)} ${P(6, 19)} L ${P(4, 27)} Z`;
  const sp = spot === 'mouth' ? [cx + 17, cy + 11] : [cx + 12, cy - 18];
  const op = lit ? 1 : 0.6;
  return (
    <g opacity={op}>
      <path d={d} fill={lit ? '#ffffff' : '#f6ead2'} stroke={lit ? '#ffffff' : INS.ink} strokeWidth={3} strokeLinejoin="round" />
      {lit ? star(sp[0], sp[1], 10) : <circle cx={sp[0]} cy={sp[1]} r={7} fill="#ff4d6d" />}
    </g>
  );
};
/** Point on the pulse path: palate end -> junction (0..0.62), junction -> trunk end under the dial (0.62..1); never the forehead branch. */
const pulsePt = (pB: number[], J: number[], u: number): Pt => {
  const bez = (a: number[], b: number[], c: number[], d: number[], t: number): Pt => { const m = 1 - t; return [0, 1].map((i) => m * m * m * a[i] + 3 * m * m * t * b[i] + 3 * m * t * t * c[i] + t * t * t * d[i]) as Pt; };
  return u < 0.62 ? bez(pB, [700, 820], [640, 790], J, Math.max(0, u) / 0.62) : bez(J, [570, 720], [540, 700], [510, 684], Math.min(1, (u - 0.62) / 0.38));
};
/** B05-SH02 warm tongue: from the floor shape (k 0) to pressed flat under the palate frost (k 1). */
const tonguePath = (k: number) => {
  const up: Pt[] = [[606, 962], [632, archY(640) + 20], [700, archY(700) + 18], [770, archY(770) + 18], [838, archY(830) + 20], [866, archY(858) + 33], [790, archY(790) + 76], [680, 962]];
  const q = TONGUE.map(([x, y], i) => [x + (up[i][0] - x) * k, y + (up[i][1] - y) * k]);
  // Rounded: a quadratic through each point toward the next midpoint.
  const mid = (i: number) => [(q[i][0] + q[(i + 1) % q.length][0]) / 2, (q[i][1] + q[(i + 1) % q.length][1]) / 2];
  return `M ${mid(q.length - 1).join(',')} ` + q.map((v, i) => `Q ${v.join(',')} ${mid(i).join(',')}`).join(' ') + ' Z';
};
/** SVG overlay marks over the painted head. */
export const InsertOverlay = ({s}: {s: InsertState}) => {
  const J = INS.junction, D = INS.dial, F = INS.forehead, br = s.branches ?? 0, tr = s.trunk ?? 0, dim = s.dim ?? 0;
  // F-16: the frost coat follows the underside of the palate arch, with an irregular icy lower edge; the crystals sit on the coat.
  const ax = (u: number) => ARCH.x0 + 12 + (ARCH.x1 - ARCH.x0 - 30) * u;
  const ay = (x: number) => { const u = (x - ARCH.x0) / (ARCH.x1 - ARCH.x0); return ARCH.y0 - (ARCH.y0 - ARCH.top) * 4 * u * (1 - u); };
  const top = Array.from({length: 15}, (_, i) => { const x = ax(i / 14); return `${x},${ay(x) + 3}`; });
  // Lower edge: soft round icy scallops of uneven size (quadratic bumps), not a sawtooth (a white zigzag read as teeth in v4/v5a).
  const nS = 11, low = Array.from({length: nS}, (_, i) => {
    const xa = ax(1 - i / nS), xb = ax(1 - (i + 1) / nS), dep = (13 + ((i * 7) % 4) * 3) * (1 - 0.2 * (s.soften ?? 0)), mid = (xa + xb) / 2;
    return `Q ${mid},${ay(mid) + dep + 9 - 4 * (s.soften ?? 0)} ${xb},${ay(xb) + dep * 0.55}`;
  });
  const frost = `M ${top.join(' L ')} L ${ax(1)},${ay(ax(1)) + 9} ${low.join(' ')} Z`;
  // F-17: soft C-shaped fold arcs on the brain, lighter pink, no dark or straight line.
  const folds = ([[400, 470, 46, 0.4], [600, 455, 52, 2.4], [380, 620, 40, 5.0], [640, 620, 44, 3.6]] as const).map(([cx, cy, r, a0], i) => {
    const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r * 0.7], p1 = [cx + Math.cos(a0 + 2.6) * r, cy + Math.sin(a0 + 2.6) * r * 0.7];
    return <path key={i} d={`M ${p0[0]} ${p0[1]} A ${r} ${r * 0.7} 0 0 1 ${p1[0]} ${p1[1]}`} fill="none" stroke="#f9cdcd" strokeWidth={6} strokeLinecap="round" opacity={0.9} />;
  });
  const pB = [ax(0.62), ay(ax(0.62)) + 6];
  const palateBranch = `M ${pB[0]} ${pB[1]} C 700 820, 640 790, ${J[0]} ${J[1]}`;
  const foreBranch = `M ${F[0] - 10} ${F[1] + 30} C 760 600, 680 680, ${J[0]} ${J[1]}`;
  const R = 130, lampR = 42, mouthL = [D[0] - 113, D[1] - 65], foreL = [D[0] + 113, D[1] - 65];
  const trunk = `M ${J[0]} ${J[1]} C 570 720, 540 700, ${D[0] + 40} ${D[1] + R - 6}`;
  const target = s.dial === 'forehead' ? foreL : s.dial === 'mouth' ? mouthL : null;
  const na = target ? Math.atan2(target[1] - D[1], target[0] - D[0]) : ((s.needle ?? 0) - 90) * Math.PI / 180;
  const brW = 11 - 5 * dim, brOp = br * (1 - 0.7 * dim), brC = dim > 0.5 ? '#f6e7a6' : INS.nerve;
  const lamp = (c: number[], kind: 'mouth' | 'forehead') => {
    const lit = s.dial === kind;
    return (
      <g key={kind}>
        {lit && <circle cx={c[0]} cy={c[1]} r={70} fill="url(#ep41halo)" opacity={s.lit ?? 1} />}
        <circle cx={c[0]} cy={c[1]} r={lampR} fill={lit ? LIT : '#fbf1dc'} stroke={INS.ink} strokeWidth={4} />
        {miniHead(c[0] - 2, c[1] + 1, kind, lit)}
      </g>
    );
  };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <radialGradient id="ep41glow"><stop offset="0" stopColor={LIT} stopOpacity={0.85} /><stop offset="1" stopColor={LIT} stopOpacity={0} /></radialGradient>
        <radialGradient id="ep41halo"><stop offset="0.55" stopColor={LIT} stopOpacity={0.7} /><stop offset="1" stopColor={LIT} stopOpacity={0} /></radialGradient>
        <radialGradient id="ep41pulse"><stop offset="0.2" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
        <radialGradient id="ep41warm"><stop offset="0" stopColor={INS.tongue} stopOpacity={0.9} /><stop offset="1" stopColor={INS.tongue} stopOpacity={0} /></radialGradient>
      </defs>
      {folds}
      {s.tongue != null && <g>
        <path d={tonguePath(s.tongue)} fill={INS.tongue} stroke="#d9704a" strokeWidth={2.5} strokeLinejoin="round" />
      </g>}
      {(s.warmth ?? 0) > 0 && <ellipse cx={736} cy={ay(736) + 20} rx={60 + 90 * (s.warmth ?? 0)} ry={14 + 16 * (s.warmth ?? 0)} fill="url(#ep41warm)" opacity={0.3 * (s.warmth ?? 0)} />}
      {s.frost > 0 && (s.frostGrow ?? 1) > 0 && <g opacity={s.frost}>
        <clipPath id="ep41frost"><rect x={890 - (s.frostGrow ?? 1) * 300} y={800} width={(s.frostGrow ?? 1) * 300} height={180} /></clipPath>
        <path d={frost} fill={(s.soften ?? 0) > 0 ? '#e8f8ff' : '#bfe6f7'} stroke="#8fcde8" strokeWidth={2.5} strokeLinejoin="round" clipPath={s.frostGrow != null && s.frostGrow < 1 ? 'url(#ep41frost)' : undefined} />
        {([[0.78, 8], [0.5, 10], [0.22, 9]] as const).map(([u, r], i) => { const k = s.crystals?.[i] ?? 1; return k > 0 ? crystal(ax(u), ay(ax(u)) + 11, r * k, i + 1) : null; })}
      </g>}
      {(s.warm ?? 0) > 0 && <ellipse cx={730} cy={ARCH.top + 50} rx={150 * (s.warm ?? 0)} ry={50} fill="url(#ep41warm)" />}
      {br > 0 && <g fill="none" strokeLinecap="round" opacity={brOp}>
        <path d={palateBranch} stroke={brC} strokeWidth={brW} />
        <path d={foreBranch} stroke={brC} strokeWidth={brW} />
      </g>}
      {([[palateBranch, s.palBr], [foreBranch, s.foreBr]] as const).map(([d, k], i) => (k ?? 0) > 0
        ? <path key={i} d={d} fill="none" stroke={brC} strokeWidth={brW} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - (k ?? 0)} /> : null)}
      {(s.jGlow ?? 0) > 0 && <circle cx={J[0]} cy={J[1]} r={44} fill="url(#ep41pulse)" opacity={s.jGlow} />}
      {(br > 0 || tr > 0 || (s.palBr ?? 0) >= 1) && <circle cx={J[0]} cy={J[1]} r={17} fill={INS.nerve} stroke="#c99a20" strokeWidth={3} />}
      {tr > 0 && <path d={trunk} fill="none" stroke={INS.nerve} strokeWidth={13} strokeLinecap="round" opacity={tr} />}
      {s.pulse != null && <circle cx={J[0]} cy={J[1]} r={12} fill="#ffffff" stroke={INS.nerve} strokeWidth={3} />}
      {s.dial && <g opacity={s.dialOp ?? 1}>
        <circle cx={D[0]} cy={D[1]} r={R} fill="#fff6e6" stroke={INS.ink} strokeWidth={6} />
        <path d={`M ${D[0] - 100} ${D[1] + 18} A 102 102 0 0 1 ${D[0] + 100} ${D[1] + 18}`} fill="none" stroke="#d8c9ae" strokeWidth={7} />
        {lamp(mouthL, 'mouth')}{lamp(foreL, 'forehead')}
        <line x1={D[0]} y1={D[1]} x2={D[0] + Math.cos(na) * 100} y2={D[1] + Math.sin(na) * 100} stroke="#d0281f" strokeWidth={10} strokeLinecap="round" />
        <circle cx={D[0]} cy={D[1]} r={13} fill={INS.ink} />
      </g>}
      {s.pulseAt != null && <g>
        <circle cx={pulsePt(pB, J, s.pulseAt)[0]} cy={pulsePt(pB, J, s.pulseAt)[1]} r={28} fill="url(#ep41pulse)" />
        <circle cx={pulsePt(pB, J, s.pulseAt)[0]} cy={pulsePt(pB, J, s.pulseAt)[1]} r={18} fill="#ffffff" stroke={INS.ink} strokeWidth={4} />
      </g>}
      {(s.glow ?? 0) > 0 && <g opacity={s.glow}>
        <ellipse cx={F[0]} cy={F[1]} rx={110} ry={90} fill="url(#ep41glow)" />
        {star(F[0], F[1], 34)}
      </g>}
    </svg>
  );
};

/** One INSERT-HEAD frame (W5.2 easy batch): the picture-stage scale `s` about (fx, fy) and the overlay state. */
export type InsertFrame = {cam: [s: number, fx: number, fy: number]; state: InsertState; noTongue?: boolean};
/** A registered INSERT-HEAD plate: painted head under the plate camera, the SVG marks under the same transform; the brain breathes ±2 % on a
 *  60-frame sine of the composition frame. */
export const insertShot = (id: string, at: (f: number) => InsertFrame) => {
  const camera = (tl: number): Camera => { const [k, fx, fy] = at(frameOf(id, tl)).cam; return {s: k, fx, fy, dx: 0, dy: 0}; };
  const breathe = (f: number) => 1 + 0.02 * Math.sin(((START41[id] + f) / 60) * Math.PI * 2);
  const Overlay = ({tl}: {tl: number}) => {
    const d = at(frameOf(id, tl)), [k, fx, fy] = d.cam;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${k})`, transformOrigin: `${fx}px ${fy}px`}}>
        <InsertOverlay s={d.state} />
      </div>
    );
  };
  return shot41(id, INS.paper, (p, f) => paintInsertHead(p, {noTongue: at(f).noTongue, brain: breathe(f)}), {camera, Overlay});
};
