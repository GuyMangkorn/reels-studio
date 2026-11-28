import {AbsoluteFill} from 'remotion';
import {ell, hardFill, inkLine, rectPts, washAt} from '../../kit/draw';
import {hash} from '../../kit/hash';
import {type Painter, type Pt} from '../../kit/painter';
import {C} from '../cast49';
import {pushPts, pushTransform} from '../insert';
import {easeInOut, easeOut, frameOf, lerp, lin, shot49} from '../shot49';

// B05-SH01 (Boss W5.2 easy; BOARD-R2; 98 f): INSERT-MAP. Phone map of the dark forest from above; the GPS trail traces a pretzel / figure
// eight (f6-80, "ม้วนเป็นเลขแปด" f55) while the picture pulls out 1.08 -> 1.00 and the P pin of the parking lot pops in right beside it.
export const zoomAt = (f: number) => lerp(1.08, 1, easeInOut(lin(f, 0, 97)));
/** Cubic segments of the trail (start, then [c1, c2, end]). */
const START: Pt = [480, 860];
const SEG: [Pt, Pt, Pt][] = [
  [[310, 830], [290, 610], [440, 580]], [[570, 555], [620, 710], [480, 730]], [[330, 750], [320, 460], [480, 430]],
  [[640, 400], [670, 600], [520, 650]], [[400, 690], [420, 820], [540, 845]], [[610, 860], [640, 920], [680, 975]],
];
export const TRAIL: Pt[] = (() => {
  const out: Pt[] = [START];
  let a = START;
  for (const [c1, c2, d] of SEG) {
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, m = 1 - t;
      out.push([0, 1].map((j) => m * m * m * a[j] + 3 * m * m * t * c1[j] + 3 * m * t * t * c2[j] + t * t * t * d[j]) as Pt);
    }
    a = d;
  }
  return out;
})();

