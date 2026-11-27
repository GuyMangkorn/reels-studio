import type {PaintedShot} from '../../shot';
import {STILL_CAMERA} from '../../kit/camera';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {type YCam} from '../../kit/ycam';
import type {Item} from '../../kit/world';
import {ease, lin, mix} from '../easy-lib';
import {COUNT, fig} from '../looks';
import {C, paintQuay, ycam} from '../set';

// B05-SH02: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// QUAY-SIDE close, dusk: the count's pale profile over the barrel's rim, the black tar glinting with the orange sky. He says the line (f2-f93)
// slowly, a faint hopeful brow lift f55-f75, then holds; one bubble swells f105-f114 and pops. No taste, no touch. The barrel rim is laid in
// picture space (a world barrel 0.85 m high sits below this frame); it grows with the push like a prop at 0.65 m.

const AT: V3 = [0.22, 0, 4.82];
const camAt = (f: number): YCam => ycam(mix(-0.7, -0.55, ease(f, 0, 94)), 1.3, 4.85, 90, 1000, 800);

const rim = (p: Painter, f: number, s: number) => {
  // Barrel mouth: centre (cx, cy), grown about the push by `s`.
  const cx = 470, cy = 800 + (1150 - 800) * s, rx = 560 * s, ry = 150 * s;
  const outer = ell(cx, cy, rx, ry, 44), inner = ell(cx, cy + 6 * s, rx - 46 * s, ry - 26 * s, 44);
  const side: Pt[] = [...outer.filter((q) => q[1] >= cy - 1).sort((a, b) => a[0] - b[0]), [cx + rx * 0.97, 1960], [cx - rx * 0.97, 1960]];
  hardFill(p, 5500, '#4a3122', outer);
  hardFill(p, 5501, '#4a3122', side);
  inkLine(p, 5502, side, {weight: 1.6, color: '#1a100a'});
  for (let i = -3; i <= 3; i++) { const x = cx + i * rx * 0.27, y = cy + ry * Math.sqrt(1 - (i * 0.27) ** 2); inkLine(p, 5503 + i + 3, [[x, y], [x + i * 8, 1960]], {closed: false, weight: 1.4, color: '#2a1a10'}); }
  // Iron hoop under the lip.
  const hoop: Pt[] = outer.filter((q) => q[1] >= cy).sort((a, b) => a[0] - b[0]).map(([x, y]) => [x, y + 64 * s]);
  inkLine(p, 5512, hoop, {closed: false, weight: 20 * s, color: '#231c1a'});
  inkLine(p, 5513, hoop.map(([x, y]) => [x, y - 9 * s] as Pt), {closed: false, weight: 2, color: '#c9784a'});
  inkLine(p, 5514, outer, {weight: 2, color: '#1a100a'});
  hardFill(p, 5515, C.tar, inner);
  inkLine(p, 5516, inner, {weight: 1.8, color: '#0a0705'});
  // The orange dusk lip light on the far edge.
  inkLine(p, 5517, outer.filter((q) => q[1] < cy).sort((a, b) => a[0] - b[0]).map(([x, y]) => [x, y + 9 * s] as Pt), {closed: false, weight: 5, color: '#e8874a'});
  // Sky glints on the tar: two long soft reflections and short streaks, breathing slightly.
  const w = Math.sin(f * 0.07);
  washAt(p, 5520, '#f0904e', 95, ell(cx - 200 * s + 6 * w, cy - 20 * s, 150 * s, 24 * s, 20, -0.08), 0.15, 0.2);
  washAt(p, 5521, '#8fa3c0', 70, ell(cx + 220 * s - 5 * w, cy + 34 * s, 120 * s, 18 * s, 18, 0.06), 0.15, 0.2);
  for (const [i, [dx, dy, len, col]] of ([[-250, -34, 90, '#ffb070'], [-130, 4, 56, '#f29a5c'], [190, 20, 70, '#c3d0e4'], [60, 62, 44, '#e8874a']] as [number, number, number, string][]).entries()) {
    inkLine(p, 5522 + i, [[cx + (dx - len / 2) * s + 4 * w, cy + dy * s], [cx + (dx + len / 2) * s + 4 * w, cy + (dy - 3) * s]], {closed: false, weight: 4, color: col});
  }
  // One bubble: swells f105-f114, bursts into a ring.
  const bx = cx - 40 * s, by = cy - 14 * s;
  if (f >= 105 && f < 114) {
    const r = 52 * s * (0.3 + 0.7 * ease(f, 105, 113));
    const dome: Pt[] = Array.from({length: 15}, (_, i): Pt => { const a = Math.PI + (i / 14) * Math.PI; return [bx + r * Math.cos(a), by + r * 0.95 * Math.sin(a)]; });
    hardFill(p, 5530, '#1c1612', [...dome, [bx + r * 0.9, by + r * 0.18], [bx, by + r * 0.3], [bx - r * 0.9, by + r * 0.18]]);
    inkLine(p, 5531, dome, {closed: false, weight: 3, color: '#e8874a', curve: 0.5});
    hardFill(p, 5532, '#ffd9ac', ell(bx - r * 0.34, by - r * 0.58, r * 0.18, r * 0.12, 10));
  }
  const pop = lin(f, 114, 122);
  if (f >= 114 && pop < 1) {
    inkLine(p, 5535, ell(bx, by, (50 + 60 * pop) * s, (12 + 14 * pop) * s, 24), {weight: 4 * (1 - pop), color: '#e8874a'});
    for (let i = 0; i < 6; i++) { const a = Math.PI * (1.1 + (i / 5) * 0.8), r = (46 + 60 * pop) * s; hardFill(p, 5540 + i, '#140f0c', ell(bx + r * Math.cos(a), by + r * Math.sin(a) * 0.7, 7 * (1 - pop), 7 * (1 - pop), 8)); }
  }
};

