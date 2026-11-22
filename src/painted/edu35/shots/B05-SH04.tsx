import {inkLine} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {gap, reachArm} from '../action35';
import {DM, flakeStand} from '../dm1';
import {lineSet, type Placement} from '../looks4';
import {otherFlake, PILE_AT, SCRIBE_AT, worldPile} from '../looks5';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {paintReedPen, paintScribe} from '../village-cast';
import {DEG, easeInOut, lin, mix2} from '../village35';

const KEY = 'B05-SH04';
const writingPoint = (stone: Pt, unit: number, progress: number): Pt =>
  [stone[0] + (0.07 - 0.14 * progress) * unit, stone[1] + (-0.038 + 0.009 * Math.sin(6 * Math.PI * progress)) * unit];

// Seated scribe picks up a fresh stone with his right hand, passes it to his left, and writes with the right.
export default defineEp35Plate(KEY, {
  paper: DM.ground,
  paint: (p, L) => {
    const f = L + 1163, t = f / 30;
    const c: YCam = {x: -1.05, y: 0.85, z: 1.35, yaw: 54 * DEG, f: 1000 + 10 * L / 54, hy: 700};
    const n = 13;
    const stackTop: V3 = [PILE_AT[0], n * 0.026, PILE_AT[2]];
    const pile = camPoint(c, stackTop);
    const items: Placement[] = [
      {at: [-0.45, 0, 0.1], draw: () => { flakeStand(p, c, {rows: 7, u: 1}); }},
      {at: PILE_AT, draw: () => worldPile(p, c, n)},
      {at: SCRIBE_AT, draw: () => {
        if (!pile) return;
        const angle = 1.99;
        let stone: Pt = pile, ear: Pt = pile, tip: Pt = pile, inHand = false;
        let rightWrist: Pt = pile;
        let redraw: ((q: typeof p) => void) | undefined;
        const s = paintScribe(p, c, {at: SCRIBE_AT, view: 'left', act: 'holdUp', face: 'neutral', t, seed: 35900,
          arms: (R, A, u) => {
            const transit = easeInOut(lin(f, 1169, 1175)) - easeInOut(lin(f, 1197, 1199));
            const lap: Pt = [R[0] - 0.195 * u, R[1] + 0.285 * u];
            stone = mix2(pile, lap, transit);
            ear = [R[0] + 0.035 * u, R[1] - 0.25 * u];
            tip = writingPoint(stone, u, lin(f, 1181, 1192));
            const rightRest: Pt = [R[0] - 0.14 * u, R[1] + 0.44 * u];
            const pickup = easeInOut(lin(f, 1166, 1169)), takePen = easeInOut(lin(f, 1172, 1174));
            const penIn = easeInOut(lin(f, 1174, 1181)), penBack = easeInOut(lin(f, 1202, 1209));
            const lifted = 0.13 * u * easeInOut(lin(f, 1192, 1196));
            const penGrip: Pt = [tip[0] - Math.cos(angle) * 0.16 * u, tip[1] - Math.sin(angle) * 0.16 * u - lifted];
            const atStone: Pt = [stone[0] + 0.055 * u, stone[1] - 0.012 * u];
            const right = f < 1174 ? mix2(mix2(rightRest, atStone, pickup), ear, takePen)
              : mix2(mix2(ear, f >= 1197 ? [R[0] - 0.1 * u, R[1] + 0.14 * u] : penGrip, penIn), ear, penBack);
            inHand = f >= 1174 && f < 1209;
            const hold = easeInOut(lin(f, 1170, 1174)) * (1 - easeInOut(lin(f, 1199, 1201)));
            const left = mix2([A[0] - 0.19 * u, A[1] + 0.41 * u], [stone[0] - 0.072 * u, stone[1] + 0.035 * u], hold);
            const rightArm = reachArm(R, f >= 1209 ? ear : right, u, 'right', -1);
            rightWrist = rightArm.to;
            return {
              rArm: {...rightArm, onFlatFist: (draw) => { redraw = draw; }},
              lArm: reachArm(A, left, u, 'left', 1, 'palm'),
            };
          }});
        if (!s) return;
        const u = s.u;
        otherFlake(p, 42110, stone[0], stone[1], 0.24 * u, 0.12, false);
        if (f >= 1181) {
          const progress = lin(f, 1181, 1192);
          const strokes = Array.from({length: 19}, (_, i) => writingPoint(stone, u, progress * i / 18));
          inkLine(p, 42112, strokes, {color: '#282320', weight: 0.8, still: true});
        }
        const pen = paintReedPen(p, 42120, inHand ? rightWrist : ear, inHand ? angle : -1.16, 0.2 * u, Math.max(3, 0.012 * u));
        redraw?.(p);
        MEASURE[KEY] = {
          chin: Math.round(s.a.chin), height: Math.round(s.bottom - s.top), penTipGap: gap(pen, tip),
          freshFlakeToPile: gap(stone, pile), penBehindEar: Number(!inHand),
        };
      }},
    ];
    lineSet(p, c, t, KEY, items, [SCRIBE_AT], {scribe: false});
  },
});
