// EDU-EP51-SHORT CLIP-BALL (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 VD51-05 CLIP look: flat vector cartoon, 4 px dark outlines, flat fills, no shading).
// A free-kick wall seen from the side-front; the middle wall player framed head to knees, hands crossed at the belt (the wall stance); the ball comes
// from the kicker (left background). States: 'freeze' (frame 0 / the L03 moment: ball 30 px left of the shorts), 'hit' (starburst Ø 260 over the
// contact point, eyes pop, knees knock), 'after' (B02-SH04: the player on the grass, knees up, hands at his knees, stars circling).
// Viewbox = the PHONE-UI screen area, 432 x 790. No anatomy at the contact point; nothing suggests the blow is harmless or serious.
import {SCREEN, Starburst} from './phone-ui';

export const CLIP = {ink: '#2b211c', sky: '#8fd3f4', pitch: '#4fb34a', pitchDark: '#43a03f', skin: '#f2c49c', kit: '#ffffff', kitRed: '#e2402f', hair: '#3a2a20', sock: '#ffffff', boot: '#2b2b2b'};
const S = {stroke: CLIP.ink, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Backdrop = () => (
  <g>
    <rect width={SCREEN.w} height={SCREEN.h} fill={CLIP.sky} />
    {/* stand with a dotted crowd */}
    <rect y={190} width={SCREEN.w} height={120} fill="#5c6f8f" />
    {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 37) % SCREEN.w + 6} cy={205 + Math.floor(i / 12) * 22} r={6} fill={['#f7d24a', '#ffffff', '#e2402f', '#9fd0ff'][i % 4]} />)}
    <rect y={300} width={SCREEN.w} height={SCREEN.h - 300} fill={CLIP.pitch} />
    {[0, 1, 2, 3].map((i) => <rect key={i} y={330 + i * 120} width={SCREEN.w} height={60} fill={CLIP.pitchDark} />)}
  </g>
);

/** Small kicker in the background (left), follow-through. W5.2 G4: `legs` / `dx` / `dy` run him up (B02-SH02); absent = unchanged. */
const Kicker = ({legs = 'M 40 150 L 20 250 M 60 150 L 110 220', dx = 0, dy = 0}: {legs?: string; dx?: number; dy?: number}) => (
  <g transform={`translate(${46 + dx} ${300 + dy}) scale(0.42)`}>
    <path d={legs} {...S} strokeWidth={10} stroke={CLIP.skin} />
    <rect x={20} y={60} width={50} height={90} rx={14} fill="#2f6fd6" {...S} />
    <circle cx={45} cy={35} r={26} fill={CLIP.skin} {...S} />
    <path d="M 22 28 q 23 -26 46 0" fill={CLIP.hair} {...S} />
  </g>
);

/** Side wall player (cut by the frame), same kit, hands crossed at the belt. `x` = his centre line. */
const SidePlayer = ({x, flip = 1}: {x: number; flip?: number}) => (
  <g transform={`translate(${x} 0) scale(${flip * 0.82} 0.82) translate(-110 100)`}>
    <rect x={70} y={400} width={30} height={240} fill={CLIP.skin} {...S} /><rect x={120} y={400} width={30} height={240} fill={CLIP.skin} {...S} />
    <rect x={60} y={330} width={100} height={90} rx={10} fill={CLIP.kitRed} {...S} />
    <rect x={50} y={140} width={120} height={200} rx={30} fill={CLIP.kit} {...S} />
    <circle cx={110} cy={90} r={52} fill={CLIP.skin} {...S} />
    <path d="M 60 80 q 50 -60 100 0 l -6 -30 q -44 -36 -88 0 z" fill={CLIP.hair} {...S} />
    <path d="M 92 92 l 12 0 M 118 92 l 12 0" {...S} />
    <path d="M 62 200 Q 80 330 110 340 Q 140 330 158 200" fill="none" {...S} stroke={CLIP.skin} strokeWidth={22} />
    <circle cx={110} cy={338} r={16} fill={CLIP.skin} {...S} />
  </g>
);

