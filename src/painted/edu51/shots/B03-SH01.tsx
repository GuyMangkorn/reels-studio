import {AbsoluteFill} from 'remotion';
import type {FigAnchors} from '../../kit/cast';
import type {Painter} from '../../kit/painter';
import type {YCam} from '../../kit/ycam';
import {BRAIN, InsertBrain} from '../insert-brain';
import {camOf, frameOf, shot51} from '../shot51';
import {paintSofaFrame} from '../sofa51';
import {SEAT_ARMS} from '../jay';

// B03-SH01 (Boss W5.2 easy; BOARD-R3; 127 f): f0-22 ease-in push into Jay's face (spill state, `worried`, eyes on the phone), dissolve f12-22 into
// INSERT-BRAIN; AREA-SIDE fades in f24-36, AREA-MID f51-63; picture-stage push 1.00 -> 1.06 over f12-127. The room is painted only while it shows.
const N = 127;
const lin = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
const smooth = (u: number) => u * u * (3 - 2 * u);
/** The lap state, as B02-SH04's first state (`SEAT_ARMS.phoneThighWet`): phone low in the RIGHT mitten (0.58 m), LEFT mitten resting on the thigh
 *  (0.52 m). W5.2 G2 reconcile: the room is G1/G2's `paintSofaFrame` (same set, BOWL-FLOOR, pillow and Jay as B02-SH04); spill state after
 *  B02-SH04: the chopstick has lost its noodle (it lies on the lap), the knee noodle is gone, the broth wash stops at the mittens. */
const ARMS = SEAT_ARMS.phoneThighWet; // Round 9: the board's lap rest again (Round 6 waist-up removed)

/** Board camera: orbit pivot (+0.30, 1.12, -0.42), yaw -6 -> 0, r 1.80 -> 1.55, eye 1.10, pitch 0, f 1150 over f0-22, ease-in. */
export const camAt = (f: number): YCam => {
  const u = lin(f, 0, 22) ** 2;
  // Round 9: the board's push again (Round 6 waist-up lens removed)
  return camOf({pivot: [0.30, 1.12, -0.42], r: 1.80 - 0.25 * u, yaw: -6 + 6 * u, eye: 1.10, f: 1150, pitch: 0});
};

/** The room with Jay in the spill state; returns his anchors (QA). */
export const paintRoom = (p: Painter, c: YCam): {a: FigAnchors | null; u: number} => paintSofaFrame(p, c, {
  face: 'worried', faceState: {look: [-0.35, 0.75]}, arms: ARMS, floorBowl: {},
  spill: {lap: true, chop: true, chopNoodle: false, headNoodle: true, kneeNoodle: false, lapNoodle: true},
});

export const shot = shot51('B03-SH01', '#e9dcc4', (p, f) => { if (f < 22) paintRoom(p, camAt(f)); }, {
  Overlay: ({tl, opacity}) => {
    const f = frameOf('B03-SH01', tl);
    const mix = lin(f, 12, 22);
    if (mix <= 0) return null;
    return (
      <AbsoluteFill style={{opacity: opacity * mix, background: BRAIN.field}}>
        <InsertBrain side={lin(f, 24, 36)} mid={lin(f, 51, 63)} push={1 + 0.06 * smooth(lin(f, 12, N))} />
      </AbsoluteFill>
    );
  },
});
