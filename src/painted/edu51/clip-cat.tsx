// EDU-EP51-SHORT CLIP-CAT (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 VD51-05, VD51-11, "CLIP-CAT"). Flat CLIP look (4 px outlines, flat fills).
// A pastel living room, the owner seated on a sofa filming himself, a fat orange cat on the backrest. States: 'perch' (hearts float), 'leap' (the cat
// airborne, posed from the filed real reference projects/edu/EDU/references/edu51/2026-11-28_aq06-cat-leap-down.jpg: back extended, front legs
// reaching ahead and down to the landing, hind legs trailing straight back, head up on the target, tail streaming), 'land' (starburst Ø 260 over the
// landing point on his lap), 'after' (owner doubled forward, BOTH hands flat on his stomach at navel height above the cat, mouth a strangled line;
// the cat sitting proud on his lap, tail up). Viewbox = the PHONE-UI screen area, 432 x 790.
import {SCREEN, Starburst} from './phone-ui';

const C = {ink: '#2b211c', wall: '#f6d9c0', wallLow: '#f0c8a8', sofa: '#9cc7c0', sofaDark: '#7fb0a8', skin: '#f2c49c', shirt: '#7e9bd8', pants: '#5a5f7a', hair: '#4a3426',
  sofaTop: '#b3d6cf', floor: '#d9a47c', pantsDark: '#474b63', pantsLit: '#727896', shoe: '#3a3330', mug: '#fff4e4',
  cat: '#f39a3b', catDark: '#d9792a', catLight: '#ffd9a6', heart: '#ff6f91'};