/** The middle wall player, head to knees, facing the lens three-quarter toward the ball (left). */
const WallPlayer = ({state, knock}: {state: 'calm' | 'freeze' | 'hit'; knock?: number}) => {
  const hit = state === 'hit', kx = knock ?? (hit ? 10 : 0);
  return (
    <g transform="translate(300 0)">
      {/* thighs (to the knees at the frame's lower area); knees knock on the hit */}
      <path d={`M -40 520 L ${-30 + kx} 760 L ${8 + kx} 760 L -2 520 Z`} fill={CLIP.skin} {...S} />
      <path d={`M 2 520 L ${-6 - kx} 760 L ${32 - kx} 760 L 40 520 Z`} fill={CLIP.skin} {...S} />
      {/* shorts */}
      <path d="M -62 420 L 62 420 L 70 540 L 4 545 L 0 500 L -4 545 L -70 540 Z" fill={CLIP.kitRed} {...S} />
      {/* shirt: white with a red side stripe */}
      <path d="M -70 200 Q 0 176 70 200 L 66 430 L -66 430 Z" fill={CLIP.kit} {...S} />
      <path d="M -66 214 L -52 214 L -52 428 L -66 428 Z" fill={CLIP.kitRed} />
      <text x={14} y={330} fontSize={64} fontWeight={900} fontFamily="Arial, sans-serif" fill={CLIP.kitRed} textAnchor="middle">7</text>
      {/* arms: shoulders -> elbows out -> hands crossed at the belt line (above the shorts) */}
      <path d="M -62 212 Q -96 300 -20 404" fill="none" {...S} stroke={CLIP.ink} strokeWidth={30} />
      <path d="M -62 212 Q -96 300 -20 404" fill="none" stroke={CLIP.kit} strokeWidth={22} strokeLinecap="round" />
      <path d="M 62 212 Q 96 300 20 404" fill="none" {...S} stroke={CLIP.ink} strokeWidth={30} />
      <path d="M 62 212 Q 96 300 20 404" fill="none" stroke={CLIP.kit} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={-14} cy={408} rx={24} ry={17} fill={CLIP.skin} {...S} />
      <ellipse cx={14} cy={404} rx={24} ry={17} fill={CLIP.skin} {...S} />
      {/* neck and head */}
      <rect x={-16} y={160} width={32} height={34} fill={CLIP.skin} {...S} />
      <ellipse cx={-4} cy={110} rx={62} ry={66} fill={CLIP.skin} {...S} />
      <path d="M -66 100 Q -60 30 0 38 Q 56 36 60 92 Q 40 60 -6 64 Q -40 70 -66 100 Z" fill={CLIP.hair} {...S} />
      {hit ? <g>
        {/* eyes pop */}
        <circle cx={-28} cy={110} r={17} fill="#fff" {...S} /><circle cx={18} cy={110} r={17} fill="#fff" {...S} />
        <circle cx={-28} cy={112} r={5} fill={CLIP.ink} /><circle cx={18} cy={112} r={5} fill={CLIP.ink} />
        <ellipse cx={-6} cy={152} rx={12} ry={14} fill={CLIP.ink} />
      </g> : state === 'calm' ? <g>
        {/* W5.2 G4: before the kick, open eyes toward the ball, flat mouth */}
        <circle cx={-30} cy={110} r={7} fill={CLIP.ink} /><circle cx={14} cy={110} r={7} fill={CLIP.ink} />
        <path d="M -42 90 l 22 0 M 4 90 l 22 0 M -18 148 l 22 0" {...S} />
      </g> : <g>
        {/* eyes squeezed, teeth clenched: mid-flinch */}
        <path d="M -42 108 l 14 6 l -14 6 M 30 108 l -14 6 l 14 6" fill="none" {...S} />
        <rect x={-24} y={140} width={36} height={16} rx={4} fill="#fff" {...S} />
        <path d="M -12 140 v 16 M 0 140 v 16" {...S} strokeWidth={2} />
        <path d="M -54 74 l -14 -10 M 50 72 l 14 -10" {...S} strokeWidth={3} />
      </g>}
    </g>
  );
};

