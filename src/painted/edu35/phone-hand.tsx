import type {Pt} from '../kit/painter';

// EDU-EP35-SHORT B01-SH01 phone hand as SVG (Film, W5.1 look-note fix round 1, 2026-11-22; fixlist round 1, user: "ดูนิ้วให้สมดุลหน่อยตอนนี้
// ดูเล็กแปลก ๆ", SVG allowed). Replaces the brush-painted `paintHoldingHand` (phone.ts, LF-PHONE R2.2), whose fingertips were 46-56 px wide
// against a 780 px phone (0.5 cm on a 7.4 cm phone) and whose thumb was 92-124 px wide: about half an adult hand. Here every part is sized from
// one scale, the phone body width 780 px = 7.4 cm (105 px/cm), with an adult woman's hand (the narrator's "ลาป่วยค่ะ"): finger widths 1.3-1.6 cm,
// thumb 1.65-1.9 cm, thumb phalanges 2.6 + 3.0 cm, nail 1.1 x 1.2 cm.
//
// Hand line (thumb check): the user's RIGHT hand, palm toward the viewer behind the phone (hidden), fingers pointing screen left round the far
// (left) edge, so the thumb is on the clockwise side of wrist -> fingers = the upper side; it comes up from the lower right onto the keyboard
// with its nail to the viewer. Fingertips curl over the left bezel, index highest, little lowest and shortest.
//
// Flat modern style (VD35-11): flat fills, one shade step, thin even outlines (#9c6f52), no texture. Screen px, 1080 x 1920. `opacity` lets
// B01-SH02 fade the hand with the phone frame (f96-111).

export const PX_PER_CM = 780 / 7.4;
const SKIN = '#e2b084', SHADE = '#cf9b6f', DEEP = '#b98257', LIGHT = '#eec7a0', NAIL = '#f3dccb', NAIL_EDGE = '#fbeee4', LINE = '#9c6f52';

/** Thumb axis (screen px): MCP at the right phone edge, IP joint, tip centre; widths at each (px). */
export const THUMB = {mcp: [985, 1655] as Pt, ip: [800, 1452] as Pt, tip: [628, 1302] as Pt, w: [200, 184, 172] as const};
/** Fingers round the left edge: centre row y, width (px), how far the outer curve bulges left of the phone edge x 150, the tip curl radius over the bezel. */
export const FINGERS = [
  {id: 'index', y: 1086, w: 162, out: 118, curl: 0.42},
  {id: 'middle', y: 1252, w: 168, out: 124, curl: 0.42},
  {id: 'ring', y: 1414, w: 158, out: 116, curl: 0.4},
  {id: 'little', y: 1562, w: 136, out: 96, curl: 0.36},
] as const;
const EDGE = 150; // phone body left edge (PHONE.body[0])

const arc = (c: Pt, r: number, from: number, n = 16): Pt[] => Array.from({length: n + 1}, (_, i): Pt => [c[0] + r * Math.cos(from + (Math.PI * i) / n), c[1] + r * Math.sin(from + (Math.PI * i) / n)]);
/** Tapered capsule a -> b (widths w0 at a, w1 at b) as a polygon. */
const capsule = (a: Pt, b: Pt, w0: number, w1: number): Pt[] => {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return [...arc(b, w1 / 2, ang - Math.PI / 2), ...arc(a, w0 / 2, ang + Math.PI / 2)];
};
const d = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')}Z`;

/** One finger round the left edge: the outer curve (middle phalanx turning round the phone side) left of the edge, the tip curled over the bezel. */
const fingerPath = (f: (typeof FINGERS)[number]): string => {
  const h = f.w / 2, x0 = EDGE - f.out, r = f.curl * f.w;
  // top edge from the bezel to the outer curve, round the outer curve, bottom edge back, then the curled tip over the bezel
  return `M${EDGE + 4},${f.y - h} L${x0 + h * 0.9},${f.y - h} C${x0 + h * 0.2},${f.y - h} ${x0},${f.y - h * 0.55} ${x0},${f.y} ` +
    `C${x0},${f.y + h * 0.55} ${x0 + h * 0.2},${f.y + h} ${x0 + h * 0.9},${f.y + h} L${EDGE + 4},${f.y + h} ` +
    `L${EDGE},${f.y + r} A${r},${r} 0 0 0 ${EDGE},${f.y - r} Z`;
};

