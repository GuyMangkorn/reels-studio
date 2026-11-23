import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {gap, reachArm} from '../action35';
import {BREWER3D, LF_BREW_CAM, otherFlakeCard} from '../looks3';
import {figRec} from '../looks4';
import {MEASURE} from '../measure';
import {Chip} from '../overlay35';
import {defineEp35Plate} from '../plate';
import {DM3, paintDM3Back, paintDM3Fore, paintPot} from '../sets2b';
import {dryAnchors} from '../village-cast';
import {easeInOut, lin, mix2, mixV3} from '../village35';

const KEY = 'B05-SH03';
const W8: V3 = [0.7, 0, 0.35];

// W8 opens the lid with his left hand, then grips the stirring paddle with both hands.
export default defineEp35Plate(KEY, {
  paper: DM3.ground,
  paint: (p, L) => {
    const f = L + 1098, k = lin(f, 1125, 1163), t = f / 30;
    const c = {...LF_BREW_CAM, x: 1.7 - 0.05 * k, z: 2.5 - 0.1 * k};
    paintDM3Back(p, c, 0);
    const rim = paintPot(p, c, t, 1, {ownLid: true, bubbles: f >= 1133});
    const lift = 0.6 * easeInOut(lin(f, 1124, 1130)) + 0.4 * lin(f, 1130, 1131);
    const lid = mixV3([0, 0.46, 0], [0.3, 0.13, 0.28], lift);
    lid[0] += 0.15 * Math.sin(Math.PI * lift);
    lid[1] += 0.49 * Math.sin(Math.PI * lift);
    const lp = camPoint(c, lid), lu = camUnit(c, lid);
    const a = Math.PI / 2.8 * lift, h = (0.034 + 0.063 * lift) * lu;
    if (lp) {
      hardFill(p, 36238, DM3.clayDark, ell(lp[0], lp[1], 0.156 * lu, h, 24, -a));
      hardFill(p, 36239, DM3.clay, ell(lp[0], lp[1] - 0.008 * lu, 0.142 * lu, h * 0.8, 24, -a));
      hardFill(p, 36240, DM3.clayDark, ell(lp[0] + 0.147 * lu * (1 - lift), lp[1] - 0.04 * lu, 0.035 * lu, 0.024 * lu, 12));
    }
    const leanIn = -0.53 * (easeInOut(lin(f, 1119, 1124)) - easeInOut(lin(f, 1130, 1134)));
    const at = W8;
    const base: FigureAtOpts = {at, view: 'left', pose: f < 1124 ? 'P03' : 'P01', face: f < 1131 ? 'neutral' : 'happy', t: 0, seed: 37500, shadow: {op: 35}, fig: {lean: leanIn, bend: 0.02}};
    const d = dryAnchors(c, BREWER3D, base);
    if (!d || !lp || f < 1124) {
      figRec(KEY + '-W8', paintFigureAt(p, c, BREWER3D, base));
    } else {
      const u = camUnit(c, at), oscillate = Math.sin((f - 1131) * Math.PI / 8);
      const foot: V3 = [0.04 + 0.066 * oscillate, 0.447, 0.035], end: V3 = [0.5 + 0.04 * oscillate, 1.12, 0.31];
      const [tip, top, near, far] = [foot, end, mixV3(foot, end, 0.57), mixV3(foot, end, 0.82)].map((at) => camPoint(c, at));
      if (tip && top && near && far) {
        const lidGrip: Pt = [lp[0] + 0.147 * lu * (1 - lift), lp[1] - 0.04 * lu];
        const holdingLid = f <= 1130;
        const release = easeInOut(lin(f, 1130, 1131));
        const fromLid: Pt = [d.lShoulder[0] - 0.26 * u, d.lShoulder[1] + 0.35 * u];
        const l = reachArm(d.lShoulder, holdingLid ? lidGrip : mix2(fromLid, near, release), u, 'left', -1);
        const r = reachArm(d.rShoulder, f < 1131 ? d.rHand : far, u, 'right', -1);
        let redraw: ((q: Painter) => void) | undefined;
        const actor = paintFigureAt(p, c, BREWER3D, {...base, fig: {...base.fig, lArm: {...l, onFlatFist: (draw) => { redraw = draw; }}, rArm: r}});
        if (f >= 1131) {
          const dx = top[0] - tip[0], dy = top[1] - tip[1], len = Math.hypot(dx, dy);
          const nx = -dy * 0.013 * u / len, ny = dx * 0.013 * u / len;
          hardFill(p, 37520, '#8a5a32', [[tip[0] + nx, tip[1] + ny], [top[0] + nx, top[1] + ny], [top[0] - nx, top[1] - ny], [tip[0] - nx, tip[1] - ny]]);
          inkLine(p, 37522, [tip, top], {color: '#4a2e18', weight: 0.4, still: true});
        }
        redraw?.(p);
        figRec(KEY + '-W8', actor);
        MEASURE[KEY + '-grips'] = {left: holdingLid ? gap(l.to, lidGrip) : f >= 1131 ? gap(l.to, near) : -1, right: f >= 1131 ? gap(r.to, far) : -1};
      }
    }
    paintDM3Fore(p, c);
    if (f >= 1145) otherFlakeCard(p, 37530);
    MEASURE[KEY + '-action'] = {lidY: lid[1], lidLift: lift, bubbles: Number(f >= 1133), bubblesTop: rim ? Math.round(rim[1]) : -1, chip: Number(f >= 1145)};
  },
  screen: (L) => <Chip text="ต้มเบียร์" box={[740, 395, 1040, 455]} L={L} on={47} />,
});