const Ball = ({cx, cy, lines = true}: {cx: number; cy: number; lines?: boolean}) => (
  <g>
    {lines && [0, 1, 2].map((i) => <path key={i} d={`M ${cx - 80 - i * 18} ${cy - 30 + i * 30} l -${90 - i * 20} 0`} {...S} stroke="#ffffff" strokeWidth={8} />)}
    <circle cx={cx} cy={cy} r={60} fill="#ffffff" {...S} />
    <polygon points={`${cx},${cy - 18} ${cx + 17},${cy - 5} ${cx + 11},${cy + 15} ${cx - 11},${cy + 15} ${cx - 17},${cy - 5}`} fill={CLIP.ink} />
    <path d={`M ${cx - 46} ${cy - 30} l 14 10 l -4 18 l -18 4 M ${cx + 46} ${cy - 30} l -14 10 l 4 18 l 18 4 M ${cx - 20} ${cy + 52} l 6 -18 l 28 0 l 6 18`} fill={CLIP.ink} stroke={CLIP.ink} strokeWidth={3} />
  </g>
);

/** The aftermath: the wall player on the grass, knees up, hands at his knees, stars circling his head. */
const OnTheGrass = ({starPhase = 0}: {starPhase?: number}) => (
  <g transform="translate(262 560)">
    <ellipse cx={0} cy={110} rx={190} ry={26} fill={CLIP.pitchDark} />
    {/* legs: knees up */}
    <path d="M -30 80 L 40 -10 L 90 96" fill="none" {...S} strokeWidth={34} stroke={CLIP.ink} />
    <path d="M -30 80 L 40 -10 L 90 96" fill="none" stroke={CLIP.skin} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -10 86 L 70 4 L 120 100" fill="none" {...S} strokeWidth={34} stroke={CLIP.ink} />
    <path d="M -10 86 L 70 4 L 120 100" fill="none" stroke={CLIP.skin} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={80} y={90} width={34} height={22} rx={6} fill={CLIP.boot} {...S} /><rect x={110} y={94} width={34} height={22} rx={6} fill={CLIP.boot} {...S} />
    <path d="M -80 60 L 10 50 L 20 100 L -84 104 Z" fill={CLIP.kitRed} {...S} />
    {/* torso lying back, head on the grass at the left */}
    <path d="M -80 50 L -190 30 L -196 96 L -84 104 Z" fill={CLIP.kit} {...S} />
    <ellipse cx={-214} cy={40} rx={46} ry={44} fill={CLIP.skin} {...S} />
    <path d="M -254 30 Q -250 -10 -214 -4 Q -180 -4 -176 26 Q -200 14 -230 20 Z" fill={CLIP.hair} {...S} />
    <path d="M -234 36 l 12 0 M -206 36 l 12 0" {...S} />
    <path d="M -226 66 q 12 -8 24 0" fill="none" {...S} />
    {/* arms reach to the knees */}
    <path d="M -110 46 Q -40 -20 30 -6" fill="none" {...S} strokeWidth={26} stroke={CLIP.ink} />
    <path d="M -110 46 Q -40 -20 30 -6" fill="none" stroke={CLIP.kit} strokeWidth={18} strokeLinecap="round" />
    <circle cx={36} cy={-6} r={16} fill={CLIP.skin} {...S} />
    {/* stars circling the head */}
    {[0, 1, 2].map((i) => { const a = i * 2.1 + 0.4 + starPhase * Math.PI * 2, x = -214 + 80 * Math.cos(a), y = -50 + 22 * Math.sin(a); return <polygon key={i} points={Array.from({length: 10}, (_, k) => { const r = k % 2 ? 9 : 22, b = (k / 10) * Math.PI * 2 - Math.PI / 2; return `${x + r * Math.cos(b)},${y + r * Math.sin(b)}`; }).join(' ')} fill="#ffe14d" {...S} strokeWidth={3} />; })}
  </g>
);

/** W5.2 (Boss, G1): `ballBack` 0..1 runs the freeze's ball back along its path to the kicker's boot (B02-SH01 rewind; it shrinks with the
 *  distance and drops its speed lines); `shake` [dx, dy] px moves the whole frozen picture (B01-SH01 freeze tremble). Absent = as before. */
