import {AbsoluteFill} from 'remotion';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {paintFogBank49} from '../fog49';
import {type Painter, type Pt} from '../../kit/painter';
import {C} from '../cast49';
import {paintSlate, pushPts, pushTransform} from '../insert';
import {ThaiText} from '../label';
import {bumpAt, clamp01, easeInOut, easeOut, frameOf, lerp, lin, shot49} from '../shot49';

// B04-SH03 (Boss W5.2 easy; BOARD-R2; 137 f): INSERT-RESEARCH, FC-OPT-01 binding: mist closes over BOTH the sun and the distant landmarks
// (f0-36). Below, a head sends a straight arrow forward (f6-34); from f44 small heading errors add up tick by tick until the path has bent
// into a closed loop (f115, "ที่เดิม"). FS02 M fix: the two sub-labels are 54 px (13.5 px on a 270 px phone view). Fix R1: the diagram sits 60 px higher, clear of the two-line K23 card.
export const zoomAt = (f: number) => lerp(1, 1.08, lin(f, 0, 136));
const START: Pt = [510, 840], R = 165, STEPS = 24;
/** Loop point: u 0 = START heading up, 1 = back at START (clockwise). */
export const loopPt = (u: number): Pt => [START[0] + R - R * Math.cos(u * Math.PI * 2), START[1] - R * Math.sin(u * Math.PI * 2)];
export const bendAt = (f: number) => easeInOut(lin(f, 44, 115));

const arrowHead = (p: Painter, seed: number, color: string, z: (q: Pt[]) => Pt[], [x, y]: Pt, a: number, size = 26) => {
  const c = Math.cos(a), s = Math.sin(a);
  hardFill(p, seed, color, z([[x + c * size, y + s * size], [x - s * size * 0.75 - c * size * 0.3, y + c * size * 0.75 - s * size * 0.3], [x + s * size * 0.75 - c * size * 0.3, y - c * size * 0.75 - s * size * 0.3]]));
};