const crown = (p: Painter, seed: number, z: (q: Pt[]) => Pt[], x: number, y: number, r: number) => {
  washAt(p, seed, '#121c17', 170, z(ell(x + r * 0.22, y + r * 0.26, r, r * 0.92, 14)), 0.12, 0.4);
  const star: Pt[] = Array.from({length: 18}, (_, i): Pt => { const a = (i / 18) * Math.PI * 2 + hash(seed) * 3, k = i % 2 ? 0.72 : 1; return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]; });
  hardFill(p, seed + 1, seed % 3 ? C.canopyMid : '#264033', z(star));
  washAt(p, seed + 2, '#55755b', 130, z(ell(x - r * 0.22, y - r * 0.22, r * 0.42, r * 0.36, 10)), 0.2, 0.6);
};
const car = (p: Painter, seed: number, z: (q: Pt[]) => Pt[], x: number, y: number, col: string) => {
  const body = z([[x - 20, y - 34], [x + 20, y - 34], [x + 23, y - 22], [x + 23, y + 28], [x + 18, y + 36], [x - 18, y + 36], [x - 23, y + 28], [x - 23, y - 22]]);
  hardFill(p, seed, col, body);
  inkLine(p, seed + 1, body, {color: '#14181c', weight: 2});
  hardFill(p, seed + 2, '#2a3440', z(rectPts(x - 15, y - 18, x + 15, y - 4)));
  hardFill(p, seed + 3, '#2a3440', z(rectPts(x - 15, y + 12, x + 15, y + 22)));
};
const paint = (p: Painter, f: number) => {
  const s = zoomAt(f), z = pushPts(s);
  hardFill(p, 4001, C.canopyDark, rectPts(-40, -40, 1120, 1960));
  for (let i = 0; i < 18; i++) washAt(p, 4010 + i, i % 2 ? '#24362c' : '#2a4034', 150, z(ell(((i * 237) % 1000) + 40, ((i * 313) % 1750) + 80, 130, 115, 14)), 0.35, 0.55);
  for (let row = 0; row < 17; row++) {
    for (let col = 0; col < 10; col++) {
      const i = row * 10 + col;
      const x = 30 + col * 118 + (row % 2) * 55 + (hash(i + 3) - 0.5) * 50, y = 90 + row * 108 + (hash(i + 7) - 0.5) * 50;
      if (x > 620 && x < 910 && y > 890 && y < 1190) continue;
      crown(p, 4100 + i * 3, z, x, y, 36 + hash(i + 11) * 24);
    }
  }
  // contour lines and a forest track
  for (let i = 0; i < 4; i++) { const y = 360 + i * 230; inkLine(p, 4060 + i, z([[190, y], [360, y - 55], [560, y - 20], [720, y + 40], [900, y + 5]]), {closed: false, color: '#6d8a74', weight: 2, curve: 0.5}); }
  // parking lot with three cars, the red one Kong's
  const lot = z(rectPts(628, 925, 886, 1160));
  hardFill(p, 4080, '#565c66', lot);
  inkLine(p, 4081, lot, {color: '#a7b0bc', weight: 4});
  for (let x = 680; x < 880; x += 66) inkLine(p, 4082 + x, z([[x, 1062], [x, 1150]]), {closed: false, color: '#e8e2d5', weight: 3});
  car(p, 4090, z, 713, 1108, '#b8322c');
  car(p, 4094, z, 779, 1108, '#c9d0d6');
  car(p, 4098, z, 845, 1108, '#5b7fa8');
};
const Phone = ({tl}: {tl: number}) => {
  const f = frameOf('B05-SH01', tl), u = easeInOut(lin(f, 6, 80)), n = u * (TRAIL.length - 1), i = Math.floor(n), k = n - i;
  const a = TRAIL[i], b = TRAIL[Math.min(TRAIL.length - 1, i + 1)];
  const tip: Pt = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const d = 'M ' + [...TRAIL.slice(0, i + 1), tip].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
  const pin = easeOut(lin(f, 58, 70)), over = 1 + 0.25 * Math.sin(Math.PI * lin(f, 62, 78));
  const ring = (f % 30) / 30;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={pushTransform(zoomAt(f))}>
          <path d={d} fill="none" stroke="rgba(255,107,53,0.34)" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke={C.trailGlow} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" />
          <circle cx={START[0]} cy={START[1]} r={13} fill="#fff4d6" stroke="#7a3a14" strokeWidth={3} />
          <circle cx={tip[0]} cy={tip[1]} r={20 + 26 * ring} fill="none" stroke="#4dabf7" strokeWidth={4} opacity={1 - ring} />
          <circle cx={tip[0]} cy={tip[1]} r={17} fill="#4dabf7" stroke="#ffffff" strokeWidth={5} />
          {pin > 0 && (
            <g transform={`translate(760 985) scale(${pin * over})`}>
              <path d="M 0 44 L -20 8 L 20 8 Z" fill="#1c7ed6" />
              <rect x={-48} y={-82} width={96} height={96} rx={22} fill="#1c7ed6" stroke="#ffffff" strokeWidth={6} />
              <text x={0} y={-10} textAnchor="middle" fill="#ffffff" fontSize={72} fontWeight={800} fontFamily="sans-serif">P</text>
            </g>
          )}
          {/* the phone: outside the screen is dimmed, then the bezel and the speaker pill */}
          <path d="M -80 -80 H 1160 V 2000 H -80 Z M 186 240 Q 150 240 150 280 V 1180 Q 150 1220 190 1220 H 890 Q 930 1220 930 1180 V 280 Q 930 240 894 240 Z" fill="rgba(8,12,14,0.78)" fillRule="evenodd" />
          <rect x={150} y={225} width={780} height={1010} rx={56} fill="none" stroke="#121619" strokeWidth={30} />
          <rect x={166} y={241} width={748} height={978} rx={42} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={3} />
          <rect x={470} y={252} width={140} height={26} rx={13} fill="#121619" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
export const shot = shot49('B05-SH01', C.canopyDark, paint, {Overlay: Phone});
