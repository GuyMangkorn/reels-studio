// EDU-EP51-SHORT INSERT-BRAIN (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 VD51-07, "INSERT-BRAIN"). Crisp SVG cutaway of Jay's own head in profile
// facing screen right (spiky hair silhouette from his kit head), brain outline, two soft lit areas: AREA-SIDE (deep at the side, dashed edge = under
// the surface) and AREA-MID (a band on the inner midline). A small phone glyph in front of his eye shows the starburst. Wordless. No line, arrow or
// glow between the glyph and the head and nothing drawn below the head (picture honesty; research finding 1). Drawn in y 200..1040, x 90..990.
// `lit` 0..1 per area (the fades); `head` scales the head about its centre and `glyph` the phone (thumbnail T2: larger head, smaller phone).
import {Starburst} from './phone-ui';

// Fix round L1 (28 Nov 2026): head, neck and ear take Jay's own skin (kit `man-spiky` #8d5a3c) so the push-in dissolve stays on the same man; face lines
// are that skin darkened; the brain keeps its light #e9c9c0 so the brain and both lit areas still read inside the brown head.
export const BRAIN = {field: '#26303d', line: '#e8ecf2', flesh: '#8d5a3c', ear: '#7a4a2f', face: '#2b1a10', brain: '#e9c9c0', glow: '#ffb36b', hair: '#241d19'};

export const InsertBrain = ({side = 1, mid = 1, head = 1, glyph = 1, push = 1}: {side?: number; mid?: number; head?: number; glyph?: number; push?: number}) => {
  const hc = [520, 620];
  const glow = (u: number) => `rgba(255,179,107,${0.92 * u})`;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <radialGradient id="b51-side" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffd2a0" /><stop offset="60%" stopColor={BRAIN.glow} /><stop offset="100%" stopColor={BRAIN.glow} stopOpacity={0} /></radialGradient>
        <filter id="b51-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        <clipPath id="b51-brainclip"><path d={BRAIN_PATH} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill={BRAIN.field} />
      <g transform={`translate(540 660) scale(${push}) translate(-540 -660)`}>
        <g transform={`translate(${hc[0]} ${hc[1]}) scale(${head}) translate(${-hc[0]} ${-hc[1]})`}>
          {/* neck stub, cut flat at the bottom (nothing below the head) */}
          <path d="M 400 900 L 410 980 L 590 980 L 600 905 Z" fill={BRAIN.flesh} stroke={BRAIN.line} strokeWidth={6} strokeLinejoin="round" />
          {/* head profile facing right: crown, forehead, brow, nose, lips, chin, jaw, back of the head */}
          <path d={HEAD_PATH} fill={BRAIN.flesh} stroke={BRAIN.line} strokeWidth={7} strokeLinejoin="round" />
          {/* spiky hair silhouette (man-spiky) */}
          <path d={HAIR_PATH} fill={BRAIN.hair} stroke={BRAIN.line} strokeWidth={5} strokeLinejoin="round" />
          {/* ear */}
          <path d="M 470 640 q -30 -40 -2 -78 q 38 -16 46 34 q 4 40 -24 56 z" fill={BRAIN.ear} stroke={BRAIN.line} strokeWidth={5} />
          {/* closed, wincing eye and a clenched mouth line */}
          <path d="M 742 548 q 22 12 44 -2" fill="none" stroke={BRAIN.face} strokeWidth={6} strokeLinecap="round" />
          <path d="M 738 520 l 46 -8" fill="none" stroke={BRAIN.face} strokeWidth={6} strokeLinecap="round" />
          <path d="M 784 742 l 22 -3" fill="none" stroke={BRAIN.face} strokeWidth={6} strokeLinecap="round" />
          {/* brain inside the skull (scaled 0.86 about (530, 560) so it clears the hair and the skull line): outline, a few soft folds */}
          <g transform="translate(530 572) scale(0.86) translate(-530 -560)">
          <path d={BRAIN_PATH} fill={BRAIN.brain} stroke={BRAIN.line} strokeWidth={5} />
          <g clipPath="url(#b51-brainclip)" fill="none" stroke="#c99d93" strokeWidth={5} strokeLinecap="round">
            <path d="M 330 420 q 40 -40 90 -10 q 50 -50 100 -6 q 50 -40 100 4 q 40 -10 70 30" />
            <path d="M 320 500 q 50 20 90 -10 q 60 30 110 0 q 60 20 120 -6" />
            <path d="M 360 600 q 60 -30 130 0 q 60 20 120 -10" />
            <path d="M 420 690 q 60 -20 130 4" />
          </g>
          {/* AREA-MID: band on the inner midline (fades in on "เปิดวงจร") */}
          <g clipPath="url(#b51-brainclip)" opacity={mid}>
            <path d="M 410 540 Q 500 490 600 520" fill="none" stroke={glow(1)} strokeWidth={56} strokeLinecap="round" filter="url(#b51-soft)" />
            <path d="M 410 540 Q 500 490 600 520" fill="none" stroke="#ffd6a8" strokeWidth={30} strokeLinecap="round" />
          </g>
          {/* AREA-SIDE: deep at the side, dashed edge (inside, under the surface) (fades in on "เห็นคนอื่นเจ็บ") */}
          <g opacity={side}>
            <ellipse cx={500} cy={660} rx={84} ry={56} fill="url(#b51-side)" filter="url(#b51-soft)" />
            <ellipse cx={500} cy={660} rx={60} ry={38} fill="#ffc48a" />
            <ellipse cx={500} cy={660} rx={66} ry={43} fill="none" stroke="#fff1de" strokeWidth={4} strokeDasharray="10 9" />
          </g>
          </g>
        </g>
        {/* phone glyph in front of his eye, showing a tiny starburst; free-standing (no link to the head) */}
        {/* L1/M: moved 45 px right so the glyph clears the nose tip (x 858) */}
        <g transform={`translate(45 0) translate(880 640) scale(${glyph}) translate(-880 -640)`}>
          <rect x={820} y={535} width={120} height={210} rx={20} fill="#151515" stroke={BRAIN.line} strokeWidth={5} />
          <rect x={831} y={548} width={98} height={184} rx={12} fill="#8fd3f4" />
          <rect x={831} y={650} width={98} height={82} fill="#4fb34a" />
          <Starburst cx={880} cy={640} d={70} />
        </g>
      </g>
    </svg>
  );
};

const HEAD_PATH = 'M 300 620 C 290 470 360 330 520 300 C 650 280 760 340 790 450 C 798 480 800 505 796 520 L 812 560 C 818 572 840 600 858 628 C 866 642 852 650 836 652 L 830 690 C 838 700 834 712 822 716 C 830 728 828 744 812 750 C 806 790 790 830 740 846 C 690 860 640 860 600 905 L 400 900 C 380 860 340 800 316 730 C 306 700 300 660 300 620 Z';
const HAIR_PATH = 'M 292 600 C 280 470 330 360 430 312 L 410 262 L 470 296 L 470 236 L 530 288 L 560 222 L 590 290 L 650 238 L 650 300 L 720 268 L 704 326 L 780 318 L 752 368 C 700 350 640 350 600 370 C 520 340 440 370 400 420 C 350 470 330 540 330 610 Z';
const BRAIN_PATH = 'M 330 540 C 320 430 410 350 520 345 C 640 340 740 400 750 480 C 756 530 730 560 700 580 C 690 640 640 680 590 690 C 560 720 500 730 450 710 C 400 700 360 680 345 640 C 330 610 330 580 330 540 Z';