const paint = (p: Painter, f: number) => {
  const s = zoomAt(f), z = pushPts(s), t = f / 30, veil = easeOut(lin(f, 0, 36));
  paintSlate(p, s, {canopy: false});
  // the sun and the distant landmarks (mountains with a lone peak tree, far pines)
  washAt(p, 7002, '#ffe9a8', 130, z(ell(780, 370, 92, 92, 22)), 0.4, 0.35);
  hardFill(p, 7003, '#fff1bf', z(ell(780, 370, 50, 50, 22)));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; inkLine(p, 7004 + i, z([[780 + Math.cos(a) * 66, 370 + Math.sin(a) * 66], [780 + Math.cos(a) * 96, 370 + Math.sin(a) * 96]]), {closed: false, color: '#ffe9a8', weight: 5}); }
  const hills = z([[90, 560], [230, 390], [330, 455], [470, 300], [610, 480], [740, 420], [990, 560]]);
  hardFill(p, 7020, '#425c74', hills);
  inkLine(p, 7021, hills, {closed: false, color: '#8fabc2', weight: 3});
  hardFill(p, 7022, '#e8eef2', z([[440, 335], [470, 300], [505, 345], [482, 336], [468, 352], [455, 336]]));
  for (let i = 0; i < 14; i++) { const x = 120 + i * 64, y = 560, h = 55 + (i % 3) * 22; hardFill(p, 7030 + i, '#2c4256', z([[x - 22, y], [x, y - h], [x + 22, y]])); }
  // mist closes over them (FC-OPT-01)
  const drop = (1 - veil) * 260;
  paintFogBank49(p, {y: 330 - drop, height: 300, width: 1080, color: '#6c8594', density: 1.75 * (0.25 + 0.75 * veil), t: t * 2, seed: 7100});
  paintFogBank49(p, {y: 470 - drop * 0.5, height: 260, width: 1080, color: '#8ea6b4', density: 1.6 * (0.2 + 0.8 * veil), t: t * 2 + 4, seed: 7120});
  paintFogBank49(p, {y: 380 - drop * 0.8, height: 200, width: 1080, color: '#9db3bf', density: 1.1 * veil, t: t * 2 + 9, seed: 7140});
  // reference: the straight walk, with the sun to steer by
  for (let y = 660; y < 1030; y += 46) inkLine(p, 7200 + y, z([[270, y], [270, y + 26]]), {closed: false, color: C.blueRef, weight: 8});
  arrowHead(p, 7240, C.blueRef, z, [270, 658], -Math.PI / 2, 32);
  hardFill(p, 7245, C.blueRef, z(ell(270, 1032, 15, 15, 12)));
  // the head with its brain, below the start of the drifting path
  const hx = START[0] + R - 6, hy = START[1] - 2; // the brain sits inside the loop it is drawing
  const head = z([[hx - 52, hy - 8], [hx - 44, hy - 56], [hx, hy - 76], [hx + 46, hy - 58], [hx + 58, hy - 16], [hx + 74, hy + 12], [hx + 56, hy + 20], [hx + 52, hy + 52], [hx + 18, hy + 56], [hx + 14, hy + 82], [hx - 34, hy + 82], [hx - 36, hy + 42]]);
  hardFill(p, 7300, '#d8dfe5', head);
  inkLine(p, 7301, head, {color: '#6d7f8d', weight: 3});
  const brain = z(ell(hx - 4, hy - 28, 38, 30, 16));
  hardFill(p, 7302, '#e8879a', brain);
  inkLine(p, 7303, brain, {color: '#8c3a4c', weight: 2.5});
  inkLine(p, 7304, z([[hx - 34, hy - 28], [hx - 18, hy - 40], [hx - 8, hy - 20], [hx + 8, hy - 42], [hx + 14, hy - 20], [hx + 30, hy - 30]]), {closed: false, color: '#8c3a4c', weight: 2.5, curve: 0.5});
  inkLine(p, 7305, z([[START[0], START[1] + 70], START]), {closed: false, color: C.amber, weight: 9});
  hardFill(p, 7306, C.amber, z(ell(START[0], START[1] + 70, 15, 15, 12)));
  // the intended line first, then the drift
  const go = easeInOut(lin(f, 6, 34)), bend = bendAt(f);
  const endY = START[1] - 190 * go;
  if (go > 0 && bend < 0.04) { inkLine(p, 7310, z([START, [START[0], endY]]), {closed: false, color: C.amber, weight: 9}); arrowHead(p, 7311, C.amber, z, [START[0], endY], -Math.PI / 2); }
  if (bend >= 0.04) {
    for (let y = START[1] - 190; y < START[1] - 20; y += 40) inkLine(p, 7320 + y, z([[START[0], y], [START[0], y + 18]]), {closed: false, color: '#7b6a45', weight: 5});
    const n = Math.max(2, Math.round(bend * 96));
    inkLine(p, 7400, z(Array.from({length: n + 1}, (_, i) => loopPt((i / n) * bend))), {closed: false, color: C.amber, weight: 9});
    // one small tick for each added error
    for (let k = 1; k < STEPS; k++) {
      const u = k / STEPS;
      if (u > bend) break;
      const q = loopPt(u), a = u * Math.PI * 2, nx = -Math.cos(a), ny = -Math.sin(a);
      inkLine(p, 7420 + k, z([[q[0] - nx * 4, q[1] - ny * 4], [q[0] + nx * 24, q[1] + ny * 24]]), {closed: false, color: '#fff0c8', weight: 4});
    }
    const tip = loopPt(bend);
    arrowHead(p, 7500, '#ffd36a', z, tip, -Math.PI / 2 + bend * Math.PI * 2, 30);
  }
  const done = clamp01(bumpAt(f, 119, 10));
  if (done > 0) inkLine(p, 7510, z(ell(START[0], START[1], 28 + 40 * (1 - done), 28 + 40 * (1 - done), 20)), {color: '#fff0c8', weight: 6 * done});
};

const Labels = ({tl}: {tl: number}) => {
  const f = frameOf('B04-SH03', tl);
  const lab = {fontSize: 54, fontWeight: 700, fontFamily: 'Noto Sans Thai', textAnchor: 'middle' as const, paintOrder: 'stroke', stroke: '#101921', strokeWidth: 9, strokeLinejoin: 'round' as const};
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={pushTransform(zoomAt(f))}>
          <ThaiText>
            <text x={318} y={602} fill="#a5d8ff" opacity={lin(f, 6, 18)} {...lab}>เส้นตรง (มีแดด)</text>
            <text x={600} y={1060} fill="#ffc34d" opacity={lin(f, 50, 66)} {...lab}>เดินวน (ไร้จุดสังเกต)</text>
          </ThaiText>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
export const shot = shot49('B04-SH03', C.slateBg, paint, {Overlay: Labels});