export const shot: PaintedShot = {
  id: 'EDU47-B05-SH02',
  serves: ['B05-SH02'],
  paper: '#3d4f6b',
  camera: () => STILL_CAMERA,
  paint: (p, {tl}) => {
    const f = tl * 30, c = camAt(f), s = (AT[0] + 0.7) / (AT[0] - c.x);
    // Deadpan line: small slow mouth shapes f2-f93, three phrase gaps; then still.
    const speaking = f >= 2 && f < 93 && !((f > 28 && f < 33) || (f > 57 && f < 61));
    const open = speaking ? 0.12 + 0.3 * Math.abs(Math.sin(f * 0.34)) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.11 + 1))) : 0;
    const hope = ease(f, 55, 63) * (1 - ease(f, 80, 93) * 0.35);
    const items: Item[] = [{at: AT, draw: (q, cc) => {
      fig(q, cc, COUNT, {at: AT, view: 'left', pose: 'P01', face: 'worried', faceState: {brow: 'worry', browTo: 'up', browMix: hope, look: [-0.5, 0.75], mouth: speaking ? 'talk' : 'flat', open: Math.min(1, open * 1.8)}, t: tl, seed: 4750, roll: -16,
        tint: {to: '#d9cfd2', u: 0.16}, activity: false, shadow: false, fig: {headPitch: 0.3, nod: [0, 0.12], rise: 0.004 * Math.sin(tl * 2.2)}},
      {id: 'count-1600s', wig: {askew: 0.22}, moustache: true, bruise: 3, powder: true, torn: true, rim: '#f0904e'}, 'B05-SH02', 'count');
    }}];
    paintQuay(p, c, {light: 'dusk', extra: items, bubble: 0});
    rim(p, f, s);
    washAt(p, 5560, '#140f14', 50, [[-40, 1420], [1120, 1420], [1120, 1960], [-40, 1960]], 0.15, 0.15);
  },
};
