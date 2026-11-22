import {clipPainter} from '../../kit/clip-circle';
import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import {PEOPLE} from '../../kit/people';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {gap, reachArm} from '../action35';
import {LF_DM2_CAM, MOURNER3D, otherFlakeCard} from '../looks3';
import {figRec} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {DM2, paintBier, paintDM2Back, paintDM2Fore, paintStool} from '../sets2b';
import {dryAnchors, LINEN, LINEN_SHADE} from '../village-cast';
import {DEG, easeInOut, lin, mix2, mixV3} from '../village35';

const KEY = 'B05-SH02';
const HALL: YCam = {x: 0, y: 1.15, z: 3.65, yaw: 0, f: 665, hy: 490};
const SEATS = [PEOPLE['woman-curly'], PEOPLE['woman-long']] as const;

// Seated mourners press palms together at the chest. Their feet remain under the sill of the inset.
const funeralHall = (p: Painter, radius: number) => {
  const q = clipPainter(p, 540, 490, radius);
  q.flat('#c5b8a6', [[190, 140], [890, 140], [890, 840], [190, 840]]);
  q.flat('#a48c73', [[190, 650], [890, 650], [890, 840], [190, 840]]);
  for (const x of [300, 780]) q.flat('#a89481', [[x, 140], [x + 26, 140], [x + 26, 650], [x, 650]]);
  const wreath: Pt = [540, 358];
  inkLine(q, 41100, [[540, 402], [514, 563], [565, 563], [540, 402]], {color: '#726251', weight: 2, still: true});
  for (let i = 0; i < 18; i++) {
    const angle = i * Math.PI / 9, x = wreath[0] + 59 * Math.cos(angle), y = wreath[1] + 62 * Math.sin(angle);
    hardFill(q, 41110 + i, i % 2 ? '#eee8d9' : '#f8f6ec', ell(x, y, 14, 11, 9, angle));
  }
  SEATS.forEach((source, i) => {
    const def = {...source, outfit: {...source.outfit, shirt: '#2d282b', sleeve: '#292529', longSleeves: true, pants: '#242127', shoes: '#252229', skirt: '#302a2e', jacket: undefined, gear: undefined}};
    const at: V3 = [i === 0 ? -0.79 : 0.79, 0, 0];
    const base: FigureAtOpts = {at, view: 'front', pose: 'P01', face: 'sad', seed: 41200 + 40 * i, t: 0, fig: {floorSit: 1, seated: true, nod: [0.12, 0.04], lean: 0.025}};
    const a = dryAnchors(HALL, def, base);
    if (!a) return;
    const u = camUnit(HALL, at), mid = (a.rShoulder[0] + a.lShoulder[0]) / 2, y = (a.rShoulder[1] + a.lShoulder[1]) / 2 + 0.17 * u;
    const joints: Pt[] = [[mid - 0.015 * u, y], [mid + 0.015 * u, y]];
    const r = reachArm(a.rShoulder, joints[0], u, 'right', 1);
    const l = reachArm(a.lShoulder, joints[1], u, 'left', -1);
    paintFigureAt(q, HALL, def, {...base, fig: {...base.fig, rArm: {...r, flatFist: false, open: -1}, lArm: {...l, flatFist: false, open: 1}}});
    // Side-by-side hands share the centre line, with the paired thumb line toward the chest.
    hardFill(q, 41215 + i, def.head.skin, [[mid - 0.046 * u, y + 0.035 * u], [mid - 0.024 * u, y - 0.105 * u], [mid + 0.024 * u, y - 0.105 * u], [mid + 0.046 * u, y + 0.035 * u]]);
    inkLine(q, 41218 + i, [[mid, y - 0.1 * u], [mid, y + 0.025 * u]], {color: '#6a4b40', weight: 0.43, still: true});
    MEASURE[KEY + '-wai-' + i] = {palmGap: gap(r.to, l.to)};
  });
};