const S = {stroke: C.ink, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const limb = (d: string, color: string, w = 26) => <g><path d={d} fill="none" stroke={C.ink} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>;
const Heart = ({x, y, s = 1}: {x: number; y: number; s?: number}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 8 c -12 -14 -30 -2 -18 12 l 18 18 l 18 -18 c 12 -14 -6 -26 -18 -12 z" fill={C.heart} {...S} strokeWidth={3} />;

// Fix round L4 (28 Nov 2026): the owner reads as SEATED: the seat cushion (top y 500) shows on both sides of his hips, his thighs come toward the lens
// as a short lap with a lit top plane and round knees, his shins cross in front of the sofa's front panel and his shoes stand on the floor (y 742).
const Room = () => (
  <g>
    <rect width={SCREEN.w} height={SCREEN.h} fill={C.wall} />
    <rect y={600} width={SCREEN.w} height={140} fill={C.wallLow} />
    <rect y={700} width={SCREEN.w} height={SCREEN.h - 700} fill={C.floor} />
    <rect x={300} y={90} width={90} height={110} rx={6} fill="#fff4e4" {...S} />
    <circle cx={345} cy={145} r={26} fill="#ffc94d" />
    {/* sofa: back, seat cushion (top plane), front panel, arms; a floor shadow under it */}
    <ellipse cx={216} cy={706} rx={250} ry={14} fill={C.ink} opacity={0.15} />
    <rect x={-20} y={300} width={472} height={220} rx={40} fill={C.sofa} {...S} />
    <rect x={-20} y={490} width={472} height={62} rx={20} fill={C.sofaTop} {...S} />
    <rect x={-20} y={548} width={472} height={150} rx={18} fill={C.sofaDark} {...S} />
    <rect x={-40} y={420} width={70} height={278} rx={30} fill={C.sofa} {...S} />
    <rect x={402} y={420} width={70} height={278} rx={30} fill={C.sofa} {...S} />
  </g>
);

type Arms = 'mug' | 'startle' | 'stomach';
/** Speech on the doubled owner (Round 10): `open` 0..1 (0 = the strangled line), `rx` the open mouth's half width (viewbox units). */
export type Talk = {open: number; rx: number};
/** The owner, seated, front view. `doubled`: hunched forward, head down. Arms: 'mug' (RIGHT hand holds a mug at the chest, LEFT hand on the thigh),
 *  'startle' (both hands flung up and out at shoulder height, clear of the lap), 'stomach' (both hands flat on the stomach, elbows out at the waist). */
const Owner = ({doubled = false, happy = true, arms = 'mug', look = 0, bulge = false, talk}: {doubled?: boolean; happy?: boolean; arms?: Arms; look?: number; bulge?: boolean; talk?: Talk}) => {
  const hy = doubled ? 48 : 0, sh = 348 + hy;
  const open = talk && talk.open > 0.12 ? talk.open : 0, bob = -9 * (talk?.open ?? 0), mry = 5 + 18 * open;
  return (
    <g transform="translate(216 0)">
      {/* seen from a little above (selfie framing): shins short and in shadow below the knees, shoes on the floor */}
      <path d="M -74 628 L -68 722 L -26 722 L -20 628 Z" fill={C.pantsDark} {...S} />
      <path d="M 20 628 L 26 722 L 68 722 L 74 628 Z" fill={C.pantsDark} {...S} />
      <ellipse cx={-48} cy={734} rx={36} ry={15} fill={C.shoe} {...S} />
      <ellipse cx={48} cy={734} rx={36} ry={15} fill={C.shoe} {...S} />
      {/* hips sunk into the cushion */}
      <rect x={-88} y={482} width={176} height={60} rx={26} fill={C.pants} {...S} />
      {/* thighs toward the lens: the lap, a tall lit top plane (seen from above) widening to round knees over the seat's front edge */}
      <path d="M -86 512 L -6 512 L -4 626 Q -48 650 -98 626 Z" fill={C.pants} {...S} />
      <path d="M 86 512 L 6 512 L 4 626 Q 48 650 98 626 Z" fill={C.pants} {...S} />
      <path d="M -80 520 L -12 520 L -12 604 L -88 604 Z" fill={C.pantsLit} />
      <path d="M 80 520 L 12 520 L 12 604 L 88 604 Z" fill={C.pantsLit} />
      <ellipse cx={-50} cy={628} rx={48} ry={22} fill={C.pants} {...S} />
      <ellipse cx={50} cy={628} rx={48} ry={22} fill={C.pants} {...S} />
      {/* torso (hunched lower when doubled), shirt hem over the hips */}
      <path d={`M -78 ${330 + hy} Q 0 ${310 + hy} 78 ${330 + hy} L 84 512 Q 0 522 -84 512 Z`} fill={C.shirt} {...S} />
      {arms === 'stomach' && <g>
        {/* shoulder -> elbow out at the waist -> hand flat on the stomach */}
        {limb(`M -70 ${sh} L -100 ${sh + 72} L -44 ${sh + 58}`, C.shirt, 24)}
        {limb(`M 70 ${sh} L 100 ${sh + 72} L 44 ${sh + 58}`, C.shirt, 24)}
        <ellipse cx={-32} cy={sh + 58} rx={30} ry={19} fill={C.skin} {...S} />
        <ellipse cx={32} cy={sh + 58} rx={30} ry={19} fill={C.skin} {...S} />
      </g>}
      {arms === 'mug' && <g>
        {/* LEFT hand (screen right) on the thigh; RIGHT hand (screen left) holds a mug at the chest */}
        {limb('M 70 348 L 100 436 L 62 530', C.shirt, 24)}
        <ellipse cx={58} cy={536} rx={26} ry={17} fill={C.skin} {...S} />
        {limb('M -70 348 L -98 440 L -48 428', C.shirt, 24)}
        <rect x={-46} y={396} width={44} height={50} rx={8} fill={C.mug} {...S} />
        <path d="M -2 408 q 18 4 0 26" fill="none" {...S} strokeWidth={6} />
        <ellipse cx={-46} cy={430} rx={20} ry={17} fill={C.skin} {...S} />
      </g>}
      {arms === 'startle' && <g>
        {limb('M -70 348 L -128 392 L -150 316', C.shirt, 24)}
        {limb('M 70 348 L 128 392 L 150 316', C.shirt, 24)}
        <circle cx={-152} cy={306} r={20} fill={C.skin} {...S} />
        <circle cx={152} cy={306} r={20} fill={C.skin} {...S} />
        {/* W5.2 (B04-SH02 land): the mug flung up in the RIGHT hand, tipping, two drops leaving it */}
        {bulge && <g><rect x={-178} y={252} width={40} height={44} rx={8} fill={C.mug} {...S} transform="rotate(-28 -158 274)" />
          <circle cx={-128} cy={236} r={6} fill="#a8703a" /><circle cx={-112} cy={222} r={4} fill="#a8703a" />
          <circle cx={-152} cy={306} r={20} fill={C.skin} {...S} /></g>}
      </g>}
      <rect x={-16} y={290 + hy} width={32} height={40} fill={C.skin} {...S} />
      {/* the head (lifts with each syllable when talking) */}
      <g transform={bob ? `translate(0 ${bob})` : undefined}>
      <ellipse cx={0} cy={245 + hy * 1.3} rx={62} ry={64} fill={C.skin} {...S} />
      <path d={`M -64 ${238 + hy * 1.3} Q -58 ${170 + hy * 1.3} 0 ${176 + hy * 1.3} Q 58 ${170 + hy * 1.3} 64 ${238 + hy * 1.3} Q 40 ${205 + hy * 1.3} 0 ${208 + hy * 1.3} Q -40 ${205 + hy * 1.3} -64 ${238 + hy * 1.3} Z`} fill={C.hair} {...S} />
      {doubled ? <g transform={`translate(0 ${hy * 1.3})`}>
        <path d="M -34 244 l 16 6 M 34 244 l -16 6" {...S} />
        {open && talk ? <g>
          <ellipse cx={0} cy={282} rx={talk.rx} ry={mry} fill="#5a1822" {...S} strokeWidth={5} />
          <ellipse cx={0} cy={282 + mry * 0.5} rx={talk.rx * 0.6} ry={mry * 0.34} fill="#e8737f" />
        </g> : <path d="M -24 282 q 12 -6 24 0 q 12 6 24 0" fill="none" {...S} />}
        <path d="M 64 214 q 8 10 2 20" fill="none" stroke="#7ec8ff" strokeWidth={6} strokeLinecap="round" />
      </g> : bulge ? <g>
        {/* W5.2: eyes bulging (white discs, small pupils), mouth a round O */}
        <circle cx={-24} cy={240} r={15} fill="#fff" {...S} strokeWidth={3} /><circle cx={24} cy={240} r={15} fill="#fff" {...S} strokeWidth={3} />
        <circle cx={-24} cy={242} r={5} fill={C.ink} /><circle cx={24} cy={242} r={5} fill={C.ink} />
        <ellipse cx={0} cy={280} rx={12} ry={15} fill="#9b2f3a" {...S} strokeWidth={3} />
      </g> : <g>
        <circle cx={-22 + look * 6} cy={244 - look * 6} r={6} fill={C.ink} /><circle cx={22 + look * 6} cy={244 - look * 6} r={6} fill={C.ink} />
        {happy ? <path d="M -22 272 q 22 20 44 0" fill="none" {...S} /> : <ellipse cx={0} cy={278} rx={10} ry={12} fill="#9b2f3a" {...S} strokeWidth={3} />}
      </g>}
      </g>
    </g>
  );
};

/** Fat orange cat. `pose`: perch (crouched, facing left, tail down), leap (airborne, facing down-left), sit (on the lap, front view, tail up). */
const Cat = ({pose, x, y, r = 0, s = 1, wig = 0, sy = 1}: {pose: 'perch' | 'leap' | 'sit'; x: number; y: number; r?: number; s?: number; wig?: number; sy?: number}) => {
  if (pose === 'sit') return (
    <g transform={`translate(${x} ${y}) scale(${s}${sy !== 1 ? ` ${s * sy}` : ''})`}>
      {/* tail up behind */}
      {limb('M 40 10 Q 90 -40 70 -120', C.cat, 18)}
      <ellipse cx={0} cy={0} rx={70} ry={58} fill={C.cat} {...S} />
      <ellipse cx={0} cy={14} rx={36} ry={34} fill={C.catLight} />
      {/* front legs straight under the shoulders, paws on his lap */}
      <rect x={-34} y={20} width={24} height={44} rx={10} fill={C.cat} {...S} /><rect x={10} y={20} width={24} height={44} rx={10} fill={C.cat} {...S} />
      <circle cx={0} cy={-60} r={46} fill={C.cat} {...S} />
      <path d="M -40 -84 L -36 -124 L -10 -100 Z M 40 -84 L 36 -124 L 10 -100 Z" fill={C.cat} {...S} />
      <path d="M -26 -96 l 10 4 M -30 -82 l 12 2 M 26 -96 l -10 4 M 30 -82 l -12 2" {...S} strokeWidth={3} stroke={C.catDark} />
      <path d="M -24 -64 q 8 -8 16 0 M 8 -64 q 8 -8 16 0" fill="none" {...S} />
      <path d="M -6 -48 l 6 6 l 6 -6" fill="none" {...S} strokeWidth={3} />
    </g>
  );
  if (pose === 'perch') return (
    <g transform={`translate(${x} ${y})${sy !== 1 ? ` translate(0 52) scale(1 ${sy}) translate(0 -52)` : ''}`}>
      {/* W5.2: \`wig\` swings the hips and tail about the front paws (deg); 0 draws the look still exactly */}
      <g transform={wig ? `rotate(${wig} -40 40)` : undefined}>
      {limb('M 60 10 Q 100 40 90 90', C.cat, 16)}
      <ellipse cx={10} cy={0} rx={78} ry={46} fill={C.cat} {...S} />
      <path d="M -10 -40 l 0 30 M 20 -44 l 0 30 M 50 -38 l 0 28" {...S} stroke={C.catDark} strokeWidth={6} />
      <rect x={36} y={24} width={22} height={28} rx={9} fill={C.cat} {...S} />
      </g>
      <rect x={-50} y={24} width={22} height={28} rx={9} fill={C.cat} {...S} />
      <circle cx={-62} cy={-20} r={40} fill={C.cat} {...S} />
      <path d="M -92 -40 L -92 -76 L -66 -56 Z M -40 -46 L -30 -80 L -54 -60 Z" fill={C.cat} {...S} />
      <circle cx={-76} cy={-22} r={6} fill={C.ink} /><circle cx={-50} cy={-22} r={6} fill={C.ink} />
      <path d="M -68 -4 l 5 5 l 5 -5" fill="none" {...S} strokeWidth={3} />
    </g>
  );
  // leap: body extended along the flight, rotated by r (deg); facing screen left. Front legs reach ahead (shoulder -> elbow back -> wrist -> paw,
  // elbows opened), hind legs trailing straight back (knee forward then hock back, extended), tail streaming behind.
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      {limb('M 80 -6 Q 130 -20 170 -6', C.cat, 16)}
      {/* far legs (behind the body) */}
      {limb('M 58 4 L 92 22 L 140 34', C.catDark, 18)}
      {limb('M -46 6 L -80 24 L -128 36', C.catDark, 18)}
      <ellipse cx={10} cy={0} rx={86} ry={42} fill={C.cat} {...S} />
      <path d="M -20 -38 l 0 26 M 10 -42 l 0 28 M 40 -38 l 0 26" {...S} stroke={C.catDark} strokeWidth={6} />
      {/* near legs */}
      {limb('M 62 10 L 96 30 L 146 46', C.cat, 20)}
      {limb('M -40 12 L -76 32 L -122 50', C.cat, 20)}
      <circle cx={-124} cy={52} r={11} fill={C.catLight} {...S} strokeWidth={3} />
      <circle cx={-82} cy={-24} r={40} fill={C.cat} {...S} />
      <path d="M -108 -48 L -112 -84 L -84 -62 Z M -62 -54 L -50 -88 L -74 -64 Z" fill={C.cat} {...S} />
      {/* wide eyes on the target, open mouth: wheee */}
      <circle cx={-98} cy={-26} r={9} fill="#fff" {...S} strokeWidth={3} /><circle cx={-70} cy={-28} r={9} fill="#fff" {...S} strokeWidth={3} />
      <circle cx={-100} cy={-24} r={4} fill={C.ink} /><circle cx={-72} cy={-26} r={4} fill={C.ink} />
      <ellipse cx={-88} cy={-4} rx={7} ry={6} fill="#9b2f3a" {...S} strokeWidth={3} />
    </g>
  );
};

export const ClipCat = ({state, talk}: {state: 'perch' | 'leap' | 'land' | 'after'; talk?: Talk}) => (
  <g>
    <Room />
    {state === 'perch' && <><Owner /><Cat pose="perch" x={330} y={262} /><Heart x={250} y={120} s={1.2} /><Heart x={110} y={160} s={0.9} /><Heart x={200} y={60} s={0.8} /></>}
    {state === 'leap' && <><Owner happy={false} look={1} />
      {/* three short speed lines behind the cat along its flight (no trail on the card edge) */}
      <path d="M 360 170 l 26 -34 M 392 190 l 26 -34 M 330 150 l 22 -30" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
      <Cat pose="leap" x={328} y={292} r={-48} /></>}
    {/* land: the cat on his thighs (the lap), his hands flung up clear of it, starburst over the landing point */}
    {state === 'land' && <><Owner happy={false} arms="startle" /><Cat pose="sit" x={216} y={560} s={0.9} /><Starburst cx={216} cy={575} d={260} /></>}
    {state === 'after' && <><Owner doubled arms="stomach" talk={talk} /><Cat pose="sit" x={216} y={584} s={0.82} /></>}
  </g>
);

// ---------------------------------------------------------------------------------------------------------------- W5.2 G3: B04-SH02 leap
// Boss, 28 Nov 2026 (EDU-EP51-BOARD-R3 B04-SH02). Shot-local frame `f` of B04-SH02 (79 f). 0-44 perch on the backrest, hearts drifting up and out
// by 30; 12-42 hip wiggle (+-4 deg, 6 f period); 38-44 crouch (body squashes onto the hind legs: weight on the hind legs at take-off). 44 take-off,
// airborne 44-63: up off the backrest to the apex (50-53) above and behind the owner's LEFT shoulder (screen right), then diving head-first down
// past that shoulder onto his thighs (LS-CLIP-CAT-LEAP pose, rotating head-down; reference projects/edu/EDU/references/edu51/2026-11-28_aq06-cat-leap-down.jpg).
// The cat starts behind him (on the backrest), so the owner paints over it to 56 and it paints in front from 57, when it is beside his shoulder.
// Three speed lines trail it 46-60. 63 lands sitting on his thighs (squash 0.82 -> 1.05 -> 1, 63-67), starburst Ø 260 screen px at the full card
// (133 viewbox units) pops over the landing point at 63 (1.1 -> 1.0 by 66); the owner smiles with the mug to 62, then his hands fly up clear (the
// mug tipping in the RIGHT hand) and his eyes bulge. Reframe while the card grows to full (0-10): the clip zooms out to 0.85 about the top centre and
// rises 55 viewbox units (`clipFrame`), so the landing sits above screen y 1040 (out of the caption band) with the apex inside the card; then the
// clip pushes 1.00 -> 1.06 over 10-79 about the landing point. Wall, floor and sofa are extended past the room's edges for the zoomed-out frame.
export const CAT_LAND: [number, number] = [216, 560];
const sm = (u: number) => { const x = Math.max(0, Math.min(1, u)); return x * x * (3 - 2 * x); };
const sp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
const key = (f: number, k: [number, number][]) => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * sm((f - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; };
/** The clip's reframe at frame f: zoom `z` about (216, 0), rise `dy`, then `push` about the (reframed) landing point. */
export const clipFrame = (f: number) => { const g = 1 - (1 - sp(f, 0, 10)) ** 2; return {z: 1 - 0.15 * g, dy: 55 * g, push: 1 + 0.06 * sp(f, 10, 79)}; };
/** A clip point (room viewbox) to the card's screen viewbox at frame f. */
export const clipPoint = (f: number, x: number, y: number): [number, number] => {
  const {z, dy, push} = clipFrame(f), X = (v: number) => 216 + (v - 216) * z, Y = (v: number) => v * z - dy;
  const lx = X(CAT_LAND[0]), ly = Y(CAT_LAND[1]);
  return [lx + (X(x) - lx) * push, ly + (Y(y) - ly) * push];
};
/** The cat's leap body centre (room viewbox) and rotation (deg) at frame f (44..63). */
export const leapAt = (f: number): {x: number; y: number; r: number} => ({
  x: key(f, [[44, 330], [50, 340], [53, 338], [58, 312], [62, 236]]),
  y: key(f, [[44, 262], [50, 222], [53, 228], [58, 350], [62, 515]]),
  r: key(f, [[44, 12], [50, -12], [53, -25], [58, -58], [62, -62]]),
});

export const ClipCatLeap = ({f}: {f: number}) => {
  const {z, dy, push} = clipFrame(f), [lx, ly] = CAT_LAND, [px, py] = clipPoint(f, lx, ly);
  const landed = f >= 63, air = f >= 44 && !landed, front = f >= 57;
  const wig = f >= 12 && f <= 42 ? 4 * Math.sin((2 * Math.PI * (f - 12)) / 6) : 0;
  const crouch = key(f, [[38, 1], [43, 0.9]]), heart = 1 - sp(f, 18, 30), rise = f * 1.6;
  const L = air ? leapAt(f) : null, prev = air ? leapAt(Math.max(44, f - 2)) : null;
  const burst = key(f, [[63, 1.1], [66, 1]]);
  const cat = L && prev && <>
    {f >= 46 && f <= 60 && (() => {
      // three short white speed lines behind the cat, along its velocity
      const vx = L.x - prev.x, vy = L.y - prev.y, n = Math.hypot(vx, vy) || 1, ux = vx / n, uy = vy / n;
      return <g>{[-24, 0, 24].map((o, i) => { const bx = L.x - ux * (120 + i * 10) - uy * o, by = L.y - uy * (120 + i * 10) + ux * o;
        return <path key={i} d={`M ${bx} ${by} l ${-ux * 34} ${-uy * 34}`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />; })}</g>;
    })()}
    <Cat pose="leap" x={L.x} y={L.y} r={L.r} />
  </>;
  return (
    <g transform={`translate(${px} ${py}) scale(${push}) translate(${-px} ${-py}) translate(216 ${-dy}) scale(${z}) translate(-216 0)`}>
      {/* the room extended past its edges (zoomed-out frame) */}
      <rect x={-200} y={-100} width={832} height={700} fill={C.wall} />
      <rect x={-200} y={600} width={832} height={100} fill={C.wallLow} />
      <rect x={-200} y={700} width={832} height={400} fill={C.floor} />
      <rect x={-140} y={420} width={120} height={278} rx={30} fill={C.sofa} {...S} />
      <rect x={412} y={420} width={120} height={278} rx={30} fill={C.sofa} {...S} />
      <Room />
      {!front && cat}
      {landed ? <Owner happy={false} arms="startle" bulge /> : <Owner />}
      {front && cat}
      {f < 44 && <>
        <Cat pose="perch" x={330} y={262} wig={wig} sy={crouch} />
        {heart > 0.02 && <g opacity={heart}><Heart x={250} y={120 - rise} s={1.2} /><Heart x={110} y={160 - rise} s={0.9} /><Heart x={200} y={60 - rise} s={0.8} /></g>}
      </>}
      {landed && <><Cat pose="sit" x={lx} y={ly} s={0.9} sy={key(f, [[63, 0.82], [65, 1.05], [67, 1]])} />
        <g transform={`translate(${lx} ${ly + 15}) scale(${burst}) translate(${-lx} ${-(ly + 15)})`}><Starburst cx={lx} cy={ly + 15} d={133 / z} /></g></>}
    </g>
  );
};
