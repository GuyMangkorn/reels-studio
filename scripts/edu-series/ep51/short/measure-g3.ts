// EDU-EP51 W5.2 G3 plate geometry (Boss): runs each line-up shot's paint through a no-op painter at the given shot-local frames and prints every
// figure's head, top, seated lead (hip - top), hands and arm ratios (max of upper/fore over the 0.26 m bone at the card's lens unit; elbow = 2 x
// the upper-arm midpoint - shoulder). B04-SH02: the card box and the clip's landing point and cat path on screen.
//   node --import tsx scripts/edu-series/ep51/short/measure-g3.ts [SHOT:f,f,...]
import {BONE} from '../../../../src/painted/kit/cast';
import type {Painter} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu51/looks';
import {edu51Shots} from '../../../../src/painted/shots/edu51';
import {CAT_LAND, clipPoint, leapAt} from '../../../../src/painted/edu51/clip-cat';
import {CARD} from '../../../../src/painted/edu51/phone-ui';

const stub: any = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : stub), apply: () => stub});
const DEF: Record<string, number[]> = {'B03-SH03': [0, 23, 25, 27, 29, 31, 33, 37, 44, 85, 89, 110], 'B03-SH04': [0, 3, 5, 7, 10, 16, 40, 70], 'B04-SH02': [0, 5, 10, 42, 44, 48, 53, 58, 62, 63, 66, 70, 78]};
const args = process.argv.slice(2);
const want: Record<string, number[]> = args.length ? Object.fromEntries(args.map((a) => { const [s, fs] = a.split(':'); return [s, fs.split(',').map(Number)]; })) : DEF;
const r = (v: number) => v.toFixed(0), d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
for (const [id, frames] of Object.entries(want)) {
  const shot = edu51Shots.find((s) => s.serves[0] === id);
  if (!shot) { console.log(id, 'no plate'); continue; }
  for (const f of frames) {
    shot.paint(stub as Painter, {tl: f / 30, width: 1080, height: 1920});
    const rows = MEASURE.map(({who, a, u}) => {
      const hip = a.feet[1] - 0.38 * u, L = BONE * u;
      const arm = (sh: number[], up: number[], h: number[]) => { const e = [2 * up[0] - sh[0], 2 * up[1] - sh[1]]; return Math.max(d(sh, e), d(e, h)) / L; };
      const mY = (y: number) => ((a.feet[1] - y) / u).toFixed(2);
      return `${who} head (${r(a.head[0])}, ${r(a.head[1])}) top ${r(a.headTop)} lead ${r(hip - a.headTop)} rH (${r(a.rHand[0])}, ${r(a.rHand[1])}) ${mY(a.rHand[1])}m lH (${r(a.lHand[0])}, ${r(a.lHand[1])}) ${mY(a.lHand[1])}m armR ${arm(a.rShoulder, a.rUpper, a.rHand).toFixed(2)} armL ${arm(a.lShoulder, a.lUpper, a.lHand).toFixed(2)}`;
    });
    let card = '';
    if (id === 'B04-SH02' && shot.Overlay) {
      const el: any = shot.Overlay({tl: f / 30, width: 1080, height: 1920, camera: shot.camera(f / 30), opacity: 1} as any);
      const b = el?.props?.box;
      if (b) {
        const k = b.w / CARD.w, sx = b.x0 + CARD.bezel * k, sy = b.y0 + CARD.bezel * k, s = (CARD.w - 2 * CARD.bezel) * k / (CARD.w - 2 * CARD.bezel);
        const scr = (x: number, y: number) => { const [vx, vy] = clipPoint(f, x, y); return [sx + vx * s, sy + vy * s]; };
        const land = scr(CAT_LAND[0], CAT_LAND[1] + 15), cat = f >= 44 && f < 63 ? leapAt(f) : null, c = cat ? scr(cat.x, cat.y) : null, top = scr(216, 176), shoe = scr(216, 750);
        card = ` | card x ${r(b.x0)}..${r(b.x0 + b.w)} y ${r(b.y0)}..${r(b.y0 + b.h)} k ${k.toFixed(3)} landing (${r(land[0])}, ${r(land[1])}) ownerTop ${r(top[1])} shoes ${r(shoe[1])}${c ? ` cat (${r(c[0])}, ${r(c[1])}) rot ${cat!.r.toFixed(0)}` : ''}`;
      }
    }
    console.log(`${id} f${f}: ${rows.join(' ; ')}${card}`);
  }
}