export const BOOT = {x: 96, y: 392};
/** W5.2 G2: `starPhase` turns (0..1 = one orbit) the aftermath's stars round his head (B02-SH04: 24 f per turn). Absent = as before. */
export const ClipBall = ({state, ballBack = 0, shake, starPhase = 0}: {state: 'freeze' | 'hit' | 'after'; ballBack?: number; shake?: [number, number]; starPhase?: number}) => (
  <g transform={shake ? `translate(${216 + shake[0]} ${395 + shake[1]}) scale(1.012) translate(-216 -395)` : undefined}>
    <Backdrop />
    <Kicker />
    {state === 'after' ? <OnTheGrass starPhase={starPhase} /> : <>
      <SidePlayer x={86} />
      <SidePlayer x={430} flip={-1} />
      <WallPlayer state={state} />
      {/* freeze: ball centre (146, 470), right edge 30 px left of the shorts' edge (x 236 at y 470); hit: the starburst over the contact point */}
      {state === 'freeze' ? (ballBack > 0
        ? <g transform={`translate(${146 + (BOOT.x - 146) * ballBack} ${470 + (BOOT.y - 470) * ballBack - 60 * Math.sin(ballBack * Math.PI)}) scale(${1 - 0.65 * ballBack})`}><Ball cx={0} cy={0} lines={false} /></g>
        : <Ball cx={146} cy={470} />) : <Starburst cx={250} cy={478} d={260} />}
    </>}
  </g>
);

/** W5.2 G4 (B02-SH02): the live free kick, `f` = shot-local frame. 64-94 the kicker runs up to the ball (small, background left); 96 kick; the
 *  ball flies left -> right to the wall player 96-110 with speed lines; 110 contact: starburst 0 -> 1.1 -> 1.0 (110-113) over the contact point,
 *  eyes pop and knees knock (110-116), then the picture holds. The player flinches from 101. No anatomy at the contact point.
 *  The clip camera starts panned 110 units to the kicker (he is hidden behind the left wall player in the frame-0 framing) and pans back with
 *  the ball 96-108, so the held contact is the frame-0 composition. */
export const ClipBallLive = ({f}: {f: number}) => {
  const sp = (a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
  const run = sp(64, 94), stride = f < 94 ? Math.floor(f / 4) % 2 : -1;
  const legs = stride === 0 ? 'M 40 150 L 4 238 M 60 150 L 96 242' : stride === 1 ? 'M 40 150 L 56 250 M 60 150 L 30 215' : f < 96 ? 'M 40 150 L 22 250 M 60 150 L 20 200' : undefined;
  const K = -92, from = BOOT.x + K, pan = 110 * (1 - sp(96, 108) ** 2 * (3 - 2 * sp(96, 108)));
  const e = sp(96, 110), bx = from + (205 - from) * e, by = BOOT.y + (478 - BOOT.y) * e - 60 * Math.sin(e * Math.PI);
  const burst = f < 112 ? 1.1 * sp(109, 112) : 1.1 - 0.1 * sp(112, 113);
  const knock = f >= 110 ? (f < 116 ? [4, 14, 6, 14, 9, 10][f - 110] : 10) : 0;
  return (
    <g transform={`translate(${pan} 0)`}>
      {pan > 0 && <g transform={`translate(${-SCREEN.w} 0)`}><Backdrop /></g>}
      <Backdrop />
      <Kicker legs={legs} dx={K - 34 * (1 - run)} dy={stride === 1 ? -5 : 0} />
      <SidePlayer x={86} />
      <SidePlayer x={430} flip={-1} />
      <WallPlayer state={f >= 110 ? 'hit' : f >= 101 ? 'freeze' : 'calm'} knock={knock} />
      {f < 96 && <g transform={`translate(${from} ${BOOT.y + 12}) scale(0.35)`}><Ball cx={0} cy={0} lines={false} /></g>}
      {f >= 96 && f < 110 && <g transform={`translate(${bx} ${by}) scale(${0.35 + 0.65 * e})`}><Ball cx={0} cy={0} lines={e > 0.1} /></g>}
      {f >= 110 && burst > 0.02 && <g transform={`translate(250 478) scale(${burst}) translate(-250 -478)`}><Starburst cx={250} cy={478} d={260} /></g>}
    </g>
  );
};