const linenRoll = (p: Painter, center: Pt, unit: number) => {
  const [x, y] = center, w = 0.25 * unit, h = 0.076 * unit;
  hardFill(p, 37620, '#c6b89d', ell(x, y, w, h, 20));
  inkLine(p, 37621, ell(x, y, w, h, 20), {color: '#aa987e', weight: 0.7, still: true, closed: true});
  hardFill(p, 37627, LINEN, ell(x - 0.83 * w, y, 0.15 * w, 0.86 * h, 13));
  inkLine(p, 37622, ell(x - 0.83 * w, y, 0.15 * w, 0.86 * h, 13), {color: '#aa987e', weight: 0.6, still: true});
  [-0.45, 0, 0.45].forEach((k, i) => inkLine(p, 37623 + i, [[x + k * w, y - 0.84 * h], [x + (k + 0.07) * w, y + 0.84 * h]], {color: LINEN_SHADE, weight: 0.55, still: true}));
};

// W7 supports the roll with both palms, steps in on planted feet and lowers it onto the foot of the bier.
export default defineEp35Plate(KEY, {
  paper: DM2.floor,
  paint: (p, L) => {
    const f = L + 899, k = L / 199;
    const c = {...LF_DM2_CAM, x: 2.6 - 0.2 * k, y: 1.3 - 0.02 * k, z: 2.9 - 0.3 * k, yaw: (-32 - 2 * k) * DEG};
    paintDM2Back(p, c);
    paintBier(p, c);
    paintStool(p, c);
    const step = easeInOut(lin(f, 1062, 1075)), lower = easeInOut(lin(f, 1075, 1083)), release = easeInOut(lin(f, 1083, 1088));
    const at = mixV3([1.15, 0, 0.55], [0.96, 0, 0.39], step);
    const front = camPoint(c, [0.67, 0.7, 0.19]);
    const u = camUnit(c, at);
    const base: FigureAtOpts = {at, pose: 'P01', view: 'left', face: 'sad', t: 0, seed: 37600, shadow: {op: 40},
      fig: {nod: [0.04, -0.16], ...(step > 0 && step < 1 ? {walk: step * 0.5, stride: 0.3} : {})}};
    const a = dryAnchors(c, MOURNER3D, base);
    if (a && front) {
      const hh = a.chin - a.headTop;
      const hold: Pt = [a.head[0] - 0.42 * hh, a.chin + 1.15 * hh];
      const unit = u + (camUnit(c, [0.67, 0.7, 0.19]) - u) * lower;
      const contact: Pt = [front[0], front[1] - 0.076 * unit];
      const center = mix2(hold, contact, lower);
      const gripL: Pt = [center[0] + 0.1 * u, center[1] + 0.05 * u], gripR: Pt = [center[0] - 0.1 * u, center[1] + 0.05 * u];
      const r = reachArm(a.rShoulder, mix2(gripR, [a.rShoulder[0], a.rShoulder[1] + 0.49 * u], release), u, 'right', 1, 'palm');
      const l = reachArm(a.lShoulder, mix2(gripL, [a.lShoulder[0], a.lShoulder[1] + 0.49 * u], release), u, 'left', -1, 'palm');
      let redraw: ((q: Painter) => void) | undefined;
      const actor = paintFigureAt(p, c, MOURNER3D, {...base, fig: {...base.fig, rArm: r, lArm: {...l, onFlatFist: (draw) => { redraw = draw; }}}});
      linenRoll(p, center, unit);
      if (!release) redraw?.(p);
      figRec(KEY + '-W7', actor);
      MEASURE[KEY + '-linen'] = {contactGap: gap(front, [center[0], center[1] + 0.076 * unit]), gripL: gap(l.to, gripL), gripR: gap(r.to, gripR), released: Number(release === 1)};
    }
    paintDM2Fore(p, c);
    if (f >= 910) otherFlakeCard(p, 37630);
    const radius = 320 * (easeInOut(lin(f, 963, 974)) - easeInOut(lin(f, 1045, 1053)));
    if (radius > 1) {
      hardFill(p, 41101, '#a18156', ell(540, 490, radius + 10, radius + 10, 64));
      funeralHall(p, radius);
    }
    MEASURE[KEY + '-inset'] = {diameter: Math.round(2 * radius), chip: Number(f >= 910), frame: f};
  },
  screen: (L) => L >= 64 && L < 154 ? null : <Chip text="ทำมัมมี่ให้พี่ชาย" box={[690, 395, 1040, 455]} L={L} on={11} />,
});
