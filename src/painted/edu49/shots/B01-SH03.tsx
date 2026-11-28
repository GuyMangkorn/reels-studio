import {AbsoluteFill} from 'remotion';
import {ell, hardFill, rectPts, washAt} from '../../kit/draw';
import {paintFogBank49} from '../fog49';
import {hash} from '../../kit/hash';
import {type Pt} from '../../kit/painter';
import {C} from '../cast49';
import {horizonY, paintForestBack, paintPine} from '../set-forest';
import {clamp01, easeInOut, easeOut, frameOf, lerp, lin, orbit, shot49} from '../shot49';

// B01-SH03 (Boss W5.2 easy; BOARD-R2; 113 f): tilted up 30 deg (board 22; the ground still filled the lower third) into the pine canopy under an overcast sky. Grey cloud swallows the faint sun
// (f0-45, "แต่ไม่มีแดด"); a glowing dashed path runs straight (f5-36) and bends into a closed loop on "สมองเลยพาคุณวกกลับที่เดิม" (f36-100).
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 112));
  return orbit([0, 0, 0], lerp(3, 10, u), lerp(4.0, 3.6, u), 1.5, 900, 960, 30);
};
/** The path in picture px: up from START, then one loop that returns onto the straight stem. */
const PATH: Pt[] = (() => {
  const out: Pt[] = [];
  for (let i = 0; i <= 24; i++) out.push([540, 1010 - (i / 24) * 250]);
  const R = 190, cx = 540 - R, cy = 760;
  // leave straight up, curl left and come round to the stem lower down
  for (let i = 1; i <= 52; i++) {
    const a = -(i / 52) * Math.PI * 2;
    const shrink = 1 - 0.06 * (i / 52);
    out.push([cx + R * Math.cos(a) * shrink, cy + R * Math.sin(a) * 1.05 * shrink]);
  }
  return out;
})();
const reveal = (f: number) => (f < 36 ? (24 / 76) * easeInOut(lin(f, 5, 36)) : 24 / 76 + (52 / 76) * easeInOut(lin(f, 36, 100)));
const Path = ({tl}: {tl: number}) => {
  const f = frameOf('B01-SH03', tl), n = reveal(f) * (PATH.length - 1);
  if (n < 1) return null;
  const i = Math.floor(n), k = n - i, a = PATH[i], b = PATH[Math.min(PATH.length - 1, i + 1)];
  const tip: Pt = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const d = 'M ' + [...PATH.slice(0, i + 1), tip].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
  const pulse = 1 + 0.18 * Math.sin(f / 30 * Math.PI * 4);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <path d={d} fill="none" stroke="rgba(30,44,56,0.45)" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="rgba(255,214,120,0.35)" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#ffd778" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" />
        <circle cx={540} cy={1010} r={13} fill="#fff4d6" />
        <circle cx={tip[0]} cy={tip[1]} r={26 * pulse} fill="rgba(255,214,120,0.3)" />
        <circle cx={tip[0]} cy={tip[1]} r={14} fill="#ffe9ac" stroke="#7a5a14" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
export const shot = shot49('B01-SH03', C.skyTop, (p, f) => {
  const c = camAt(f), t = 4.2 + f / 30, hz = horizonY(c);
  paintForestBack(p, c, {t, boulder: false, bush: false, mist: 0.8, trunkShade: 0.75});
  // overcast: pale sun first, thick cloud drifting over it
  const cover = easeOut(lin(f, 0, 45)), sx = 770, sy = 330;
  washAt(p, 9001, '#f4f1de', 150 * (1 - 0.55 * cover), ell(sx, sy, 125, 125, 22), 0.5, 0.3);
  hardFill(p, 9002, '#dfe2d6', ell(sx, sy, 64, 64, 24));
  const cloud = (seed: number, x: number, y: number, rx: number, ry: number, col: string, op: number) => {
    washAt(p, seed, col, op, ell(x, y, rx, ry, 18), 0.3, 0.55);
    washAt(p, seed + 1, col, op * 0.8, ell(x - rx * 0.45, y + ry * 0.2, rx * 0.6, ry * 0.75, 14), 0.3, 0.55);
    washAt(p, seed + 2, col, op * 0.8, ell(x + rx * 0.4, y - ry * 0.25, rx * 0.55, ry * 0.8, 14), 0.3, 0.55);
  };
  for (let i = 0; i < 9; i++) cloud(9010 + i * 3, ((i * 263) % 1200) - 60 + f * 0.5, 100 + hash(i + 5) * 560, 270, 95, i % 2 ? '#74868f' : '#98a7ae', 150);
  cloud(9060, lerp(430, sx - 40, cover), sy + 25, 230, 100, '#7d8d96', 225 * clamp01(0.35 + cover));
  cloud(9070, lerp(1190, sx + 90, cover), sy - 35, 200, 85, '#8d9ca3', 210 * clamp01(0.3 + cover));
  // near trunks leaning into the frame from the sides, so the view reads as looking up through the canopy
  for (const [i, [x, z, h, r]] of ([[-3.5, -0.4, 8.4, 1.15], [3.6, -1.6, 9.0, 1.2], [-3.2, -3.6, 8.8, 1.1], [2.7, -4.4, 7.8, 1.0]] as const).entries()) paintPine(p, c, 9200 + i * 70, x, z, h, r, i < 2 ? '#14232c' : C.pineDeep, 245, 0.75);
  paintFogBank49(p, {y: hz - 330, height: 220, width: 1080, color: C.mistPale, density: 0.45, t: t + 5, seed: 9300});
  // ground fog over the far pines' bases, so their trunks do not stand as posts (F-10)
  paintFogBank49(p, {y: 1420, height: 200, width: 1080, color: '#40545f', density: 0.7, t: t + 2, seed: 9330});
  // two dense layers where the trunks stand (full-res y 1480-1760): they end in the ground mist
  paintFogBank49(p, {y: 1640, height: 340, width: 1080, color: '#2b3a38', density: 2.4, t: t + 3, seed: 9340});
  paintFogBank49(p, {y: 1600, height: 260, width: 1080, color: '#34474a', density: 2.0, t: t + 6, seed: 9350});
  paintFogBank49(p, {y: 1560, height: 300, width: 1080, color: C.mistLight, density: 0.35, t, seed: 9310});
  hardFill(p, 9320, '#101a22', [...rectPts(-20, -20, 130, 20).slice(0, 2), [60, 130], [-20, 240]] as Pt[]);
}, {Overlay: Path});