export const PhoneHandSvg = ({opacity = 1}: {opacity?: number}) => {
  const {mcp, ip, tip, w} = THUMB;
  const seg1 = capsule(mcp, ip, w[0], w[1]), seg2 = capsule(ip, tip, w[1], w[2]);
  // the hand's radial side and thenar beyond the phone's right edge, cupping its lower right corner, off frame right and bottom
  const mass = 'M1100,1395 C1060,1430 1015,1480 975,1545 C930,1615 892,1690 876,1780 C866,1840 864,1890 870,1935 L1100,1935 Z';
  const thumbAng = Math.atan2(tip[1] - ip[1], tip[0] - ip[0]), deg = (thumbAng * 180) / Math.PI;
  const u: Pt = [Math.cos(thumbAng), Math.sin(thumbAng)], n: Pt = [-u[1], u[0]];
  const nailC: Pt = [tip[0] - 4 * u[0], tip[1] - 4 * u[1]];
  // IP joint creases on the back of the thumb, across the axis
  const crease = (k: number, s: number) => { const c: Pt = [ip[0] + k * u[0], ip[1] + k * u[1]]; return `M${c[0] - s * n[0]},${c[1] - s * n[1]} Q${c[0] + 8 * u[0]},${c[1] + 8 * u[1]} ${c[0] + s * n[0]},${c[1] + s * n[1]}`; };
  // the shade side of the thumb: its lower (palm-ward) edge, the light from the upper left
  const shadeBand = capsule([mcp[0] + 0.3 * w[0] * n[0] * -1, mcp[1] - 0.3 * w[0] * n[1]], [tip[0] - 0.26 * w[2] * n[0], tip[1] - 0.26 * w[2] * n[1]], w[0] * 0.42, w[2] * 0.36);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity}}>
      <defs>
        <filter id="ph-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter>
        <clipPath id="ph-thumb"><path d={d(seg1)} /><path d={d(seg2)} /></clipPath>
      </defs>
      {/* contact shadow of the thumb and hand on the screen */}
      <g opacity={0.22} filter="url(#ph-soft)" transform="translate(12 18)">
        <path d={d(seg1)} fill="#000" /><path d={d(seg2)} fill="#000" />
      </g>
      {/* fingers round the left edge, little first so each finger above overlaps the one below */}
      {[...FINGERS].reverse().map((f, i) => {
        const r = f.curl * f.w, x0 = EDGE - f.out;
        const col = i === 3 ? SKIN : i === 2 ? '#dfac7f' : i === 1 ? '#daa67a' : '#d6a175';
        // the finger rises a little toward its knuckle (it comes up from the palm behind the phone), so each is tilted 9 deg about its bezel point
        return (
          <g key={f.id} transform={`rotate(-9 ${EDGE} ${f.y})`}>
            <path d={fingerPath(f)} fill={col} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
            {/* shade on the underside, the DIP crease where the finger turns round the edge, the nail seen at an angle on the curled tip */}
            <path d={`M${x0 + f.w * 0.22},${f.y + f.w * 0.3} Q${x0 + f.out * 0.55},${f.y + f.w * 0.43} ${EDGE + 2},${f.y + f.w * 0.36}`} fill="none" stroke={SHADE} strokeWidth={f.w * 0.15} strokeLinecap="round" opacity={0.85} />
            <path d={`M${EDGE - 22},${f.y - f.w * 0.36} Q${EDGE - 30},${f.y - f.w * 0.1} ${EDGE - 24},${f.y + f.w * 0.12}`} fill="none" stroke={LINE} strokeWidth={2.5} strokeLinecap="round" opacity={0.75} />
            <path d={`M${x0 + 16},${f.y - f.w * 0.2} Q${x0 + 26},${f.y} ${x0 + 16},${f.y + f.w * 0.2}`} fill="none" stroke={LINE} strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />
            <ellipse cx={EDGE + r * 0.15} cy={f.y - f.w * 0.17} rx={r * 0.62} ry={f.w * 0.15} fill={NAIL} stroke={LINE} strokeWidth={2.5} />
            <ellipse cx={EDGE + r * 0.5} cy={f.y - f.w * 0.17} rx={r * 0.22} ry={f.w * 0.11} fill={NAIL_EDGE} />
          </g>
        );
      })}
      {/* hand mass and thumb: outlines first, then the fills, so the union has one clean outline */}
      <g stroke={LINE} strokeWidth={9} strokeLinejoin="round" fill={LINE}>
        <path d={mass} /><path d={d(seg1)} /><path d={d(seg2)} />
      </g>
      <path d={mass} fill={SHADE} />
      <path d="M1100,1440 C1065,1470 1030,1515 1000,1565 L1100,1600 Z" fill={SKIN} />
      <path d={d(seg1)} fill={SKIN} /><path d={d(seg2)} fill={SKIN} />
      <g clipPath="url(#ph-thumb)">
        <path d={d(shadeBand)} fill={SHADE} />
        <path d={d(capsule([mcp[0] + 0.28 * w[0] * n[0], mcp[1] + 0.28 * w[0] * n[1]], [tip[0] + 0.22 * w[2] * n[0], tip[1] + 0.22 * w[2] * n[1]], w[0] * 0.16, w[2] * 0.12))} fill={LIGHT} />
      </g>
      <path d={crease(-6, w[1] * 0.26)} fill="none" stroke={DEEP} strokeWidth={3} strokeLinecap="round" />
      <path d={crease(14, w[1] * 0.2)} fill="none" stroke={DEEP} strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
      {/* thumbnail: an oval along the thumb, the free edge lighter toward the tip */}
      <g transform={`translate(${nailC[0]} ${nailC[1]}) rotate(${deg})`}>
        <ellipse cx={0} cy={0} rx={64} ry={56} fill={NAIL} stroke={LINE} strokeWidth={3} />
        <path d="M30,-46 A64,56 0 0 1 30,46 Q48,0 30,-46 Z" fill={NAIL_EDGE} />
        <path d="M-40,-30 Q-58,0 -40,30" fill="none" stroke={SHADE} strokeWidth={3} opacity={0.7} />
      </g>
    </svg>
  );
};

/** Measured proportions (px and ratios) of this hand against the phone, for the handoff. */
export const phoneHandMeasure = () => {
  const len = (a: Pt, b: Pt) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]));
  const phoneW = 780, fw = FINGERS.map((f) => f.w), thumbW = THUMB.w[0];
  const thumbLen = len(THUMB.mcp, THUMB.ip) + len(THUMB.ip, THUMB.tip) + THUMB.w[2] / 2;
  return {pxPerCm: Math.round(PX_PER_CM), fingerW: fw.join('/'), fingerWcm: fw.map((v) => (v / PX_PER_CM).toFixed(2)).join('/'), thumbW, thumbLenPx: Math.round(thumbLen), thumbLenCm: (thumbLen / PX_PER_CM).toFixed(1),
    fingerToThumbW: (fw[0] / thumbW).toFixed(2), fingerToPhoneW: (fw[1] / phoneW).toFixed(2), thumbToPhoneW: (thumbW / phoneW).toFixed(2), fingerSpan: FINGERS[3].y + FINGERS[3].w / 2 - (FINGERS[0].y - FINGERS[0].w / 2)};
};
